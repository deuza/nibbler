# Nibbler-NG: technical details

**English** | [Français](TECHNICAL.fr.md)

This document completes the [README](README.md) of Nibbler-NG with its technical details: where its settings are kept and how to copy those of Nibbler, the Electron it is built with, what leaves your machine, the details of the Lichess commands and their error messages, the check for a new version, the evaluations kept in the PGN and the fixes to its export, the game against an engine, the engines, the opening book and the Maia networks included, the installation scripts, how to verify a release or build one, and how to run Nibbler-NG from the sources and test a change. Menu names are those of the English menus.

## Contents

* [Settings files](#settings-files)
  * [Keeping the settings of Nibbler](#keeping-the-settings-of-nibbler)
* [A current Electron](#a-current-electron)
* [What leaves your machine](#what-leaves-your-machine)
* [Lichess](#lichess)
  * [The Lichess API token](#the-lichess-api-token)
  * [Load my Lichess games](#load-my-lichess-games)
  * [Load Lichess game from clipboard](#load-lichess-game-from-clipboard)
  * [Load Lichess puzzle of the day](#load-lichess-puzzle-of-the-day)
  * [Opening explorer](#opening-explorer)
  * [Error messages](#error-messages)
* [Check for a new version](#check-for-a-new-version)
* [Evaluations in the PGN](#evaluations-in-the-pgn)
* [PGN export fixes](#pgn-export-fixes)
* [PGN reading fixes](#pgn-reading-fixes)
* [Play against an engine](#play-against-an-engine)
* [Engines included](#engines-included)
* [Opening book included](#opening-book-included)
* [Maia networks included](#maia-networks-included)
* [Installation scripts](#installation-scripts)
* [Verifying a release](#verifying-a-release)
* [Build it yourself](#build-it-yourself)
* [Running from the sources](#running-from-the-sources)
* [Testing a change](#testing-a-change)

## Settings files

Nibbler-NG keeps its settings in a folder of its own, named after the application (the `productName` of `files/src/package.json`), in the place where Electron puts the data of an application on each system:

| System | Folder |
| --- | --- |
| Windows | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler-NG`, or `$XDG_CONFIG_HOME/Nibbler-NG` if `XDG_CONFIG_HOME` is set |
| macOS | `~/Library/Application Support/Nibbler-NG` |

Dev > Show config.json and Dev > Show engines.json open this folder in the file manager. It holds:

* `config.json`: the settings of the menus and of the window, the Lichess API token included, and under `path` the engine in use, which Nibbler-NG starts at the next start. Nibbler-NG rewrites it whole, with all its keys, each time it saves it (at the latest when it closes), and gives its default value to a key that is missing. Edit it only while Nibbler-NG is closed: otherwise Nibbler-NG overwrites your changes.
* `engines.json`: one entry per engine, under the path of its executable: its arguments, its UCI options and its node limits. Dev > Reload engines.json (and restart engine) reads it again. Any UCI option that the Engine menu does not offer goes in the `options` of the engine's entry: Nibbler-NG sends them to the engine when it starts it.
* `scripts`: the scripts listed in Engine > Custom scripts, raw UCI commands to send to the engine (see Engine > Custom scripts > How to add scripts).
* The other files and folders belong to Chromium, the browser engine of Electron (caches, for instance): they hold no setting of Nibbler-NG.

Lc0 also reads an `lc0.config` file placed in the same folder as its executable, which holds command-line flags, one per line (`#` starts a comment).

**A new engine.** Its entry starts with a limit of 1 node for Engine > Limit - normal (`search_nodes`) and of 10,000 nodes for Engine > Limit - auto-eval / play (`search_nodes_special`). Nibbler-NG treats an engine as Leela-like when the name it gives (UCI `id name`) contains one of the words of the `leelaish_names` key of `config.json`: Lc0, Leela and Ceres. When it starts any other engine whose entry has no MultiPV yet, it sets its MultiPV to 3 and its limit for automatic analysis and play to 10,000,000 nodes. With Engine > Limit by time instead of nodes (`limit_by_time`), both limits are milliseconds, sent to the engine as `go movetime`. A game at a chosen strength has its own limit (see [Play against an engine](#play-against-an-engine)).

**A file that cannot be read.** If `config.json` or `engines.json` is not valid JSON, Nibbler-NG first repairs three usual mistakes: an empty file, typographic quotes, and single backslashes, as in a Windows path typed by hand. If the file still cannot be read, Nibbler-NG shows `While loading config.json: ...` (or `engines.json`) in blue, starts with the default settings, and does not save that file, so that nothing of yours is overwritten: close Nibbler-NG and fix it. `engines.json` can also be fixed while Nibbler-NG runs, then read again with Dev > Reload engines.json (and restart engine). A file saved with a byte order mark (BOM), as some Windows tools do, cannot be read.

Their format is that of the official Nibbler, so the files of Nibbler can be copied as they are (see [Keeping the settings of Nibbler](#keeping-the-settings-of-nibbler)). A key that the official Nibbler does not know is missing from its files, and takes its default value. The settings that Nibbler-NG adds, or whose default it changes:

| Setting | Where | `config.json` key | Default |
| --- | --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | `eval_bar` | `true` |
| Board coordinates | Display > Coordinates | `coordinates` | `true` |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > Evaluation | `pgn_eval_command` | `true` |
| Check for a new version | File > Check for a new version at startup | `check_new_version` | `true` |
| Opening book reloaded at startup | Play > Reload book at startup | `book_reload_at_startup` | `false` |
| Elo or Maia level chosen last for a game against an engine | the box of Play > Play against an engine... | `play_elo` | `1500` |
| Time per move of the engine at a chosen Elo, in milliseconds | `config.json` only | `play_movetime` | `1000` |
| No hardware acceleration for the interface | Dev > Disable hardware acceleration for GUI | `disable_hw_accel` | `true` (official Nibbler: `false`) |

The Lichess API token is kept under `lichess_token` (see [The Lichess API token](#the-lichess-api-token)), and the choice of Display > Online API under `looker_api`.

### Keeping the settings of Nibbler

Nibbler-NG starts without the settings of Nibbler, since its settings folder has another name. To keep yours, copy them into the folder of Nibbler-NG before you start Nibbler-NG for the first time:

| System | Settings of Nibbler | Settings of Nibbler-NG |
| --- | --- | --- |
| Windows | `%APPDATA%\Nibbler` | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler` | `~/.config/Nibbler-NG` |
| macOS | `~/Library/Application Support/Nibbler` | `~/Library/Application Support/Nibbler-NG` |

Copy `config.json`, `engines.json` and the `scripts` folder: they hold all your settings, and their format has not changed. The other files of the folder belong to the browser engine and are not needed. On Linux, if `XDG_CONFIG_HOME` is set, both folders are in `$XDG_CONFIG_HOME` instead of `~/.config`.

Windows, in PowerShell:

```powershell
New-Item -ItemType Directory "$env:APPDATA\Nibbler-NG"
Copy-Item "$env:APPDATA\Nibbler\config.json", "$env:APPDATA\Nibbler\engines.json" "$env:APPDATA\Nibbler-NG"
Copy-Item -Recurse "$env:APPDATA\Nibbler\scripts" "$env:APPDATA\Nibbler-NG"
```

Linux:

```bash
mkdir -p ~/.config/Nibbler-NG
cp -R ~/.config/Nibbler/config.json ~/.config/Nibbler/engines.json ~/.config/Nibbler/scripts ~/.config/Nibbler-NG/
```

macOS:

```bash
cd ~/Library/Application\ Support
mkdir -p Nibbler-NG
cp -R Nibbler/config.json Nibbler/engines.json Nibbler/scripts Nibbler-NG/
```

Good to know:

* **If Nibbler-NG has already started**, it has created its own files: close it, delete its folder, then copy yours.
* **Your choices stay yours.** A copied `config.json` keeps its values: if the hardware acceleration of the interface was on in Nibbler, it stays on. The settings that Nibbler does not know take the defaults of Nibbler-NG: the evaluation bar, the coordinates, `[%eval]` and the check for a new version are on.
* **The opening book included** is offered on the first start only, when Nibbler-NG finds no `config.json`: with copied settings, Play > Use the bundled book loads it (see [Opening book included](#opening-book-included)).
* **Removing Nibbler.** Nibbler-NG never touches the settings of Nibbler, so you can keep both. To remove Nibbler later: on Windows, delete its folder. On Linux, after `install.sh`, run `sudo rm -r /opt/nibbler /usr/local/bin/nibbler /usr/local/share/applications/nibbler.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler.png /usr/local/share/icons/hicolor/scalable/apps/nibbler.svg`. On macOS, delete `~/Applications/Nibbler.app`.

## A current Electron

Nibbler-NG is an Electron application: Electron bundles the Chromium browser engine and the Node.js runtime that run the whole program. The official Windows and Linux builds are still made with Electron 9.4.4 (see `files/scripts/builder.py` upstream), and the official macOS install script uses Electron 41.0.3, whose support ended on 24 August 2026.

| | Official Nibbler (Windows, Linux) | Nibbler-NG |
| --- | --- | --- |
| Electron | 9.4.4 | 45.7.0 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [ended on 3 March 2021](https://releases.electronjs.org/release/v9.4.4) | Electron 45 line [supported until 27 April 2027](https://endoflife.date/electron) |

Electron 9 no longer receives any fix, security fixes included. In Nibbler-NG, `builder.py` builds the Windows and Linux versions with Electron 45.7.0. This version has been tested with Lc0 and Stockfish on Windows 11, Debian Trixie and macOS on Apple Silicon. File > About gives the version of Nibbler-NG and that of the Electron that runs it (`Nibbler-NG <version> in Electron <version>`).

Electron 45 needs a 64-bit system (x64 or arm64), macOS 13 (Ventura) or later and Windows 10 or later ([platform support of Electron 45](https://github.com/electron/electron/blob/v45.7.0/README.md#platform-support), [Electron and Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). On Windows and Linux, the archives of Nibbler-NG are built for x64 processors only, and Electron on arm64 has not been tested with Nibbler-NG.

Electron is updated regularly. Each update of Electron is a new release of Nibbler-NG and increments the third number of its version (4.0.1, 4.0.2, ...). A release that brings new features increments the second number (4.1.0). The first number changes only if the settings stop being read or if the minimum system requirements are raised: 4.0.0 renames the application, and with it the folder of its settings (see [Settings files](#settings-files)).

## What leaves your machine

| When | Host | What is sent |
| --- | --- | --- |
| Load my Lichess games, the seven types of games | [`lichess.org`](https://lichess.org) | the token, the type of games and, except for Imported, the number you asked for and the opening name. Also your user name and the time controls listed in [Load my Lichess games](#load-my-lichess-games), except for Bookmarked and Imported |
| Load my Lichess games > Studies | [`lichess.org`](https://lichess.org) | the token and your user name |
| Load my Lichess games > Puzzles | [`lichess.org`](https://lichess.org) | the token and the number of puzzles you asked for |
| Load Lichess game from clipboard | [`lichess.org`](https://lichess.org) | the 8-character ID of the game. Never the token, and nothing else from the clipboard |
| Load Lichess puzzle of the day | [`lichess.org`](https://lichess.org) | nothing of yours: neither the token nor any setting |
| Lichess explorer, once chosen | `explorer.lichess.org` | the position (piece placement, side to move, castling rights and en passant square, without move numbers), and the token if one is saved |
| ChessDB.cn evals, once chosen | `www.chessdb.cn` | the same positions. Never the token |
| Check for a new version, at startup | `api.github.com` | nothing of yours: neither the token nor any setting |

Every request also carries what any request from a browser carries, such as your IP address and the user agent of Electron, which names Nibbler-NG and its version. The interface is allowed to connect to the three hosts of Lichess and ChessDB.cn only (content security policy of the page). The check for a new version is made by the main process of Electron, outside the page, and the code of Nibbler-NG opens no other connection.

## Lichess

The [README](README.md#lichess) describes the five places where Nibbler-NG uses Lichess, and how to use them. This chapter gives their details and the error messages they show. What they send is in [What leaves your machine](#what-leaves-your-machine).

### The Lichess API token

**What it is for.** A personal API token tells Lichess which account a request comes from. Nibbler-NG needs it to find out whose games, studies and puzzles to load, and it also sends it with the requests of the opening explorer. The [README](README.md#your-lichess-api-token-optional) gives the links to create it, in "Installation".

**Creating it.** The two links of the README open the page of Lichess that creates a token, with the name Nibbler-NG: `https://lichess.org/account/oauth/token/create?description=Nibbler-NG`, with no permission ticked, and the address that the link of the box Display > Online API > Set Lichess API token also opens, with the two permissions of Studies and Puzzles already ticked (see "Permissions" below). Untick them if you do not use those two entries. Create the token on that page, then copy it at once: Lichess shows it only once. Paste it in the box Set Lichess API token, then click Save. To remove it later, empty the box and click Save: there is no confirmation. Nibbler-NG does not test the token when you save it: the first command that uses it tells you if Lichess rejects it.

**Where it is kept.** The token is stored as plain text in `config.json`, in the settings folder of Nibbler-NG (see [Settings files](#settings-files)), like every other setting. It is not encrypted and it is not put in a system keychain. The box where you enter it shows it in clear, twice (the "Current:" line and the input field), so do not share a screenshot of that box. The token reaches the disk only when Nibbler-NG closes normally: a token you have just entered is lost if Nibbler-NG crashes before.

**Protecting it.** Treat it like a password. Nibbler-NG does not restrict the permissions of `config.json`: with the usual umask (022) the file is created with mode 644, which lets the other accounts of a Linux or macOS machine read it, unless its folder is protected. If other people use the machine, run `chmod 600` on it. Nibbler-NG rewrites the file in place, so the permissions stay. Do not share `config.json`. If you think the token has leaked, revoke it on the page of Lichess where you created it, <https://lichess.org/account/oauth/token>.

**Permissions.** The games and the opening explorer need no permission. Studies needs the permission `study:read` ("Read private studies and broadcasts"), Puzzles the permission `puzzle:read` ("Read puzzle activity"). The link of the box Set Lichess API token opens `https://lichess.org/account/oauth/token/create?description=Nibbler-NG&scopes[]=study:read&scopes[]=puzzle:read`, the page of Lichess that creates a token, with the name Nibbler-NG and these two permissions already ticked. When the token lacks the permission, Lichess answers HTTP 403 with `Missing scope`: Nibbler-NG then opens the box of the token, with that link and an explanation, instead of an error message. Lichess cannot add a permission to a token: create a new one, with the link of the box or the second link of the README, paste it, Save, then delete the old one on Lichess.

**Sent only where it is needed.** Nibbler-NG sends the token with Load my Lichess games, all nine entries, and with the requests of the opening explorer, never with Load Lichess game from clipboard or Load Lichess puzzle of the day, which do not need it. A token that Lichess rejects (wrong, expired or revoked) makes Load my Lichess games fail, with "Lichess rejected the API token.". Fix it in Set Lichess API token, or empty it.

### Load my Lichess games

| Entry | What Nibbler-NG asks Lichess for | What Nibbler-NG keeps |
| --- | --- | --- |
| All | your latest games | all of them |
| Rated | your latest rated games | all of them |
| Wins | your latest wins (a filter that the API documentation of Lichess does not list) | the games whose result is a win for you |
| Losses | your latest losses (same remark) | the games whose result is a loss for you |
| Draws | your latest games: Lichess has no filter for draws | the draws only, so fewer games than asked |
| Bookmarked | the games you bookmarked, the most recently bookmarked first | all of them |
| Imported | all the games you imported on Lichess, the most recently imported first: Lichess offers no limit | as many as you asked |
| Studies | every chapter of every study of yours, public, unlisted or private, in the order of Lichess | all of them |
| Puzzles | your puzzle activity: the puzzles you played, the most recent first | all of them, except a puzzle that Nibbler-NG cannot read |

* **As many as you ask, at most.** Neither Nibbler-NG nor Lichess sets a limit, beyond what the account has. Lichess sends at most 60 of your own games per second (1,000 games take about 17 seconds), 30 bookmarked games, 20 imported games, 20 chapters of your studies and 20 puzzles per second, and fewer through a VPN or Tor. For Imported, Lichess sends all your imported games, whatever the number asked: 1,000 of them take about 50 seconds. Fewer come when the account has fewer, or after the filters described here. None at all gives "No data found.".
* **Usual time controls and Chess960 only.** Nibbler-NG requests ultraBullet, bullet, blitz, rapid, classical, correspondence and Chess960 games. The other variants (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) are left out, also from your bookmarked and imported games and from the chapters of your studies.
* **No game in progress.** Lichess forbids outside help during a game, so Nibbler-NG leaves out the games that are still being played. A game you imported on Lichess without a result is not concerned.
* **No clocks and no Lichess analysis for the games.** Nibbler-NG asks for the opening name, but not for the clock times or for the computer evaluations of Lichess: the games carry no `[%eval]`. To get evaluations, analyse the game in Nibbler-NG and save it. Imported games come as you imported them. The chapters of studies come without clocks, but a chapter that Lichess has analysed (computer analysis requested in the study) comes with its `[%eval]` comments, which the entry File > PGN saved statistics > Evaluation reads.
* **The dates of the list.** For a game, when it started (for an imported game: the date of its PGN, or else when it was imported). For a chapter, when it was created, or the date of the game it holds. For a puzzle, when you played it. Nibbler-NG reads them from the `UTCDate` and `UTCTime` tags that Lichess writes, and shows them in the time zone of your computer (`2026-12-05 21:53`). A game without them shows its `Date` tag (`2026-12-05`), and a PGN file opened from your disk shows no date.
* **Puzzles as PGN.** Each puzzle becomes a game: its `Event` gives its ID, its rating and `solved` or `failed`, its `Site` its page on Lichess (`https://lichess.org/training/<id>`), its `FEN` the position where you had to play (the one that Lichess gives, after the move of the opponent), and its moves the solution.
* **The requests.** Nibbler-NG first asks `https://lichess.org/api/account` who the token belongs to. Then, for the games, `/api/games/user/<user name>` with `max`, `opening=true`, `pgnInJson=true` and `perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence,chess960`, plus `rated=true` for Rated, and `wonBy` or `lostBy` for Wins and Losses. Bookmarked asks for `/api/games/export/bookmarks`, Imported for `/api/games/export/imports`, Studies for `/api/study/by/<user name>/export.pgn?clocks=false&orientation=false` and Puzzles for `/api/puzzle/activity?max=<n>`. Lichess sends the games and the puzzles as ND-JSON, one object per line, and the imported games and the studies as PGN.
* **The list.** Its title says `Lichess: <user name> (<entry>)`, with the English name of the entry (`Rated`, for instance), whatever the language of the menus. The number typed in the box is not saved: the box offers 100 each time.

### Load Lichess game from clipboard

Accepted:

* `lichess.org/<id>` and `lichess.org/game/<id>`, with or without `https://` or `http://`, `www.`, `/white`, `/black`, a final `/`, a `?...` or `#...` suffix, and with spaces or line breaks around
* the ID alone, which is 8 letters or digits

Good to know:

* Whatever follows `?` or `#` is ignored: a ply number after `#` does not move the game, which always opens at its first position.
* In an address, an ID of 12 characters is cut to its first 8. Alone, only 8 characters work.
* The domain and the scheme must be in lower case. A sub-domain (`fr.lichess.org`), a port, several addresses or other text around the address are refused, with "The clipboard does not contain the URL or the ID of a Lichess game.".
* Seven pages of Lichess have a name with the shape of an ID: `analysis`, `features`, `insights`, `practice`, `streamer`, `timeline` and `training`. Alone or in an address ([`lichess.org/analysis`](https://lichess.org/analysis)), they are refused like any other text. Any other address whose first part is 8 letters or digits is taken for a game ID: if Lichess has no game of that name, you get "Lichess says: not found.".

Other points:

* **No token.** The command never sends it, so a saved token that Lichess rejects does not affect it.
* **No game in progress.** Lichess forbids outside help during a game: a game that is still being played is refused, with "This game is still being played. Nibbler-NG does not load Lichess games in progress.". Use the command once the game is over. A game you imported on Lichess without a result is not concerned.
* **The request.** `https://lichess.org/game/export/<id>?pgnInJson=true&clocks=false&evals=false`, in JSON, which says whether the game is over. The game becomes a list of one game, titled Lichess, with its date: Tree > Show PGN games list (Ctrl/Cmd+P) shows it, in place of the list of a PGN file opened before.
* **Variants.** A single game is not filtered. A Chess960 game opens, and Nibbler-NG warns you if the engine does not support Chess960. A game of another variant can fail to load, with an error box that names the move Nibbler-NG could not read.

### Load Lichess puzzle of the day

* **The request.** `https://lichess.org/api/puzzle/daily`, in JSON, never with the token: a saved token that Lichess rejects does not affect it. As with the other commands that load from Lichess, one request at a time, and none for 60 seconds after an HTTP 429.
* **The game.** Lichess sends the moves of the game, from its start up to the move of the opponent that sets the puzzle, then the solution. Nibbler-NG plays the moves of the game on a board, checks that the position reached is the one of the puzzle (pieces, side to move and castling rights), and opens the game at that position, where it ends. The game becomes a list of one game, titled Lichess: Tree > Show PGN games list (Ctrl/Cmd+P) shows it, in place of the list of a PGN file opened before, and a click on its line opens the game again at its first position. The engine is halted, as with any game loaded.
* **The solution.** Nibbler-NG keeps it apart, in memory, until it closes or loads another puzzle of the day: neither the move list, nor the arrow keys, nor File > Save this game... and File > Write PGN to clipboard show it. File > Show puzzle solution plays it from the position of the puzzle (see below), makes that line the main line, and goes back to the position of the puzzle: the right arrow then plays the solution. This ends the puzzle (see below). The moves already played at that position are kept: those that start the solution become its first moves, the others stay as variations. Run again, it doubles nothing. It asks nothing of Lichess. If no position of the game that is open is the one of the puzzle, after New game for instance, it gives "Load the Lichess puzzle of the day first.".
* **The position of the puzzle.** The one where the game loaded stops, as long as that game is open. Once the game has been replaced, as after a click in the games list or a saved game opened again, Nibbler-NG looks for that position in the game that is open: the last one in its main line (the game may have reached it before), else the first one in its variations.
* **Your moves.** As on Lichess, Nibbler-NG judges the moves you play from the position of the puzzle along its solution: the first one, then each one after a right move and its reply, until the puzzle ends. A line that leaves the solution is not judged any further, even if it comes back to the position of the puzzle. A right move becomes the main line, the status bar says "Correct, keep going." in green, and 500 ms later Nibbler-NG plays the reply of the solution, also as the main line. A wrong move gets "Not the move, try again." in red and is taken back 500 ms later, but it stays in the tree: if it was the first move played at that position, the move list shows it as the main line until the right move takes its place. A move that gives checkmate always solves the puzzle, even if it is not the one of the solution. The last move of the solution, or such a checkmate, gets "Puzzle solved!" in green. Nothing is played or taken back if the cursor moves within these 500 ms. These messages are in English in every language, and the status bar shows them, as its other short messages, even while the engine is starting.
* **No engine while you solve.** As on Lichess, the engine does not start until the puzzle ends, on any position of its game: Analysis > Go, Analysis > Go and lock engine, Play > Play this colour, Play > Start self-play, Analysis > Auto-evaluate line and Analysis > Auto-evaluate line, backwards are refused, and the status bar says "Solve the puzzle first, or show its solution." in yellow. Display > Online API asks nothing and shows nothing either, not even figures already received, since the infobox sorts the moves by them. This holds as long as the game of the puzzle is open, also after a click in the games list or a saved game opened again, and stops with New game or another game.
* **The end of the puzzle.** "Puzzle solved!" or File > Show puzzle solution ends the puzzle, as in the "view" mode of Lichess: the engine and the online API are free again, and your moves are no longer judged. Loading the puzzle of the day again starts it over. The state of the puzzle is kept in memory only: after Nibbler-NG restarts, a saved game of the puzzle is an ordinary game.
* **Its tags.** `Event` gives `Lichess puzzle of the day`, then the ID and the rating of the puzzle, `Site` its page on Lichess (`https://lichess.org/training/<id>`), `White` and `Black` the players of the game, also shown in the title of the window, and `Date` the day you load it, in the time zone of your computer (Lichess does not give the date of the game). A name that does not have the form of a Lichess user name becomes `?`, and a rating that is not a whole number is left out.
* **If the game does not match.** If a move of the game cannot be read, or if the position reached is not the one of the puzzle, the puzzle opens alone, at its position, with no moves, and its solution is kept apart in the same way. A solution that cannot be played gives "Lichess sent a reply that Nibbler-NG cannot read.".
* **A new puzzle about every 24 hours.** Lichess picks a new puzzle of the day when the current one is more than 24 hours old, so it does not change at a fixed time. Until then, the command loads the same puzzle.

### Opening explorer

The choice of Display > Online API is saved in `config.json` (`looker_api`).

* Once a Lichess explorer is chosen, Nibbler-NG asks explorer.lichess.org about the current position at startup and each time the position changes, for standard chess only and up to move 25 (Display > Allow API after move 25 lifts that limit). The answers are kept for the session. This is the one Lichess feature that contacts Lichess without you doing anything, as soon as it is chosen.
* In the line of the infobox, the number of games is rounded: 12.3k means about 12,300.
* Display > Lichess frequency arrows (Ctrl/Cmd+E) needs one of the two Lichess explorers: otherwise the status bar says "Lichess frequency arrows only! (API not selected)". This setting is not saved, and it turns off Book frequency arrows.
* If Lichess answers "429 Too Many Requests", Nibbler-NG shows that message in red for a few seconds and stops asking for 60 seconds. Other errors are silent: the infobox shows `API: ?`.
* Without a token, Nibbler-NG warns you, when you choose an explorer, that it "likely will not work".

### Error messages

Errors are shown in a box titled "Alert". The messages are in English in every language. When the token lacks the permission of Studies or Puzzles, no message is shown: Nibbler-NG opens the box of the token, which says so (see [The Lichess API token](#the-lichess-api-token)).

| Message | Meaning |
| --- | --- |
| `Please set a Lichess API token first (Display > Online API > Set Lichess API token).` | Load my Lichess games needs a token and none is saved |
| `The clipboard does not contain the URL or the ID of a Lichess game.` | what you copied is not one of the accepted forms |
| `This game is still being played. Nibbler-NG does not load Lichess games in progress.` | Load Lichess game from clipboard: the game is not over |
| `Load the Lichess puzzle of the day first.` | Show puzzle solution: no puzzle of the day loaded since Nibbler-NG started, or the game that is open does not reach its position |
| `Could not reach Lichess.` | the request failed: no network, DNS or firewall problem |
| `Lichess rejected the API token.` | HTTP 401: the token is wrong, expired or revoked |
| `Lichess says: not found.` | HTTP 404: no such game (wrong ID, deleted game, or an address that is not a game), or no puzzle of the day |
| `Lichess says: too many requests. Please wait a minute.` | HTTP 429: the three commands that load from Lichess (Load my Lichess games, Load Lichess game from clipboard and Load Lichess puzzle of the day) then send nothing to Lichess for 60 seconds |
| `Lichess asked Nibbler-NG to slow down. Please wait <n> seconds.` | one of the three commands got HTTP 429 less than 60 seconds ago: nothing is sent |
| `Nibbler-NG is already waiting for Lichess. Please wait.` | one of the three commands has not finished: Lichess asks for one request at a time |
| `Lichess replied with HTTP status <n>.` | any other error status |
| `Lichess sent a reply that Nibbler-NG cannot read.` | an answer of Lichess was not what Lichess normally sends |
| `Lichess did not say who the API token belongs to.` | the answer to the first request had no user name |
| `No data found.` | Lichess sent no game, no chapter and no puzzle that Nibbler-NG can use, or none of the type you chose |
| `"<move>" -- <error>` | a game arrived but one of its moves cannot be read, a variant Nibbler-NG cannot play for instance |

The 60 seconds after an HTTP 429 follow the rule of Lichess, which asks to wait a full minute. Nibbler-NG sets no time limit of its own on a request: if Lichess never answered, the three commands would keep giving "Nibbler-NG is already waiting for Lichess. Please wait." until the request fails or Nibbler-NG is restarted.

## Check for a new version

With File > Check for a new version at startup ticked (`check_new_version`, on by default), Nibbler-NG sends one request at each start, once its window is ready: `https://api.github.com/repos/deuza/nibbler-ng/releases/latest`, without a token. This address of the GitHub API gives the latest published release, never a draft or a pre-release. Nibbler-NG compares its tag (`v4.1.0`, for instance) with its own version: if the tag is newer, it shows the box, and otherwise nothing. The tag must be three numbers, `v4.1.0` or `4.1.0`: any other tag is ignored.

* **Silent on failure.** Without a network, when GitHub cannot be reached or answers with an error (such as the limit of 60 requests per hour of its API without a token), or when its answer cannot be read, nothing is shown: Nibbler-NG only writes one line in the console of its main process, `Check for a new version: ...`, which shows in the terminal when Nibbler-NG is started from one, on Linux for instance.
* **Outside the page.** The request is made by the main process of Electron, not by the interface: the content security policy of the page does not have to allow GitHub.
* **Nothing downloaded.** Open the download page opens `https://github.com/deuza/nibbler-ng/releases/latest` in your browser, and Later closes the box. Nibbler-NG never downloads or installs anything: to update, install the new release as you installed this one.
* **Nothing remembered.** Later only closes the box: it comes back at the next start, as long as that release is the latest one and is newer than yours.

## Evaluations in the PGN

With File > PGN saved statistics > Evaluation ticked (`pgn_eval_command`, on by default), each saved move gets a `[%eval]` command in its comment, from White's point of view, in pawns (`#N` or `#-N` for a forced mate):

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

When a PGN file is opened with the option on, Nibbler-NG reads the `[%eval]` command of each comment and puts its value on the graph and the evaluation bar, without running the engine. As soon as the engine analyses a position again, its own evaluation takes over. A value read from the file and not touched since is written back unchanged on the next save. The other PGN statistics (EV, CP, N, WDL...) are written as text, are never read back, and can be combined with it. With the option off, the `[%eval]` commands of a file are ignored, and none is written.

## PGN export fixes

These two are bug fixes rather than features, so they are always active. They only change the PGN text that Nibbler-NG saves or copies to the clipboard. The move list on screen is not affected.

**Black move numbers after a variation or a comment** (upstream issue #100). The PGN standard (section 8.2.2.2) wants a Black move to carry its move number when a variation or a comment comes between it and the previous White move. Nibbler left it out:

```text
Before:  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
After:   2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistics for moves the engine never reported** (upstream issue #274). An engine like Stockfish only reports its MultiPV lines (3 by default), so a move played outside them got no comment at all in the saved PGN, even though the graph showed a value for it. Such moves now get their statistics (EV, CP, WDL, depth, as selected in the menu) from the analysis of the position they lead to, which is exactly what the graph displays. Moves the engine did report are written as before.

## PGN reading fixes

This one is a bug fix too, so it is always active. It only changes how Nibbler-NG reads the moves of a PGN, from a file or from the clipboard.

**Castling written without all its dashes.** Some PGN files write a castling sloppily, such as `O-OO` for `O-O-O`. Before this fix, Nibbler-NG knew only `O-O` and `O-O-O`, also written with zeros or in lower case, so it took `O-OO` for an ordinary move and refused the whole game:

```text
10. Bd2 O-OO 11. c4    ->    "O-OO" -- invalid destination
```

Nibbler-NG now removes the dashes of a castling and counts its `O`, zeros counting as `O`: two for `O-O`, three for `O-O-O`. So `O-OO`, `OO-O`, `OOO` and `0-00` are `O-O-O`, and `OO` is `O-O`. The castling read must still be legal: when it is not, the game is refused with `illegal castling`, as before. Zeros alone, as `00` or `000`, are not read as a castling: they look like move numbers, which are skipped.

## Play against an engine

The [README](README.md#play-against-an-engine) presents Play > Play against an engine... and its box. The details:

* **What the box offers.** It goes by what the engine announced when it started (its UCI `option` lines). An engine that announces `UCI_LimitStrength` and `UCI_Elo` gets the Elo field, with the `min` and `max` of its `UCI_Elo`. An engine of the Lc0 family (see `leelaish_names` in [Settings files](#settings-files)) that announces `WeightsFile` and `ClearTree` gets the Maia levels (see [Maia networks included](#maia-networks-included)). Any other engine plays at full strength, as with Play > Play this colour. Until the engine has answered `uciok` and `readyok`, the box says `Waiting for the engine...`, then it is drawn again.
* **Why these two options.** `UCI_LimitStrength` and `UCI_Elo` are the two settings that the UCI protocol itself defines to limit the strength of an engine, so one code serves every engine that follows it, with the bounds that each one announces. The other ways are each engine's own: a `Skill Level` whose scale changes from one engine to the next, personalities, an Elo under another name. Each would need code of its own, to be kept up with the versions of its engine: Nibbler-NG leaves them out.
* **Engines tried.** On Linux, with their official builds: Stockfish 19, which accepts 1320 to 3190, and Arasan 26.1, which accepts 1000 to 3450. Lc0 0.32.1 announces neither option.
* **An Elo is a rough guide.** The engine alone turns the number into a way of playing, on a scale of its own. The Stockfish project says of its scale: "This Elo rating has been calibrated at a time control of 120s+1s and anchored to CCRL 40/4" ([UCI Protocol and Stockfish Commands](https://official-stockfish.github.io/docs/stockfish-wiki/UCI-Protocol-and-Stockfish-Commands.html)), which is a rating among engines, at their time control. A rough test of ours, a position where a knight can take a queen left hanging, tried 12 times per setting at 0.3 second a move: Stockfish 19 at 1320 and Arasan 26.1 at 1000 both took the queen 6 times. A lower number on one engine does not promise a weaker opponent than a higher one on another.
* **What the engine is sent.** Nothing when the game starts, and nothing while the opening book gives the moves. Before its first search of the game, the engine gets `setoption name UCI_LimitStrength value true` and `setoption name UCI_Elo value 1500` (for 1500), once, and each of its moves is then asked with `go movetime 1000`. For a Maia level, it gets `setoption name WeightsFile value` followed by the file of the network, then `setoption name ClearTree value true`, and each move is asked with `go nodes 1`. To see it, Dev > Logging > Use logfile... writes the exchanges to a file, where the lines sent to the engine start with `-->`.
* **One second per move.** At a chosen Elo, the engine plays by time, whatever Engine > Limit - auto-eval / play and Engine > Limit by time instead of nodes say. A limited Stockfish picks its weakened move at a low depth, then goes on searching up to its limit: with the 10,000,000 nodes that a new engine gets for play, it took 12.7 seconds a move at Elo 1320, on one thread. And Arasan ignores a limit in nodes. The time is the `play_movetime` key of `config.json`, in milliseconds, which no menu sets: 1000 by default, any number from 1 up.
* **Full strength back before any other search.** The strength is for the moves that the engine plays against you in that game. Before any other search (Analysis > Go, Analysis > Go and lock engine, Analysis > Auto-evaluate line, Play > Start self-play), Nibbler-NG first gives the engine back what it had: `UCI_LimitStrength` and `UCI_Elo` return to the values of your `engines.json` if you set them there, else to `false` and to the default that the engine announced, and `WeightsFile` returns to your network, or to the default that Lc0 announced, `<autodiscover>`. The reason: at the end of a search, a limited Stockfish puts its weakened move at the head of its lines. With the limit left on, the analysis of the starting position showed 1. d4 or 1. c4 at the head, in place of 1. e4, 3 times out of 4 in our test.
* **Never saved.** The strength is kept in memory with the game, never in `engines.json`. `config.json` only keeps the last one chosen, under `play_elo`, which the box offers again, brought within the bounds of the engine. An engine restarted during the game (Engine > Restart engine) gets the strength again at its next move.
* **The game and its end.** The box starts the game as File > New game does, turns the board to your side as Display > Flip board does, and makes the engine play the other side as Play > Play this colour does. The strength then lasts as long as the game: after a move taken back or an analysis, Play > Play this colour (F9) plays at that strength again, for either side, and the status bar shows it. It ends when another game is opened (File > New game, a PGN, a FEN, a game or a puzzle from Lichess) or started from the box. It only holds for the engine it was chosen for: another engine chosen during the game plays at full strength, at its own limit.
* **Options changed meanwhile.** If something else changes the same options during the game, such as Engine > Weights > Lc0 WeightsFile... or a custom script (Engine > Custom scripts), Nibbler-NG sees it before the next move of the game and sends the strength again. A network chosen in the menu is yours from then on: it is the one that comes back for the analysis.
* **The box.** An Elo that is not a whole number within the bounds is refused in red: `Please enter a whole number from 1320 to 3190.` Enter, in the Elo field, checks the number then asks for the colour: `Now click White, Black or Random.` A click on an engine of the list does what Engine > Choose known engine... does: an engine that Nibbler-NG has never started first gets the box of its node limit, then the box of the game comes back. With no engine running, the box only lists the engines, or sends you to Engine > Choose engine... The puzzle of the day of Lichess does not block the box: the new game takes the place of the puzzle.
* **What it does not do.** No clock, no rating of yours, no Chess960, no handicap but the strength. A game of the box is an ordinary game of Nibbler-NG, from the starting position, that you can save, analyse or leave at any time.
* **Nothing leaves your machine.** The engine runs on your computer and the networks are files of the application: the box and the game make no request.

## Engines included

The [README](README.md#engines-included) lists the engines that come with Nibbler-NG, and what happens on the first start. The details:

* **First start.** An engine gets its entry in the `engines.json` of the settings folder when its box shows, and each value you click is written at once. Each box gives the folder and the file of its engine, and its name (`Stockfish 19, bundled with Nibbler-NG`, for instance), then offers 1, 1,000, 10,000, 100,000, 1,000,000 and 10,000,000 nodes, or Unlimited. If you close a box without choosing (Escape), the next boxes do not show, and Nibbler-NG asks for those limits the first time you choose those engines.
* **Where.** The `engines` folder is next to `nibbler-ng.exe` on Windows, and next to `nibbler-ng` on Linux (`/opt/nibbler-ng/engines` or `~/.local/share/nibbler-ng/engines` with `install.sh`). Its own `engines.json` lists the engines in the format of the `engines.json` of the settings folder, with paths relative to the `engines` folder and a `name`, shown in Engine > Choose known engine...
* **Updates.** Only stable releases of the engines are included, never a release candidate nor a development build. Nibbler-NG never updates the engines it comes with: a new version of an engine comes with a new release of this fork. The folders have no version number, so an engine keeps its settings from one release to the next when the new release is installed in the same place, as `install.sh` does when you make the same choice, for all the users or for you only.
* **A new release in another folder.** The engines are remembered by their full path, in `engines.json` and under `path` in `config.json`. A new release extracted into another folder (the folders of the archives carry the version) keeps starting the engine of the old folder while that folder exists, and says "Engine not found..." once it is deleted. Choose the engine of the new folder in Engine > Choose known engine...: Nibbler-NG asks for its node limit, as for any new engine. The opening book included, remembered by its type, is found again without this step.
* **Missing files on Windows.** The `engines.json` of the `engines` folder lists under `requires` the DLLs that Lc0 needs: `MSVCP140.dll`, `VCRUNTIME140.dll`, `VCRUNTIME140_1.dll` and `VCOMP140.DLL`. Before it starts an engine included, Nibbler-NG looks for them next to the engine, then in `%SystemRoot%\System32`. If one is missing, Nibbler-NG does not start that engine and says which files Windows lacks: in blue at startup, where it starts the next engine instead, and in a box when you choose that engine.
* **Homebrew on macOS.** Nibbler-NG looks for Lc0 and Stockfish in `/opt/homebrew/bin` (Apple Silicon), then in `/usr/local/bin` (Intel). Homebrew keeps them up to date, and their paths do not change, so they keep their settings. Homebrew installs a network with Lc0, which Lc0 finds by itself: the line `Found pb network file: ...` names it at startup. Gatekeeper does not block these engines, which come from Homebrew.
* **Licences and sources.** Lc0 and Stockfish are free software under the GPL v3, like Nibbler-NG. The `stockfish` folder holds the licence (`Copying.txt`) and the complete sources of Stockfish, as the Stockfish project publishes them. The `lc0` folder holds the licence of Lc0 (`COPYING`), those of the libraries it comes with (DNNL under the Apache 2.0 licence, mimalloc under the MIT licence), and the sources of Lc0 0.32.1 in `lc0/src`.
* **Provenance.** `release.sh` checks the official archives of the engines against the SHA256 of `files/scripts/engines.lock`, which also gives their official addresses (see "Build it yourself"): this fork vouches for where the engines come from, not for how they were built.

## Opening book included

The [README](README.md#opening-book-included) presents the opening book that comes with Nibbler-NG, and the box that offers it on the first start. The details:

* **Where.** `books/gnuchess/book.bin`, in the folder of the application: `resources/app`, next to `nibbler-ng.exe` on Windows and next to `nibbler-ng` on Linux (`/opt/nibbler-ng/resources/app` or `~/.local/share/nibbler-ng/resources/app` with `install.sh`), and `Nibbler-NG.app/Contents/Resources/app` on macOS. In this repository, `files/src/books/gnuchess/` also holds a `README.md` on its provenance.
* **First start.** Nibbler-NG offers the book when it finds no `config.json` in the settings folder as it starts, and finds `book.bin`. The box comes after the boxes of the node limits of the engines included. If you close one of those with Escape, the box of the book does not show either. Use this book loads the book, ticks Play > Reload book at startup and writes `config.json` at once.
* **Settings.** The last book loaded is kept in `config.json` under `book_type` and `book_path`: `polyglot` or `pgn` with the path of the file, or `bundled` with an empty path for the book included. At startup, with Play > Reload book at startup, `bundled` loads the `book.bin` of the running installation. If that file is missing, Nibbler-NG says so in red, as for a book that has been moved, and stops trying. Each load writes `Loaded Polyglot book: <path>` in Dev > Show error log, and each unload `Unloaded Polyglot book: <path>`, with `Book unloaded` in the status line (`PGN` in place of `Polyglot` for a PGN book).
* **Content.** The source of the book holds 145,716 games of masters, from 1792 to 2000, most of them between 1980 and 1995: its theory stops in the mid-1990s. Measured with Stockfish 19, at 1.5 million nodes per position, on 600 games drawn as Nibbler-NG does in self-play (moves drawn by their weights, for both sides, up to 10 moves): 75% of the positions where the book ends are within half a pawn, 95% within a pawn, and none beyond 2.13 pawns. A line of the book lasts 17.5 plies on average, and reaches the limit of 10 moves in 52% of the games.
* **Size.** The book adds 1.8 MB to the compressed archives, and 2.9 MB once they are extracted.
* **Licence.** Public domain. The `copyright` file of the Debian package says: "This opening book is in the public domain." Stuart Cracraft and Simon Waters put it together and cleaned it up, from "FREE game collections" of the University of Pittsburgh chess server which, in the words of Stuart Cracraft, "are NOT copyrighted and are PUBLIC".
* **Provenance.** The file is the `book.bin` of the package `gnuchess-book` of Debian and Ubuntu, unchanged: its versions 1.02-2.1 and 1.02-2.2 hold the same file. The package compiles it with `gnuchess --addbook` from `book_1.02.pgn.gz`, which the GNU project publishes with its signature on <https://ftp.gnu.org/gnu/chess/>. GNU Chess only takes the games where it knows one of the players, from its list of grandmasters.
* **Checksum.** 2,885,728 bytes, SHA256 `4b59fd532267a3508f63780c40fd9b91ff13f7f75654abb5c934885ae36ea6a0`. To compare it with that of the package, on Debian or Ubuntu:

```sh
apt-get download gnuchess-book
dpkg-deb --fsys-tarfile gnuchess-book_*.deb | tar -xO ./usr/share/games/gnuchess/book.bin | sha256sum
```

## Maia networks included

The [README](README.md#maia-networks-included) presents the Maia networks that come with Nibbler-NG, which Play > Play against an engine... offers as levels. The details:

* **Where.** `networks/maia`, in the folder of the application, the one that holds the opening book (see [Opening book included](#opening-book-included)): the nine networks, `maia-1100.pb.gz` to `maia-1900.pb.gz`, their licence (`LICENSE`) and a `README.md` on their provenance. The box offers one level per file named `maia-<number>.pb.gz` that it finds there.
* **Out of the reach of Lc0.** Left to itself, Lc0 looks for a network next to its own executable, and takes the most recent file it finds. These ones are kept in the folder of the application, where Lc0 does not look: Lc0 never loads one by itself, and only gets one for the moves of a game at a Maia level.
* **Which Lc0.** The levels need the `ClearTree` option of Lc0, which it has had since version 0.31 and only announces when it is started with `--show-hidden`: Nibbler-NG passes that flag to an engine whose file name contains `lc0`. Lc0 0.32.1 has it: it is the version that comes with the Windows archive, and that of Homebrew in December 2026. On Linux, no Lc0 comes with Nibbler-NG, and Debian has no package of it: the levels are there for those who have their own Lc0. Without `ClearTree`, the box only offers full strength, and says `The Maia levels need Lc0 0.31 or later, and lc0 in the name of its file.`
* **Why ClearTree.** When its network changes, Lc0 starts a new cache of evaluations but keeps its search tree, and the search of a position that is already in the tree answers from it. Without `ClearTree`, with Lc0 0.32.1, a level asked for one node played the best move of the analysis made just before, and an analysis showed the move of the level. Nibbler-NG sends `ClearTree` after each change of network that the game makes, when it gives a level and when it gives your network back.
* **How a level plays.** At one node (`go nodes 1`), as its authors say: "a nodes limit of 1 is what we use". The network gives the move it finds the most likely, without any search, so the same position always gets the same move. The opening book varies the first moves. Play > Temperature varies the others, at some cost to their quality: at 1.0, in two series of 16 games, the level 1100 answered 1. e4 with four then five different moves, e5 most often (12 then 6 times), and at 0, with e5 in all 12 games.
* **A label, not a rating.** The number of a level is the rating of the Lichess players whose games trained its network. The authors add: "the models are also stronger than the rating they are trained on since they make the _average_ move of a player at that rating". On Lichess, their bots `maia1`, `maia5` and `maia9` play the networks 1100, 1500 and 1900 with an opening book: on 12 December 2026, they were rated 1477, 1419 and 1618 in blitz, and 1500, 1644 and 1759 in rapid.
* **No level under 1100.** Maia has no network for Lc0 under 1100. Maia-2 and Maia-3, the later models of the same team, are not networks for Lc0: they run with Python and PyTorch, which Nibbler-NG does not come with.
* **Size.** The nine networks weigh 11.6 MB, in the archives as once extracted: they are already compressed.
* **Licence.** GPL-3.0, the licence of the repository of their authors, whose `LICENSE` file is in the folder, unchanged. That repository also holds the code that trained them.
* **Authors.** Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg and Ashton Anderson, who ask to be cited by their paper: [Aligning Superhuman AI with Human Behavior: Chess as a Model System](https://arxiv.org/abs/2006.01855) (KDD 2020).
* **Provenance.** The files are those of the release v1.0 of the repository [CSSLab/maia-chess](https://github.com/CSSLab/maia-chess), unchanged, and the same as those of its `maia_weights` folder.
* **Checksums.** 11,573,815 bytes in all. SHA256:

| File | Bytes | SHA256 |
| --- | --- | --- |
| `maia-1100.pb.gz` | 1,313,193 | `e1cf1cd0c96b8a4fa6a275f4b9fd54ed1ffebf9fe44641b9fceded310e9619c4` |
| `maia-1200.pb.gz` | 1,249,692 | `ead4ba953f233ae732999ebc1e2b675378148527ebcfad2f0acbc5e4c224d98e` |
| `maia-1300.pb.gz` | 1,244,431 | `36195f87bf4761834baa0bf87472b18509a7261a9d7d6f1a8443261369a733f2` |
| `maia-1400.pb.gz` | 1,328,977 | `d5353ea6766356dad2d28920c6692f37a5f30963767f1a3105d33b4d0af011e8` |
| `maia-1500.pb.gz` | 1,258,199 | `35ab6f20421d59e1df3b17c5a5016947af4c6761368ef84044a9a9c7619a9a00` |
| `maia-1600.pb.gz` | 1,313,870 | `d2c9e5948581acf4b9fc0b1e720c5dc0fe64ce80cfc4a239d3f8a42e1176c876` |
| `maia-1700.pb.gz` | 1,313,415 | `d277eacd792d340a30abb464dc65127254e65cac57abca17facc469889b96478` |
| `maia-1800.pb.gz` | 1,289,431 | `0031ad7c4256b1fd09fbebd28418d644d68b26cd2a45df4967ccf5c7ec9c4965` |
| `maia-1900.pb.gz` | 1,262,607 | `e2f565f42d7cd9f122557e6dc4eb84e5bbaedceda1d404dc485d3611c7c97a12` |

To compare them with those of the authors, in an empty folder:

```sh
for n in 1100 1200 1300 1400 1500 1600 1700 1800 1900
do
    curl -sSLO "https://github.com/CSSLab/maia-chess/releases/download/v1.0/maia-$n.pb.gz"
done
sha256sum maia-*.pb.gz
```

## Installation scripts

* **`install.sh`** (Linux) first asks where to install Nibbler-NG. For all the users, the choice of Enter: in `/opt/nibbler-ng`, with the command `/usr/local/bin/nibbler-ng`, and the menu entry and the icons in `/usr/local/share`. For you only: in `~/.local/share/nibbler-ng`, with the command `~/.local/bin/nibbler-ng`, and the menu entry and the icons in `~/.local/share` (`$XDG_DATA_HOME` takes the place of `~/.local/share` in both folders, when it holds an absolute path, as the XDG Base Directory Specification says). Before any download, it asks before it replaces an earlier installation, and refuses to replace a folder that is not an installation of Nibbler-NG. Only an installation for all the users needs `sudo`, which the script asks for at once, and that installation belongs to root, as the files of a package do. The script then downloads the latest release, checks the archive against the `SHA256SUMS` list of that release, and installs it. It needs `curl` and `sha256sum`, works in a temporary folder, and removes that folder when it ends, even after an error, a refusal or Ctrl-C. An installation of the other kind is left as it is, and the script says so. An installation of Nibbler in `/opt/nibbler` is left as it is too. It does not check the OpenPGP signature of that list: see [Verifying a release](#verifying-a-release). The menu entry starts Nibbler-NG by its full path, with `--no-sandbox`, a Chromium option that turns off the sandbox of the browser engine. When both installations exist, your menu shows the one for you only: both menu entries are named `nibbler-ng.desktop`, and the one in your home folder comes first. The command `nibbler-ng` works once its folder is in your `PATH`. The `~/.profile` that Debian gives a new account adds `~/.local/bin` at login when that folder exists, so after a first installation for you only, the command works from your next login.
* **`install_mac.sh`** (macOS) builds `Nibbler-NG.app` on your Mac from the sources of the release and from the official Electron, whose archive it checks against Electron's list of checksums. It first asks where to put it. For all the users of the Mac, the choice of Enter: in `/Applications/Nibbler-NG`, with `sudo`, which asks for the password of an administrator, and the application then belongs to root, as the applications installed by an administrator do. For you only: in `~/Applications/Nibbler-NG`, without `sudo`. Before any download, it asks before it replaces an earlier `Nibbler-NG.app`, and refuses to replace one that is not Nibbler-NG, or to use a `Nibbler-NG` folder that holds no `Nibbler-NG.app`. It works in a folder of its own, that `mktemp` creates in the temporary folder of your account (or in `/tmp` when `TMPDIR` is not set), with a name that cannot be guessed, so that no other account of the Mac can plant a folder there before it, nor change what it builds. It takes the Electron of your processor (arm64 or x64, after `uname -m`), downloads the zip of the tag of the release from this repository, and gives the application the identifier `com.deuza.nibbler-ng`. Next to `Nibbler-NG.app`, the folder holds `Nibbler-NG on GitHub.webloc`, a link that the Finder opens in your browser, on the page of this repository. Up to version 4.1.0, the script put `Nibbler-NG.app` straight into `~/Applications`: an installation for you only removes that copy once the new one is in place. An installation of the other kind is left as it is, and the script says so. Once the application is in place, the script removes its work folder, as it does after an error, a refusal or Ctrl-C, and shows the application in the Finder, when the Finder can be reached.
* **As root.** Run the scripts from your own account: they use `sudo` only for an installation for all the users, and when they run as root, they install without it. Do not start Nibbler-NG as root: Electron refuses to start it as root without `--no-sandbox` (`Running as root without --no-sandbox is not supported`), and that option turns off the sandbox of Chromium. The menu entry of `install.sh` passes that option, the command `nibbler-ng` does not.
* **Removing Nibbler-NG.** After an installation for all the users by `install.sh`, run `sudo rm -r /opt/nibbler-ng /usr/local/bin/nibbler-ng /usr/local/share/applications/nibbler-ng.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler-ng.png /usr/local/share/icons/hicolor/scalable/apps/nibbler-ng.svg`. After an installation for you only, run `rm -r ~/.local/share/nibbler-ng ~/.local/bin/nibbler-ng ~/.local/share/applications/nibbler-ng.desktop ~/.local/share/icons/hicolor/512x512/apps/nibbler-ng.png ~/.local/share/icons/hicolor/scalable/apps/nibbler-ng.svg`. On macOS, move the `Nibbler-NG` folder of `/Applications` or of `~/Applications` to the Trash. The settings of each account stay in its settings folder (see [Settings files](#settings-files)).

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

`gpg --verify` must report a good signature from `root@deuza.net`, made by the key whose fingerprint is shown above, and `sha256sum` must report `OK` for the archive you downloaded. On Windows, `Get-FileHash nibbler-ng-4.1.0-windows.zip -Algorithm SHA256` in PowerShell gives the checksum to compare with the line of `SHA256SUMS`, and Gpg4win provides `gpg`.

gpg may add a warning that the key "is not certified with a trusted signature". It does not concern the signature, which is valid: it means that nothing on your machine yet states that this key really belongs to the maintainer, since anyone can create a key with any name. That is what the fingerprint is for. Compare the one shown by gpg with the one above, which is also given in the release notes. If they match and you have an OpenPGP key of your own, you can certify this key on your machine only, and the warning goes away:

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Without a key of your own, the warning stays. Once the fingerprint has been checked, it can be ignored.

## Build it yourself

You don't have to take the archives on trust either: you can build them yourself, from the signed tag, and compare.

```bash
git clone https://github.com/deuza/nibbler-ng.git
cd nibbler-ng
git verify-tag v4.1.0
git checkout v4.1.0
sh files/scripts/release.sh
```

`git verify-tag` checks the signature of the tag against the keys of your gpg keyring, so the maintainer's key must be there first. If gpg answers `No public key`, get the key with the first command of "Verifying a release", or from a keyserver:

```bash
gpg --keyserver hkps://keys.openpgp.org --recv-keys F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Then run `git verify-tag v4.1.0` again. It must report a good signature from `root@deuza.net`. If it shows a `Primary key fingerprint` line, that line must be the fingerprint given above. As with `gpg --verify`, it also shows the warning about certification, for the same reason.

If the release comes with engines, that is if its `files/scripts/engines.lock` lists some, place their official archives in `files/scripts/engines_zipped` before running `release.sh`, which checks them but never downloads them. From the root of the clone:

```bash
mkdir -p files/scripts/engines_zipped
awk '$1 == "archive" { print $5 }' files/scripts/engines.lock |
	(cd files/scripts/engines_zipped && xargs -n 1 curl -fLO)
```

`files/scripts/release.sh` then:

* Downloads the official Electron archives named in `files/scripts/builder.py`, and checks them against Electron's own list of checksums.
* Refuses to build if `files/src`, `files/res`, `files/engines` or `files/scripts/engines.lock` differ in any way from the commit.
* Checks the archives of the engines against the SHA256 of `files/scripts/engines.lock`, and stops if one is missing or differs. For a missing archive, it gives its official address.
* Runs `builder.py`, puts the engines in the `engines` folder of each build, with the sources of Lc0 fetched by git at the commit given in `engines.lock`, then creates the archives and their `SHA256SUMS` in `files/scripts/dist`, with every date set to the date of the commit (or to `SOURCE_DATE_EPOCH` if you set it: leave it unset to get the published archives) and with permissions, file order and owners normalised.

Built with the same tools (GNU tar, gzip and Info-ZIP zip), your archives are identical to the published ones, byte for byte, so the two `SHA256SUMS` files are identical too. If your versions of these tools give a different archive, compare the contents instead, which must be identical whatever the tools:

```bash
mkdir published mine
tar -xzf /path/to/the/downloaded/nibbler-ng-4.1.0-linux.tar.gz -C published
tar -xzf files/scripts/dist/nibbler-ng-4.1.0-linux.tar.gz -C mine
diff -r published mine && echo "Identical contents"
```

The script needs `git`, `curl`, `sha256sum`, `python3`, `zip`, GNU `tar` and `gzip`, plus `find`, `sort`, `touch` (GNU coreutils, for `touch -d @SECONDS`), `chmod`, `awk` and `sed`. It is written for a POSIX shell and has been tested on Debian.

## Running from the sources

To run Nibbler-NG straight from the sources, install Electron 45.7.0 (for instance `npm install -g electron@45.7.0`), then run `electron .` in `files/src`. Nibbler-NG then has no `engines` folder, but it has the opening book, which is part of the sources. It uses the same settings folder as an installed Nibbler-NG: on Linux, set `XDG_CONFIG_HOME` to another folder to keep them apart. As root, Chromium also needs `--no-sandbox`. Only when it is started this way, Nibbler-NG checks its translations at startup and writes in the terminal, for each language, the entries that French has and that language lacks (`Español missing: Coordinates`, for instance). The entries that Nibbler-NG adds to the menus are translated into French only, so each other language lists them.

## Testing a change

**In an installed release.** The sources are the `resources/app` folder of an installation. Keep a copy of it, then copy `files/src` over it. On Windows, in PowerShell, from the root of the clone, with the folder of the release in `$R`:

```powershell
Copy-Item -Recurse "$R\resources\app" "$R\resources\app.before-test"
robocopy files\src "$R\resources\app" /MIR
```

To go back, delete `app` and rename `app.before-test` to `app`. To start from new settings, rename the settings folder while Nibbler-NG is closed (`Rename-Item "$env:APPDATA\Nibbler-NG" "Nibbler-NG.before-test"`): the next start is a first start. Renaming it back restores your settings.

**Errors of Lichess.** They are hard to get on purpose, and causing a 429 would abuse Lichess, so they are simulated in the console of the interface: Dev > Toggle Developer Tools, Console tab (if it refuses to paste, type `allow pasting`). Keep the real function first, with `nibbler_fetch = window.fetch.bind(window)`, then replace it:

| Paste in the console | Then a Lichess command gives |
| --- | --- |
| `window.fetch = () => Promise.resolve(new Response("", {status: 429}))` | `Lichess says: too many requests. Please wait a minute.`, then `Lichess asked Nibbler-NG to slow down. Please wait <n> seconds.` |
| `window.fetch = () => Promise.reject(new TypeError("Failed to fetch"))` | `Could not reach Lichess.` |
| `window.fetch = () => Promise.resolve(new Response("<html>oops</html>"))` | `Lichess sent a reply that Nibbler-NG cannot read.` |
| `window.fetch = (u, o) => new Promise(r => setTimeout(r, 20000)).then(() => nibbler_fetch(u, o))` | each request waits 20 seconds, time to see `Nibbler-NG is already waiting for Lichess. Please wait.` |

`window.fetch = nibbler_fetch` puts things back. The opening explorer goes through the same function, and the check for a new version, made by the main process, is not affected.

**Under Linux without a screen.** Nibbler-NG runs under a virtual screen (`xvfb-run`), driven by Playwright (`_electron.launch`), with `--no-sandbox` as root and `XDG_CONFIG_HOME` pointing to a new folder for settings of its own. The menus are clicked from the main process (`Menu.getApplicationMenu()`), and `hub`, `config` and `engineconfig` can be read in the page. The boxes of the interface do not wrap their lines and hide what goes beyond their right edge: measure each new box at the default width of the window, 1280 pixels (`fullbox_content.scrollWidth - fullbox_content.clientWidth` must be 0 or less). To check what an engine really receives, wrap the `stdin.write` of its process (`hub.engine.exe`): a `setoption` sent while a search runs waits in a queue, and only leaves once that search has ended.
