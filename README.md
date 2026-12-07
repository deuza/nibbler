[![License: GPL v3](https://img.shields.io/badge/license-GPL_v3-blue.svg?style=plastic)](https://www.gnu.org/licenses/gpl-3.0.html)
![Hack The Planet](https://img.shields.io/badge/hack-the--planet-black?style=plastic&logo=Debian&logoColor=white)
![Built With Love](https://img.shields.io/badge/built%20with-%E2%9D%A4%20by%20DeuZa-red?style=plastic)

![GitHub release](https://img.shields.io/github/v/release/deuza/nibbler-ng?label=release&style=plastic)
[![GitHub last commit](https://img.shields.io/github/last-commit/deuza/nibbler-ng?style=plastic)](https://github.com/deuza/nibbler-ng/commits/main)
![GitHub commit activity](https://img.shields.io/github/commit-activity/t/deuza/nibbler-ng?style=plastic)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/deuza/nibbler-ng?style=plastic)

![Electron](https://img.shields.io/badge/Electron-45.6.1-47848F?style=plastic&logo=electron&logoColor=white)
[![Lc0](https://img.shields.io/badge/Lc0-0.32.1-blue?style=plastic)](https://lczero.org)
[![Stockfish](https://img.shields.io/badge/Stockfish-19-blue?style=plastic)](https://stockfishchess.org)
[![Lichess](https://img.shields.io/badge/Lichess-API-000000?style=plastic&logo=lichess&logoColor=white)](https://lichess.org)

# Nibbler-NG

**English** | [Français](README.fr.md)

Nibbler-NG is a real-time analysis GUI for chess engines. It runs [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) in the background and constantly shows what the engine thinks of the current position, and it also works with traditional engines such as [Stockfish](https://stockfishchess.org/). You can load and analyse games, make the engine look at chosen moves, play against it, and let it play against itself.

Nibbler-NG is a fork of the official Nibbler, under the same GPL-3.0 licence, with its own name, its own releases and its own documentation, which you are reading. It keeps the keyboard shortcuts of Nibbler and the format of its settings files, and adds:

* a **current Electron**: 45.6.1, where the official builds still ship Electron 9.4.4, out of support since March 2021
* an **evaluation bar** next to the board
* **board coordinates**
* **evaluations that survive saving and reopening a PGN** (`[%eval]`)
* the **opening book reloaded at startup**
* **your Lichess games, studies and puzzles**, loaded with your Lichess API token, or a single game from its URL or its ID
* a **check for a new version** at startup
* **menus entirely in French**, the entries of Nibbler-NG included
* two **fixes to the PGN export**
* **engines included**: Lc0 and Stockfish in the Windows archive, Stockfish in the Linux archive, so that Nibbler-NG can analyse from the first start; on macOS, the Lc0 and Stockfish of Homebrew, if they are installed
* an **opening book included**, that of GNU Chess, offered on the first start
* two **safe defaults**: a new engine no longer starts an endless search, and a new installation starts without hardware acceleration for the interface
* **releases you can verify**: archives built in a reproducible way, with checksums signed by the maintainer's OpenPGP key

![Stockfish analysing the Opera Game, with the evaluation bar and the coordinates switched on](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analysing the Opera Game (Morphy, Paris 1858) after 9...b5, with the evaluation bar and the coordinates switched on. The graph was filled from the `[%eval]` comments of the PGN file.*

This README explains how to install and use Nibbler-NG. Its technical details (the settings files and how to copy those of Nibbler, Electron, what leaves your machine, the details of the Lichess commands and their error messages, the check for a new version, the PGN, the engines and the opening book included, the installation scripts, verifying a release, building one, running from the sources) are in [TECHNICAL.md](TECHNICAL.md).

## Installation

The archives are attached to each release, in the [Releases](https://github.com/deuza/nibbler-ng/releases) section of this repository. For version 3.2.0:

* **Windows**: `nibbler-ng-3.2.0-windows.zip`. Extract it anywhere and run `nibbler-ng.exe`.
* **Linux**: `nibbler-ng-3.2.0-linux.tar.gz`. Extract it with `tar -xzf nibbler-ng-3.2.0-linux.tar.gz` and run `nibbler-ng-3.2.0-linux/nibbler-ng`. Alternatively, `bash files/scripts/install.sh` from a clone of this repository downloads the latest release and installs it in `/opt/nibbler-ng` with a menu entry (it needs `sudo`; see [Installation scripts](TECHNICAL.md#installation-scripts)).
* **macOS**: there is no prebuilt application, because macOS blocks an unsigned application downloaded as such. `bash files/scripts/install_mac.sh`, from a clone of this repository, builds `Nibbler-NG.app` on your Mac from the sources of the release and from the official Electron (see [Installation scripts](TECHNICAL.md#installation-scripts)).

The Windows and Linux archives also hold an `engines` folder, next to the executable: Lc0 and Stockfish on Windows, Stockfish on Linux. On macOS, `install_mac.sh` adds no engine, but Nibbler-NG uses the Lc0 and Stockfish of Homebrew if they are installed. See "Engines included".

Nibbler-NG needs a 64-bit system: Windows 10 or later, macOS 13 (Ventura) or later, or Linux; the Windows and Linux archives are built for x64 processors. See [A current Electron](TECHNICAL.md#a-current-electron).

## Keep your settings from Nibbler

Nibbler-NG keeps its settings in a folder of its own, so it starts without the settings of Nibbler. To keep yours, copy `config.json`, `engines.json` and the `scripts` folder from the settings folder of Nibbler into that of Nibbler-NG, before you start Nibbler-NG for the first time: [Keeping the settings of Nibbler](TECHNICAL.md#keeping-the-settings-of-nibbler) gives both folders and the commands for Windows, Linux and macOS.

Nibbler stays installed: Nibbler-NG installs next to it and never touches its settings, so you can keep both.

## Using Nibbler-NG

The menu names below are those of the English menus, which are the default.

### First steps

1. **Choose an engine.** On the first start, Nibbler-NG starts one of the engines it comes with, or on macOS an engine of Homebrew, and Engine > Choose known engine... lists the others (see "Engines included"). To add another engine: Engine > Choose engine..., then select the executable of Lc0, Stockfish or any other UCI engine. Nibbler-NG remembers it in `engines.json`. For Lc0, choose the network in Engine > Weights, unless Lc0 already finds one by itself.
2. **Choose a node limit.** Nibbler-NG asks for it the first time it starts an engine, and on the first start for each of the engines it comes with, one box per engine: Unlimited gives an analysis that runs until you stop it, a number of nodes gives a search that stops by itself. You can change it later in Engine > Limit - normal.
3. **Use the opening book, or not.** On the first start, after the node limits, Nibbler-NG offers the opening book it comes with (see "Opening book included"). Use this book loads it now and at each start. No book leaves it aside, and Play > Use the bundled book loads it later.
4. **Analyse.** Analysis > Go (Ctrl/Cmd+G) starts the analysis, which follows you as you move through the game. Analysis > Halt (Ctrl/Cmd+H) stops it. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) keeps the engine on the position it is analysing.
5. **Load a game.** File > Open PGN... (Ctrl/Cmd+O), or drop a PGN file on the window, or copy a PGN or a FEN and use File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). Games can also come straight from Lichess: see "Lichess".

### What Nibbler-NG can do

* **Live analysis.** The best moves of the engine are drawn on the board as arrows, with their evaluations and lines in the panel on the right, and a graph follows the evaluation through the game.
* **Statistics.** Display > Infobox stats shows, for each move and as far as the engine reports them: nodes (N), policy (P), static evaluation (V), evaluation (Q), uncertainty (U), search priority (S), moves left (M) and win / draw / loss (WDL).
* **Focus on chosen moves.** Analysis > Show focus (searchmoves) buttons lets you pick one or more moves for the engine to concentrate on (the UCI `searchmoves` command), useful when it neglects a move you care about.
* **Automatic analysis.** Analysis > Auto-evaluate line (F12) evaluates the current position, then moves to the next one, up to the end of the line; Auto-evaluate line, backwards (Shift+F12) goes the other way. The search limit it uses is set in Engine > Limit - auto-eval / play.
* **Playing.** Play > Play this colour (F9) makes the engine play the side that is to move in the current position, and you play the other side; Play > Start self-play (F11) lets the engine play both sides.
* **Games.** PGN files, PGN or FEN from the clipboard, variations, Chess960 (if the engine supports it), and File > Write PGN to clipboard (Ctrl/Cmd+K) to copy the game as PGN.
* **Tablebases and books.** Engine > Choose Syzygy path... (several folders can be selected at once). Play > Use the bundled book, Play > Use Polyglot book... and Play > Use PGN book..., with the arrows of Display > Book frequency arrows.
* **Online data.** Display > Online API: ChessDB.cn evaluations and the Lichess opening explorer. See "Lichess" for the second one.
* **Languages.** The Language menu changes the language of the menus, after a restart of Nibbler-NG. In French, all the menus are translated, including the entries added by Nibbler-NG; in the other languages, those entries stay in English.

### Engine options

The Engine menu covers the common settings: threads, hash, MultiPV, the Syzygy path, the weights file (Lc0 WeightsFile, Stockfish EvalFile), the backend and the node limits. For a traditional engine such as Stockfish, set MultiPV to 1, and set Threads and Hash (more is better), for maximum strength.

Any other UCI option goes in `engines.json`: see [Settings files](TECHNICAL.md#settings-files).

### Tips

* An engine loses part of what it has computed when the position changes. Display > Draw PV on mouseover (Ctrl/Cmd+D) lets you hover a line of the panel on the right to see it played on the board without changing the position being analysed. You may want to halt the engine while you look, so that the lines do not change under your cursor.
* Lc0 can run out of memory if a search goes on for too long. Set a node limit in Engine > Limit - normal, for instance 10,000,000.

## Optional features

Each one is a menu checkbox, and your choice is kept: you can switch it on or off at any time. The Lichess entries are commands, which do nothing until you run one.

| Feature | Where to switch it on or off | By default |
| --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | on |
| Board coordinates | Display > Coordinates | on |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > Evaluation | on |
| Check for a new version | File > Check for a new version at startup | on |
| Opening book reloaded at startup | Play > Reload book at startup | off, on if you accept the book included on the first start |
| Lichess games, studies and puzzles | File > Load my Lichess games, File > Load Lichess game from clipboard | commands (the first one needs a Lichess API token) |

### Evaluation bar

A vertical bar on the left of the board shows the evaluation of the current position: it is the same value as the graph, so it follows the engine while it thinks, and it also shows the evaluations read from a PGN file. White's share fills the bar from the bottom, or from the top when the board is flipped. A position with no evaluation yet shows grey stripes. The width of the bar follows the size of the squares.

### Board coordinates

Files are written along the bottom edge and ranks up the left edge, in the corner of the squares: 16 discreet labels, coloured to stay readable on light and dark squares. They follow the board when it is flipped, and they are drawn above the pieces and the highlights, so they look the same whoever is to move. They never get in the way of dragging a piece.

### Evaluations kept in the PGN (`[%eval]`)

The entry File > PGN saved statistics > Evaluation, checked by default, keeps the evaluation of each saved move in the PGN file, as a `[%eval]` command, the one that Lichess writes in its exports. When you open the file again, the evaluations go back onto the graph and the evaluation bar, without running the engine; as soon as the engine analyses a position again, its own evaluation takes over. When this entry is unchecked, Nibbler-NG writes no `[%eval]` command and ignores those of the files it opens. The other entries of that menu, such as EV and Centipawns, write the statistics of the engine as text, which Nibbler-NG does not read back. Details: [Evaluations in the PGN](TECHNICAL.md#evaluations-in-the-pgn).

![The graph and the evaluation bar filled from a PGN file, with the engine halted](files/misc/screenshots/fork-pgn-eval.png)

*The engine is halted: the graph and the bar both come from the `[%eval]` comments of the file.*

### Opening book reloaded at startup

Nibbler-NG forgets the opening book every time it closes. With this option, the last book that loaded successfully, Polyglot or PGN, is loaded again at startup. If you accept the book included on the first start, this option is switched on with it. Book loads are now written to the log, and if the file has been moved or deleted, Nibbler-NG says so in red and stops trying.

![Log messages when the book is reloaded, and when the file has gone](files/misc/screenshots/fork-book-reload.png)

### Check for a new version

At startup, Nibbler-NG asks GitHub which release of Nibbler-NG is the latest. If it is newer than yours, a box says so and offers Open the download page, which opens the page of that release in your browser, or Later. Nothing is downloaded or installed. Without an Internet connection, or if GitHub does not answer, nothing is shown. To stop this request, untick File > Check for a new version at startup. Details: [Check for a new version](TECHNICAL.md#check-for-a-new-version).

### Lichess games, studies and puzzles

Two entries of the File menu load your Lichess games, studies and puzzles, or a single game, directly into Nibbler-NG, with no PGN file to download first. They are described, with everything else that connects Nibbler-NG to Lichess, in the next chapter.

## Lichess

Nibbler-NG uses Lichess in four places. The first two are the commands of Nibbler-NG; the other two come from the official Nibbler, which does not document them.

| Function | Where | Lichess API token | Contacts Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported, Studies, Puzzles | required, with one permission for Studies and another for Puzzles | when you run the command |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | not needed | when you run the command |
| Opening explorer, Lichess results (masters) and (plebs) | Display > Online API | sent if you have one; Nibbler-NG warns that it likely will not work without | at startup and at every new position, once you have chosen one |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | none of its own | no request of its own: it draws the results of the explorer |

They share one setting, the Lichess API token, described next. What each of them sends to Lichess, and the error messages, are described in [TECHNICAL.md](TECHNICAL.md#lichess).

### The Lichess API token

A personal API token tells Lichess which account a request comes from. Nibbler-NG needs it to find out whose games, studies and puzzles to load, and it also sends it with the requests of the opening explorer.

1. **Create it** on Lichess. The box of Display > Online API > Set Lichess API token has a link to the page of Lichess that creates a token, with two permissions already ticked: "Read private studies and broadcasts" and "Read puzzle activity". Only Studies and Puzzles need them: untick them if you do not use those two entries. The games and the opening explorer need no permission.
2. **Set it** in Nibbler-NG: Display > Online API > Set Lichess API token, paste the token, Save. To remove it, empty the box and click Save: there is no confirmation.
3. Nibbler-NG does not test the token when you save it. The first command that uses it tells you if Lichess rejects it.

**Adding a permission.** Lichess cannot change a token. If yours lacks the permission that Studies or Puzzles needs, Nibbler-NG opens the box of the token and says so: create a new token with the link of the box, paste it, Save, then delete the old one on Lichess.

**Keep it private.** The token is stored as plain text in `config.json`, and the box where you enter it shows it in clear: treat it like a password, share neither `config.json` nor a screenshot of that box, and revoke the token on <https://lichess.org/account/oauth/token> if you think it has leaked. Nibbler-NG sends it only with Load my Lichess games and with the requests of the opening explorer. Details: [The Lichess API token](TECHNICAL.md#the-lichess-api-token).

### Load my Lichess games

File > Load my Lichess games is a submenu of nine entries: the seven types of games of the game tabs of a Lichess profile (All, Rated, Wins, Losses, Draws, Bookmarked and Imported), then Studies and Puzzles. Each one needs the token: without one, Nibbler-NG says so and sends nothing.

1. For games and puzzles, Nibbler-NG asks how many to load. The box offers 100: type any whole number, 1 or more, then click Load or press Enter; anything else is refused in red under the box. Cancel closes the box and sends nothing. Studies does not ask: you get every chapter of every study of yours.
2. Nibbler-NG asks Lichess to whom the token belongs, then for the games, the chapters or the puzzles of that account.
3. It shows them in a list, each line starting with a date, in the time zone of your computer. Click a line to load it. Until the list has arrived, the status bar says "Loading games from Lichess..." (or studies, or puzzles).

What you get:

* **Games**: as many as you ask at most, the most recent first, without the clocks or the analysis of Lichess. Only the usual time controls and Chess960 are kept, and never a game in progress, since Lichess forbids outside help during a game.
* **Studies**: every chapter of your studies, public, unlisted or private, with its variations. The list shows the study and the chapter. A chapter analysed by the computer of Lichess comes with its evaluations, which go onto the graph with the `[%eval]` option.
* **Puzzles**: the puzzles you played last, the most recent first. Each one opens at the position where you had to play, with the solution as its main line, and the list shows its ID, its rating, and whether you solved it (solved) or not (failed).
* **The game you have open is not touched** until you click a line of the list, but the list of a PGN file opened before is replaced as soon as the new one appears. If the list has only one line, it is loaded at once and replaces the open game, with no confirmation.

What each entry asks Lichess for, its filters and the rate of Lichess are in [Load my Lichess games](TECHNICAL.md#load-my-lichess-games).

### Load Lichess game from clipboard

Copy the address of a Lichess game, or its ID of 8 letters or digits, then run File > Load Lichess game from clipboard. The game is loaded at once, with no list, at its first position. It replaces the game that was open, with no confirmation, and the engine is halted. The token is never sent, and a game that is still being played is refused. The accepted forms: [Load Lichess game from clipboard](TECHNICAL.md#load-lichess-game-from-clipboard).

### Opening explorer and frequency arrows

These come from the official Nibbler. Display > Online API offers None (the default), ChessDB.cn evals, Lichess results (masters) and Lichess results (plebs). With a Lichess explorer, each move of the infobox gets a line such as `API win: 54.2% freq: 31% [12.3k]`: the score of the move (wins plus half the draws), how often it is played, and the number of games. Display > Lichess frequency arrows (Ctrl/Cmd+E) draws these frequencies as arrows instead of the engine's. Details: [Opening explorer](TECHNICAL.md#opening-explorer).

## Safe defaults

These two are not features you switch on: they change what a new installation, or a new engine, starts with. The values you already have are not changed.

**A new engine does not start an endless search.** In the official Nibbler, a new engine has no limit: the first search never ends by itself, and the engine keeps using the CPU until you halt it. In Nibbler-NG, a new engine starts with a limit of 1 node, so that a search stops at once, and Nibbler-NG asks for the limit as soon as you add the engine (Engine > Choose engine...), and on the first start for each of the engines it comes with (see "Engines included"): click a value, or Unlimited to get the official behaviour. Your choice is saved at once. If you close the box without choosing (Escape), the limit stays at 1. You can change it at any time in Engine > Limit - normal. An engine already listed in `engines.json` keeps its limit.

**Hardware acceleration of the interface is off on a new installation**, so that Nibbler-NG can be launched and used on small machines out of the box: the window is drawn without hardware acceleration (the engines are not affected). To get the official behaviour back, untick Dev > Disable hardware acceleration for GUI and restart Nibbler-NG. A `config.json` copied from Nibbler keeps its own value.

## Engines included

The Windows and Linux archives come with engines, so that Nibbler-NG can analyse as soon as it starts. They are the official builds, unchanged, chosen among those that need the least: any x64 processor, no graphics card.

| Archive | Engines | In the `engines` folder |
| --- | --- | --- |
| Windows | Lc0 0.32.1, CPU build (DNNL), with the network 791556; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **First start.** When no engine has been chosen yet, Nibbler-NG starts the first engine of that list that can run: Lc0 on Windows, Stockfish on Linux. It then asks for the node limit of each engine of the list that can run, one box per engine, starting with the one it has started (see "Safe defaults"): afterwards, you only have to choose one in Engine > Choose known engine..., where each has its name and its folder. An engine you have chosen is never replaced.
* **Lc0 on Windows** needs the Microsoft Visual C++ Redistributable (x64). Without it, Nibbler-NG starts Stockfish instead and says which files are missing. Microsoft provides it on its [download page](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), whose permanent link to the latest x64 version is <https://aka.ms/vc14/vc_redist.x64.exe>; once it is installed, choose Lc0 in Engine > Choose known engine... An older version of the Redistributable may be too old for Lc0: if Lc0 still does not start, install the latest one from the same page.
* **Stockfish on Linux** needs glibc 2.35 or later (`ldd --version` shows yours).
* **Your own engines and networks** work as before: Engine > Choose engine... and Engine > Weights. In Engine > Choose known engine..., a right-click removes the settings of an engine that comes with Nibbler-NG, as for any other engine, but that engine stays in the list.
* **macOS.** No engine comes with the macOS version. If [Homebrew](https://brew.sh/) has installed Lc0 or Stockfish (`brew install lc0 stockfish`), Nibbler-NG starts it on the first start, Lc0 first, and lists both in Engine > Choose known engine... Without them, Nibbler-NG starts without an engine, as the official Nibbler does.
* **More details**, on the first start, the `engines` folder, updates, Homebrew, licences and sources, and provenance: [Engines included](TECHNICAL.md#engines-included) in TECHNICAL.md.

## Opening book included

Nibbler-NG comes with the opening book of [GNU Chess](https://www.gnu.org/software/chess/), a Polyglot book in the public domain. On the first start, after the node limits of the engines, a box offers it. Use this book loads it at once and switches on Play > Reload book at startup, so that it comes back at each start. No book, or Escape, leaves it aside.

* **What it is for.** A book is used when the engine plays. With Play > Play this colour (F9) or Play > Start self-play (F11), as long as the position is in the book, the engine plays one of its moves, drawn at random according to their weights in the book, up to Play > Book depth limit (10 moves by default), then it searches as usual. Display > Book frequency arrows draws the moves of the book instead of those of the engine. The analysis does not use the book.
* **What it holds.** 149,694 positions and 180,358 moves, from games where one of the players is on the list of grandmasters of GNU Chess. In the starting position, 1. e4 and 1. d4 come first, then 1. Nf3 and 1. c4.
* **Later.** Play > Use the bundled book loads it at any time, and a second click on that entry, or Play > Unload book / abort load, unloads it. Play > Reload book at startup decides whether it comes back at the next start. A book loaded with Play > Use Polyglot book... or Play > Use PGN book... takes its place.
* **Settings copied from Nibbler.** The box only shows on the first start, when Nibbler-NG finds no `config.json`. If you copied the settings of Nibbler before, use Play > Use the bundled book.
* **A new installation.** Nibbler-NG remembers that you use the book included, not where its file is, so it finds it again in the folder of a new installation.
* **More details**, on the file, its provenance and how to check it: [Opening book included](TECHNICAL.md#opening-book-included) in TECHNICAL.md.

## Credits

Questions, bug reports and suggestions: <github@deuza.net>.

Nibbler was created by [rooklift](https://github.com/rooklift/nibbler) and is released under the GPL-3.0 licence, like Nibbler-NG. The additions of Nibbler-NG are by DeuZa.

The engines that come with Nibbler-NG are the work of their own projects, under their own licences (see [Engines included](TECHNICAL.md#engines-included)): Lc0 by the Leela Chess Zero project, Stockfish by the Stockfish developers.

The opening book that comes with Nibbler-NG is that of GNU Chess, put together by Stuart Cracraft and Simon Waters, in the public domain (see [Opening book included](TECHNICAL.md#opening-book-included)).

The pieces are from Lichess ([lichess.org](https://lichess.org)). The icon was designed by ciriousjoker, from a chess icon of SVG Repo.

The screenshots show Stockfish 16 on the Opera Game, Paul Morphy against the Duke of Brunswick and Count Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
