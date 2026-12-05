[![License: GPL v3](https://img.shields.io/badge/license-GPL_v3-blue.svg?style=plastic)](https://www.gnu.org/licenses/gpl-3.0.html)
![Hack The Planet](https://img.shields.io/badge/hack-the--planet-black?style=plastic&logo=Debian&logoColor=white)
![Built With Love](https://img.shields.io/badge/built%20with-%E2%9D%A4%20by%20DeuZa-red?style=plastic)

![GitHub release](https://img.shields.io/github/v/release/deuza/nibbler?label=release&style=plastic)
![Electron](https://img.shields.io/badge/Electron-45.6.1-47848F?style=plastic&logo=electron&logoColor=white)
[![Lichess](https://img.shields.io/badge/Lichess-API-000000?style=plastic&logo=lichess&logoColor=white)](https://lichess.org)
[![Fork of rooklift/nibbler](https://img.shields.io/badge/fork%20of-rooklift%2Fnibbler-informational?style=plastic&logo=data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEVmbWypq54cDhHSypzc3t8YHmCIfWL///8LGSEfKzM/UVxIUVZLVFmZlnuqqqrEroAmMjgAAAAiLTIaJy5KVFg5Rk311Zj36LFmeYZNWmMmMTcmMjcxNjZWZ3L+87gAVVUlMjcxPEJCSk0lMTgQHSWMh27Du5Tp2qYmKSslMjhpaVpudnWFjI+MlJiiqa0dHR0bNzcAf38iLjRecoD//cQjLjQkLjVVVVV6h5CPm6OZoKXQzKHly5IzADMkLjFdYljbkCZkAAAAQHRSTlP//yL+/hj/AWyR/2qR/wP//QD+/v7+///+/piuCP//A3P+/jT+////DEX//vz+/wgJAqz//0h0A/3/////BTH/G7C0dQAAAgVJREFUeNp1k+l24jAMhc3SdvaRJS/ZIYEQSIC20FKgdPr+bzWKk0CZOb1/kuP7xbmSbCEvihbjIAyD8SL6sCiax0jKSQBnBRO3dAFGchLClcIb+XIBHuX42gYi+iLvOmAkg2bxbEPsefFX+asBIucj5Tk0CKlj5fv74w+2GBi1+98am4Mj9VoTP9T6O+cQj3LSfGWNSUoCHdOqin3QnvaX/bsbMZJNfhTG3CKyES+/eUrHnoZVKF9EswHge17Y/B0B/dWRI3JIwKXuc4ZmA5o9WftUEKLerx2gAVbpRoqorSxPrE16U/6J6sV+HPspqSXBXCxaoKyBnAHU3lprnRKsU4RnMW5LN7VsSQje9tDbe5VYDcUUdqIZEWa/TWHMTDEQi9g7HJYV6mFFgWiHhPSa2AI4JJH2laYpcauG6Uacp1hwiIwBxMxXCrhgxiFsfwGoLUs5QDmAxUzQhgTKjBkUNUColPJTdILxuUxlTidT1gBcAOAyu0aVtihsNW0BpVtgfm51Vbf6578At7od1qXVlHJGXzcZn2U7bsxOrpWuUZ7Ybre69jfyvj0wdRG1xJRb7cQAwB/50Bw5UgOb2CSxryVlvlPGk9rJh6g5tKgGM6ca0E5ZCgH7b92xp07Yif37efT/xcHuZef8z68e56v9Ty5vuOBo0duH2319/eey3r7vFv8Cveday7Q0r+QAAAAASUVORK5CYII=)](https://github.com/rooklift/nibbler)
[![GitHub last commit](https://img.shields.io/github/last-commit/deuza/nibbler?style=plastic)](https://github.com/deuza/nibbler/commits/main)
![GitHub commit activity](https://img.shields.io/github/commit-activity/t/deuza/nibbler?style=plastic)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/deuza/nibbler?style=plastic)

# Nibbler, deuza's fork

**English** | [Français](README.fr.md)

Nibbler is a real-time analysis GUI for chess engines. It runs [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) in the background and constantly shows what the engine thinks of the current position, and it also works with traditional engines such as [Stockfish](https://stockfishchess.org/). You can load and analyse games, make the engine look at chosen moves, play against it, and let it play against itself.

This repository is a maintained fork of [rooklift/nibbler](https://github.com/rooklift/nibbler), released under the same GPL-3.0 licence. It has its own version numbers, its own releases and its own documentation, which you are reading. It keeps the same menus, keyboard shortcuts and settings files as the official Nibbler, plus:

* a **current Electron**: 45.6.1, where the official builds still ship Electron 9.4.4, out of support since March 2021;
* an **evaluation bar** next to the board;
* **board coordinates**;
* **evaluations that survive saving and reopening a PGN** (`[%eval]`);
* the **opening book reloaded at startup**;
* **games loaded from Lichess**: your latest games, all of them or only the rated games, wins, losses, draws, bookmarked or imported games, as many as you ask (with your Lichess API token), or a single game from its URL or its ID;
* two **fixes to the PGN export**;
* **engines included**: Lc0 and Stockfish in the Windows archive, Stockfish in the Linux archive, so that Nibbler can analyse from the first start; on macOS, the Lc0 and Stockfish of Homebrew, if they are installed;
* two **safe defaults**: a new engine no longer starts an endless search, and a new installation starts without hardware acceleration for the interface;
* **releases you can verify**: archives built in a reproducible way, with checksums signed by the maintainer's OpenPGP key.

**Every new feature is optional and off by default.** Out of the box, this fork looks and behaves like the official Nibbler, except for two safe defaults, the engines it comes with and two additional entries in the File menu, all described below: you switch on what you want from the menus, and nothing else changes.

![Stockfish analysing the Opera Game, with the evaluation bar and the coordinates switched on](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analysing the Opera Game (Morphy, Paris 1858) after 9...b5, with the evaluation bar and the coordinates switched on. The graph was filled from the `[%eval]` comments of the PGN file.*

## Installation

The archives are attached to each release, in the [Releases](https://github.com/deuza/nibbler/releases) section of this repository. For version 3.2.0:

* **Windows**: `nibbler-3.2.0-windows.zip`. Extract it anywhere and run `nibbler.exe`.
* **Linux**: `nibbler-3.2.0-linux.tar.gz`. Extract it with `tar -xzf nibbler-3.2.0-linux.tar.gz` and run `nibbler-3.2.0-linux/nibbler`. Alternatively, `bash files/scripts/install.sh` from a clone of this repository downloads the latest release and installs it in `/opt/nibbler` with a menu entry (it needs `sudo`). The script checks the archive against the `SHA256SUMS` list of the release, but it does not check the OpenPGP signature of that list: see "Verifying a release". The menu entry it creates starts Nibbler with `--no-sandbox`, a Chromium option that turns off the sandbox of the browser engine.
* **macOS**: there is no prebuilt application, because macOS blocks an unsigned application downloaded as such. `bash files/scripts/install_mac.sh`, from a clone of this repository, builds `Nibbler.app` on your Mac from the sources of the release and from the official Electron, whose archive it checks against Electron's list of checksums.

The Windows and Linux archives also hold an `engines` folder, next to the executable: Lc0 and Stockfish on Windows, Stockfish on Linux. On macOS, `install_mac.sh` adds no engine, but Nibbler uses the Lc0 and Stockfish of Homebrew if they are installed. See "Engines included".

The fork uses the same settings folder as the official Nibbler, so your existing `config.json` and `engines.json` (engines, weights, options) are picked up as they are. The Dev menu shows you where they are (Dev > Show config.json, Dev > Show engines.json).

To run it straight from the sources instead, install Electron 45.6.1 (for instance `npm install -g electron@45.6.1`), then run `electron .` in `files/src`. Nibbler then has no `engines` folder.

## Using Nibbler

The menu names below are those of the English menus, which are the default.

### First steps

1. **Choose an engine.** On the first start, Nibbler starts one of the engines it comes with, or on macOS an engine of Homebrew, and Engine > Choose known engine... lists the others (see "Engines included"). To add another engine: Engine > Choose engine..., then select the executable of Lc0, Stockfish or any other UCI engine. Nibbler remembers it in `engines.json`. For Lc0, choose the network in Engine > Weights, unless Lc0 already finds one by itself.
2. **Choose a node limit.** In this fork, Nibbler asks for it the first time it starts an engine, and on the first start for each of the engines it comes with, one box per engine: Unlimited gives an analysis that runs until you stop it, a number of nodes gives a search that stops by itself. You can change it later in Engine > Limit - normal.
3. **Analyse.** Analysis > Go (Ctrl/Cmd+G) starts the analysis, which follows you as you move through the game; Analysis > Halt (Ctrl/Cmd+H) stops it. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) keeps the engine on the position it is analysing.
4. **Load a game.** File > Open PGN... (Ctrl/Cmd+O), or drop a PGN file on the window, or copy a PGN or a FEN and use File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). Games can also come straight from Lichess: see "Lichess".

### What Nibbler can do

* **Live analysis.** The best moves of the engine are drawn on the board as arrows, with their evaluations and lines in the panel on the right, and a graph follows the evaluation through the game.
* **Statistics.** Display > Infobox stats shows, for each move and as far as the engine reports them: nodes (N), policy (P), static evaluation (V), evaluation (Q), uncertainty (U), search priority (S), moves left (M) and win / draw / loss (WDL).
* **Focus on chosen moves.** Analysis > Show focus (searchmoves) buttons lets you pick one or more moves for the engine to concentrate on (the UCI `searchmoves` command), useful when it neglects a move you care about.
* **Automatic analysis.** Analysis > Auto-evaluate line (F12) evaluates the current position, then moves to the next one, up to the end of the line; Auto-evaluate line, backwards (Shift+F12) goes the other way. The search limit it uses is set in Engine > Limit - auto-eval / play.
* **Playing.** Play > Play this colour (F9) makes the engine play the side that is to move in the current position, and you play the other side; Play > Start self-play (F11) lets the engine play both sides.
* **Games.** PGN files, PGN or FEN from the clipboard, variations, Chess960 (if the engine supports it), and File > Write PGN to clipboard (Ctrl/Cmd+K) to copy the game as PGN.
* **Tablebases and books.** Engine > Choose Syzygy path... (several folders can be selected at once); Play > Use Polyglot book... and Play > Use PGN book..., with the arrows of Display > Book frequency arrows.
* **Online data.** Display > Online API: ChessDB.cn evaluations and the Lichess opening explorer. See "Lichess" for the second one.
* **Languages.** The Language menu changes the language of the menus. The entries added by this fork are not translated and stay in English in every language.

### Engine options

The Engine menu covers the common settings: threads, hash, MultiPV, the Syzygy path, the weights file (Lc0 WeightsFile, Stockfish EvalFile), the backend and the node limits. For a traditional engine such as Stockfish, set MultiPV to 1, and set Threads and Hash (more is better), for maximum strength.

Any other UCI option goes in the `options` of the engine's entry in `engines.json`: Nibbler sends them to the engine when it starts it. Lc0 also reads an `lc0.config` file placed in the same folder as its executable, which holds command-line flags, one per line (`#` starts a comment).

### Tips

* An engine loses part of what it has computed when the position changes. Display > Draw PV on mouseover (Ctrl/Cmd+D) lets you hover a line of the panel on the right to see it played on the board without changing the position being analysed. You may want to halt the engine while you look, so that the lines do not change under your cursor.
* Lc0 can run out of memory if a search goes on for too long. Set a node limit in Engine > Limit - normal, for instance 10,000,000.

## A current Electron

Nibbler is an Electron application: Electron bundles the Chromium browser engine and the Node.js runtime that run the whole program. The official Windows and Linux builds are still made with Electron 9.4.4 (see `files/scripts/builder.py` upstream), and the official macOS install script uses Electron 41.0.3, whose support ended on 24 August 2026.

| | Official Nibbler (Windows, Linux) | This fork |
| --- | --- | --- |
| Electron | 9.4.4 | 45.6.1 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [ended on 3 March 2021](https://releases.electronjs.org/release/v9.4.4) | Electron 45 line [supported until 27 April 2027](https://endoflife.date/electron) |

Electron 9 no longer receives any fix, security fixes included. In this fork, `builder.py` builds the Windows and Linux versions with Electron 45.6.1. This version has been tested with Lc0 and Stockfish on Windows 11, Debian Trixie and macOS on Apple Silicon.

Electron 45 needs a 64-bit system (x64 or arm64), macOS 13 (Ventura) or later and Windows 10 or later ([platform support of Electron 45](https://github.com/electron/electron/blob/v45.6.1/README.md#platform-support), [Electron and Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). On Windows and Linux, the archives of this fork are built for x64 processors only, and Electron on arm64 has not been tested with this fork.

Electron is updated regularly. Each update of Electron is a new release of this fork and increments the third number of its version (3.1.1, 3.1.2, ...); a release that brings new features increments the second number (3.2.0). The first number changes only if the configuration files stop being readable or if the minimum system requirements are raised; no 4.0.0 is planned.

## Optional features

All of them are off by default. Each one is a single menu checkbox, saved in `config.json` like any other Nibbler setting, except the Lichess games: those are menu commands (one of them a submenu of seven types of games), which do nothing until you run one.

| Feature | Where to switch it on | `config.json` key |
| --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | `eval_bar` |
| Board coordinates | Display > Coordinates | `coordinates` |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > [%eval] (restored on load) | `pgn_eval_command` |
| Opening book reloaded at startup | Play > Reload book at startup | `book_reload_at_startup` |
| Games from Lichess | File > Load my Lichess games, File > Load Lichess game from clipboard | none (the first command needs the existing `lichess_token`) |

### Evaluation bar

A vertical bar on the left of the board shows the evaluation of the current position: it is the same value as the graph, so it follows the engine while it thinks, and it also shows the evaluations read from a PGN file. White's share fills the bar from the bottom, or from the top when the board is flipped. A position with no evaluation yet shows grey stripes. The width of the bar follows the size of the squares.

### Board coordinates

Files are written along the bottom edge and ranks up the left edge, in the corner of the squares: 16 discreet labels, coloured to stay readable on light and dark squares. They follow the board when it is flipped, and they are drawn above the pieces and the highlights, so they look the same whoever is to move. They never get in the way of dragging a piece.

### Evaluations kept in the PGN (`[%eval]`)

By default, the evaluations Nibbler computes are lost once you close it. With this option, each saved move gets a `[%eval]` command in its comment, from White's point of view, in pawns (`#N` or `#-N` for a forced mate):

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

When you open a PGN file with the option on, these values go back onto the graph and the evaluation bar, without running the engine. As soon as the engine analyses a position again, its own evaluation takes over. A value read from the file and not touched since is written back unchanged on the next save. The other PGN statistics (EV, CP, N, WDL...) work as before and can be combined with it.

![The graph and the evaluation bar filled from a PGN file, with the engine halted](files/misc/screenshots/fork-pgn-eval.png)

*The engine is halted: the graph and the bar both come from the `[%eval]` comments of the file.*

### Opening book reloaded at startup

Nibbler forgets the opening book every time it closes. With this option, the last book that loaded successfully, Polyglot or PGN, is loaded again at startup. Book loads are now written to the log, and if the file has been moved or deleted, Nibbler says so in red and stops trying.

![Log messages when the book is reloaded, and when the file has gone](files/misc/screenshots/fork-book-reload.png)

### Games from Lichess

Two entries of the File menu load games from Lichess directly into Nibbler, with no PGN file to download first. They are described, with everything else that connects Nibbler to Lichess, in the next chapter.

## Lichess

Nibbler uses Lichess in four places. The first two are the commands of this fork; the other two come from the official Nibbler, which does not document them.

| Function | Where | Lichess API token | Contacts Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported | required | when you run the command |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | not needed | when you run the command |
| Opening explorer, Lichess results (masters) and (plebs) | Display > Online API | sent if you have one; Nibbler warns that it likely will not work without | at startup and at every new position, once you have chosen one |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | none of its own | no request of its own: it draws the results of the explorer |

They share one setting, the Lichess API token, described next.

### The Lichess API token

A personal API token tells Lichess which account a request comes from. Nibbler needs it to find out whose games to load, and it also sends it with the requests of the opening explorer.

1. **Create it** on Lichess, on the page that Lichess documents for personal API tokens: <https://lichess.org/account/oauth/token>. No permission needs to be ticked: a token created without any works for Load my Lichess games.
2. **Set it** in Nibbler: Display > Online API > Set Lichess API token, paste the token, Save. To remove it, empty the box and click Save: there is no confirmation.
3. Nibbler does not test the token when you save it. The first command that uses it tells you if Lichess rejects it.

**Where it is kept.** The token is stored as plain text in `config.json`, in the settings folder of Nibbler (Dev > Show config.json opens that folder), like every other setting. It is not encrypted and it is not put in a system keychain. The box where you enter it shows it in clear, twice (the "Current:" line and the input field), so do not share a screenshot of that box. The token reaches the disk only when Nibbler closes normally: a token you have just entered is lost if Nibbler crashes before.

**Protecting it.** Treat it like a password. Nibbler does not restrict the permissions of `config.json`: with the usual umask (022) the file is created with mode 644, which lets the other accounts of a Linux or macOS machine read it, unless its folder is protected. If other people use the machine, run `chmod 600` on it; Nibbler rewrites the file in place, so the permissions stay. Do not share `config.json`. If you think the token has leaked, revoke it on the Lichess page above.

**Sent only where it is needed.** Nibbler sends the token with Load my Lichess games and with the requests of the opening explorer, never with Load Lichess game from clipboard, which does not need it. A token that Lichess rejects (wrong, expired or revoked) makes Load my Lichess games fail, with "Lichess rejected the API token.". Fix it in Set Lichess API token, or empty it.

### Load my Lichess games

File > Load my Lichess games is a submenu of seven types of games, those of the game tabs of a Lichess profile: All, Rated, Wins, Losses, Draws, Bookmarked and Imported. Each one needs the token: without one, Nibbler says so and sends nothing.

1. Nibbler asks how many games to load. The box offers 100: type any whole number, 1 or more, then click Load or press Enter; anything else is refused in red under the box. Cancel closes the box and sends nothing.
2. Nibbler asks Lichess to whom the token belongs.
3. It then asks for the games of that account, the most recent first, and shows them in a list, each line starting with when the game started, in the time zone of your computer (for an imported game: the date of its PGN, or else when it was imported). Click a game to load it. Until the games have arrived, the status bar says "Loading games from Lichess...".

| Entry | What Nibbler asks Lichess for | What Nibbler keeps |
| --- | --- | --- |
| All | your latest games | all of them |
| Rated | your latest rated games | all of them |
| Wins | your latest wins (a filter that the API documentation of Lichess does not list) | the games whose result is a win for you |
| Losses | your latest losses (same remark) | the games whose result is a loss for you |
| Draws | your latest games: Lichess has no filter for draws | the draws only, so fewer games than asked |
| Bookmarked | the games you bookmarked, the most recently bookmarked first | all of them |
| Imported | all the games you imported on Lichess, the most recently imported first: Lichess offers no limit | as many as you asked |

What you get:

* **As many games as you ask, at most.** Neither Nibbler nor Lichess sets a limit, beyond the games of the account. Lichess sends at most 60 of your own games per second (1,000 games take about 17 seconds), 30 bookmarked games and 20 imported games per second, and fewer through a VPN or Tor. For Imported, Lichess sends all your imported games, whatever the number asked: 1,000 of them take about 50 seconds. Fewer games come when the account has fewer, or after the filters described here; none at all gives "No data found.".
* **Usual time controls and Chess960 only.** Nibbler requests ultraBullet, bullet, blitz, rapid, classical, correspondence and Chess960 games. The other variants (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) are left out, also from your bookmarked and imported games.
* **No game in progress.** Lichess forbids outside help during a game, so Nibbler leaves out the games that are still being played. A game you imported on Lichess without a result is not concerned.
* **No clocks and no Lichess analysis.** Nibbler asks for the opening name, but not for the clock times or for the computer evaluations of Lichess. The games therefore carry no `[%eval]`, and the option [%eval] (restored on load), in File > PGN saved statistics, has nothing to restore on them. To get evaluations, analyse the game in Nibbler and save it. Imported games come as you imported them.
* **The game you have open is not touched** until you click a game in the list, but the list of games of a PGN file opened before is replaced as soon as the list appears. If Lichess sends exactly one game, it is loaded immediately and replaces the open game, with no confirmation.

### Load Lichess game from clipboard

Copy the address of a Lichess game, or its ID, then run File > Load Lichess game from clipboard. The game is loaded at once, with no list, at its first position. It replaces the game that was open, with no confirmation, and the engine is halted.

Accepted:

* `lichess.org/<id>` and `lichess.org/game/<id>`, with or without `https://` or `http://`, `www.`, `/white`, `/black`, a final `/`, a `?...` or `#...` suffix, and with spaces or line breaks around;
* the ID alone, which is 8 letters or digits.

Good to know:

* whatever follows `?` or `#` is ignored: a ply number after `#` does not move the game, which always opens at its first position;
* in an address, an ID of 12 characters is cut to its first 8; alone, only 8 characters work;
* the domain and the scheme must be in lower case; a sub-domain (`fr.lichess.org`), a port, several addresses or other text around the address are refused, with "The clipboard does not contain the URL or the ID of a Lichess game.";
* seven pages of Lichess have a name with the shape of an ID: `analysis`, `features`, `insights`, `practice`, `streamer`, `timeline` and `training`. Alone or in an address ([`lichess.org/analysis`](https://lichess.org/analysis)), they are refused like any other text. Any other address whose first part is 8 letters or digits is taken for a game ID: if Lichess has no game of that name, you get "Lichess says: not found.".

Other points:

* **No token.** The command never sends it, so a saved token that Lichess rejects does not affect it.
* **No game in progress.** Lichess forbids outside help during a game: a game that is still being played is refused, with "This game is still being played. Nibbler does not load Lichess games in progress.". Use the command once the game is over. A game you imported on Lichess without a result is not concerned.
* **Variants.** A single game is not filtered. A Chess960 game opens, and Nibbler warns you if the engine does not support Chess960. A game of another variant can fail to load, with an error box that names the move Nibbler could not read.

### Opening explorer and frequency arrows

These come from the official Nibbler. Display > Online API offers None (the default), ChessDB.cn evals, Lichess results (masters) and Lichess results (plebs). The choice is saved in `config.json` (`looker_api`).

* Once a Lichess explorer is chosen, Nibbler asks explorer.lichess.org about the current position at startup and each time the position changes, for standard chess only and up to move 25 (Display > Allow API after move 25 lifts that limit). The answers are kept for the session. This is the one Lichess feature that contacts Lichess without you doing anything, as soon as it is chosen.
* In the infobox, each move gets a line such as `API win: 54.2% freq: 31% [12.3k]`: the score of the move (wins plus half the draws), how often it is played, and the number of games (12.3k means about 12,300).
* Display > Lichess frequency arrows (Ctrl/Cmd+E) draws these frequencies as arrows instead of the engine's. It needs one of the two Lichess explorers: otherwise the status bar says "Lichess frequency arrows only! (API not selected)". This setting is not saved, and it turns off Book frequency arrows.
* If Lichess answers "429 Too Many Requests", Nibbler shows that message in red for a few seconds and stops asking for 60 seconds. Other errors are silent: the infobox shows `API: ?`.
* Without a token, Nibbler warns you, when you choose an explorer, that it "likely will not work".

### What leaves your machine

| When | Host | What is sent |
| --- | --- | --- |
| Load my Lichess games | [`lichess.org`](https://lichess.org) | the token, the type and the number of games you asked for, and the opening name; also your user name and the time controls listed above, except for Bookmarked and Imported |
| Load Lichess game from clipboard | [`lichess.org`](https://lichess.org) | the 8-character ID of the game. Never the token, and nothing else from the clipboard |
| Lichess explorer, once chosen | `explorer.lichess.org` | the position (piece placement, side to move, castling rights and en passant square, without move numbers), the token if one is saved, and the user agent `Nibbler` |
| ChessDB.cn evals, once chosen | `www.chessdb.cn` | the same positions. Never the token |

Every request also carries what any request from a browser carries, such as your IP address. The interface is allowed to connect to these three hosts only (content security policy of the page), and the code of Nibbler opens no other connection.

### Error messages

Errors are shown in a box titled "Alert". The messages are in English in every language.

| Message | Meaning |
| --- | --- |
| `Please set a Lichess API token first (Display > Online API > Set Lichess API token).` | Load my Lichess games needs a token and none is saved |
| `The clipboard does not contain the URL or the ID of a Lichess game.` | what you copied is not one of the accepted forms |
| `This game is still being played. Nibbler does not load Lichess games in progress.` | Load Lichess game from clipboard: the game is not over |
| `Could not reach Lichess.` | the request failed: no network, DNS or firewall problem |
| `Lichess rejected the API token.` | HTTP 401: the token is wrong, expired or revoked |
| `Lichess says: not found.` | HTTP 404: no such game (wrong ID, deleted game, or an address that is not a game) |
| `Lichess says: too many requests. Please wait a minute.` | HTTP 429: the two commands then send nothing to Lichess for 60 seconds |
| `Lichess asked Nibbler to slow down. Please wait <n> seconds.` | one of the two commands got HTTP 429 less than 60 seconds ago: nothing is sent |
| `Nibbler is already waiting for Lichess. Please wait.` | the other command has not finished: Lichess asks for one request at a time |
| `Lichess replied with HTTP status <n>.` | any other error status |
| `Lichess sent a reply that Nibbler cannot read.` | an answer of Lichess was not what Lichess normally sends |
| `Lichess did not say who the API token belongs to.` | the answer to the first request had no user name |
| `No data found.` | Lichess sent no game that Nibbler can use, or none of the type you chose |
| `"<move>" -- <error>` | a game arrived but one of its moves cannot be read, a variant Nibbler cannot play for instance |

## PGN export fixes

These two are bug fixes rather than features, so they are always active. They only change the PGN text that Nibbler saves or copies to the clipboard; the move list on screen is not affected.

**Black move numbers after a variation or a comment** (upstream issue #100). The PGN standard (section 8.2.2.2) wants a Black move to carry its move number when a variation or a comment comes between it and the previous White move. Nibbler left it out:

```text
Before:  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
After:   2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistics for moves the engine never reported** (upstream issue #274). An engine like Stockfish only reports its MultiPV lines (3 by default), so a move played outside them got no comment at all in the saved PGN, even though the graph showed a value for it. Such moves now get their statistics (EV, CP, WDL, depth, as selected in the menu) from the analysis of the position they lead to, which is exactly what the graph displays. Moves the engine did report are written as before.

## Safe defaults

These two are not features you switch on: they change what a new installation, or a new engine, starts with. The values you already have are not changed.

**A new engine does not start an endless search.** In the official Nibbler, a new engine has no limit: the first search never ends by itself, and the engine keeps using the CPU until you halt it. In this fork, a new engine starts with a limit of 1 node, so that a search stops at once, and Nibbler asks for the limit as soon as you add the engine (Engine > Choose engine...), and on the first start for each of the engines it comes with (see "Engines included"): click a value, or Unlimited to get the official behaviour. Your choice is saved at once. If you close the box without choosing (Escape), the limit stays at 1. You can change it at any time in Engine > Limit - normal. An engine already listed in `engines.json` keeps its limit.

**Hardware acceleration of the interface is off on a new installation.** The `disable_hw_accel` setting of `config.json` now defaults to `true`, so that Nibbler can be launched and used on small machines out of the box: the window is drawn without hardware acceleration (the engines are not affected). To get the official behaviour back, untick Dev > Disable hardware acceleration for GUI and restart Nibbler. A `config.json` that already has this setting keeps its value: only a new installation, or a file without the setting, gets the new default.

## Engines included

The Windows and Linux archives come with engines, so that Nibbler can analyse as soon as it starts. They are the official builds, unchanged, chosen among those that need the least: any x64 processor, no graphics card.

| Archive | Engines | In the `engines` folder |
| --- | --- | --- |
| Windows | Lc0 0.32.1, CPU build (DNNL), with the network 791556; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **Where.** The `engines` folder is next to `nibbler.exe` on Windows, and next to `nibbler` on Linux (`/opt/nibbler/engines` with `install.sh`). Its own `engines.json` lists the engines in the format of the `engines.json` of the settings folder, with paths relative to the `engines` folder and a `name`, shown in Engine > Choose known engine...
* **First start.** When no engine has been chosen yet, Nibbler starts the first engine of that list that can run: Lc0 on Windows, Stockfish on Linux. It then asks for the node limit of each engine of the list that can run, one box per engine, starting with the one it has started (see "Safe defaults"): afterwards, you only have to choose one in Engine > Choose known engine..., where each has its name and its folder. An engine gets its entry in the `engines.json` of the settings folder when its box shows, and each value you click is written at once. If you close a box without choosing (Escape), the next boxes do not show, and Nibbler asks for those limits the first time you choose those engines. An engine you have chosen is never replaced.
* **Lc0 on Windows** needs the Microsoft Visual C++ Redistributable (x64). Without it, Nibbler starts Stockfish instead and says which files are missing. Microsoft provides it on its [download page](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), whose permanent link to the latest x64 version is <https://aka.ms/vc14/vc_redist.x64.exe>; once it is installed, choose Lc0 in Engine > Choose known engine... An older version of the Redistributable may be too old for Lc0: if Lc0 still does not start, install the latest one from the same page.
* **Stockfish on Linux** needs glibc 2.35 or later (`ldd --version` shows yours).
* **Your own engines and networks** work as before: Engine > Choose engine... and Engine > Weights. In Engine > Choose known engine..., a right-click removes the settings of an engine that comes with Nibbler, as for any other engine, but that engine stays in the list.
* **Updates.** Only stable releases of the engines are included, never a release candidate nor a development build. Nibbler never updates the engines it comes with: a new version of an engine comes with a new release of this fork. The folders have no version number, so an engine keeps its settings from one release to the next when the new release is installed in the same place, as `install.sh` does.
* **macOS.** No engine comes with the macOS version. If [Homebrew](https://brew.sh/) has installed Lc0 or Stockfish (`brew install lc0 stockfish`), Nibbler starts it on the first start, Lc0 first, and lists both in Engine > Choose known engine...: it looks in `/opt/homebrew/bin` (Apple Silicon), then in `/usr/local/bin` (Intel). Homebrew keeps them up to date, and their paths do not change, so they keep their settings. Without them, Nibbler starts without an engine, as the official Nibbler does.
* **Licences and sources.** Lc0 and Stockfish are free software under the GPL v3, like Nibbler. The `stockfish` folder holds the licence (`Copying.txt`) and the complete sources of Stockfish, as the Stockfish project publishes them. The `lc0` folder holds the licence of Lc0 (`COPYING`), those of the libraries it comes with (DNNL under the Apache 2.0 licence, mimalloc under the MIT licence), and the sources of Lc0 0.32.1 in `lc0/src`.
* **Provenance.** `release.sh` checks the official archives of the engines against the SHA256 of `files/scripts/engines.lock`, which also gives their official addresses (see "Build it yourself"): this fork vouches for where the engines come from, not for how they were built.

## Verifying a release

Don't trust, verify. Each release comes with `SHA256SUMS`, the list of the checksums of its archives, and `SHA256SUMS.asc`, the signature of that list by the maintainer's OpenPGP key:

```text
root@deuza.net
F04C 74F3 6625 0DE2 A309  1E46 A91A D62A 5CB8 9279
```

This is also the key that signs the tags of this repository and its commits since version 3.0.0. It is published in the Web Key Directory of [deuza.net](https://deuza.net) and on [keys.openpgp.org](https://keys.openpgp.org). In the folder where you downloaded the files of the release:

```bash
gpg --auto-key-locate clear,wkd,nodefault --locate-external-keys root@deuza.net
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c --ignore-missing SHA256SUMS
```

`gpg --verify` must report a good signature from `root@deuza.net`, made by the key whose fingerprint is shown above, and `sha256sum` must report `OK` for the archive you downloaded. On Windows, `Get-FileHash nibbler-3.2.0-windows.zip -Algorithm SHA256` in PowerShell gives the checksum to compare with the line of `SHA256SUMS`, and Gpg4win provides `gpg`.

gpg may add a warning that the key "is not certified with a trusted signature". It does not concern the signature, which is valid: it means that nothing on your machine yet states that this key really belongs to the maintainer, since anyone can create a key with any name. That is what the fingerprint is for. Compare the one shown by gpg with the one above, which is also given in the release notes. If they match and you have an OpenPGP key of your own, you can certify this key on your machine only, and the warning goes away:

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Without a key of your own, the warning stays; once the fingerprint has been checked, it can be ignored.

## Build it yourself

You don't have to take the archives on trust either: you can build them yourself, from the signed tag, and compare.

```bash
git clone https://github.com/deuza/nibbler.git
cd nibbler
git verify-tag v3.2.0
git checkout v3.2.0
sh files/scripts/release.sh
```

`git verify-tag` checks the signature of the tag against the keys of your gpg keyring, so the maintainer's key must be there first. If gpg answers `No public key`, get the key with the first command of "Verifying a release", or from a keyserver:

```bash
gpg --keyserver hkps://keys.openpgp.org --recv-keys F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Then run `git verify-tag v3.2.0` again. It must report a good signature from `root@deuza.net`; if it shows a `Primary key fingerprint` line, that line must be the fingerprint given above. As with `gpg --verify`, it also shows the warning about certification, for the same reason.

If the release comes with engines, that is if its `files/scripts/engines.lock` lists some, place their official archives in `files/scripts/engines_zipped` before running `release.sh`, which checks them but never downloads them. From the root of the clone:

```bash
mkdir -p files/scripts/engines_zipped
awk '$1 == "archive" { print $5 }' files/scripts/engines.lock |
	(cd files/scripts/engines_zipped && xargs -n 1 curl -fLO)
```

`files/scripts/release.sh` then:

* downloads the official Electron archives named in `files/scripts/builder.py`, and checks them against Electron's own list of checksums;
* refuses to build if `files/src`, `files/res`, `files/engines` or `files/scripts/engines.lock` differ in any way from the commit;
* checks the archives of the engines against the SHA256 of `files/scripts/engines.lock`, and stops if one is missing or differs;
* runs `builder.py`, puts the engines in the `engines` folder of each build, with the sources of Lc0 fetched by git at the commit given in `engines.lock`, then creates the archives and their `SHA256SUMS` in `files/scripts/dist`, with every date set to the date of the commit (or to `SOURCE_DATE_EPOCH` if you set it: leave it unset to get the published archives) and with permissions, file order and owners normalised.

Built with the same tools (GNU tar, gzip and Info-ZIP zip), your archives are identical to the published ones, byte for byte, so the two `SHA256SUMS` files are identical too. If your versions of these tools give a different archive, compare the contents instead; they must be identical whatever the tools:

```bash
mkdir published mine
tar -xzf /path/to/the/downloaded/nibbler-3.2.0-linux.tar.gz -C published
tar -xzf files/scripts/dist/nibbler-3.2.0-linux.tar.gz -C mine
diff -r published mine && echo "Identical contents"
```

The script needs `git`, `curl`, `sha256sum`, `python3`, `zip`, GNU `tar` and `gzip`, plus `find`, `sort`, `touch` (GNU coreutils, for `touch -d @SECONDS`), `chmod`, `awk` and `sed`. It is written for a POSIX shell and has been tested on Debian.

## Credits

Questions, bug reports and suggestions: <github@deuza.net>.

Nibbler was created by [rooklift](https://github.com/rooklift/nibbler) and is released under the GPL-3.0 licence, like this fork. The additions of this fork are by DeuZa.

The engines that come with Nibbler are the work of their own projects, under their own licences (see "Engines included"): Lc0 by the Leela Chess Zero project, Stockfish by the Stockfish developers.

The pieces are from Lichess ([lichess.org](https://lichess.org)). The icon was designed by ciriousjoker, from a chess icon of SVG Repo.

The screenshots show Stockfish 16 on the Opera Game, Paul Morphy against the Duke of Brunswick and Count Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
