"use strict";

function NewHub() {

	let hub = Object.create(null);

	hub.engine = NewEngine(hub);						// Just a dummy object with no exe. Fixed by start.js later.
	hub.tree = NewTreeHandler();
	hub.grapher = NewGrapher();
	hub.looker = NewLooker();
	hub.info_handler = NewInfoHandler();
	hub.status_handler = NewStatusHandler();

	// Various state we have to keep track of...

	hub.loaders = [];									// The loaders can have shutdown() called on them to stop ASAP.
	hub.book = null;									// Either a Polyglot buffer, or an array of {key, move, weight}.
	hub.pgndata = null;									// Object representing the loaded PGN file.
	hub.engine_choices = [];							// Made by show_fast_engine_chooser() when needed.
	hub.node_limit_chooser_path = null;					// Engine that show_node_limit_chooser() was last shown for.
	hub.node_limit_queue = [];							// Fork: engines whose node limit box shows next, on the first start.
	hub.bundled_book_question = false;					// Fork: whether the box of the bundled book shows after those, on the first start.
	hub.fullbox_config_item = null;						// Name of config item currently being edited in fullbox.
	hub.fullbox_web_link = null;						// Web link which can be clicked on in the config editor.
	hub.pgn_choices_start = 0;							// Where we are in the PGN Chooser screen.
	hub.friendly_draws = New2DArray(8, 8, null);		// What pieces are drawn in boardfriends. Used to skip redraws.
	hub.enemy_draws = New2DArray(8, 8, null);			// What pieces are drawn in boardsquares. Used to skip redraws.
	hub.dirty_squares = New2DArray(8, 8, null);			// What squares have some coloured background.
	hub.active_square = null;							// Clicked square, shown in blue.
	hub.hoverdraw_div = -1;								// Which div is hovered; used by draw_infobox().
	hub.hoverdraw_depth = 0;							// How deep in the hover PV we are.
	hub.tick = 0;										// How many draw loops we've been through. Used to animate hoverdraw.
	hub.position_change_time = performance.now();		// Time of the last position change. Used for cooldown on hoverdraw.
	hub.node_to_clean = hub.tree.node;					// The next node to be cleaned up (done when exiting it).
	hub.leela_lock_node = null;							// Non-null only when in "analysis_locked" mode.
	hub.eval_bar_key = null;							// What the eval bar shows. Used to skip redraws.
	hub.lichess_busy = false;							// True while a Lichess command waits for Lichess.
	hub.lichess_ban_time = null;						// When Lichess last answered 429 to a Lichess command.
	hub.lichess_games_type = null;						// Type of games for which the Lichess count box is shown.
	hub.lichess_daily_solution = null;					// Fork: solution of the last puzzle of the day loaded, kept apart.
	hub.play_box_return = false;						// Fork: whether the box of Play > Play against an engine... comes back after the node limit box that shows.
	hub.play_box_level = null;							// Fork: Maia level chosen in that box, 0 for none, null before any choice.
	hub.play_engine_choices = [];						// Fork: the other engines listed in that box, made by draw_play_box().
	hub.play_strength = null;							// Fork: strength of the engine in the game that box started: {filepath, kind, value}.
	hub.play_strength_sent = null;						// Fork: what the engine was last sent of it: {engine, kind, value}.

	hub.looker.add_to_queue(hub.tree.node.board);		// Maybe make initial call to API such as ChessDN.cn...
	Object.assign(hub, hub_props);
	hub.looker.held = () => hub.lichess_daily_solving();	// Fork: no online API while solving the puzzle of the day.
	return hub;
}

let hub_props = {

	// ---------------------------------------------------------------------------------------------------------------------
	// Core methods wrt our main state...

	behave: function(reason) {							// reason should be "position" or "behaviour"

		// Called when position changes.
		// Called when behaviour changes.
		//
		// Each branch should do one of the following:
		//
		//		Call __go() to start a new search
		//		Call __halt() to ensure the engine isn't running
		//		Nothing, iff the correct search is already running

		if (reason !== "position" && reason !== "behaviour") {
			throw "behave(): bad call";
		}

		// Fork: a search made on the other side of Play > Play against an engine... (a move of the game at its strength, or
		// anything else at the full strength of the engine) is not the correct search, even for the same node and the same
		// limit. Forgetting it makes the branches below start another, which gives the engine the right strength (see __go()).

		if (this.engine.search_desired.node && !this.play_strength_synced()) {
			this.__halt();
		}

		switch (config.behaviour) {

		case "halt":

			this.__halt();
			break;

		case "analysis_free":

			// Note that the 2nd part of the condition is needed because changing behaviour can change what node_limit()
			// returns, therefore we might already be running a search for the right node but with the wrong limit.
			// THIS IS TRUE THROUGHOUT THIS FUNCTION.

			if (this.engine.search_desired.node !== this.tree.node || this.engine.search_desired.limit !== this.node_limit()) {
				this.__go(this.tree.node);
			}
			break;

		case "auto_analysis":
		case "back_analysis":

			if (this.tree.node.terminal_reason()) {
				this.continue_auto_analysis();				// This can get a bit recursive, do we care?
			} else if (this.engine.search_desired.node !== this.tree.node || this.engine.search_desired.limit !== this.node_limit()) {
				this.__go(this.tree.node);
			}
			break;

		case "analysis_locked":

			// Moving shouldn't trigger anything, except that re-entering the correct node changes behaviour to halt
			// iff the search is completed.

			if (reason === "position") {

				if (this.tree.node === this.leela_lock_node) {
					if (!this.engine.search_desired.node) {
						this.set_behaviour_direct("halt");
					}
				}

			} else {

				if (this.engine.search_desired.node !== this.leela_lock_node || this.engine.search_desired.limit !== this.node_limit()) {
					this.__go(this.leela_lock_node);
				}

			}
			break;

		case "self_play":
		case "play_white":
		case "play_black":

			if ((config.behaviour === "self_play") ||
				(config.behaviour === "play_white" && this.tree.node.board.active === "w") ||
				(config.behaviour === "play_black" && this.tree.node.board.active === "b")) {

				if (this.maybe_setup_book_move()) {
					this.__halt();
					break;
				}

				if (this.engine.search_desired.node !== this.tree.node || this.engine.search_desired.limit !== this.node_limit()) {
					this.__go(this.tree.node);
				}

			} else {			// Play single colour mode, wrong colour.

				this.__halt();

			}

			break;
		}
	},

	position_changed: function(new_game_flag, avoid_confusion) {

		// Called right after this.tree.node is changed, meaning we are now drawing a different position.

		this.escape();
		drag_handler.cancel_drag();

		this.hoverdraw_div = -1;
		this.position_change_time = performance.now();
		fenbox.value = this.tree.node.board.fen(true);

		if (new_game_flag) {
			this.node_to_clean = null;
			this.leela_lock_node = null;
			this.play_strength = null;					// Fork: the strength chosen in the box was for the game that ends here.
			this.set_behaviour("halt");					// Will cause "stop" to be sent.
			if (!config.suppress_ucinewgame) {
				this.engine.send_ucinewgame();			// Must happen after "stop" is sent.
			}
			this.send_title();
			if (this.engine.ever_received_uciok && !this.engine.in_960_mode() && this.tree.node.board.normalchess === false) {
				alert(messages.c960_warning);
			}
		}

		if (this.tree.node.table.already_autopopulated === false) {
			this.tree.node.table.autopopulate(this.tree.node);
		}

		// When entering a position, clear its searchmoves, unless it's the analysis_locked node.

		if (this.leela_lock_node !== this.tree.node) {
			this.tree.node.searchmoves = [];
		}

		// Caller can tell us the change would cause user confusion for some modes...

		if (avoid_confusion) {
			if (["play_white", "play_black", "self_play", "auto_analysis", "back_analysis"].includes(config.behaviour)) {
				this.set_behaviour("halt");
			}
		}

		this.maybe_infer_info();						// Before node_exit_cleanup() so that previous ghost info is available when moving forwards.
		this.behave("position");
		this.draw();

		this.node_exit_cleanup();						// This feels like the right time to do this.
		this.node_to_clean = this.tree.node;

		this.looker.add_to_queue(this.tree.node.board);
	},

	set_behaviour: function(s) {

		if (s !== "halt" && this.lichess_daily_solving()) {		// Fork: no engine while solving the puzzle of the day, as on Lichess.
			this.set_special_message("Solve the puzzle first, or show its solution.", "yellow", 5000);
			s = "halt";
		}

		if (!this.engine.ever_received_uciok || !this.engine.ever_received_readyok) {
			s = "halt";
		}

		// Don't do anything if behaviour is already correct. But
		// "halt" always triggers a behave() call for safety reasons.

		if (s === config.behaviour) {
			switch (s) {
			case "halt":
				break;					// i.e. do NOT immediately return
			case "analysis_locked":
				if (this.leela_lock_node !== this.tree.node) {
					break;				// i.e. do NOT immediately return
				}
				return;
			case "analysis_free":
				if (!this.engine.search_desired.node) {
					break;				// i.e. do NOT immediately return
				}
				return;
			default:
				return;
			}
		}

		this.set_behaviour_direct(s);
		this.behave("behaviour");
	},

	set_behaviour_direct: function(s) {
		this.leela_lock_node = (s === "analysis_locked") ? this.tree.node : null;
		config.behaviour = s;
	},

	toggle_go: function() {
		if (["analysis_free", "self_play", "auto_analysis", "back_analysis"].includes(config.behaviour)) {
			this.set_behaviour("halt");
		} else if (config.behaviour === "halt") {
			this.set_behaviour("analysis_free");
		}
	},

	play_this_colour: function() {
		if (this.tree.node.board.active === "w") {
			this.set_behaviour("play_white");
		} else {
			this.set_behaviour("play_black");
		}
	},

	handle_search_params_change: function() {

		// If there's already a search desired, we can just let __go() figure out what the new parameters should be.
		// If they match what is already desired then set_search_desired() will ignore the call.

		if (this.engine.search_desired.node) {
			this.__go(this.engine.search_desired.node);
		}

		// If there's no search desired, changing params probably shouldn't start one. As of 1.8.3, when a search
		// completes due to hitting the (normal) node limit, behaviour gets changed back to "halt" in one way or
		// another (unless config.allow_stopped_analysis is set).
	},

	continue_auto_analysis: function() {

		let ok;

		if (config.behaviour === "auto_analysis") {
			ok = this.tree.next();
		} else if (config.behaviour === "back_analysis") {
			ok = this.tree.prev();
		}

		if (ok) {
			this.position_changed(false, false);
		} else {
			this.set_behaviour("halt");
		}
	},

	maybe_setup_book_move: function() {

		if (!this.book || this.tree.node.terminal_reason()) {
			return false;
		}

		if (typeof config.book_depth === "number" && this.tree.node.depth >= config.book_depth * 2) {
			return false;
		}

		let move;

		let objects = BookProbe(KeyFromBoard(this.tree.node.board), this.book);
		let total_weight = 0;

		if (Array.isArray(objects)) {
			for (let o of objects) {
				total_weight += o.weight;
			}
		}

		if (total_weight <= 0) {
			return false;
		}

		let rng = RandInt(0, total_weight);
		let weight_seen = 0;
		for (let o of objects) {			// The order doesn't matter at all when you think about it. No need to sort.
			weight_seen += o.weight;
			if (rng < weight_seen) {
				move = o.move;
				break;
			}
		}

		if (!move) {
			return false;
		}

		if (this.tree.node.board.illegal(move)) {
			return false;
		}

		let correct_node = this.tree.node;
		let correct_behaviour = config.behaviour;

		// Use a setTimeout to prevent recursion (since move() will cause a call to behave())

		setTimeout(() => {
			if (this.tree.node === correct_node && config.behaviour === correct_behaviour) {
				this.move(move);
			}
		}, 0);

		return true;
	},

	maybe_infer_info: function() {

		// This function creates "ghost" info in the info table when possible and necessary;
		// such info is inferred from ancestral info. It is also deleted upon leaving the node.
		//
		// The whole thing is a bit sketchy, maybe.

		if (config.behaviour === "play_white" || config.behaviour === "play_black") {
			return;
		}

		let node = this.tree.node;

		if (node.terminal_reason()) {
			return;
		}
		if (!node.parent) {
			return;
		}

		for (let info of Object.values(node.table.moveinfo)) {
			if (info.__touched) {
				return;
			}
		}

		// So the current node has no real info.

		let moves = [node.move];
		let ancestor = null;

		let foo = node.parent;

		while (foo) {

			for (let info of Object.values(foo.table.moveinfo)) {
				if (info.__touched) {
					ancestor = foo;
					break;
				}
			}

			if (!ancestor) {
				moves.push(foo.move);
				foo = foo.parent;
			} else {
				break;
			}
		}

		if (!ancestor) {
			return;
		}

		// So we found the closest ancestor with info.

		moves.reverse();

		let oldinfo = ancestor.table.moveinfo[moves[0]];

		if (!oldinfo) {
			return;
		}

		if (Array.isArray(oldinfo.pv) === false || oldinfo.pv.length <= moves.length) {
			return;
		}

		let pv = Array.from(oldinfo.pv);

		for (let n = 0; n < moves.length; n++) {
			if (pv[n] !== moves[n]) {
				return;
			}
		}

		// So, everything matches and we can use the PV...

		let nextmove = pv[moves.length];
		pv = pv.slice(moves.length);

		let new_info = NewInfo(node.board, nextmove);
		new_info.set_pv(pv);
		new_info.__ghost = true;
		new_info.__touched = true;
		new_info.subcycle = 1;		// Crude hack, makes draw_infobox() make other moves gray.
		new_info.q = oldinfo.q;
		new_info.cp = oldinfo.cp;
		new_info.multipv = 1;

		// Flip our evals if the colour changes...

		if (oldinfo.board.active !== node.board.active) {
			if (typeof new_info.q === "number") {
				new_info.q *= -1;
			}
			if (typeof new_info.cp === "number") {
				new_info.cp *= -1;
			}
		}

		node.table.moveinfo[nextmove] = new_info;
	},

	node_exit_cleanup: function() {

		if (!this.node_to_clean || this.node_to_clean.destroyed) {
			return;
		}

		// Remove ghost info; which is only allowed in the node we're currently looking at...
		// By remove, I mean, replace it with a neutral info object.

		for (let key of Object.keys(this.node_to_clean.table.moveinfo)) {
			if (this.node_to_clean.table.moveinfo[key].__ghost) {
				this.node_to_clean.table.moveinfo[key] = NewInfo(this.node_to_clean.board, key);
			}
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Spin, our main loop...

	spin: function() {
		this.tick++;
		this.draw();
		this.purge_finished_loaders();
		this.maybe_save_window_size();
		setTimeout(this.spin.bind(this), config.update_delay);
	},

	purge_finished_loaders: function() {
		this.loaders = this.loaders.filter(o => o.callback);
	},

	maybe_save_window_size: function() {
		if (this.window_resize_time && performance.now() - this.window_resize_time > 1000) {
			this.window_resize_time = null;
			this.save_window_size();
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Drawing properties...

	draw: function() {

		// We do the :hover reaction first. This way, we are detecting hover based on the previous cycle's state.
		// This should prevent the sort of flicker that can occur if we try to detect hover based on changes we
		// just made (i.e. if we drew then detected hover instantly).

		let did_hoverdraw = this.hoverdraw();

		if (did_hoverdraw) {
			canvas.style.outline = "2px dashed #b4b4b4";
		} else {
			this.hoverdraw_div = -1;
			boardfriends.style.display = "block";
			canvas.style.outline = "none";
			this.draw_move_and_active_squares(this.tree.node.move, this.active_square);
			this.draw_enemies_in_table(this.tree.node.board);
			this.draw_canvas_arrows();
			this.draw_friendlies_in_table(this.tree.node.board);
		}

		this.draw_statusbox();
		this.draw_infobox();

		this.grapher.draw(this.tree.node);
		this.draw_eval_bar();
	},

	draw_friendlies_in_table: function(board) {

		for (let x = 0; x < 8; x++) {
			for (let y = 0; y < 8; y++) {

				let piece_to_draw = "";

				if (board.colour(Point(x, y)) === board.active) {
					piece_to_draw = board.state[x][y];
				}

				if (piece_to_draw === this.friendly_draws[x][y]) {
					continue;
				}

				// So if we get to here, we need to draw...

				this.friendly_draws[x][y] = piece_to_draw;

				let s = S(x, y);
				let td = document.getElementById("overlay_" + s);

				if (piece_to_draw === "") {
					td.style["background-image"] = "none";
				} else {
					td.style["background-image"] = images[piece_to_draw].string_for_bg_style;
				}
			}
		}
	},

	draw_enemies_in_table: function(board) {

		for (let x = 0; x < 8; x++) {
			for (let y = 0; y < 8; y++) {

				let piece_to_draw = "";

				if (board.colour(Point(x, y)) === OppositeColour(board.active)) {
					piece_to_draw = board.state[x][y];
				}

				if (piece_to_draw === this.enemy_draws[x][y]) {
					continue;
				}

				// So if we get to here, we need to draw...

				this.enemy_draws[x][y] = piece_to_draw;

				let s = S(x, y);
				let td = document.getElementById("underlay_" + s);

				if (piece_to_draw === "") {
					td.style["background-image"] = "none";
				} else {
					td.style["background-image"] = images[piece_to_draw].string_for_bg_style;
				}
			}
		}
	},

	draw_move_and_active_squares: function(move, active_square) {

		// These constants are stupidly used in set_active_square() also.

		const EMPTY = 0;
		const HIGHLIGHT = 1;
		const ACTIVE = 2;

		if (!this.dmaas_scratch) {
			this.dmaas_scratch = New2DArray(8, 8, null);
		}

		// First, set each element of the array to indicate what state we want
		// its background-color to be in.

		for (let x = 0; x < 8; x++) {
			for (let y = 0; y < 8; y++) {
				this.dmaas_scratch[x][y] = EMPTY;
			}
		}

		let move_points = [];

		if (typeof move === "string") {
			let source = Point(move.slice(0, 2));
			let dest = Point(move.slice(2, 4));
			if (source && dest) {
				move_points = PointsBetween(source, dest);
			}
		}

		for (let p of move_points) {
			this.dmaas_scratch[p.x][p.y] = HIGHLIGHT;
		}

		if (active_square) {
			this.dmaas_scratch[active_square.x][active_square.y] = ACTIVE;
		}

		// Now the dmaas_scratch array has what we actually want.
		// We check whether each square is already so, and change it otherwise.

		for (let x = 0; x < 8; x++) {

			for (let y = 0; y < 8; y++) {

				switch (this.dmaas_scratch[x][y]) {

				case EMPTY:

					if (this.dirty_squares[x][y] !== EMPTY) {
						let s = S(x, y);
						let td = document.getElementById("underlay_" + s);
						td.style["background-color"] = "transparent";
						this.dirty_squares[x][y] = EMPTY;
					}

					break;

				case HIGHLIGHT:

					if (this.dirty_squares[x][y] !== HIGHLIGHT) {
						let s = S(x, y);
						let td = document.getElementById("underlay_" + s);
						td.style["background-color"] = config.move_squares_with_alpha;
						this.dirty_squares[x][y] = HIGHLIGHT;
					}

					break;

				case ACTIVE:

					if (this.dirty_squares[x][y] !== ACTIVE) {
						let s = S(x, y);
						let td = document.getElementById("underlay_" + s);
						td.style["background-color"] = config.active_square;
						this.dirty_squares[x][y] = ACTIVE;
					}

					break;
				}
			}
		}
	},

	hoverdraw: function() {

		if (!config.hover_draw || this.info_handler.clickers_are_valid_for_node(this.tree.node) === false) {
			return false;
		}

		if (performance.now() - this.position_change_time < 1000) {
			return false;
		}

		let overlist = document.querySelectorAll(":hover");

		// Find what div we are over by looking for infoline_n

		let div = null;
		let div_index = null;

		for (let item of overlist) {
			if (typeof item.id === "string" && item.id.startsWith("infoline_")) {
				div = item;
				div_index = parseInt(item.id.slice("infoline_".length), 10);
				break;
			}
		}

		if (!div || typeof div_index !== "number" || Number.isNaN(div_index)) {
			return false;
		}

		// Find what infobox clicker we are over by looking for infobox_n

		let click_n = null;

		for (let item of overlist) {
			if (typeof item.id === "string" && item.id.startsWith("infobox_")) {
				click_n = parseInt(item.id.slice("infobox_".length), 10);
				break;
			}
		}

		if (typeof click_n !== "number" || Number.isNaN(click_n)) {

			// We failed to get a click_n value. But if we are in Animate or Final Position mode,
			// it should still work even if the user isn't hovering over a move exactly; we can
			// just pass any valid click_n from the line... this is a pretty dumb hack.

			if (config.hover_method !== 0 && config.hover_method !== 2) {
				return false;
			}

			for (let item of div.childNodes) {
				if (typeof item.id === "string" && item.id.startsWith("infobox_")) {
					click_n = parseInt(item.id.slice("infobox_".length), 10);
					break;
				}
			}

			if (typeof click_n !== "number" || Number.isNaN(click_n)) {
				return false;
			}
		}

		//

		if (config.hover_method === 0) {
			return this.hoverdraw_animate(div_index, click_n);		// Sets this.hoverdraw_div
		} else if (config.hover_method === 1) {
			return this.hoverdraw_single(div_index, click_n);		// Sets this.hoverdraw_div
		} else if (config.hover_method === 2) {
			return this.hoverdraw_final(div_index, click_n);		// Sets this.hoverdraw_div
		} else {
			return false;											// Caller must set this.hoverdraw_div to -1
		}
	},

	hoverdraw_animate: function(div_index, click_n) {

		// If the user is hovering over an unexpected div index in the infobox, reset depth...

		if (div_index !== this.hoverdraw_div) {
			this.hoverdraw_div = div_index;
			this.hoverdraw_depth = 0;
		}

		// Sometimes increase depth...

		if (this.tick % config.animate_delay_multiplier === 0) {
			this.hoverdraw_depth++;
		}

		let moves = this.info_handler.moves_from_click_n(click_n, this.hoverdraw_depth);

		if (Array.isArray(moves) === false || moves.length === 0) {
			return false;
		}

		return this.draw_fantasy_from_moves(moves);
	},

	hoverdraw_single: function(div_index, click_n) {

		this.hoverdraw_div = div_index;

		let moves = this.info_handler.moves_from_click_n(click_n);

		if (Array.isArray(moves) === false || moves.length === 0) {
			return false;
		}

		return this.draw_fantasy_from_moves(moves);
	},

	hoverdraw_final: function(div_index, click_n) {

		this.hoverdraw_div = div_index;

		let moves = this.info_handler.moves_from_click_n(click_n, 999);

		if (Array.isArray(moves) === false || moves.length === 0) {
			return false;
		}

		return this.draw_fantasy_from_moves(moves);
	},

	draw_fantasy_from_moves: function(moves) {

		// We don't assume moves is an array of legal moves, or even an array.
		// This is probably paranoid at this point but meh.

		if (Array.isArray(moves) === false) {
			return false;
		}

		let board = this.tree.node.board;

		for (let move of moves) {
			let illegal_reason = board.illegal(move);
			if (illegal_reason) {
				return false;
			}
			board = board.move(move);
		}

		let move = moves[moves.length - 1];		// Possibly undefined...

		this.draw_fantasy(board, move);
		return true;
	},

	draw_fantasy: function(board, move) {
		this.draw_move_and_active_squares(move, null);
		this.draw_enemies_in_table(board);
		boardctx.clearRect(0, 0, canvas.width, canvas.height);		// Clearing the canvas arrows.
		this.draw_friendlies_in_table(board);
	},

	draw_canvas_arrows: function() {
		boardctx.clearRect(0, 0, canvas.width, canvas.height);
		if (config.book_explorer) {
			this.draw_explorer_arrows();
		} else if (config.lichess_explorer) {
			this.draw_lichess_arrows();
		} else {
			let arrow_spotlight_square = config.click_spotlight ? this.active_square : null;
			let next_move = (config.next_move_arrow && this.tree.node.children.length > 0) ? this.tree.node.children[0].move : null;
			this.info_handler.draw_arrows(this.tree.node, arrow_spotlight_square, next_move);
		}
	},

	draw_explorer_arrows: function() {

		// This is all pretty isolated from everything else. Keep it that way.

		if (!this.book) {
			this.explorer_objects_cache = null;
			this.explorer_cache_node_id = null;
			this.info_handler.draw_explorer_arrows(this.tree.node, [], null);		// Needs to happen, to update the one_click_moves.
			return;
		}

		if (!this.explorer_objects_cache || this.explorer_cache_node_id !== this.tree.node.id) {
			let objects = BookProbe(KeyFromBoard(this.tree.node.board), this.book);
			let total_weight = 0;
			if (Array.isArray(objects)) {
				for (let o of objects) {
					total_weight += o.weight;
				}
			}
			if (total_weight <= 0) {
				total_weight = 1;		// Avoid div by zero.
			}
			let tmp = {};
			for (let o of objects) {
				if (!this.tree.node.board.illegal(o.move)) {
					if (tmp[o.move] === undefined) {
						tmp[o.move] = {move: o.move, weight: o.weight / total_weight};
					}
				}
			}
			this.explorer_cache_node_id = this.tree.node.id;
			this.explorer_objects_cache = Object.values(tmp);
			this.explorer_objects_cache.sort((a, b) => b.weight - a.weight);
		}

		let arrow_spotlight_square = config.click_spotlight ? this.active_square : null;
		this.info_handler.draw_explorer_arrows(this.tree.node, this.explorer_objects_cache, arrow_spotlight_square);
	},

	draw_lichess_arrows: function() {

		// Modified version of the above.

		let ok = true;

		if (config.looker_api !== "lichess_masters" && config.looker_api !== "lichess_plebs") {
			ok = false;
		}

		let entry = this.looker.lookup(config.looker_api, this.tree.node.board);

		if (!entry) {
			ok = false;
		}

		if (!ok) {
			this.explorer_objects_cache = null;
			this.explorer_cache_node_id = null;
			this.info_handler.draw_explorer_arrows(this.tree.node, [], null);		// Needs to happen, to update the one_click_moves.
			return;
		}

		if (!this.explorer_objects_cache || this.explorer_cache_node_id !== this.tree.node.id) {
			let total_weight = 0;
			for (let o of Object.values(entry.moves)) {
				total_weight += o.total;
			}
			if (total_weight <= 0) {
				total_weight = 1;		// Avoid div by zero.
			}
			let tmp = {};
			for (let move of Object.keys(entry.moves)) {
				if (!this.tree.node.board.illegal(move)) {
					if (tmp[move] === undefined) {
						tmp[move] = {move: move, weight: entry.moves[move].total / total_weight};
					}
				}
			}
			this.explorer_cache_node_id = this.tree.node.id;
			this.explorer_objects_cache = Object.values(tmp);
			this.explorer_objects_cache.sort((a, b) => b.weight - a.weight);
		}

		let arrow_spotlight_square = config.click_spotlight ? this.active_square : null;
		this.info_handler.draw_explorer_arrows(this.tree.node, this.explorer_objects_cache, arrow_spotlight_square);
	},

	draw_statusbox: function() {

		let analysing_other = null;

		if (config.behaviour === "analysis_locked" && this.leela_lock_node && this.leela_lock_node !== this.tree.node) {
			if (!this.leela_lock_node.parent) {
				analysing_other = "root";
			} else {
				analysing_other = "position after " + this.leela_lock_node.token(false, true);
			}
		}

		let loading_message = null;

		for (let loader of this.loaders) {
			if (loader.callback) {				// By our rules, can only exist if the load is still pending...
				if (performance.now() - loader.starttime > 100) {
					loading_message = loader.msg;
					break;
				}
			}
		}

		this.status_handler.draw_statusbox(
			this.tree.node,
			this.engine,
			analysing_other,
			loading_message,
			this.book ? true : false
		);
	},

	draw_infobox: function() {
		this.info_handler.draw_infobox(
			this.tree.node,
			this.mouse_point(),
			this.active_square,
			this.tree.node.board.active,
			this.hoverdraw_div,
			config.behaviour === "halt" || config.never_suppress_searchmoves,
			config.looker_api ? this.looker.lookup(config.looker_api, this.tree.node.board) : null);
	},

	draw_eval_bar: function() {

		// The bar shows the graph's value for the current node (White's POV, between 0 and 1).
		// White's share is drawn from the bottom, or from the top if the board is flipped.
		// With no value (e.g. the node hasn't been analysed) it shows the stylesheet's greyed-out stripes.

		if (!config.eval_bar) {
			return;
		}

		let y = this.tree.node.table.get_graph_y();
		let percent = Number.isFinite(y) ? (y * 100).toFixed(1) : null;
		let key = `${percent} ${config.flip}`;

		if (key === this.eval_bar_key) {
			return;
		}

		this.eval_bar_key = key;

		if (percent === null) {
			evalbar.style["background-image"] = "";				// Back to the stylesheet's stripes.
		} else {
			let direction = config.flip ? "bottom" : "top";
			evalbar.style["background-image"] = `linear-gradient(to ${direction}, #eeeeee ${percent}%, #333333 ${percent}%)`;
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Fundamental engine methods... not to be called directly, except by behave() and handle_search_params_change()...

	__halt: function() {
		this.engine.set_search_desired(null);
	},

	__go: function(node) {
		this.hide_fullbox();
		if (!node || node.destroyed || node.terminal_reason()) {
			this.engine.set_search_desired(null);
			return;
		}
		this.sync_play_strength();					// Fork: gives the engine the strength chosen in the box, or takes it back
		this.engine.set_search_desired(node, this.node_limit(), this.limit_is_time(), node.searchmoves);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Info receivers...

	receive_bestmove: function(s, relevant_node) {

		let ok;		// Could be used by 2 different parts of the switch (but not at time of writing...)

		switch (config.behaviour) {

		case "self_play":
		case "play_white":
		case "play_black":

			if (relevant_node !== this.tree.node) {
				LogBoth(`(ignored bestmove, relevant_node !== hub.tree.node, config.behaviour was "${config.behaviour}")`);
				this.set_behaviour("halt");
				break;
			}

			let tokens = s.split(" ").filter(z => z !== "");
			ok = this.move(tokens[1]);

			if (!ok) {
				LogBoth(`BAD BESTMOVE (${tokens[1]}) IN POSITION ${this.tree.node.board.fen(true)}`);
				this.set_special_message(`WARNING! Bad bestmove (${tokens[1]}) received!`, "yellow", 10000);
			} else {
				if (this.tree.node.terminal_reason()) {
					this.set_behaviour("halt");
				}
			}

			break;

		case "auto_analysis":
		case "back_analysis":

			if (relevant_node !== this.tree.node) {
				LogBoth(`(ignored bestmove, relevant_node !== hub.tree.node, config.behaviour was "${config.behaviour}")`);
				this.set_behaviour("halt");
			} else {
				this.continue_auto_analysis();
			}

			break;

		case "analysis_free":			// We hit the node limit.

			if (!config.allow_stopped_analysis) {
				this.set_behaviour("halt");
			}
			break;

		case "analysis_locked":

			// We hit the node limit. If the node we're looking at isn't the locked node, don't
			// change behaviour. (It will get changed when we enter the locked node.)

			if (this.tree.node === this.leela_lock_node) {
				this.set_behaviour("halt");
			}
			break;

		}
	},

	receive_misc: function(s) {

		if (s.startsWith("id name")) {

			// Note that we do need to set the leelaish flag on the engine here (rather than relying on the
			// autodetection in info.js) so that correct options can be sent.

			this.engine.leelaish = false;

			for (let name of config.leelaish_names) {
				if (s.includes(name)) {
					this.engine.leelaish = true;
					break;
				}
			}

			// Our defaults in engineconfig_io.newentry() are appropriate for Leelaish engines.
			// But if this is the first time we see an A/B engine, we must adjust them...

			if (!this.engine.leelaish && !engineconfig[this.engine.filepath].options["MultiPV"]) {
				// This likely indicates the engine is new to the config.
				engineconfig[this.engine.filepath].options["MultiPV"] = 3;				// Will get ack'd when engine_send_all_options() happens
				engineconfig[this.engine.filepath].search_nodes_special = 10000000;
				this.send_ack_node_limit(true);
			}

			// Pass unknown engines to the error handler to be displayed...

			if (!s.includes("Lc0") && !s.includes("Ceres") && !s.includes("Stockfish")) {
				this.info_handler.err_receive(s.slice("id name".length).trim());
			}

			return;
		}

		if (s.startsWith("uciok")) {

			// Until we receive uciok and readyok, set_behaviour() does nothing and set_search_desired() ignores calls, so "go" cannot have been sent.

			this.engine_send_all_options();
			this.engine.send("isready");
			return;
		}

		if (s.startsWith("readyok")) {

			// Until we receive uciok and readyok, set_behaviour() does nothing and set_search_desired() ignores calls, so "go" cannot have been sent.

			this.set_behaviour("halt");					// Likely redundant (should be "halt" anyway), but ensures the hub is in a sane state.
			this.engine.send_ucinewgame();				// Relies on the engine not running.
			if (this.play_box_showing()) {
				this.draw_play_box();					// Fork: what this engine offers is known now (Play > Play against an engine...)
			}
			return;
		}

		// Misc messages. Treat ones that aren't valid UCI as errors to be passed along...

		if (!s.startsWith("id") &&
			!s.startsWith("option") &&
			!s.startsWith("bestmove") &&				// These messages shouldn't reach this function
			!s.startsWith("info")						// These messages shouldn't reach this function
		) {
			this.info_handler.err_receive(s);
		}
	},

	err_receive: function(s) {

		// Some highlights... this is obviously super-fragile based on the precise strings Leela sends.

		if (s.startsWith("Found configuration file: ")) {
			this.info_handler.err_receive(HighlightString(s, "Found configuration file: ", "blue"));
			return;
		}

		if (s.startsWith("Loading Syzygy tablebases from ")) {
			this.info_handler.err_receive(HighlightString(s, "Loading Syzygy tablebases from ", "blue"));
			return;
		}

		if (s.startsWith("Loading weights file from: ")) {
			this.info_handler.err_receive(HighlightString(s, "Loading weights file from: ", "blue"));
			return;
		}

		if (s.startsWith("Found pb network file: ")) {
			this.info_handler.err_receive(HighlightString(s, "Found pb network file: ", "blue"));
			return;
		}

		this.info_handler.err_receive(s);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Node limits...

	node_limit: function() {

		// Given the current state of the config, what is the node limit?
		// Note that this value is used as a time limit instead, if engineconfig[this.engine.filepath].limit_by_time is set.
		// Fork: limit_is_time() says which of the two it is, as a game at a chosen strength has its own limit.

		if (this.play_strength_active()) {
			if (this.play_strength.kind === "maia") {
				return 1;								// A Maia network gives its move without any search.
			}
			if (typeof config.play_movetime === "number" && config.play_movetime >= 1) {
				return Math.floor(config.play_movetime);
			}
			return config_io.defaults.play_movetime;
		}

		let cfg_value;

		switch (config.behaviour) {

		case "play_white":
		case "play_black":
		case "self_play":
		case "auto_analysis":
		case "back_analysis":

			cfg_value = engineconfig[this.engine.filepath].search_nodes_special;
			break;

		default:

			cfg_value = engineconfig[this.engine.filepath].search_nodes;
			break;

		}

		// Should match the system in engine.js.

		if (typeof cfg_value === "number" && cfg_value >= 1) {
			return cfg_value;
		} else {
			return null;
		}
	},

	adjust_node_limit: function(direction, special_flag) {

		let cfg_value = special_flag ? engineconfig[this.engine.filepath].search_nodes_special : engineconfig[this.engine.filepath].search_nodes;

		if (direction > 0) {

			if (typeof cfg_value !== "number" || cfg_value <= 0) {				// Already unlimited
				this.set_node_limit_generic(null, special_flag);
				return;
			}

			for (let i = 0; i < limit_options.length; i++) {
				if (limit_options[i] > cfg_value) {
					this.set_node_limit_generic(limit_options[i], special_flag);
					return;
				}
			}

			this.set_node_limit_generic(null, special_flag);

		} else {

			if (typeof cfg_value !== "number" || cfg_value <= 0) {				// Unlimited; reduce to highest finite option
				this.set_node_limit_generic(limit_options[limit_options.length - 1], special_flag);
				return;
			}

			for (let i = limit_options.length - 1; i >= 0; i--) {
				if (limit_options[i] < cfg_value) {
					this.set_node_limit_generic(limit_options[i], special_flag);
					return;
				}
			}

			this.set_node_limit_generic(1, special_flag);
		}
	},

	set_node_limit: function(val) {
		this.set_node_limit_generic(val, false);
	},

	set_node_limit_special: function(val) {
		this.set_node_limit_generic(val, true);
	},

	set_node_limit_generic: function(val, special_flag) {

		if (typeof val !== "number" || val <= 0) {
			val = null;
		}

		let msg_start;
		let by_time = engineconfig[this.engine.filepath].limit_by_time;

		if (by_time) {
			msg_start = special_flag ? "Special time limit" : "Time limit";
		} else {
			msg_start = special_flag ? "Special node limit" : "Node limit";
		}

		if (val) {
			this.set_special_message(`${msg_start} now ${CommaNum(val)} ${by_time ? "ms" : ""}`, "blue");
		} else {
			this.set_special_message(`${msg_start} removed!`, "blue");
		}

		if (special_flag) {
			engineconfig[this.engine.filepath].search_nodes_special = val;
		} else {
			engineconfig[this.engine.filepath].search_nodes = val;
		}

		this.send_ack_node_limit(special_flag);

		this.handle_search_params_change();
	},

	send_ack_node_limit: function(special_flag) {

		let ack_type = special_flag ? "ack_special_node_limit" : "ack_node_limit";
		let val;

		if (special_flag) {
			val = engineconfig[this.engine.filepath].search_nodes_special;
		} else {
			val = engineconfig[this.engine.filepath].search_nodes;
		}

		if (val) {
			ipcRenderer.send(ack_type, CommaNum(val));
		} else {
			ipcRenderer.send(ack_type, "Unlimited");
		}
	},

	toggle_limit_by_time: function() {
		engineconfig[this.engine.filepath].limit_by_time = !engineconfig[this.engine.filepath].limit_by_time;
		this.send_ack_limit_by_time();
		this.handle_search_params_change();
	},

	send_ack_limit_by_time: function() {
		ipcRenderer.send("ack_limit_by_time", engineconfig[this.engine.filepath].limit_by_time);
	},

	limit_is_time: function() {

		// Fork: whether node_limit() is a time in ms rather than a number of nodes. A game at a chosen Elo is always played
		// by time, whatever Engine > Limit by time instead of nodes says: at any Elo, Stockfish searches all the nodes of its
		// play limit (10,000,000 for a new engine, 12 seconds a move when tried), and Arasan ignores a limit in nodes.
		// A Maia network needs a limit of one node.

		if (this.play_strength_active()) {
			return this.play_strength.kind === "elo";
		}

		return engineconfig[this.engine.filepath].limit_by_time;
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Fork: Play > Play against an engine...
	//
	// A box asks which engine, how strong, and the colour of the user, then starts a new game. The strength is either an
	// Elo, for an engine that announces UCI_LimitStrength and UCI_Elo, or the level of one of the Maia networks that come
	// with Nibbler-NG, for an engine of the Lc0 family. Any other engine plays at full strength, as in Play > Play this colour.
	//
	// The strength belongs to the game, never to the engine: it is kept in this.play_strength, not in engines.json, and it is
	// sent to the engine only for the searches of the game, when the engine plays its colour (see sync_play_strength()). Any
	// other search (analysis, self-play) first takes it back, so that an analysis never comes from a weakened engine. The
	// game ends when another one is opened (see position_changed()).

	play_box_offer: function() {

		// What the engine that runs can be asked for a game against it:
		//
		//		{kind: "noengine"}						there is no engine
		//		{kind: "wait"}							it has not answered yet (uciok, readyok)
		//		{kind: "elo", min, max}					it announces UCI_LimitStrength and UCI_Elo
		//		{kind: "maia", levels}					it is of the Lc0 family, and the Maia networks are there
		//		{kind: "none"}							nothing: it plays at full strength
		//		{kind: "none", too_old_for_maia: true}	the same, for an engine of the Lc0 family without ClearTree

		if (!this.engine.filepath) {
			return {kind: "noengine"};
		}

		if (!this.engine.ever_received_uciok || !this.engine.ever_received_readyok) {
			return {kind: "wait"};
		}

		if (this.engine.known("UCI_LimitStrength") && this.engine.known("UCI_Elo")) {

			let info = this.engine.known_options["uci_elo"];				// Such as "type spin default 1320 min 1320 max 3190"
			let min = / min (-?\d+)/.exec(info);
			let max = / max (-?\d+)/.exec(info);

			if (min && max && parseInt(min[1], 10) < parseInt(max[1], 10)) {
				return {kind: "elo", min: parseInt(min[1], 10), max: parseInt(max[1], 10)};
			}
		}

		// A Maia network is given to the engine as its WeightsFile, which must then go back to what it was. Lc0 keeps its
		// search tree when its network changes, so that each change needs ClearTree (see send_play_network()), which
		// Lc0 has from 0.31 and only announces with --show-hidden (see engine.setup()).

		if (this.engine.leelaish && this.engine_option_baseline("WeightsFile") !== undefined) {
			if (this.maia_levels().length > 0) {
				if (this.engine.known("ClearTree")) {
					return {kind: "maia", levels: this.maia_levels()};
				}
				return {kind: "none", too_old_for_maia: true};
			}
		}

		return {kind: "none"};
	},

	maia_levels: function() {

		// The levels of the Maia networks that come with Nibbler-NG, read from their names (maia-1100.pb.gz), in order.

		let levels = [];

		try {
			for (let filename of fs.readdirSync(bundled_maia_path)) {
				let m = /^maia-(\d+)\.pb\.gz$/.exec(filename);
				if (m) {
					levels.push(parseInt(m[1], 10));
				}
			}
		} catch (err) {
			// No such folder, so no levels.
		}

		levels.sort((a, b) => a - b);
		return levels;
	},

	play_box_maia_level: function(levels) {

		// The level that the box shows as chosen: the one clicked (0 for none, which is full strength), else the nearest
		// to the strength last played against.

		if (this.play_box_level === 0 || levels.includes(this.play_box_level)) {
			return this.play_box_level;
		}

		let best = levels[0];

		for (let n of levels) {
			if (Math.abs(n - config.play_elo) < Math.abs(best - config.play_elo)) {
				best = n;
			}
		}

		return best;
	},

	show_play_box: function() {							// Called by the menu.
		this.play_box_level = null;
		this.draw_play_box();
	},

	draw_play_box: function() {

		// The engine that runs, its strength, the colour of the user, then the other engines that Nibbler knows. A click on a
		// colour starts the game (see apply_play_box()). A click on another engine starts that engine, and the box is drawn
		// again when it has answered, since only then is its strength known (see receive_misc()).
		// Short lines: the box does not wrap text (white-space: pre) and hides what overflows.

		let offer = this.play_box_offer();

		// The other engines, as in show_fast_engine_chooser()...

		this.play_engine_choices = [];

		let filepaths = Object.keys(engineconfig);

		for (let o of bundled_engines.list()) {
			if (filepaths.includes(o.filepath) === false) {
				filepaths.push(o.filepath);
			}
		}

		let others = [];

		for (let filepath of filepaths) {

			if (filepath === "" || filepath === this.engine.filepath) {
				continue;
			}

			let dirname = SafeStringHTML(path.dirname(filepath));
			let basename = SafeStringHTML(path.basename(filepath));

			let name = bundled_engines.name(filepath);
			let nm = name ? `<span class="gray">, ${SafeStringHTML(name)}</span>` : "";

			others.push(`<div class="enginechooser" id="play_engine_chooser_${this.play_engine_choices.length}"><span class="gray">${dirname}</span>` +
						`<br>    ${basename}${nm}</div>`);

			this.play_engine_choices.push(filepath);				// After the above calc using length
		}

		// The box itself...

		let divs = [];

		divs.push(`<div class="infoline green">Play against an engine</div>`);

		if (offer.kind === "noengine") {

			divs.push(`<div class="infoline">No engine is running. ${others.length > 0 ? "Click one below, or use" : "Choose one with"} Engine > Choose engine...</div>`);

		} else {

			let dirname = SafeStringHTML(path.dirname(this.engine.filepath));
			let basename = SafeStringHTML(path.basename(this.engine.filepath));

			let name = bundled_engines.name(this.engine.filepath);
			let nm = name ? `<span class="gray">, ${SafeStringHTML(name)}</span>` : "";

			divs.push(`<div class="infoline">Engine:<br><span class="gray">${dirname}</span><br>    ${basename}${nm}</div>`);
		}

		if (offer.kind === "wait") {

			divs.push(`<div class="infoline yellow">Waiting for the engine...</div>`);

		} else if (offer.kind === "elo") {

			divs.push(`<div class="infoline">Its Elo, from ${offer.min} to ${offer.max}.<br>` +
					  `A rough guide, not a rating: each engine has its own scale.</div>`);
			divs.push(`<div class="infoline"><input id="play_elo_input" type="text" value=""></div>`);

		} else if (offer.kind === "maia") {

			let chosen = this.play_box_maia_level(offer.levels);

			let spans = offer.levels.concat([0]).map(n => {
				let text = n > 0 ? n.toString() : "full strength";
				if (n === chosen) {
					return `<span class="green">${text}</span>`;
				}
				return `<span id="play_level_chooser_${n}" class="blue">${text}</span>`;
			});

			divs.push(`<div class="infoline">Its level. A Maia network plays like Lichess players of about that rating, without searching.<br>` +
					  `The number is a label, not the rating of the network. In green, the level chosen.</div>`);
			divs.push(`<div class="infoline">${spans.join(" | ")}</div>`);

		} else if (offer.kind === "none") {

			let maia_note = offer.too_old_for_maia ? "<br>The Maia levels need Lc0 0.31 or later, and lc0 in the name of its file." : "";

			divs.push(`<div class="infoline">This engine has no Elo setting (UCI_LimitStrength, UCI_Elo): it plays at full strength.${maia_note}</div>`);

		}

		if (offer.kind === "wait" || offer.kind === "noengine") {
			divs.push(`<div class="infoline"><span id="play_cancel" class="red">Cancel</span></div>`);
		} else {
			divs.push(`<div class="infoline">You play: <span id="play_colour_w" class="blue">White</span> | ` +
					  `<span id="play_colour_b" class="blue">Black</span> | <span id="play_colour_r" class="blue">Random</span> | ` +
					  `<span id="play_cancel" class="red">Cancel</span></div>`);
		}

		divs.push(`<div id="play_box_message" class="infoline">&nbsp;</div>`);

		if (others.length > 0) {
			divs.push(`<div class="infoline green">${offer.kind === "noengine" ? "Click an engine to play against it:" : "Or click another engine to play against it:"}</div>`);
			divs = divs.concat(others);
		}

		fullbox_content.innerHTML = divs.join("");
		this.show_fullbox();

		let input = document.getElementById("play_elo_input");

		if (input) {
			let elo = typeof config.play_elo === "number" ? Math.round(config.play_elo) : config_io.defaults.play_elo;
			input.value = Math.min(offer.max, Math.max(offer.min, elo)).toString();
			input.addEventListener("keydown", (event) => {
				if (event.key === "Enter" && this.play_box_elo(offer) !== null) {		// The colour is still to choose.
					this.play_box_message("Now click White, Black or Random.", "yellow");
				}
			});
			input.focus();
			input.select();
		}
	},

	play_box_showing: function() {						// Whether the box on screen is this one: it alone has this Cancel.
		return fullbox.style.display === "block" && document.getElementById("play_cancel") !== null;
	},

	play_box_message: function(s, colour) {				// The colour is a class of nibbler.css: "red", "yellow"...
		let div = document.getElementById("play_box_message");
		if (div) {
			div.innerHTML = `<span class="${colour}">${SafeStringHTML(s)}</span>`;
		}
	},

	play_box_elo: function(offer) {

		// The Elo typed in the box, or null, with the reason shown in the box, if it is not a whole number that the
		// engine accepts.

		let input = document.getElementById("play_elo_input");
		let s = input ? input.value.trim() : "";
		let n = /^-?[0-9]+$/.test(s) ? parseInt(s, 10) : NaN;

		if (!Number.isSafeInteger(n) || n < offer.min || n > offer.max) {
			this.play_box_message(`Please enter a whole number from ${offer.min} to ${offer.max}.`, "red");
			return null;
		}

		return n;
	},

	play_box_switch_engine: function(filepath) {

		// A click on another engine in the box does what the engine chooser does, then the box comes back. An engine that
		// Nibbler has never started gets its node limit box first (see engine_start()): the box comes back after the answer
		// (see fullbox_click()).

		this.hide_fullbox();
		this.switch_engine(filepath);

		if (fullbox.style.display === "block") {
			this.play_box_return = true;
		} else {
			this.draw_play_box();
		}
	},

	apply_play_box: function(colour) {					// The colour of the user: "w", "b", or anything else for a random one.

		let offer = this.play_box_offer();
		let strength = null;

		if (offer.kind === "noengine" || offer.kind === "wait") {
			this.play_box_message("The engine is not ready.", "red");
			return;
		}

		if (offer.kind === "elo") {

			let n = this.play_box_elo(offer);

			if (n === null) {
				return;
			}

			strength = {filepath: this.engine.filepath, kind: "elo", value: n};

		} else if (offer.kind === "maia") {

			let level = this.play_box_maia_level(offer.levels);

			if (level > 0) {
				strength = {filepath: this.engine.filepath, kind: "maia", value: level};
			}
		}

		if (colour !== "w" && colour !== "b") {
			colour = Math.random() < 0.5 ? "w" : "b";
		}

		this.hide_fullbox();
		this.new_game();								// Which forgets the strength of the game before (see position_changed()).

		if (config.flip !== (colour === "b")) {
			this.toggle_flip();							// The user sits behind the pieces of the colour chosen.
		}

		if (strength) {
			config.play_elo = strength.value;			// Offered again next time.
		}

		this.play_strength = strength;
		this.set_behaviour(colour === "w" ? "play_black" : "play_white");
	},

	play_strength_active: function() {

		// Whether the search to come is a move of the game that the box started, at the strength chosen there: the engine of
		// that game, playing its colour. Not so for an analysis or a self-play, even in the middle of that game.

		return this.play_strength !== null &&
			   this.play_strength.filepath === this.engine.filepath &&
			   (config.behaviour === "play_white" || config.behaviour === "play_black");
	},

	play_strength_label: function() {					// For the status line: "Elo 1500", "Maia 1100", or "".

		if (!this.play_strength_active()) {
			return "";
		}

		return `${this.play_strength.kind === "maia" ? "Maia" : "Elo"} ${this.play_strength.value}`;
	},

	sync_play_strength: function() {

		// Called by __go() before every search: sends the engine the strength chosen in the box if the search is a move of
		// that game, and takes it back if it is anything else. this.play_strength_sent says what the engine was last sent, and
		// which engine it was, as one that has been restarted or replaced has its own settings again.
		// A setoption sent during a search waits in the queue of the engine, which sends it before the next "go".

		let want = this.play_strength_active() ? this.play_strength : null;
		let sent = this.play_strength_sent;

		if (sent && sent.engine !== this.engine) {
			sent = null;
		}

		if (want && sent && want.kind === sent.kind && this.play_strength_intact(sent)) {

			if (want.value !== sent.value) {				// Another game against the same engine: only the value changes.
				if (want.kind === "elo") {
					this.engine.setoption("UCI_Elo", want.value);
				} else {
					this.send_play_network(this.maia_filepath(want.value));
				}
			}

		} else {

			if (sent && (!want || want.kind !== sent.kind)) {
				if (sent.kind === "elo") {
					this.restore_engine_option("UCI_LimitStrength", false);
					this.restore_engine_option("UCI_Elo");
				} else {
					this.send_play_network(this.engine_option_baseline("WeightsFile"));
				}
			}

			if (want) {
				if (want.kind === "elo") {
					this.engine.setoption("UCI_LimitStrength", true);
					this.engine.setoption("UCI_Elo", want.value);
				} else {
					this.send_play_network(this.maia_filepath(want.value));
				}
			}
		}

		this.play_strength_sent = want ? {engine: this.engine, kind: want.kind, value: want.value} : null;
	},

	play_strength_synced: function() {

		// Whether the engine was last sent what the search to come needs: the strength of the game for one of its moves,
		// nothing for anything else (see behave()).

		let want = this.play_strength_active() ? this.play_strength : null;
		let sent = this.play_strength_sent;

		if (sent && sent.engine !== this.engine) {
			sent = null;
		}

		if (!want || !sent) {
			return want === sent;							// True if both are null.
		}

		return want.kind === sent.kind && want.value === sent.value;
	},

	play_strength_intact: function(sent) {

		// Whether the engine still has what the box gave it. Something else may have changed it since, such as Engine >
		// Weights > Lc0 WeightsFile... or a custom script: the strength of the game is then sent again as a whole.
		// Nothing can be told while options wait in the queue of the engine, which is taken as intact.

		if (this.engine.setoption_queue.length > 0) {
			return true;
		}

		let o = this.engine.sent_options;					// Keys in lowercase, values as strings.

		if (sent.kind === "elo") {
			return o["uci_limitstrength"] === "true" && o["uci_elo"] === sent.value.toString();
		}

		return o["weightsfile"] === this.maia_filepath(sent.value);
	},

	maia_filepath: function(level) {
		return path.join(bundled_maia_path, `maia-${level}.pb.gz`);
	},

	send_play_network: function(filepath) {

		// Gives Lc0 a network, then has it forget its search tree. Lc0 starts a new cache when its network changes, but it
		// keeps its tree, and a search of a position that is already in the tree answers from it: a Maia network asked for
		// one node would play the best move of the analysis made before, and an analysis would start from the choice of
		// the Maia network. ClearTree empties the tree at the next search.

		if (filepath === undefined) {
			return;
		}

		this.engine.setoption("WeightsFile", filepath);

		if (this.engine.known("ClearTree")) {
			this.engine.setoption("ClearTree", true);
		}
	},

	engine_option_baseline: function(name) {

		// The value that an option of the engine has when the box leaves it alone: the one that the user has set in
		// engines.json, else the default that the engine announced. Undefined if there is neither.

		let lower = name.toLowerCase();

		for (let [key, value] of Object.entries(engineconfig[this.engine.filepath].options)) {
			if (key.toLowerCase() === lower && value !== null && value !== undefined) {
				return value;
			}
		}

		let info = this.engine.known_options[lower];				// Such as "type string default <autodiscover>"

		if (typeof info !== "string") {
			return undefined;
		}

		let i = info.indexOf(" default ");

		if (i === -1) {
			return undefined;
		}

		let s = info.slice(i + " default ".length).trim();

		if (info.startsWith("type string") === false) {				// A string runs to the end of the line, any other value is one word.
			s = s.split(" ")[0];
		}

		return s;
	},

	restore_engine_option: function(name, fallback) {

		// Gives an option of the engine the value it had before the box changed it (see engine_option_baseline()).

		let value = this.engine_option_baseline(name);

		if (value === undefined) {
			value = fallback;
		}

		if (value !== undefined) {
			this.engine.setoption(name, value);
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Engine-related acks...

	send_ack_engine: function() {
		this.engine.send_ack_engine();
	},

	send_ack_setoption: function(name) {
		this.engine.send_ack_setoption(name);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Misc engine methods...

	soft_engine_reset: function() {
		this.set_behaviour("halt");					// Will cause "stop" to be sent.
		this.engine.send_ucinewgame();				// Must happen after "stop" is sent.
	},

	forget_analysis: function() {
		CleanTree(this.tree.root);
		this.tree.node.table.autopopulate(this.tree.node);
		this.set_behaviour("halt");					// Will cause "stop" to be sent.
		this.engine.send_ucinewgame();				// Must happen after "stop" is sent.
		this.engine.suppress_cycle_info = this.info_handler.engine_cycle;		// Ignore further info updates from this cycle.
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// UCI options...

	set_uci_option: function(name, val, save_to_cfg = false, blue_text = true) {

		// Note that all early returns from this function need to send an ack
		// of the prevailing value to fix checkmarks in the main process.

		if (!this.engine.ever_received_uciok) {									// Correct leelaish flag not yet known.
			alert(messages.too_soon_to_set_options);
			this.engine.send_ack_setoption(name);
			return;
		}

		if (this.engine.leelaish && name.toLowerCase() === "multipv") {
			this.set_special_message("MultiPV should be 500 for this engine", "blue");
			this.engine.send_ack_setoption(name);
			return;
		}

		if (!this.engine.known(name)) {
			this.set_special_message(`${name} not known by this engine`, "blue");
			this.engine.send_ack_setoption(name);
			return;
		}

		if (save_to_cfg) {
			if (val === null || val === undefined) {
				delete engineconfig[this.engine.filepath].options[name];
			} else {
				engineconfig[this.engine.filepath].options[name] = val;
			}
		}

		if (val === null || val === undefined) {
			val = "";
		}

		this.set_behaviour("halt");
		let sent = this.engine.setoption(name, val);							// Will ack the new value.
		if (blue_text) {
			this.set_special_message(sent, "blue");
		}
	},

	set_uci_option_permanent: function(name, val) {
		this.set_uci_option(name, val, true);
	},

	set_uci_option_permanent_and_cleartree: function(name, val) {
		this.set_uci_option(name, val, true);
		if (this.engine.leelaish) {
			this.set_uci_option("ClearTree", true, false, false);
		}
	},

	disable_syzygy: function() {
		delete engineconfig[this.engine.filepath].options["SyzygyPath"];
		this.restart_engine();		// Causes the correct ack to be sent.
	},

	auto_weights: function() {
		delete engineconfig[this.engine.filepath].options["EvalFile"];
		delete engineconfig[this.engine.filepath].options["WeightsFile"];
		this.restart_engine();		// Causes the correct acks to be sent.
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Engine startup...

	reload_engineconfig: function() {
		[load_err2, engineconfig] = engineconfig_io.load();
		if (load_err2) {
			alert(load_err2);
		}
		this.restart_engine();
	},

	switch_engine: function(filename) {
		this.set_behaviour("halt");
		if (this.engine_start(filename)) {
			config.path = filename;
		} else {
			alert(this.missing_files_text(filename) || "Failed to start this engine.");
			this.engine.send_ack_engine();
		}
	},

	restart_engine: function() {
		this.engine.warn_send_fail = false;			// Don't want "send failed" warnings from old engine any more.
		this.set_behaviour("halt");
		if (this.engine_start(config.path)) {
			// pass
		} else {
			alert(this.missing_files_text(config.path) || "Failed to restart the engine.");
			this.engine.send_ack_engine();
		}
	},

	start_bundled_engine: function() {

		// Fork: called at startup when no engine has been chosen yet (empty config.path). Starts the first engine that
		// came with Nibbler and can run here (see bundled_engines.js), and makes it the chosen engine, as switch_engine()
		// does. An engine that lacks a runtime is skipped, and the reason is shown after the start, since a successful
		// engine_start() clears the log. The node limit of each other engine that can run is then asked, one box per
		// engine, after the box of the engine started, so that they are ready when chosen (see show_next_node_limit_chooser()).

		let skipped = [];
		let tried = false;
		let started = false;

		for (let o of bundled_engines.list()) {
			if (bundled_engines.missing_files(o.filepath).length > 0) {
				skipped.push(o.filepath);
				continue;
			}
			if (started) {
				if (!engineconfig[o.filepath]) {
					this.node_limit_queue.push(o.filepath);
				}
				continue;
			}
			tried = true;
			if (this.engine_start(o.filepath, true)) {
				config.path = o.filepath;
				started = true;
			}
		}

		if (!tried) {
			this.engine_start(config.path, true);			// Nothing could be started: the usual "Engine not found" message.
		}

		for (let filepath of skipped) {
			this.err_receive(`<span class="blue">${SafeStringHTML(this.missing_files_text(filepath))}</span>`);
			this.err_receive("");
		}

		if (fullbox.style.display !== "block") {			// No box for the engine started, which already had its entry
			this.show_next_node_limit_chooser();
		}
	},

	missing_files_text: function(filepath) {

		// Fork: why an engine that came with Nibbler cannot start on this machine, or "" (see bundled_engines.js).

		let missing = bundled_engines.missing_files(filepath);

		if (missing.length === 0) {
			return "";
		}

		let name = bundled_engines.name(filepath) || path.basename(filepath);

		return `${name}: Windows does not have ${missing.join(", ")}. ${messages.bundled_engine_runtime}`;
	},

	engine_start: function(filepath, blue_fail) {

		if (!filepath || typeof filepath !== "string" || fs.existsSync(filepath) === false) {
			if (blue_fail && !load_err1 && !load_err2) {
				this.err_receive(`<span class="blue">${messages.engine_not_present}</span>`);
				this.err_receive("");
			}
			return false;
		}

		// Fork: an engine that came with Nibbler, but lacks a runtime on this machine, would die at once without a word.

		if (bundled_engines.missing_files(filepath).length > 0) {
			if (blue_fail && !load_err1 && !load_err2) {
				this.err_receive(`<span class="blue">${SafeStringHTML(this.missing_files_text(filepath))}</span>`);
				this.err_receive("");
			}
			return false;
		}

		let args = engineconfig[filepath] ? engineconfig[filepath].args : bundled_engines.newentry(filepath).args;

		let new_engine = NewEngine(this);
		let success = new_engine.setup(filepath, args, this);

		if (success === false) {
			if (blue_fail && !load_err1 && !load_err2) {
				this.err_receive(`<span class="blue">${messages.engine_failed_to_start}</span>`);
				this.err_receive("");
			}
			return false;
		}

		this.engine.shutdown();
		this.engine = new_engine;					// Don't reuse engine objects, not even the dummy object. There are sync issues due to fake "go"s.

		let new_entry = false;

		if (!engineconfig[this.engine.filepath]) {
			engineconfig[this.engine.filepath] = bundled_engines.newentry(this.engine.filepath);		// Fork: newentry(), plus the settings of an engine that came with Nibbler
			console.log(`Creating new entry in engineconfig for ${filepath}`);
			new_entry = true;
		}

		this.engine.send("uci");

		this.send_ack_node_limit(false);			// Ack the node limits that are set in engineconfig[this.engine.filepath]
		this.send_ack_node_limit(true);

		this.send_ack_limit_by_time();				// Also ack the limit_by_time boolean for that menu item.

		this.info_handler.reset_engine_info();
		this.info_handler.must_draw_infobox();		// To display the new stderr log that appears.

		if (new_entry) {
			this.show_node_limit_chooser();			// The new entry has a node limit of 1 (see engineconfig_io.newentry()). Offer to change it.
		}

		return true;
	},

	engine_send_all_options: function() {			// The engine should never have been given a "go" before this.

		// Options that are sent regardless of whether the engine seems to know about them...

		let forced_engine_options = this.engine.leelaish ? forced_lc0_options : forced_ab_options;
		for (let [key, value] of Object.entries(forced_engine_options)) {
			this.engine.setoption(key, value);
		}

		// Standard options... only sent if the engine has said it knows them...

		let standard_engine_options = this.engine.leelaish ? standard_lc0_options : standard_ab_options;
		for (let [key, value] of Object.entries(standard_engine_options)) {
			if (this.engine.known(key)) {
				this.engine.setoption(key, value);
			}
		}

		// Now send user-selected options. Thus, the user can override anything above.

		let options = engineconfig[this.engine.filepath].options;
		let keys = Object.keys(options);

		keys.sort((a, b) => {		// "It is recommended to set Hash after setting Threads."
			if (a.toLowerCase() === "hash" && b.toLowerCase() !== "hash") return 1;
			if (a.toLowerCase() !== "hash" && b.toLowerCase() === "hash") return -1;
			return 0;
		});

		for (let key of keys) {
			this.engine.setoption(key, options[key]);
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Tree manipulation methods...

	move: function(s) {							// It is safe to call this with illegal moves.

		if (typeof s !== "string") {
			console.log(`hub.move(${s}) - bad argument`);
			return false;
		}

		let board = this.tree.node.board;
		let source = Point(s.slice(0, 2));

		if (!source) {
			console.log(`hub.move(${s}) - invalid source`);
			return false;
		}

		// First deal with old-school castling in Standard Chess...

		s = board.c960_castling_converter(s);

		// If a promotion character is required and not present, show the promotion chooser and return
		// without committing to anything.

		if (s.length === 4) {
			if ((board.piece(source) === "P" && source.y === 1) || (board.piece(source) === "p" && source.y === 6)) {
				let illegal_reason = board.illegal(s + "q");
				if (illegal_reason) {
					console.log(`hub.move(${s}) - ${illegal_reason}`);
				} else {
					this.show_promotiontable(s);
				}
				return false;
			}
		}

		// The promised legality check...

		let illegal_reason = board.illegal(s);
		if (illegal_reason) {
			console.log(`hub.move(${s}) - ${illegal_reason}`);
			return false;
		}

		this.tree.make_move(s);
		this.position_changed();
		this.lichess_daily_judge();						// Fork: says whether a move of the puzzle of the day is right.
		return true;
	},

	random_move: function() {
		let legals = this.tree.node.board.movegen();
		if (legals.length > 0) {
			this.move(RandChoice(legals));
		}
	},

	play_info_index: function(n) {

		let line_starts = this.info_handler.info_clickers.filter(o => o.is_start);

		if (n < line_starts.length) {

			let move = line_starts[n].move;

			let table_move = this.tree.node.table.moveinfo[move];

			if (table_move && table_move.__touched) {		// Allow this to happen if the move is touched
				this.move(move);
			} else if (config.looker_api) {					// Allow this to happen if the move is in the selected API database
				let db_entry = this.looker.lookup(config.looker_api, this.tree.node.board);
				if (db_entry && db_entry.moves[move]) {
					this.move(move);
				}
			}
		}
	},

	// Note that the various tree.methods() return whether or not the current node changed.

	return_to_lock: function() {
		if (config.behaviour === "analysis_locked") {
			if (this.tree.set_node(this.leela_lock_node)) {		// Fool-proof against null / destroyed.
				this.position_changed(false, true);
			}
		}
	},

	prev: function() {
		if (this.tree.prev()) {
			this.position_changed(false, true);
		}
	},

	next: function() {
		if (this.tree.next()) {
			this.position_changed(false, true);
		}
	},

	goto_root: function() {
		if (this.tree.goto_root()) {
			this.position_changed(false, true);
		}
	},

	goto_end: function() {
		if (this.tree.goto_end()) {
			this.position_changed(false, true);
		}
	},

	previous_sibling: function() {
		if (this.tree.previous_sibling()) {
			this.position_changed(false, true);
		}
	},

	next_sibling: function() {
		if (this.tree.next_sibling()) {
			this.position_changed(false, true);
		}
	},

	return_to_main_line: function() {
		if (this.tree.return_to_main_line()) {
			this.position_changed(false, true);
		}
	},

	delete_node: function() {
		if (this.tree.delete_node()) {
			this.position_changed(false, true);
		}
	},

	promote_to_main_line: function() {
		this.tree.promote_to_main_line();
	},

	promote: function() {
		this.tree.promote();
	},

	delete_other_lines: function() {
		this.tree.delete_other_lines();
	},

	delete_children: function() {
		this.tree.delete_children();
	},

	delete_siblings: function() {
		this.tree.delete_siblings();
	},

	// ---------------------------------------------------------------------------------------------------------------------

	new_game: function() {
		this.load_fen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
	},

	new_960: function(n) {
		if (n === undefined) {
			n = RandInt(0, 960);
		}
		this.load_fen(c960_fen(n), true);
	},

	// ---------------------------------------------------------------------------------------------------------------------

	pgn_to_clipboard: function() {
		PGNToClipboard(this.tree.node);
	},

	save: function(filename) {
		SavePGN(filename, this.tree.node);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Loading PGN...

	open: function(filename) {

		if (filename === __dirname || filename === ".") {		// Can happen when extra args are passed to main process. Silently return.
			return;
		}
		if (fs.existsSync(filename) === false) {				// Can happen when extra args are passed to main process. Silently return.
			return;
		}
		if (!config.ignore_filesize_limits && FileExceedsGigabyte(filename, 2)) {
			alert(messages.file_too_big);
			return;
		}

		for (let loader of this.loaders) {
			if (loader.type === "pgn") {
				loader.shutdown();
			}
		}

		console.log(`Loading PGN: ${filename}`);

		let loader = NewFastPGNLoader(filename, (err, pgndata) => {
			if (!err) {
				pgndata.source = path.basename(filename);
				this.handle_loaded_pgndata(pgndata);
			} else {
				console.log(err);
			}
		});

		this.loaders.push(loader);
	},

	handle_loaded_pgndata: function(pgndata) {
		if (!pgndata || pgndata.count() === 0) {
			alert("No data found.");
			return;
		}
		if (pgndata.count() === 1) {
			let success = this.load_pgn_object(pgndata.getrecord(0));
			if (success) {
				this.pgndata = pgndata;
				this.pgn_choices_start = 0;
			}
		} else {
			this.pgndata = pgndata;
			this.pgn_choices_start = 0;
			this.show_pgn_chooser();
		}
	},

	load_pgn_object: function(o) {				// Returns true or false - whether this actually succeeded.

		let root_node;

		try {
			root_node = LoadPGNRecord(o);
		} catch (err) {
			alert(err);
			return false;
		}

		this.tree.replace_tree(root_node);
		this.position_changed(true, true);

		return true;
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Books...

	unload_book: function() {
		if (this.book) {			// Fork: say which book goes, as a load says which one comes (see load_polyglot_book()), and in the
									// status line too, since the log is hidden while the engine analyses. Aborting a load says nothing.
			let filename = config.book_type === "bundled" ? bundled_book_path : config.book_path;
			this.err_receive(`Unloaded ${config.book_type === "pgn" ? "PGN" : "Polyglot"} book: <span class="blue">${SafeStringHTML(filename)}</span>`);
			this.set_special_message("Book unloaded", "green");
		}
		this.book = null;
		config.book_path = "";
		config.book_type = "";
		for (let loader of this.loaders) {
			if (loader.type === "book") {
				loader.shutdown();
			}
		}
		this.send_ack_book();
	},

	load_polyglot_book: function(filename, bundled = false) {		// Fork: bundled, the book that comes with Nibbler-NG

		if (!config.ignore_filesize_limits && FileExceedsGigabyte(filename, 2)) {
			alert(messages.file_too_big);
			this.send_ack_book();
			return;
		}

		this.book = null;
		config.book_path = "";							// Only remembered again if this load succeeds.
		config.book_type = "";
		this.send_ack_book();

		for (let loader of this.loaders) {
			if (loader.type === "book") {
				loader.shutdown();
			}
		}

		console.log(`Loading Polyglot book: ${filename}`);

		let loader = NewPolyglotBookLoader(filename, (err, data) => {
			if (!err) {
				if (BookSortedTest(data)) {
					this.book = data;
					config.book_path = bundled ? "" : filename;			// Fork: the bundled book is found again by its type, not by its path
					config.book_type = bundled ? "bundled" : "polyglot";
					this.err_receive(`Loaded Polyglot book: <span class="blue">${SafeStringHTML(filename)}</span>`);
					this.explorer_objects_cache = null;
					this.send_ack_book();
					this.set_special_message(`Finished loading book (moves: ${Math.floor(data.length / 16)})`, "green");
					if (bundled) {
						this.save_config();								// Fork: written at once, like the answers of the first start
					}
				} else {
					alert(messages.bad_bin_book);
				}
			} else {
				console.log(err);
			}
		});

		this.loaders.push(loader);
	},

	toggle_bundled_book: function() {			// Fork: Play > Use the bundled book. A checkbox can be unticked, so a click while that
											// book is in use unloads it, as Unload book / abort load does, rather than loading it again.
		if (this.book && config.book_type === "bundled") {
			this.unload_book();
			return;
		}
		this.load_bundled_book();
	},

	load_bundled_book: function() {			// Fork: the book that comes with Nibbler-NG, for the menu, the box of the first start and the
											// reload at startup (see bundled_book_path).

		if (!fs.existsSync(bundled_book_path)) {
			alert(`Book file not found: ${bundled_book_path}`);
			this.send_ack_book();
			return;
		}

		this.load_polyglot_book(bundled_book_path, true);
	},

	load_pgn_book: function(filename) {

		if (!config.ignore_filesize_limits && FileExceedsGigabyte(filename, 0.02)) {
			alert(messages.pgn_book_too_big);
			this.send_ack_book();
			return;
		}

		this.book = null;
		config.book_path = "";							// Only remembered again if this load succeeds.
		config.book_type = "";
		this.send_ack_book();

		for (let loader of this.loaders) {
			if (loader.type === "book") {
				loader.shutdown();
			}
		}

		console.log(`Loading PGN book: ${filename}`);

		let loader = NewPGNBookLoader(filename, (err, data) => {
			if (!err) {
				this.book = data;
				config.book_path = filename;
				config.book_type = "pgn";
				this.err_receive(`Loaded PGN book: <span class="blue">${SafeStringHTML(filename)}</span>`);
				this.explorer_objects_cache = null;
				this.send_ack_book();
				this.set_special_message(`Finished loading book (moves: ${data.length})`, "green");
			} else {
				console.log(err);
			}
		});

		this.loaders.push(loader);
	},

	reload_book_at_startup: function() {

		// Called once from 99_start.js. If the option is set, reload the last book that was
		// successfully loaded. If that file has gone missing, forget it and say so (in red)
		// in the error log.

		if (!config.book_reload_at_startup) {
			return;
		}

		if (config.book_type === "bundled") {			// Fork: the book that comes with Nibbler-NG, wherever it is installed now
			if (fs.existsSync(bundled_book_path)) {
				this.load_bundled_book();
			} else {
				this.err_receive(`<span class="red">Book file not found, it will not be reloaded again: ${SafeStringHTML(bundled_book_path)}</span>`);
				config.book_type = "";
			}
			return;
		}

		if (typeof config.book_path !== "string" || config.book_path === "") {
			return;
		}

		if (!fs.existsSync(config.book_path)) {
			this.err_receive(`<span class="red">Book file not found, it will not be reloaded again: ${SafeStringHTML(config.book_path)}</span>`);
			config.book_path = "";
			config.book_type = "";
			return;
		}

		if (config.book_type === "polyglot") {
			this.load_polyglot_book(config.book_path);
		} else if (config.book_type === "pgn") {
			this.load_pgn_book(config.book_path);
		}
	},

	send_ack_book: function() {
		let msg = false;
		if (this.book) {
			msg = this.book instanceof Buffer ? "polyglot" : "pgn";
			if (config.book_type === "bundled") {			// Fork: Play > Use the bundled book is checked instead
				msg = "bundled";
			}
		}
		ipcRenderer.send("ack_book", msg);
	},

	set_book_reload_at_startup: function(val) {		// Fork: Play > Reload book at startup, set by the box of the bundled book
		config.book_reload_at_startup = val ? true : false;
		ipcRenderer.send("ack_book_reload_at_startup", config.book_reload_at_startup);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Loading from clipboard or fenbox...

	load_fen_or_pgn_from_string: function(s) {
		if (typeof s !== "string") return;
		s = s.trim();
		try {
			LoadFEN(s);			// Used as a test. Throws on any error.
			this.load_fen(s);
		} catch (err) {
			this.load_pgn_from_string(s);
		}
	},

	load_pgn_from_string: function(s, source = "From clipboard", show_dates = false, show_events = false) {

		if (typeof s !== "string") {
			return;
		}

		let buf = Buffer.from(s);
		console.log(`Loading PGN from string...`);

		for (let loader of this.loaders) {
			if (loader.type === "pgn") {
				loader.shutdown();
			}
		}

		let loader = NewFastPGNLoader(buf, (err, pgndata) => {
			if (!err) {
				pgndata.source = source;
				pgndata.show_dates = show_dates;			// The game list then shows when each game started (games from Lichess).
				pgndata.show_events = show_events;			// Fork: and the study and chapter, or the Event, instead of the players.
				this.handle_loaded_pgndata(pgndata);
			} else {
				console.log(err);
			}
		});

		this.loaders.push(loader);
	},

	load_fen: function(s, abnormal) {

		let board;

		try {

			board = LoadFEN(s);

			// If the FEN loader thought it looked like normal chess, we must
			// override it if the caller passed the abnormal flag. Note that
			// it is never permissible to go in the opposite direction... if
			// the loader thought it was abnormal, we never say it's normal.

			if (abnormal) {
				board.normalchess = false;
			}

		} catch (err) {
			alert(err);
			return;
		}

		this.tree.replace_tree(NewRoot(board));
		this.position_changed(true, true);
	},

	load_from_fenbox: function(s) {

		s = s.trim();

		if (s === this.tree.node.board.fen(true)) {
			return;
		}

		let abnormal = false;

		// Allow loading a Chess 960 position by giving its ID:

		if (s.length <= 3) {
			let n = parseInt(s, 10);
			if (Number.isNaN(n) === false && n < 960) {
				s = c960_fen(n);
				abnormal = true;
			}
		}

		// Allow loading a fruity start position by giving the pieces:

		if (s.length === 8) {
			let ok = true;
			for (let c of s) {
				if (["K", "k", "Q", "q", "R", "r", "B", "b", "N", "n"].includes(c) === false) {
					ok = false;
					break;
				}
			}
			if (ok) {
				s = `${s.toLowerCase()}/pppppppp/8/8/8/8/PPPPPPPP/${s.toUpperCase()} w KQkq - 0 1`;
				abnormal = true;
			}
		}

		this.load_fen(s, abnormal);
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Loading from Lichess...

	lichess_fetch: function(url, accept, send_token) {	// Returns a promise for the text of the response.

		// The API token is sent only by the requests that need it, so that a token which Lichess rejects can't break the others.
		// No User-Agent header here: lichess.org doesn't allow that header in a CORS preflight, and Chromium doesn't let a page
		// set it anyway. The default user agent of Electron already names Nibbler and its version.

		let headers = {"Accept": accept};

		if (send_token && config.lichess_token) {
			headers["Authorization"] = `Bearer ${config.lichess_token}`;
		}

		return fetch(url, {headers}).catch(err => {
			console.log(err);
			throw new Error("Could not reach Lichess.");
		}).then(response => {
			if (response.status === 401 && send_token) {
				throw new Error("Lichess rejected the API token.");
			}
			if (response.status === 403 && send_token) {					// Fork: lila answers {"error": "Missing scope: study:read"}
				return response.text().catch(() => "").then(body => {		// when the token lacks the permission that the route needs.
					if (body.includes("Missing scope")) {
						let err = new Error("The Lichess API token does not have the permission that this command needs.");
						err.missing_scope = true;								// See show_lichess_token_box().
						throw err;
					}
					throw new Error(`Lichess replied with HTTP status ${response.status}.`);
				});
			}
			if (response.status === 404) {
				throw new Error("Lichess says: not found.");
			}
			if (response.status === 429) {
				this.lichess_ban_time = performance.now();					// See lichess_refusal().
				throw new Error("Lichess says: too many requests. Please wait a minute.");
			}
			if (!response.ok) {												// ok means status in range 200-299
				throw new Error(`Lichess replied with HTTP status ${response.status}.`);
			}
			return response.text();
		});
	},

	lichess_refusal: function() {					// Why a Lichess command can't start now, or null if it can.

		// Lichess asks for one request at a time, and for a pause of a minute after it answers 429.

		if (this.lichess_busy) {
			return "Nibbler-NG is already waiting for Lichess. Please wait.";
		}

		if (this.lichess_ban_time !== null) {
			let seconds = Math.ceil((60000 - (performance.now() - this.lichess_ban_time)) / 1000);
			if (seconds > 0) {
				return `Lichess asked Nibbler-NG to slow down. Please wait ${seconds} second${seconds === 1 ? "" : "s"}.`;
			}
		}

		return null;
	},

	lichess_start: function(message) {				// Call when a Lichess command starts...
		this.lichess_busy = true;
		this.set_special_message(message, "blue", Infinity);		// Shown until lichess_end() clears it.
	},

	lichess_end: function() {						// ...and when it ends, whether it succeeded or not.
		this.lichess_busy = false;
		this.set_special_message("");				// An empty message is never shown, so this clears the one above.
	},

	load_lichess_game: function(id) {				// The id must have come from LichessGameID(), so it's known to be safe.

		let refusal = this.lichess_refusal();
		if (refusal) {
			alert(refusal);
			return;
		}

		this.lichess_start("Loading game from Lichess...");

		// JSON rather than PGN, because it says whether the game is still being played: Nibbler refuses such a game, since Lichess
		// forbids outside help during a game. A game imported on Lichess without a result looks the same, but its source is "import".

		let url = `https://lichess.org/game/export/${id}?pgnInJson=true&clocks=false&evals=false`;

		this.lichess_fetch(url, "application/json", false).then(text => {
			let game = this.lichess_parse(text, false)[0];
			if (LichessGameInProgress(game)) {
				throw new Error("This game is still being played. Nibbler-NG does not load Lichess games in progress.");
			}
			this.lichess_end();
			this.load_pgn_from_string(game.pgn, "Lichess", true);
		}).catch(err => {
			this.lichess_end();
			alert(err.message);
		});
	},

	lichess_parse: function(text, ndjson, is_valid = o => typeof o.pgn === "string") {

		// The objects of an answer of Lichess: JSON (one object) or ND-JSON (one object per line). By default they must be games.

		let ret = [];

		for (let s of (ndjson ? text.split("\n") : [text])) {
			if (s.trim() === "") {
				continue;
			}
			let o;
			try {
				o = JSON.parse(s);
			} catch (err) {
				o = null;
			}
			if (!o || typeof o !== "object" || !is_valid(o)) {
				throw new Error("Lichess sent a reply that Nibbler-NG cannot read.");
			}
			ret.push(o);
		}

		if (!ndjson && ret.length === 0) {
			throw new Error("Lichess sent a reply that Nibbler-NG cannot read.");
		}

		return ret;
	},

	load_lichess_game_from_string: function(s) {	// For the menu item. The string is the URL of a game, or just its ID.

		if (typeof s !== "string") {
			return;
		}

		let id = LichessGameID(s.trim());

		if (!id) {
			alert("The clipboard does not contain the URL or the ID of a Lichess game.");
			return;
		}

		this.load_lichess_game(id);
	},

	load_lichess_daily_puzzle: function() {			// Fork: for the menu item. The puzzle of the day, after the moves of its game.

		let refusal = this.lichess_refusal();
		if (refusal) {
			alert(refusal);
			return;
		}

		this.lichess_start("Loading the puzzle of the day from Lichess...");

		// A public route, so the token is not sent (lila serves it as anonymous). The game opens at the position of the puzzle,
		// after the move of the opponent, as on Lichess. Its solution is kept apart, for show_lichess_daily_solution(), so
		// that neither the move list nor the arrow keys give it away.

		this.lichess_fetch("https://lichess.org/api/puzzle/daily", "application/json", false).then(text => {

			let o = this.lichess_parse(text, false, o => o.game !== null && typeof o.game === "object" &&
				o.puzzle !== null && typeof o.puzzle === "object")[0];
			let made = this.lichess_daily_puzzle_pgn(o);

			if (!made) {
				throw new Error("Lichess sent a reply that Nibbler-NG cannot read.");
			}

			this.lichess_end();

			// Loaded at once, not by load_pgn_from_string(), whose loader answers too late to move the cursor. As there, a PGN
			// that is still loading is stopped, so that it can't replace this game.

			for (let loader of this.loaders) {
				if (loader.type === "pgn") {
					loader.shutdown();
				}
			}

			let pgndata = new_pgndata(Buffer.from(made.pgn), [0]);		// A list of one game, as for the other Lichess commands.
			pgndata.source = "Lichess";
			pgndata.show_dates = false;
			pgndata.show_events = true;

			if (this.load_pgn_object(pgndata.getrecord(0))) {
				this.pgndata = pgndata;
				this.pgn_choices_start = 0;
				let end = this.tree.root.get_end();				// The game ends at the position of the puzzle.
				this.lichess_daily_solution = {key: end.board.fen(false, true), moves: made.solution, node: end, over: false};
				this.looker.clear_queue();						// Nothing more is asked while solving: see lichess_daily_solving().
				if (this.tree.goto_end()) {
					this.position_changed(false, true);
				}
			}

		}).catch(err => {
			this.lichess_end();
			alert(err.message);
		});
	},

	show_lichess_daily_solution: function() {		// Fork: for the menu item. The solution kept by load_lichess_daily_puzzle().

		// It goes to the position of the puzzle (see lichess_daily_node()) and becomes the main line there: the moves already
		// played that belong to it are kept, the others stay as variations. The cursor goes back to the position of the puzzle,
		// so that the arrow keys play the solution from there. Nothing is asked of Lichess. The puzzle is then over, as when it
		// is solved (see lichess_daily_solving()).

		let solution = this.lichess_daily_solution;
		let node = this.lichess_daily_node();

		if (!node) {
			alert("Load the Lichess puzzle of the day first.");
			return;
		}

		solution.over = true;
		this.tree.set_node(node);
		this.tree.make_move_sequence(solution.moves);
		this.tree.promote_to_main_line();
		this.tree.set_node(node);
		this.position_changed(false, true);
	},

	lichess_daily_node: function() {				// Fork: the node of the position of the puzzle of the day in the open game, or undefined.

		// The node where the game loaded stops, while that game is open. Otherwise, as after a click in the games list or a saved
		// game opened again, the last node of the main line with that position (the game may have reached it before), else the
		// first one in the variations. The list of get_ordered_nodes() also holds the brackets of the variations, as strings.

		let solution = this.lichess_daily_solution;

		if (!solution) {
			return undefined;
		}
		if (!solution.node.destroyed && solution.node.get_root() === this.tree.root) {
			return solution.node;
		}

		let is_puzzle = n => typeof n !== "string" && n.board.fen(false, true) === solution.key;
		let main = this.tree.root.future_node_history().filter(is_puzzle);

		return main.length > 0 ? main[main.length - 1] : get_ordered_nodes(this.tree.root).find(is_puzzle);
	},

	lichess_daily_solving: function() {			// Fork: true while the puzzle of the day is open, neither solved nor given up.

		// Meanwhile, as on Lichess, the engine does not start (see set_behaviour()) and the online API is neither asked nor shown
		// (see NewHub()). Once the puzzle is over, solved or its solution shown, the engine is free and your moves are no longer
		// judged, as in the "view" mode of Lichess. Loading the puzzle again starts it over.

		let solution = this.lichess_daily_solution;
		return Boolean(solution && !solution.over && this.lichess_daily_node());
	},

	lichess_daily_judge: function() {				// Fork: called by move(). Judges the move just made, as Lichess does, if it is one of
													// yours in the puzzle of the day kept by load_lichess_daily_puzzle().

		// Only your moves are judged, those played from the position of the puzzle (see lichess_daily_node()) along its solution,
		// until the puzzle is over (see lichess_daily_solving()), and only while the engine does not play itself (Play this colour,
		// self play). A right move becomes the main line, then the reply of the solution is played. A wrong one is taken back and
		// stays in the tree. A move that gives checkmate always solves the puzzle. The delays check that the cursor has not moved
		// meanwhile, nor the engine started to play.

		let solution = this.lichess_daily_solution;
		let judging = () => ["halt", "analysis_free", "analysis_locked"].includes(config.behaviour);

		if (!solution || solution.over || !judging()) {
			return;
		}

		let node = this.tree.node;
		let near = false;							// First a quick test, as this runs after every move: the position nearby.

		for (let n = node.parent, i = 0; n && i < solution.moves.length; n = n.parent, i++) {
			if (n.board.fen(false, true) === solution.key) {
				near = true;
				break;
			}
		}

		if (!near) {
			return;
		}

		let puzzle = this.lichess_daily_node();
		let start = node;
		let line = [];								// The moves from the position of the puzzle to this one.

		while (start !== puzzle && start.parent && line.length < solution.moves.length) {
			line.unshift(start.move);
			start = start.parent;
		}

		if (start !== puzzle || line.length % 2 === 0) {
			return;									// Not from the position of the puzzle, or a move of the opponent.
		}

		let n = line.length - 1;					// Where this move is in the solution.

		for (let i = 0; i < n; i++) {
			if (line[i] !== solution.moves[i]) {
				return;								// Somewhere off the solution: nothing to judge.
			}
		}

		if (line[n] !== solution.moves[n] && !(node.board.no_moves() && node.board.king_in_check())) {
			this.set_special_message("Not the move, try again.", "red", 3000);
			setTimeout(() => {
				if (this.tree.node === node && judging() && this.tree.set_node(node.parent)) {
					this.position_changed(false, true);
				}
			}, 500);
			return;
		}

		this.tree.promote_to_main_line();

		if (n + 1 >= solution.moves.length || line[n] !== solution.moves[n]) {
			this.lichess_daily_solved(solution);
			return;
		}

		this.set_special_message("Correct, keep going.", "green", 3000);
		setTimeout(() => {
			if (this.tree.node === node && judging()) {
				this.tree.make_move(solution.moves[n + 1]);
				this.tree.promote_to_main_line();	// Another move may already have been played there.
				this.position_changed();
				if (n + 2 >= solution.moves.length) {
					this.lichess_daily_solved(solution);
				}
			}
		}, 500);
	},

	lichess_daily_solved: function(solution) {		// Fork: called by lichess_daily_judge() when the puzzle of the day is solved.
		solution.over = true;						// See lichess_daily_solving().
		this.set_special_message("Puzzle solved!", "green", 5000);
		this.looker.add_to_queue(this.tree.node.board);		// Held back until now.
	},

	lichess_type_label: function(type) {			// The label of a type of games of Load my Lichess games, as in the menu, or undefined.
		let labels = {all: "All", rated: "Rated", wins: "Wins", losses: "Losses", draws: "Draws", bookmarked: "Bookmarked", imported: "Imported",
			studies: "Studies", puzzles: "Puzzles"};
		return Object.prototype.hasOwnProperty.call(labels, type) ? labels[type] : undefined;
	},

	load_lichess_games: function(type) {			// For the submenu. Asks how many games; download_lichess_games() does the rest.

		if (!this.lichess_type_label(type)) {
			return;
		}

		if (!config.lichess_token) {
			alert("Please set a Lichess API token first (Display > Online API > Set Lichess API token).");
			return;
		}

		let refusal = this.lichess_refusal();
		if (refusal) {
			alert(refusal);
			return;
		}

		if (type === "studies") {						// Fork: Lichess exports all the studies at once, with no maximum.
			this.download_lichess_games(type, 0);
			return;
		}

		this.show_lichess_count_box(type);
	},

	show_lichess_count_box: function(type) {

		this.lichess_games_type = type;

		let lines = [];
		lines.push(`<div class="infoline">Load my Lichess games: <span class="green">${this.lichess_type_label(type)}</span></div>`);
		lines.push(`<div class="infoline">How many ${type === "puzzles" ? "puzzles" : "games"}?</div>`);
		lines.push(`<input id="lichess_count_input" type="text" value="100">`);
		lines.push(`<div class="infoline"><span id="lichess_count_load" class="blue">Load</span> | <span id="lichess_count_cancel" class="red">Cancel</span></div>`);
		lines.push(`<div id="lichess_count_error" class="infoline">&nbsp;</div>`);

		fullbox_content.innerHTML = lines.join("");
		this.show_fullbox();

		let input = document.getElementById("lichess_count_input");
		if (input) {
			input.addEventListener("keydown", (event) => {
				if (event.key === "Enter") {
					this.apply_lichess_count_box();
				}
			});
			input.focus();
			input.select();
		}
	},

	apply_lichess_count_box: function() {

		let type = this.lichess_games_type;
		let input = document.getElementById("lichess_count_input");

		if (!this.lichess_type_label(type) || !input) {
			return;
		}

		let s = input.value.trim();
		let n = /^[0-9]+$/.test(s) ? parseInt(s, 10) : NaN;

		if (!Number.isSafeInteger(n) || n < 1) {
			let errdiv = document.getElementById("lichess_count_error");
			if (errdiv) {
				errdiv.innerHTML = `<span class="red">Please enter a whole number of ${type === "puzzles" ? "puzzles" : "games"}, 1 or more.</span>`;
			}
			return;
		}

		this.hide_fullbox();
		this.download_lichess_games(type, n);
	},

	download_lichess_games: function(type, n) {		// The games of whoever owns the API token (which is how we learn the username).

		let refusal = this.lichess_refusal();
		if (refusal) {
			alert(refusal);
			return;
		}

		this.lichess_start(`Loading ${type === "studies" || type === "puzzles" ? type : "games"} from Lichess...`);

		let username = "";
		let user_id = "";

		this.lichess_fetch("https://lichess.org/api/account", "application/json", true).then(text => {

			let account;

			try {
				account = JSON.parse(text);
			} catch (err) {
				throw new Error("Lichess sent a reply that Nibbler-NG cannot read.");
			}

			if (account && typeof account === "object") {
				username = account.username;
			}

			if (typeof username !== "string" || username === "") {
				throw new Error("Lichess did not say who the API token belongs to.");
			}

			user_id = (typeof account.id === "string" && account.id !== "") ? account.id : username.toLowerCase();

			if (type === "imported") {													// Only as PGN, all of them, with no option.
				return this.lichess_fetch("https://lichess.org/api/games/export/imports", "application/x-chess-pgn", true);
			}

			if (type === "studies") {			// Fork: every chapter of every study of the user, private ones too (needs study:read).
				return this.lichess_fetch(`https://lichess.org/api/study/by/${encodeURIComponent(username)}/export.pgn?clocks=false&orientation=false`,
					"application/x-chess-pgn", true);
			}

			if (type === "puzzles") {			// Fork: the puzzles that the user played, most recent first (needs puzzle:read).
				return this.lichess_fetch(`https://lichess.org/api/puzzle/activity?max=${n}`, "application/x-ndjson", true);
			}

			let url;

			if (type === "bookmarked") {
				url = `https://lichess.org/api/games/export/bookmarks?max=${n}&opening=true&pgnInJson=true`;
			} else {
				url = `https://lichess.org/api/games/user/${encodeURIComponent(username)}?max=${n}&opening=true&pgnInJson=true`;
				url += "&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence,chess960";			// Not the other variants.
				// wonBy and lostBy are not in the API documentation of Lichess, so the result is checked again below.
				if (type === "rated") {
					url += "&rated=true";
				} else if (type === "wins") {
					url += `&wonBy=${encodeURIComponent(user_id)}`;
				} else if (type === "losses") {
					url += `&lostBy=${encodeURIComponent(user_id)}`;
				}
			}

			return this.lichess_fetch(url, "application/x-ndjson", true);

		}).then(text => {

			let pgns;

			if (type === "imported") {													// Most recently imported first.
				pgns = SplitPGNGames(text).filter(pgn => !LichessUnplayableVariant(PGNTagValue(pgn, "Variant"))).slice(0, n);
			} else if (type === "studies") {											// In the order of Lichess.
				pgns = SplitPGNGames(text).filter(pgn => !LichessUnplayableVariant(PGNTagValue(pgn, "Variant")));
			} else if (type === "puzzles") {											// Most recently played first.
				pgns = this.lichess_parse(text, true, o => o.puzzle !== null && typeof o.puzzle === "object")
					.map(o => this.lichess_puzzle_pgn(o)).filter(pgn => pgn !== null);
			} else {
				let wanted = {wins: "win", losses: "loss", draws: "draw"}[type];		// Lichess has no filter for draws.
				pgns = this.lichess_parse(text, true).filter(game => {
					if (LichessGameInProgress(game) || LichessUnplayableVariant(game.variant)) {
						return false;
					}
					return !wanted || LichessResultFor(game, user_id) === wanted;
				}).map(game => game.pgn);
			}

			this.lichess_end();
			this.load_pgn_from_string(pgns.map(s => s.trim()).join("\n\n\n"), `Lichess: ${username} (${this.lichess_type_label(type)})`, true,
				type === "studies" || type === "puzzles");

		}).catch(err => {
			this.lichess_end();
			if (err.missing_scope) {
				this.show_lichess_token_box(type);
			} else {
				alert(err.message);
			}
		});
	},

	show_lichess_token_box: function(missing_scope_type = null) {	// Fork: the editor of the token, with the page that creates one.

		// That page is opened with the description and the two permissions that only Studies and Puzzles need already filled in
		// (lila reads description and scopes[] there, OAuthToken.create); the user can untick them. Lichess can't add a permission
		// to an existing token: when one is missing, the user must create a new token, then delete the old one on Lichess.

		let url = "https://lichess.org/account/oauth/token/create?description=Nibbler-NG&scopes[]=study:read&scopes[]=puzzle:read";
		let text = "Create a token here (the ticked permissions are only needed for Studies and Puzzles)";

		if (missing_scope_type) {			// Several lines: the box does not wrap text (white-space: pre) and hides what overflows.
			let what = missing_scope_type === "puzzles" ? "your puzzles" : "your studies";
			text = `Your token does not allow Nibbler-NG to load ${what},\n` +
				`and Lichess can't add a permission to a token.\n` +
				`Create a new token here, paste it below and click Save,\n` +
				`then delete the old one on Lichess`;
		}

		this.show_config_item_editor("lichess_token", url, text);
	},

	lichess_puzzle_pgn: function(o) {			// Fork: an entry of the puzzle activity of Lichess, as the text of a PGN game, or null.

		// The position is the one that Lichess shows, after the move of the opponent, and the solution is the main line. Everything
		// that goes into the text is checked first: the moves must be legal, and the tags only get values that can't break a PGN.

		let p = o.puzzle;

		if (typeof p.id !== "string" || !/^[A-Za-z0-9]{1,16}$/.test(p.id) || typeof p.fen !== "string") {
			return null;
		}

		if (!Array.isArray(p.solution) || p.solution.length === 0) {
			return null;
		}

		let board;

		try {
			board = LoadFEN(p.fen);
		} catch (err) {
			return null;
		}

		let start_fen = board.fen(true);
		let moves = [];

		for (let s of p.solution) {
			if (typeof s !== "string") {
				return null;
			}
			s = board.c960_castling_converter(s);			// Lichess writes castling as e1g1, Nibbler as e1h1.
			if (board.illegal(s) !== "") {
				return null;
			}
			if (board.active === "w") {
				moves.push(`${board.fullmove}.`);
			} else if (moves.length === 0) {
				moves.push(`${board.fullmove}...`);
			}
			moves.push(board.nice_string(s));
			board = board.move(s);
		}

		let event = `Lichess puzzle ${p.id}`;
		if (Number.isSafeInteger(p.rating)) {
			event += ` (${p.rating})`;
		}
		if (o.win === true || o.win === false) {
			event += o.win ? ": solved" : ": failed";
		}

		let tags = [
			`[Event "${event}"]`,
			`[Site "https://lichess.org/training/${p.id}"]`,
		];

		let played = Number.isSafeInteger(o.date) ? new Date(o.date) : null;		// When the user played it, in milliseconds.

		if (played && !Number.isNaN(played.getTime())) {
			let two = (x) => x.toString().padStart(2, "0");
			let date = `${played.getUTCFullYear()}.${two(played.getUTCMonth() + 1)}.${two(played.getUTCDate())}`;
			tags.push(`[Date "${date}"]`);
			tags.push(`[UTCDate "${date}"]`);
			tags.push(`[UTCTime "${two(played.getUTCHours())}:${two(played.getUTCMinutes())}:${two(played.getUTCSeconds())}"]`);
		}

		tags.push(`[White "?"]`);
		tags.push(`[Black "?"]`);
		tags.push(`[Result "*"]`);
		tags.push(`[FEN "${start_fen}"]`);
		tags.push(`[SetUp "1"]`);

		return `${tags.join("\n")}\n\n${moves.join(" ")} *`;
	},

	lichess_daily_puzzle_pgn: function(o) {		// Fork: the puzzle of the day of Lichess as {pgn, solution}, or null. The game of pgn
												// ends at the position of the puzzle, and solution holds its moves, in the format of Nibbler.

		// The game comes as moves in SAN from the start, up to the move of the opponent that sets the puzzle. Each one is played
		// on a board, so that only legal moves go into the text, and the position reached must be the one of the puzzle (pieces,
		// side to move, castling rights). Otherwise the puzzle opens alone, at its position. The solution is checked from the
		// position where it will be played. Tags only get values that can't break a PGN.

		let p = o.puzzle;
		let g = o.game;

		if (typeof p.id !== "string" || !/^[A-Za-z0-9]{1,16}$/.test(p.id) || typeof p.fen !== "string" ||
			!Array.isArray(p.solution) || p.solution.length === 0) {
			return null;
		}

		let target;

		try {
			target = LoadFEN(p.fen);
		} catch (err) {
			return null;
		}

		let board = LoadFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
		let moves = [];

		for (let san of (typeof g.pgn === "string" ? g.pgn.split(" ") : [])) {
			if (san === "") {
				continue;
			}
			let [s, error] = board.parse_pgn(san);
			if (error) {
				moves = [];
				break;
			}
			if (board.active === "w") {
				moves.push(`${board.fullmove}.`);
			}
			moves.push(board.nice_string(s));
			board = board.move(s);
		}

		let key = (b) => b.fen(false, true).split(" ").slice(0, 3).join(" ");
		let alone = moves.length === 0 || key(board) !== key(target);

		if (alone) {
			board = target;
			moves = [];
		}

		let solution = [];

		for (let s of p.solution) {
			if (typeof s !== "string") {
				return null;
			}
			s = board.c960_castling_converter(s);			// Lichess writes castling as e1g1, Nibbler as e1h1.
			if (board.illegal(s) !== "") {
				return null;
			}
			solution.push(s);
			board = board.move(s);
		}

		let event = `Lichess puzzle of the day ${p.id}`;
		if (Number.isSafeInteger(p.rating)) {
			event += ` (${p.rating})`;
		}

		let tags = [
			`[Event "${event}"]`,
			`[Site "https://lichess.org/training/${p.id}"]`,
			`[Date "${DateString(new Date())}"]`,		// Lichess gives no date: the day it is loaded, as for a new game (NewRoot).
		];

		for (let colour of ["White", "Black"]) {
			let player = Array.isArray(g.players) ? g.players.find(x => x && x.color === colour.toLowerCase()) : undefined;
			let ok = player && typeof player.name === "string" && /^[A-Za-z0-9_-]{1,30}$/.test(player.name);
			tags.push(`[${colour} "${ok ? player.name : "?"}"]`);
		}

		tags.push(`[Result "*"]`);

		if (alone) {
			tags.push(`[FEN "${target.fen(true)}"]`);
			tags.push(`[SetUp "1"]`);
		}

		moves.push("*");

		return {pgn: `${tags.join("\n")}\n\n${moves.join(" ")}`, solution};
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Mouse and mouseclicks...

	set_active_square: function(new_point) {

		// We do this immediately so it's snappy and responsive, rather than waiting for the next draw cycle. But we don't
		// want to actually call draw() here since whatever called this may well end up triggering a draw anyway.

		let old_point = this.active_square;

		if (old_point) {
			let td = document.getElementById("underlay_" + old_point.s);
			td.style["background-color"] = "transparent";
			this.dirty_squares[old_point.x][old_point.y] = 0;		// Lame. This is the constant for EMPTY.
		}

		if (new_point) {
			let td = document.getElementById("underlay_" + new_point.s);
			td.style["background-color"] = config.active_square;
			this.dirty_squares[new_point.x][new_point.y] = 2;		// Lame. This is the constant for ACTIVE.
		}

		this.active_square = new_point ? new_point : null;
	},

	boardfriends_click: function(event) {

		let s = EventPathString(event, "overlay_");
		let p = Point(s);

		if (!p) {
			return;
		}

		this.hide_promotiontable();		// Just in case it's up.

		let ocm = this.info_handler.one_click_moves[p.x][p.y];
		let board = this.tree.node.board;

		if (!this.active_square && ocm && board.colour(p) !== board.active) {		// Note that we test colour difference
			this.set_active_square(null);											// to disallow castling moves from OCM
			this.move(ocm);															// since the dest is the rook (which
			return;																	// the user might want to click on.)
		}

		if (this.active_square) {
			let move = this.active_square.s + p.s;		// e.g. "e2e4" - note promotion char is handled by hub.move()
			this.set_active_square(null);
			let ok = this.move(move);
			if (!ok && config.click_spotlight) {		// No need to worry about spotlight arrows if the move actually happened
				this.draw_canvas_arrows();
			}
			return;
		}

		// So there is no active_square... create one?

		if (board.active === "w" && board.is_white(p)) {
			this.set_active_square(p);
			if (config.click_spotlight) {
				this.draw_canvas_arrows();
			}
		}
		if (board.active === "b" && board.is_black(p)) {
			this.set_active_square(p);
			if (config.click_spotlight) {
				this.draw_canvas_arrows();
			}
		}
	},

	infobox_click: function(event) {

		if (this.info_handler.clickers_are_valid_for_node(this.tree.node) === false) {
			return;
		}

		let n = EventPathN(event, "infobox_");
		let moves = this.info_handler.moves_from_click_n(n);

		if (!moves || moves.length === 0) {				// We do assume length > 0 below.
			this.maybe_searchmove_click(event);
			return;
		}

		// So it appears to be a real click in the infobox.........................................
		// I doubt moves can be an illegal sequence now but this check is not too expensive here...

		let illegal_reason = this.tree.node.board.sequence_illegal(moves);
		if (illegal_reason) {
			console.log("infobox_click(): " + illegal_reason);
			return;
		}

		switch (config.pv_click_event) {

		case 0:
			return;

		case 1:
			this.tree.make_move_sequence(moves);
			this.position_changed(false, true);
			return;

		case 2:
			this.tree.add_move_sequence(moves);
			return;
		}
	},

	maybe_searchmove_click: function(event) {

		let sm = EventPathString(event, "searchmove_");
		if (typeof sm !== "string" || (sm.length < 4 || sm.length > 5)) {
			return;
		}

		if (this.tree.node.searchmoves.includes(sm)) {
			this.tree.node.searchmoves = this.tree.node.searchmoves.filter(move => move !== sm);
		} else {
			this.tree.node.searchmoves.push(sm);
		}

		this.tree.node.searchmoves.sort();
		this.handle_search_params_change();
	},

	movelist_click: function(event) {
		if (this.tree.handle_click(event)) {
			this.position_changed(false, true);
		}
	},

	winrate_click: function(event) {

		let node = this.grapher.node_from_click(this.tree.node, event);

		if (!node) {
			return;
		}

		if (this.tree.set_node(node)) {
			this.position_changed(false, true);
		}
	},

	statusbox_click: function(event) {

		if (EventPathString(event, "gobutton")) {
			this.set_behaviour("analysis_free");
			return;
		}

		if (EventPathString(event, "haltbutton")) {
			this.set_behaviour("halt");
			return;
		}

		if (EventPathString(event, "lock_return")) {
			this.return_to_lock();
			return;
		}

		if (EventPathString(event, "loadabort")) {
			for (let loader of this.loaders) {
				loader.shutdown();
			}
			return;
		}
	},

	fullbox_click: function(event) {

		let n;

		// Config item editor...

		if (EventPathString(event, "config_item_save") !== null) {
			if (event.button !== 2) {
				this.apply_fullbox_config_item_edit();
			}
			return;
		}

		if (EventPathString(event, "config_item_cancel") !== null) {
			this.hide_fullbox();
			return;
		}

		if (EventPathString(event, "config_item_web_link") !== null) {
			ipcRenderer.send("web_link", this.fullbox_web_link);
			return;
		}

		// Lichess count box (Load my Lichess games)...

		if (EventPathString(event, "lichess_count_load") !== null) {
			if (event.button !== 2) {
				this.apply_lichess_count_box();
			}
			return;
		}

		if (EventPathString(event, "lichess_count_cancel") !== null) {
			this.hide_fullbox();
			return;
		}

		// PGN chooser...

		n = EventPathN(event, "pgn_chooser_");
		if (typeof n === "number") {
			if (this.pgndata && n >= 0 && n < this.pgndata.count()) {
				this.load_pgn_object(this.pgndata.getrecord(n));
			}
			return;
		}

		// PGN chooser, prev / next page buttons...

		n = EventPathN(event, "pgn_index_chooser_");
		if (typeof n !== "number") {
			n = EventPathN(event, "pgn_index_b_chooser_");
		}
		if (typeof n === "number") {
			this.pgn_choices_start = n;
			this.show_pgn_chooser();
			return;
		}

		// Engine chooser...

		n = EventPathN(event, "engine_chooser_");
		if (typeof n === "number") {
			let filepath = this.engine_choices[n];			// The array is remade every time the fast engine chooser is displayed
			if (filepath) {
				if (event.button === 2) {					// Right-click
					if (this.engine.filepath !== filepath) {
						delete engineconfig[filepath];
						this.show_fast_engine_chooser();
					}
				} else {									// Any other click
					this.hide_fullbox();					// Fork: first, so that the node limit box of a new engine stays open
					this.switch_engine(filepath);
				}
			}
			return;
		}

		// Node limit chooser (shown for a new engine)...

		n = EventPathN(event, "node_limit_chooser_");
		if (typeof n === "number") {
			if (event.button !== 2) {											// Right-click does nothing
				if (this.engine.filepath === this.node_limit_chooser_path) {	// The box is for the running engine
					this.set_node_limit(n);										// 0 (Unlimited) becomes null
				} else if (engineconfig[this.node_limit_chooser_path]) {		// Fork: an engine not running, such as one that came with Nibbler
					engineconfig[this.node_limit_chooser_path].search_nodes = n > 0 ? n : null;
				}
				let back_to_play_box = this.play_box_return;					// Fork: read before the box is hidden, which forgets it
				this.save_config();												// Fork: the answer is written at once, not only at quit,
				this.save_engineconfig();										// before the next box makes the entry of the next engine
				this.show_next_node_limit_chooser();							// Fork: the next box of the first start, if any, else hides this one
				if (back_to_play_box && fullbox.style.display !== "block") {
					this.draw_play_box();										// Fork: the engine was chosen in Play > Play against an engine...
				}
			}
			return;
		}

		// Fork: the box of Play > Play against an engine...

		let colour = EventPathString(event, "play_colour_");
		if (colour !== null) {
			if (event.button !== 2) {
				this.apply_play_box(colour);
			}
			return;
		}

		if (EventPathString(event, "play_cancel") !== null) {
			this.hide_fullbox();
			return;
		}

		n = EventPathN(event, "play_level_chooser_");
		if (typeof n === "number") {
			if (event.button !== 2) {
				this.play_box_level = n;
				this.draw_play_box();
			}
			return;
		}

		n = EventPathN(event, "play_engine_chooser_");
		if (typeof n === "number") {
			let filepath = this.play_engine_choices[n];					// The array is remade every time the box is drawn
			if (filepath && event.button !== 2) {
				this.play_box_switch_engine(filepath);
			}
			return;
		}

		// Fork: the box of the bundled book (first start)...

		if (EventPathString(event, "bundled_book_yes") !== null) {
			if (event.button !== 2) {
				this.hide_fullbox();
				this.set_book_reload_at_startup(true);
				this.load_bundled_book();
			}
			return;
		}

		if (EventPathString(event, "bundled_book_no") !== null) {
			if (event.button !== 2) {
				this.hide_fullbox();
			}
			return;
		}
	},

	promotiontable_click: function(event) {
		let s = EventPathString(event, "promotion_chooser_");
		this.hide_promotiontable();
		this.move(s);
	},

	handle_file_drop: function(event) {
		if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0] && get_path_for_file(event.dataTransfer.files[0])) {
			this.open(get_path_for_file(event.dataTransfer.files[0]));
			return;
		}
	},

	mouse_point: function() {
		let overlist = document.querySelectorAll(":hover");
		for (let item of overlist) {
			if (typeof item.id === "string" && item.id.startsWith("overlay_")) {
				return Point(item.id.slice(8));		// Possibly null
			}
		}
		return null;
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Settings (but NOT including UCI options)...

	toggle: function(option) {

		// Cases with their own handler...

		if (option === "flip") {
			this.toggle_flip();
			return;
		}

		// Normal cases...

		config[option] = !config[option];

		// Cases that have additional actions after...

		if (option === "eval_bar") {
			this.rebuild_sizes();					// Calls set_eval_bar(). The board moves sideways, so the promotion table and graph must follow.
		}
		if (option === "book_explorer") {
			config.lichess_explorer = false;
			this.explorer_objects_cache = null;
		}
		if (option === "lichess_explorer") {
			config.book_explorer = false;
			this.explorer_objects_cache = null;
		}
		if (option === "look_past_25") {
			if (config.look_past_25 && this.tree.node.board.fullmove > 25) {
				this.looker.add_to_queue(this.tree.node.board);
			}
		}
		if (option === "coordinates") {
			this.set_coordinates();
		}
		if (option === "searchmoves_buttons") {
			this.tree.node.searchmoves = [];		// This is reasonable regardless of which way the toggle went.
			this.handle_search_params_change();
		}

		this.info_handler.must_draw_infobox();
		this.draw();
	},

	set_coordinates: function() {					// Applies config.coordinates to the board.
		boardfriends.classList.toggle("coordinates", config.coordinates ? true : false);
	},

	toggle_flip: function() {						// config.flip should not be directly set, call this function instead.

		config.flip = !config.flip;

		for (let x = 0; x < 8; x++) {
			for (let y = 0; y < 4; y++) {

				let first = document.getElementById(`overlay_${S(x, y)}`);
				let second = document.getElementById(`overlay_${S(7 - x, 7 - y)}`);
				SwapElements(first, second);

				first = document.getElementById(`underlay_${S(x, y)}`);
				second = document.getElementById(`underlay_${S(7 - x, 7 - y)}`);
				SwapElements(first, second);
			}
		}

		this.draw();								// For the canvas stuff.
	},

	set_arrow_filter: function(type, value) {
		config.arrow_filter_type = type;
		config.arrow_filter_value = value;
		this.draw();
	},

	set_looker_api: function(value) {

		if (config.looker_api === value) {
			return;
		}

		config.looker_api = value;

		if (value && value.includes("lichess") && !config.lichess_token) {
			alert(messages.lichess_token_needed);
		}

		this.looker.clear_queue();

		if (value) {
			this.looker.add_to_queue(this.tree.node.board);
		}

		this.explorer_objects_cache = null;
	},

	invert_searchmoves: function() {

		if (!config.searchmoves_buttons || Array.isArray(this.tree.node.searchmoves) === false) {
			return;
		}

		// It's no disaster if the result is wrong somehow, because
		// searchmoves are validated before being sent to Leela.

		let moveset = Object.create(null);

		for (let move of Object.keys(this.tree.node.table.moveinfo)) {
			moveset[move] = true;
		}

		for (let move of this.tree.node.searchmoves) {
			delete moveset[move];
		}

		this.tree.node.searchmoves = Object.keys(moveset);
		this.tree.node.searchmoves.sort();
		this.handle_search_params_change();
	},

	clear_searchmoves: function() {
		this.tree.node.searchmoves = [];
		this.handle_search_params_change();
	},

	set_pgn_font_size: function(n) {
		movelist.style["font-size"] = n.toString() + "px";
		fenbox.style["font-size"] = n.toString() + "px";
		config.pgn_font_size = n;
		config.fen_font_size = n;
	},

	set_arrow_size: function(width, radius, fontsize) {
		config.arrow_width = width;
		config.arrowhead_radius = radius;
		config.board_font = `${fontsize}px Arial`;
	},

	set_info_font_size: function(n) {
		infobox.style["font-size"] = n.toString() + "px";
		statusbox.style["font-size"] = n.toString() + "px";
		fullbox.style["font-size"] = n.toString() + "px";
		config.info_font_size = n;
		this.rebuild_sizes();
	},

	set_graph_height: function(sz) {
		config.graph_height = sz;
		this.rebuild_sizes();
		this.grapher.draw(this.tree.node);
	},

	set_board_size: function(sz) {
		config.square_size = Math.floor(sz / 8);
		config.board_size = config.square_size * 8;
		this.rebuild_sizes();
	},

	set_eval_bar: function() {						// Applies config.eval_bar and the board size to the eval bar.
		evalbar.style.display = config.eval_bar ? "block" : "none";
		evalbar.style.width = `${Math.floor(config.square_size / 4)}px`;
	},

	change_piece_set: function(directory) {
		if (directory) {
			if (images.validate_folder(directory) === false) {
				alert(messages.invalid_pieces_directory);
				return;
			}
			images.load_from(directory);
		} else {
			directory = null;
			images.load_from(path.join(__dirname, "pieces"));
		}
		this.friendly_draws = New2DArray(8, 8, null);
		this.enemy_draws = New2DArray(8, 8, null);
		config["override_piece_directory"] = directory;
	},

	change_background: function(file, config_save = true) {
		if (file && fs.existsSync(file)) {
			let img = new Image();
			img.src = file;			// Automagically gets converted to "file:///C:/foo/bar/whatever.png"
			boardsquares.style["background-image"] = `url("${img.src}")`;
		} else {
			boardsquares.style["background-image"] = background(config.light_square, config.dark_square, config.square_size);
		}
		if (config_save) {
			config.override_board = file;
		}
	},

	rebuild_sizes: function() {

		// This assumes everything already exists.
		// Derived from the longer version in start.js, which it does not replace.

		boardfriends.width = canvas.width = boardsquares.width = config.board_size;
		boardfriends.height = canvas.height = boardsquares.height = config.board_size;

		rightgridder.style["height"] = `${canvas.height}px`;
		this.set_eval_bar();

		for (let y = 0; y < 8; y++) {
			for (let x = 0; x < 8; x++) {
				let td1 = document.getElementById("underlay_" + S(x, y));
				let td2 = document.getElementById("overlay_" + S(x, y));
				td1.width = td2.width = config.square_size;
				td1.height = td2.height = config.square_size;
			}
		}

		if (config.graph_height <= 0) {
			graph.style.display = "none";
		} else {
			graph.style.height = config.graph_height.toString() + "px";
			graph.style.display = "";
		}

		promotiontable.style.left = (boardsquares.offsetLeft + config.square_size * 2).toString() + "px";
		promotiontable.style.top = (boardsquares.offsetTop + config.square_size * 3.5).toString() + "px";
		promotiontable.style["background-color"] = config.active_square;

		this.grapher.invalidate();
		this.draw();
	},

	save_window_size: function() {
		let zoomfactor = parseFloat(querystring.parse(global.location.search.slice(1))["zoomfactor"]);
		config.width = Math.floor(window.innerWidth * zoomfactor);
		config.height = Math.floor(window.innerHeight * zoomfactor);
	},

	set_logfile: function(filename) {				// Arg can be null to stop logging.
		config.logfile = null;
		Log("Stopping log.");						// This will do nothing, but calling Log() forces it to close any open file.
		config.logfile = filename;
		this.send_ack_logfile();
	},

	set_language: function(s) {
		config.language = s;
		alert(translate.t("RESTART_REQUIRED", s));
	},

	send_ack_logfile: function() {
		ipcRenderer.send("ack_logfile", config.logfile);
	},

	save_config: function() {
		if (!load_err1) {							// If the config file was broken, never save to it, let the user fix it.
			config_io.save(config);
		}
	},

	save_engineconfig: function() {
		if (!load_err2) {							// If the config file was broken, never save to it, let the user fix it.
			engineconfig_io.save(engineconfig);
		}
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Misc...

	quit: function() {
		this.engine.shutdown();
		this.save_config();
		this.save_engineconfig();
		ipcRenderer.send("terminate");
	},

	set_special_message: function(s, css_class, duration) {
		this.status_handler.set_special_message(s, css_class, duration);
		this.draw_statusbox();
	},

	infobox_to_clipboard: function() {
		let s = infobox.innerText;
		s = ReplaceAll(s, `${config.focus_on_text} `, "");
		s = ReplaceAll(s, `${config.focus_off_text} `, "");
		clipboard_write(this.tree.node.board.fen(true) + "\n" + statusbox.innerText + "\n\n" + s);
	},

	send_title: function() {
		let title = "Nibbler-NG";
		let root = this.tree.root;
		if (root.tags && root.tags.White && root.tags.White !== "White" && root.tags.Black && root.tags.Black !== "Black") {
			title += `: ${root.tags.White} - ${root.tags.Black}`;
		}
		ipcRenderer.send("set_title", UnsafeStringHTML(title));		// Fix any &amp; and that sort of thing in the names.
	},

	generate_simple_book: function() {		// For https://github.com/rooklift/lc0_lichess
		let histories = this.tree.root.end_nodes().map(end => end.history_old_format());
		let text_lines = histories.map(h => "\t\"" + h.join(" ") + "\"");
		console.log("[\n" + text_lines.join(",\n") + "\n]");
	},

	run_script: function(filename) {

		const disallowed = ["position", "go", "stop", "ponderhit", "quit"];

		let buf;
		try {
			buf = fs.readFileSync(filename);
		} catch (err) {
			alert(err);
			return;
		}

		this.set_behaviour("halt");

		let s = buf.toString();
		let lines = s.split("\n").map(z => z.trim()).filter(z => z !== "");

		if (!config.allow_arbitrary_scripts) {
			for (let line of lines) {
				for (let d of disallowed) {
					if (line.startsWith(d)) {
						this.set_special_message(`${messages.invalid_script}`, "yellow");
						console.log(`Refused to run script: ${filename}`);
						return;
					}
				}
			}
		}

		console.log(`Running script: ${filename}`);

		for (let line of lines) {
			if (config.allow_arbitrary_scripts) {
				this.engine.send(line, true);			// Force mode, so setoptions don't get held back
			} else {
				this.engine.send(line);
			}
			console.log(line);
		}
		this.set_special_message(`${path.basename(filename)}: Sent ${lines.length} lines`, "blue");
	},

	fire_gc: function() {
		if (!global || !global.gc) {
			alert("Unable.");
		} else {
			global.gc();
		}
	},

	log_ram: function() {
		console.log(`RAM after ${Math.floor(performance.now() / 1000)} seconds:`);
		for (let foo of Object.entries(process.memoryUsage())) {
			let type = foo[0] + " ".repeat(12 - foo[0].length);
			let mb = foo[1] / (1024 * 1024);
			let mb_rounded = Math.floor(mb * 1000) / 1000;			// 3 d.p.
			console.log(type, "(MB)", mb_rounded);
		}
	},

	console: function(...args) {
		console.log(...args);
	},

	toggle_debug_css: function() {
		let ss = document.styleSheets[0];
		let i = 0;
		for (let rule of Object.values(ss.cssRules)) {
			if (rule.selectorText && rule.selectorText === "*") {
				ss.deleteRule(i);
				return;
			}
			i++;
		}
		ss.insertRule("* {outline: 1px dotted red;}");
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Fullbox (our full size info div)...

	show_pgn_chooser: function() {

		const interval = 100;

		if (!this.pgndata || this.pgndata.count() === 0) {
			fullbox_content.innerHTML = `<span class="green">No PGN loaded</span>`;
			this.show_fullbox();
			return;
		}

		let count = this.pgndata.count();

		if (this.pgn_choices_start >= count) {
			this.pgn_choices_start = Math.floor((count - 1) / interval) * interval;
		}
		if (this.pgn_choices_start < 0) {		// The most important thing, values < 0 will crash.
			this.pgn_choices_start = 0;
		}

		let lines = [];

		let max_ordinal_length = count.toString().length;

		let prevnextfoo = (count > interval) ?			// All these values get fixed on function entry if they're out-of-bounds. ids should be unique.
				`<span id="pgn_index_chooser_-99999999">Start </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start - 10000}"> <<<< </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start - 1000}"> <<< </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start - 100}"> << </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start + 100}"> >> </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start + 1000}"> >>> </span>|` +
				`<span id="pgn_index_chooser_${this.pgn_choices_start + 10000}"> >>>> </span>|` +
				`<span id="pgn_index_chooser_99999999"> End (${count}) </span>` +
				`&mdash; <span class="green">${SafeStringHTML(this.pgndata.source)}</span>`
			:
				`<span class="green">${SafeStringHTML(this.pgndata.source)}</span>`;

		lines.push(prevnextfoo);
		lines.push("<ul>");
		for (let n = this.pgn_choices_start; n < this.pgn_choices_start + interval; n++) {

			if (n < count) {

				let pad = n < 10 ? " " : "";

				let p = this.pgndata.getrecord(n);

				let s;

				let date = this.pgndata.show_dates ?												// Fixed width, so that the names stay aligned.
					`<span class="gray">${PGNStartString(p.tags).padEnd(16)}</span>  ` : "";

				if (this.pgndata.show_events) {			// Fork: studies and puzzles of Lichess. Tags are already HTML-escaped (PreParsePGN).
					let name = (p.tags.StudyName && p.tags.ChapterName) ? `${p.tags.StudyName}: ${p.tags.ChapterName}` : (p.tags.Event || "Unknown");
					s = `${pad}${n}. ${date}${name}`;
				} else if (p.tags.Result === "1-0") {
					s = `${pad}${n}. ${date}<span class="blue">${p.tags.White || "Unknown"}</span> - ${p.tags.Black || "Unknown"}`;
				} else if (p.tags.Result === "0-1") {
					s = `${pad}${n}. ${date}${p.tags.White || "Unknown"} - <span class="blue">${p.tags.Black || "Unknown"}</span>`;
				} else {
					s = `${pad}${n}. ${date}${p.tags.White || "Unknown"} - ${p.tags.Black || "Unknown"}`;
				}

				if (p.tags.Opening && p.tags.Opening !== "?") {
					s += `  <span class="gray">(${p.tags.Opening})</span>`;
				} else if (p.tags.Variant && p.tags.Variant.toLowerCase() !== "standard" && p.tags.Variant.toLowerCase() !== "from position") {
					s += `  <span class="gray">(${p.tags.Variant})</span>`;
				}

				lines.push(`<li class="pgnchooser" id="pgn_chooser_${n}">${s}</li>`);

			} else if (count > interval) {		// Pad the chooser with blank lines so the buttons at the bottom behave nicely. This is stupid though.

				lines.push(`<li><span class="darkgray">${n}.${n === count ? " [end]" : ""}</li>`);

			}
		}
		lines.push("</ul>");
		if (count > interval) {
			prevnextfoo = ReplaceAll(prevnextfoo, `span id="pgn_index_chooser_`, `span id="pgn_index_b_chooser_`);		// id should be unique per element.
			lines.push(prevnextfoo);
		}

		fullbox_content.innerHTML = lines.join("");
		this.show_fullbox();
	},

	show_sent_options: function() {

		let lines = [];

		lines.push(`<span class="yellow">${SafeStringHTML(this.engine.filepath) || "No engine loaded"}</span>`);
		lines.push("");

		for (let name of Object.keys(this.engine.sent_options)) {
			lines.push(`${SafeStringHTML(name)}<br>    <span class="green">${SafeStringHTML(this.engine.sent_options[name])}</span>`);
		}

		fullbox_content.innerHTML = lines.join("<br>");
		this.show_fullbox();
	},

	show_error_log: function() {
		fullbox_content.innerHTML = this.info_handler.error_log;
		this.show_fullbox();
	},

	parse_fullbox_config_item_value: function(item_name, raw) {

		raw = raw.trim();

		let defaults_has_item = Object.prototype.hasOwnProperty.call(config_io.defaults, item_name);
		let expected = defaults_has_item ? config_io.defaults[item_name] : config[item_name];

		if (Array.isArray(expected)) {
			try {
				let parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					return [parsed, null];
				}
				return [null, "Expected JSON array"];
			} catch (err) {
				return [null, "Expected JSON array"];
			}
		}

		if (typeof expected === "string") {
			return [raw, null];
		}

		if (typeof expected === "number") {
			let n = Number(raw);						// Note: Number("") === 0 for some reason.
			if (raw === "" || Number.isNaN(n)) {		// Therefore we check raw here.
				return [null, "Expected number"];
			}
			return [n, null];
		}

		if (typeof expected === "boolean") {
			let s = raw.toLowerCase();
			if (s === "true" || s === "1" || s === "yes" || s === "on") {
				return [true, null];
			}
			if (s === "false" || s === "0" || s === "no" || s === "off") {
				return [false, null];
			}
			return [null, `Expected boolean (true / false)`];
		}

		if (expected === null) {						// Null defaults are usually nullable strings.
			if (raw.toLowerCase() === "null") {
				return [null, null];
			}
			return [raw, null];
		}

		if (typeof expected === "object") {
			try {
				let parsed = JSON.parse(raw);
				if (parsed !== null && typeof parsed === "object" && Array.isArray(parsed) === false) {
					return [parsed, null];
				}
				return [null, "Expected JSON object"];
			} catch (err) {
				return [null, "Expected JSON object"];
			}
		}

		return [raw, null];
	},

	apply_fullbox_config_item_edit: function() {

		if (typeof this.fullbox_config_item !== "string") {
			return;
		}

		let textarea = document.getElementById("config_item_input");
		if (!textarea) {
			return;
		}

		let [value, err] = this.parse_fullbox_config_item_value(this.fullbox_config_item, textarea.value);

		if (err) {
			let errdiv = document.getElementById("config_item_error");
			if (errdiv) {
				errdiv.innerHTML = `<span class="red">${SafeStringHTML(err)}</span>`;
			}
			return;
		}

		config[this.fullbox_config_item] = value;
		this.info_handler.must_draw_infobox();
		this.draw();
		this.hide_fullbox();
	},

	show_config_item_editor: function(item_name, web_link = null, web_text = "See web") {

		if (typeof item_name !== "string" || item_name === "") {
			return;
		}

		if (!Object.prototype.hasOwnProperty.call(config, item_name)) {
			fullbox_content.innerHTML =
				`<span class="red">Unknown config item: ${SafeStringHTML(item_name)}</span><br><br>` +
				`<span id="config_item_cancel" class="blue">Cancel</span>`;
			this.show_fullbox();
			return;
		}

		this.fullbox_config_item = item_name;
		this.fullbox_web_link = web_link;

		let current = config[item_name];
		let expected = Object.prototype.hasOwnProperty.call(config_io.defaults, item_name) ? config_io.defaults[item_name] : current;

		let expected_type = Array.isArray(expected) ? "array" : (expected === null ? "string or null" : typeof expected);
		let current_text = SafeStringHTML(stringify(current));

		let initial_input;
		if (typeof current === "string") {
			initial_input = current;
		} else if (current !== null && typeof current === "object") {
			try {
				initial_input = JSON.stringify(current, null, "\t");
			} catch (err) {
				initial_input = stringify(current);
			}
		} else {
			initial_input = stringify(current);
		}

		let lines = [];
		lines.push(`<div class="infoline">Editing: <span class="green">config.${SafeStringHTML(item_name)}</span></div>`);
		lines.push(`<div class="infoline">Current: <span class="green">${current_text}</span></div>`);
		if (web_link) {
			lines.push(`<div>${SafeStringHTML(web_text)}:</div>`);
			lines.push(`<div class="infoline"><span id="config_item_web_link" class="blue">${SafeStringHTML(web_link)}</span></div>`);
		}
		lines.push(`<textarea id="config_item_input" placeholder="Set the value here, then click 'Save'" rows="6"></textarea>`);
		lines.push(`<div class="infoline"><span id="config_item_save" class="blue">Save</span> | <span id="config_item_cancel" class="red">Cancel</span></div>`);
		lines.push(`<div id="config_item_error" class="infoline">&nbsp;</div>`);

		fullbox_content.innerHTML = lines.join("");
		this.show_fullbox();

		let textarea = document.getElementById("config_item_input");
		if (textarea) {
			textarea.value = initial_input;
			textarea.focus();
			textarea.select();
		}
	},

	show_fast_engine_chooser: function() {

		this.engine_choices = [];

		let divs = [];

		// Fork: the engines that came with Nibbler are listed even before their first use, which creates their entry.

		let filepaths = Object.keys(engineconfig);

		for (let o of bundled_engines.list()) {
			if (filepaths.includes(o.filepath) === false) {
				filepaths.push(o.filepath);
			}
		}

		for (let filepath of filepaths) {

			if (filepath === "") {
				continue;
			}

			let ac = (this.engine.filepath === filepath) ? ` <span class="blue">(active)</span>` : "";

			let dirname = SafeStringHTML(path.dirname(filepath));
			let basename = SafeStringHTML(path.basename(filepath));

			let name = bundled_engines.name(filepath);
			let nm = name ? `<span class="gray">, ${SafeStringHTML(name)}</span>` : "";

			divs.push(`<div class="enginechooser" id="engine_chooser_${this.engine_choices.length}"><span class="gray">${dirname}</span>` +
					  `<br>    ${basename}${nm}${ac}</div>`);

			this.engine_choices.push(filepath);					// After the above calc using length
		}

		if (divs.length === 0) {
			divs.push(`<div>No engines known yet.</div>`);
		} else {
			divs.unshift(`<div class="infoline green">Click to load.<br>Right-click to remove from ${engineconfig_io.filename}.</div>`);
		}

		fullbox_content.innerHTML = divs.join("");
		this.show_fullbox();
	},

	show_node_limit_chooser: function(filepath) {

		// Shown by engine_start() when it has just made a new entry in engineconfig, which has a node limit of 1, and
		// (fork) by show_next_node_limit_chooser(), with the path of an engine that came with Nibbler, not running yet.
		// Closing the box without a click (Escape, or a search starting) just leaves that limit as it is.

		this.node_limit_chooser_path = filepath || this.engine.filepath;

		let dirname = SafeStringHTML(path.dirname(this.node_limit_chooser_path));
		let basename = SafeStringHTML(path.basename(this.node_limit_chooser_path));

		let name = bundled_engines.name(this.node_limit_chooser_path);		// Fork: the name of an engine that came with Nibbler
		let nm = name ? `<span class="gray">, ${SafeStringHTML(name)}</span>` : "";

		let divs = [];

		divs.push(`<div class="infoline green">Node limit for this new engine:<br><span class="gray">${dirname}</span>` +
				  `<br>    ${basename}${nm}</div>`);

		divs.push(`<div class="infoline">Click a value. Unlimited means that a search never stops by itself.<br>` +
				  `Closing this box (Escape) keeps 1, so that a search stops at once.<br>` +
				  `You can change it at any time in Engine > Limit - normal.</div>`);

		for (let n of [1, 1000, 10000, 100000, 1000000, 10000000, 0]) {			// 0 is Unlimited
			divs.push(`<div class="enginechooser" id="node_limit_chooser_${n}">${n > 0 ? CommaNum(n) : "Unlimited"}</div>`);
		}

		fullbox_content.innerHTML = divs.join("");
		this.show_fullbox();
	},

	show_next_node_limit_chooser: function() {

		// Fork: on the first start, the node limit of the engines that came with Nibbler and are not running is asked in
		// turn, one box per engine (see start_bundled_engine()). A click in a box shows the next one; closing a box
		// without a click ends the sequence (see hide_fullbox()). The entry is made when its box shows, as engine_start()
		// does for a new engine, so that closing the box keeps 1, as the box says. The box of the bundled book comes last.

		while (this.node_limit_queue.length > 0) {
			let filepath = this.node_limit_queue.shift();
			if (!engineconfig[filepath]) {
				engineconfig[filepath] = bundled_engines.newentry(filepath);
				console.log(`Creating new entry in engineconfig for ${filepath}`);
				this.show_node_limit_chooser(filepath);
				return;
			}
		}

		if (this.bundled_book_question) {
			this.show_bundled_book_box();
			return;
		}

		this.hide_fullbox();
	},

	show_bundled_book_box: function() {

		// Fork: the last box of the first start, after the node limit boxes, if any (see show_next_node_limit_chooser() and
		// 99_start.js): whether to use the opening book that comes with Nibbler-NG. Yes loads it and checks Play > Reload book
		// at startup. No, or closing the box (Escape), leaves Nibbler-NG without a book. Play > Use the bundled book loads it
		// at any time. Short lines: the box does not wrap text (white-space: pre) and hides what overflows.

		this.bundled_book_question = false;

		let divs = [];

		divs.push(`<div class="infoline green">Opening book</div>`);

		divs.push(`<div class="infoline">Nibbler-NG comes with the opening book of GNU Chess, in the public domain.<br>` +
				  `When the engine plays (Play > Play this colour, Play > Start self-play), it plays the moves<br>` +
				  `of the book first, up to Play > Book depth limit. Display > Book frequency arrows shows them.</div>`);

		divs.push(`<div class="infoline">Use it? It will then be loaded at each start (Play > Reload book at startup).<br>` +
				  `You can change this at any time in the Play menu.</div>`);

		divs.push(`<div class="enginechooser" id="bundled_book_yes">Use this book</div>`);
		divs.push(`<div class="enginechooser" id="bundled_book_no">No book</div>`);

		fullbox_content.innerHTML = divs.join("");
		this.show_fullbox();
	},

	// ---------------------------------------------------------------------------------------------------------------------
	// Showing and hiding things...

	show_promotiontable: function(partial_move) {

		let pieces = this.tree.node.board.active === "w" ? ["Q", "R", "B", "N"] : ["q", "r", "b", "n"];

		for (let piece of pieces) {
			let td = document.getElementsByClassName("promotion_" + piece.toLowerCase())[0];		// Our 4 TDs each have a unique class.
			td.id = "promotion_chooser_" + partial_move + piece.toLowerCase();						// We store the actual move in the id.
			td.width = config.square_size;
			td.height = config.square_size;
			td.style["background-image"] = images[piece].string_for_bg_style;
		}

		promotiontable.style.display = "block";
	},

	hide_promotiontable: function() {
		promotiontable.style.display = "none";
	},

	show_fullbox: function() {
		this.set_behaviour("halt");
		this.hide_promotiontable();
		this.play_box_return = false;			// Fork: set again by play_box_switch_engine(), for the box it has just opened
		fullbox.style.display = "block";
	},

	hide_fullbox: function() {
		this.fullbox_config_item = null;
		this.fullbox_web_link = null;
		this.node_limit_queue = [];				// Fork: closing a box ends the node limit boxes of the first start
		this.bundled_book_question = false;		// Fork: and the box of the bundled book that follows them
		this.lichess_games_type = null;
		this.play_box_return = false;			// Fork: the box of Play > Play against an engine... does not come back
		fullbox.style.display = "none";
	},

	escape: function() {					// Set things into a clean state.
		this.hide_fullbox();
		this.hide_promotiontable();
		if (this.active_square) {
			this.set_active_square(null);
			if (config.click_spotlight) {
				this.draw_canvas_arrows();
			}
		}
	},
};
