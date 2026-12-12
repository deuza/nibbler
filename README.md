[![License: GPL v3](https://img.shields.io/badge/license-GPL_v3-blue.svg?style=plastic)](https://www.gnu.org/licenses/gpl-3.0.html)
![Hack The Planet](https://img.shields.io/badge/hack-the--planet-black?style=plastic&logo=Debian&logoColor=white)
![Built With Love](https://img.shields.io/badge/built%20with-%E2%9D%A4%20by%20DeuZa-red?style=plastic)

![GitHub release](https://img.shields.io/github/v/release/deuza/nibbler-ng?label=release&style=plastic)
[![GitHub last commit](https://img.shields.io/github/last-commit/deuza/nibbler-ng?style=plastic)](https://github.com/deuza/nibbler-ng/commits/main)
![GitHub commit activity](https://img.shields.io/github/commit-activity/t/deuza/nibbler-ng?style=plastic)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/deuza/nibbler-ng?style=plastic)

![Electron](https://img.shields.io/badge/Electron-45.7.0-47848F?style=plastic&logo=electron&logoColor=white)
[![Lc0](https://img.shields.io/badge/Lc0-0.32.1-blue?style=plastic)](https://lczero.org)
[![Stockfish](https://img.shields.io/badge/Stockfish-19-blue?style=plastic)](https://stockfishchess.org)
[![Lichess](https://img.shields.io/badge/Lichess-API-000000?style=plastic&logo=lichess&logoColor=white)](https://lichess.org)
![shellcheck](https://img.shields.io/badge/shellcheck-clean-brightgreen?style=plastic)

# Nibbler-NG

**English** | [Français](README.fr.md)

Nibbler-NG is a real-time analysis GUI for chess engines: an engine runs in the background, and Nibbler-NG constantly shows what it thinks of the current position. It is ready from the first start. Its engines come with it: [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) and [Stockfish](https://stockfishchess.org/) on Windows, Stockfish on Linux, and on macOS it uses those of Homebrew. An opening book comes with it too, and its settings spare a modest computer. You can add any other UCI engine, such as Rodent IV, Texel or Berserk (see "To download yourself"). You can load and analyse games, make the engine look at chosen moves, play against it at the strength you choose, and let it play against itself.

![Stockfish analysing the Opera Game, with the evaluation bar and the coordinates switched on](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analysing the Opera Game (Morphy, Paris 1858) after 9...b5, with the evaluation bar and the coordinates switched on. The graph was filled from the `[%eval]` comments of the PGN file.*

This README explains how to install and use Nibbler-NG. Its technical details (the settings files, Electron, what leaves your machine, the Lichess API token, the details of the Lichess commands and their error messages, the check for a new version, the PGN, the game against an engine, the engines, the opening book and the Maia networks included, the installation scripts, verifying a release, building one, running from the sources, testing a change) are in [TECHNICAL.md](TECHNICAL.md).

## Contents

* [Installation](#installation)
  * [Your Lichess API token (optional)](#your-lichess-api-token-optional)
* [Using Nibbler-NG](#using-nibbler-ng)
  * [First steps](#first-steps)
  * [What Nibbler-NG can do](#what-nibbler-ng-can-do)
  * [Play against an engine](#play-against-an-engine)
  * [Engine options](#engine-options)
  * [Tips](#tips)
* [To download yourself](#to-download-yourself)
  * [Other engines](#other-engines)
  * [Networks and builds of Lc0](#networks-and-builds-of-lc0)
  * [Syzygy tablebases](#syzygy-tablebases)
  * [Other opening books](#other-opening-books)
* [Optional features](#optional-features)
  * [Evaluation bar](#evaluation-bar)
  * [Board coordinates](#board-coordinates)
  * [Evaluations kept in the PGN (`[%eval]`)](#evaluations-kept-in-the-pgn-eval)
  * [Opening book reloaded at startup](#opening-book-reloaded-at-startup)
  * [Check for a new version](#check-for-a-new-version)
* [Lichess](#lichess)
  * [Load my Lichess games](#load-my-lichess-games)
  * [Load Lichess game from clipboard](#load-lichess-game-from-clipboard)
  * [Load Lichess puzzle of the day](#load-lichess-puzzle-of-the-day)
  * [Opening explorer and frequency arrows](#opening-explorer-and-frequency-arrows)
* [Safe defaults](#safe-defaults)
* [Engines included](#engines-included)
* [Opening book included](#opening-book-included)
* [Maia networks included](#maia-networks-included)
* [Credits](#credits)

## Installation

The archives are attached to each release, in the [Releases](https://github.com/deuza/nibbler-ng/releases) section of this repository. For version 4.1.0:

* **Windows**: `nibbler-ng-4.1.0-windows.zip`. Extract it anywhere and run `nibbler-ng.exe`.
* **Linux**: `nibbler-ng-4.1.0-linux.tar.gz`. Extract it with `tar -xzf nibbler-ng-4.1.0-linux.tar.gz` and run `nibbler-ng-4.1.0-linux/nibbler-ng`. Alternatively, `bash files/scripts/install.sh` from a clone of this repository downloads the latest release and installs it with a menu entry, as you choose for all the users of the computer (in `/opt/nibbler-ng`, with `sudo`) or for you only (in `~/.local/share/nibbler-ng`). Run it, and Nibbler-NG, from your own account, not as root (see [Installation scripts](TECHNICAL.md#installation-scripts)).
* **macOS**: there is no prebuilt application, because macOS blocks an unsigned application downloaded as such. `bash files/scripts/install_mac.sh`, from a clone of this repository, builds `Nibbler-NG.app` on your Mac from the sources of the release and from the official Electron, then puts it, with a link to this repository, as you choose in `/Applications/Nibbler-NG` for all the users of the Mac, with `sudo`, or in `~/Applications/Nibbler-NG` for you only (see [Installation scripts](TECHNICAL.md#installation-scripts)).

The Windows and Linux archives also hold an `engines` folder, next to the executable: Lc0 and Stockfish on Windows, Stockfish on Linux. On macOS, `install_mac.sh` adds no engine, but Nibbler-NG uses the Lc0 and Stockfish of Homebrew if they are installed. See "Engines included".

Nibbler-NG is built on Electron 45.7.0, a version that is still supported, and needs a 64-bit system: Windows 10 or later, macOS 13 (Ventura) or later, or Linux. The Windows and Linux archives are built for x64 processors. See [A current Electron](TECHNICAL.md#a-current-electron).

Each release comes with the list of the checksums of its archives, signed by the OpenPGP key of the maintainer ([Verifying a release](TECHNICAL.md#verifying-a-release)), and its archives can be rebuilt identical from the sources ([Build it yourself](TECHNICAL.md#build-it-yourself)).

### Your Lichess API token (optional)

Load my Lichess games needs a personal API token of Lichess, and the opening explorer of Lichess likely will not work without one (see "Lichess"). If you do not use them, skip this step. Otherwise, create it on Lichess with one of these two links:

* [Token without permission](https://lichess.org/account/oauth/token/create?description=Nibbler-NG), for your games and the opening explorer
* [Token with the two permissions already ticked](https://lichess.org/account/oauth/token/create?description=Nibbler-NG&scopes[]=study:read&scopes[]=puzzle:read), for Studies and Puzzles as well

Copy it, paste it in Display > Online API > Set Lichess API token, then click Save. Keep it as secret as a password. All the details: [The Lichess API token](TECHNICAL.md#the-lichess-api-token).

## Using Nibbler-NG

The menu names below are those of the English menus, which are the default.

### First steps

1. **Set the node limits.** On the first start, Nibbler-NG starts one of the engines it comes with, or on macOS an engine of Homebrew, then asks for the node limit of each of them, one box per engine (see "Engines included"). Unlimited gives an analysis that runs until you stop it, a number of nodes gives a search that stops by itself. You can change it later in Engine > Limit - normal.
2. **Use the opening book, or not.** After the node limits, Nibbler-NG offers the opening book it comes with (see "Opening book included"). Use this book loads it now and at each start. No book leaves it aside, and Play > Use the bundled book loads it later.
3. **Choose the language.** The menus are in English at first. The Language menu offers 18 languages: choose yours, then restart Nibbler-NG, as it asks you to.
4. **Load a game.** File > Open PGN... (Ctrl/Cmd+O), or drop a PGN file on the window, or copy a PGN or a FEN and use File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). A file of several games opens as a list: click a game to load it, and Tree > Show PGN games list (Ctrl/Cmd+P) shows the list again. Games can also come straight from Lichess: see "Lichess".
5. **Analyse.** Analysis > Go (Ctrl/Cmd+G) starts the analysis, which follows you as you move through the game. Analysis > Halt (Ctrl/Cmd+H) stops it. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) keeps the engine on the position it is analysing, and Analysis > Return to locked position brings you back to it.
6. **Move through the game.** The Left and Right arrow keys go back and forward, Up and Down to the previous and next variation, Home and End to the start of the game and the end of the line. A click on a move of the move list takes you there. To play a move, drag the piece, or click it and then the square it goes to: a move that differs from the game starts a variation.
7. **Play against the engine.** Play > Play against an engine... starts a new game against it: you choose its strength and your colour (see "Play against an engine"). From any position, Play > Play this colour (F9) makes the engine play the side to move, and you play the other one. Play > Start self-play (F11) lets it play both sides. Play > Halt stops the engine. It plays each move when it reaches the limit of Engine > Limit - auto-eval / play, except in a game at a strength you chose.
8. **Save.** File > Save this game... (Ctrl/Cmd+S) writes the game, with its variations, in a PGN file. The first time, Nibbler-NG shows a warning instead: it saves the current game only, and a file you save over is replaced, with all its games. Once you have read it, Dev > Permanently enable save allows saving. File > Write PGN to clipboard (Ctrl/Cmd+K) copies the game.

### What Nibbler-NG can do

* **Live analysis.** The best moves of the engine are drawn on the board as arrows, with their evaluations and lines in the panel on the right, the infobox. The evaluation bar, next to the board, and a graph follow the evaluation through the game. Analysis > Forget all analysis (Ctrl/Cmd+.) clears all that the engine has computed.
* **Statistics.** Display > Infobox stats shows, for each move and as far as the engine reports them: centipawns (Ctrl/Cmd+T), nodes (N), depth, policy (P), static evaluation (V), evaluation (Q), uncertainty (U), search priority (S), moves left (M) and win / draw / loss (WDL). Analysis > Winrate POV, Analysis > Centipawn POV and Analysis > Win / draw / loss POV choose the side they are given for. Analysis > Write infobox to clipboard copies the panel.
* **Focus on chosen moves.** Analysis > Show focus (searchmoves) buttons lets you pick one or more moves for the engine to concentrate on (the UCI `searchmoves` command), useful when it neglects a move you care about. Analysis > Invert focus (Ctrl/Cmd+I) swaps the chosen moves and the others, and Analysis > Clear focus forgets the choice.
* **Automatic analysis.** Analysis > Auto-evaluate line (F12) evaluates the current position, then moves to the next one, up to the end of the line. Analysis > Auto-evaluate line, backwards (Shift+F12) goes the other way. Each position gets the limit of Engine > Limit - auto-eval / play.
* **The choices of the engine.** Tree > Play engine choice plays its first to fourth choice (F1 to F4). Analysis > PV clicks sets what a click on a line of the infobox does: nothing, going to its position, or adding it to the game as a variation.
* **Games and variations.** PGN files, PGN or FEN from the clipboard, variations of any depth, and Chess960 (File > New 960 game, if the engine supports it). The Tree menu returns to the main line (Ctrl/Cmd+R), promotes a variation to the main line (Ctrl/Cmd+L) or by one level (Ctrl/Cmd+Up), and deletes the current move with what follows it (Ctrl/Cmd+Backspace) or the other lines. The list of a file of several games shows them by pages of 100. A saved game keeps the evaluations of the engine (`[%eval]`), which come back onto the graph and the evaluation bar when you open it again.
* **Playing.** Play > Play against an engine... starts a new game against the engine, at the strength you choose: an Elo for Stockfish and the other engines that have this setting, a Maia level for Lc0 (see "Play against an engine"). Play > Play this colour (F9) and Play > Start self-play (F11) start from any position. With Lc0, Play > Temperature and Play > Temp Decay Moves make its moves less predictable, at some cost to their quality, without changing the analysis.
* **Engines.** Lc0 and Stockfish come with Nibbler-NG (see "Engines included"), and any UCI engine works: Engine > Choose engine..., then its executable. Nibbler-NG asks for the node limit of each new engine (see "Safe defaults"). Engine > Choose known engine... switches between those you have used, each with its own settings (see "Engine options"). For Lc0, choose its network in Engine > Weights, unless Lc0 already finds one by itself. Engine > Custom scripts sends commands of your own to the engine, and Engine > Restart engine restarts it.
* **Tablebases and books.** Engine > Choose Syzygy path... (several folders can be selected at once). The opening book of GNU Chess comes with Nibbler-NG (see "Opening book included"), and Play > Use Polyglot book... and Play > Use PGN book... load others, up to Play > Book depth limit, with the arrows of Display > Book frequency arrows. Play > Reload book at startup loads the last book again at each start.
* **Display.** Display > Flip board (Ctrl/Cmd+F), the coordinates of the board (Display > Coordinates), the type of the arrows (Display > Arrowhead type, F5 to F8) and the moves that get one (Display > Arrow filter (Lc0) and Display > Arrow filter (others)), only the arrows of the piece you click (Display > Piece-click spotlight), the move actually played (Display > Always show actual move (if known)), your own pieces (Display > Pieces > Choose pieces folder...: SVG or PNG files named like `Q.png` for a white queen and `_Q.png` for a black one) and your own background (Display > Background > Choose background image...).
* **Sizes.** The Sizes menu sets the board (416 to 1280 pixels), the fonts of the infobox and of the move list, the arrows and the graph (0 hides it). Finer values go in `config.json` (see [Settings files](TECHNICAL.md#settings-files)).
* **Lichess and online data.** File > Load my Lichess games loads your Lichess games, studies and puzzles, File > Load Lichess game from clipboard a single game from its address, and File > Load Lichess puzzle of the day the puzzle of the day of Lichess, with the game it comes from: Nibbler-NG judges your moves as Lichess does, with no engine until the end, and File > Show puzzle solution gives the solution (see "Lichess"). Display > Online API adds to each move of the infobox a line from an online database: the evaluation of ChessDB.cn, such as `API: +0.35`, or the results of the opening explorer of Lichess, for the games of masters or of all its players. The moves that the engine has not searched yet are sorted by these figures. The lookups stop after move 25, unless Display > Allow API after move 25 is ticked.
* **Languages.** The Language menu offers 18 languages. In French, all the menus are translated. In the other languages, the entries that are not translated yet stay in English. The messages and boxes are in English in every language.
* **Updates.** At startup, Nibbler-NG asks GitHub whether a new release is out, and if so offers to open its page (see "Check for a new version"). It never downloads or installs anything by itself.
* **Settings.** Your choices are kept from one start to the next. Dev > Show config.json and Dev > Show engines.json open the folder where they are saved, described in [Settings files](TECHNICAL.md#settings-files).
* **Logs.** Dev > Show error log shows the messages of the engine and of Nibbler-NG. Dev > Logging > Use logfile... writes the exchanges with the engine to a file.

### Play against an engine

Play > Play against an engine... opens a box that asks three things, then starts a new game:

1. **Which engine.** The box names the engine that is running. Under it come the other engines that Nibbler-NG knows, those of Engine > Choose known engine...: click one to play against it instead, and the box comes back when that engine is ready.
2. **How strong.** With an engine that has an Elo setting, such as Stockfish, type an Elo: the box gives the lowest and the highest that this engine accepts, 1320 and 3190 for Stockfish 19. With Lc0, which has no such setting, click one of the nine Maia levels, from 1100 to 1900, or full strength (see "Maia networks included"). Any other engine plays at full strength, and the box says so.
3. **Your colour.** Click White, Black or Random: the game starts at once, on a new board turned to your side. Cancel, or the Escape key, closes the box without starting a game.

Good to know:

* **During the game.** The status bar shows the strength of the engine in blue, such as `Elo 1500` or `Maia 1100`. At a chosen Elo, the engine has one second per move, whatever its limits, and a Maia level answers at once. If an opening book is loaded, the engine first plays the moves of the book (see "Opening book included").
* **Only for the game.** The strength is never saved in the settings of the engine. Before anything else that makes the engine search, such as Analysis > Go or Play > Start self-play, Nibbler-NG gives it back its full strength: an analysis never comes from a weakened engine.
* **Taking a move back.** The arrow keys work as usual, and the engine stops playing when you move through the game. Play > Play this colour (F9) makes it play again, for the side to move, at the strength of the game. That strength lasts until another game is opened or started.
* **An Elo is a rough guide.** Each engine has its own scale: the same number does not make two engines equally strong, and it is not a rating among people. Try, and keep for each engine the number that suits you.
* **Other engines.** Any engine that has the two usual settings for this, `UCI_LimitStrength` and `UCI_Elo`, gets the Elo field with its own bounds. [Arasan](https://www.arasanchess.org/), free software ready-built for Windows and Linux, accepts 1000 to 3450. To add an engine, see "Other engines".
* **For more.** Nibbler-NG keeps this simple: no profile of yours, no clock, no rating. For a complete program to play and train, with many engines of all levels, see [Lucas Chess](https://lucaschess.pythonanywhere.com/).
* **More details**, on what the engine is sent and when, the time per move and the limits: [Play against an engine](TECHNICAL.md#play-against-an-engine) in TECHNICAL.md.

### Engine options

The Engine menu covers the common settings: threads, hash, MultiPV, the Syzygy path, the weights file (Lc0 WeightsFile, Stockfish EvalFile), the backend and the other options of Lc0, such as Contempt and Score Type, and the limits. Engine > Limit - normal is that of the analysis (Ctrl/Cmd+U for unlimited), Engine > Limit - auto-eval / play that of automatic analysis and play, in nodes or, with Engine > Limit by time instead of nodes, in milliseconds. A game at a strength you chose has its own limit (see "Play against an engine"). For a traditional engine such as Stockfish, set MultiPV to 1, and set Threads and Hash (more is better), for maximum strength. With a graphics card, 2 threads are usually enough for Lc0, and more can make it weaker.

Any other UCI option goes in `engines.json`: see [Settings files](TECHNICAL.md#settings-files).

### Tips

* An engine loses part of what it has computed when the position changes. Display > Draw PV on mouseover (Ctrl/Cmd+D) lets you hover a line of the panel on the right to see it played on the board without changing the position being analysed. You may want to halt the engine while you look, so that the lines do not change under your cursor.
* Lc0 can run out of memory if a search goes on for too long. Set a node limit in Engine > Limit - normal, for instance 10,000,000.

## To download yourself

Nibbler-NG comes with what it needs to analyse and to play. These work with it too, but you download them yourself.

### Other engines

Any UCI engine works: Engine > Choose engine..., then its executable. A few free ones, under the GPL v3 licence:

* [Rodent IV](https://chessengeria.eu/post/final-rodent-review), in its final version, for Windows, Linux and macOS: its personalities play in the style of famous players (Tal, Morphy, Petrosian...)
* [Texel](https://github.com/peterosterlund2/texel), ready-built for Windows and Linux
* [Berserk](https://github.com/jhonnold/berserk), one of the strongest, ready-built for Windows

To find others, the [CCRL](https://www.computerchess.org.uk/ccrl/4040/) rating list ranks the engines it has tested.

### Networks and builds of Lc0

The Lc0 included runs on the processor. The project lists its [best networks](https://lczero.org/play/networks/bestnets/) by size: choose the largest that your hardware supports, knowing that only the medium and small ones suit a processor, then Engine > Weights > Lc0 WeightsFile... With a graphics card, the [releases of Lc0](https://github.com/LeelaChessZero/lc0/releases) offer Windows builds that use it: `gpu-nvidia-cuda` for NVIDIA cards, and `onnx-dml` for any card that supports DirectX 12.

### Syzygy tablebases

[get-tablebases](https://github.com/deuza/get-tablebases), by the maintainer of Nibbler-NG, downloads them from the mirror of Lichess, checks their MD5 and resumes an interrupted download, with a script for PowerShell and one for sh. They take 938 MiB up to 5 pieces, 150 GiB up to 6 pieces, and 16.87 TiB up to 7 pieces. Then choose their folder in Engine > Choose Syzygy path...

### Other opening books

Play > Use Polyglot book... loads any book in the Polyglot format (`.bin`), such as the freeware books of the page [Polyglot opening books](https://rebel13.nl/download/polyglot.html) of the site of the engine ProDeo, which also offers POLY, a tool to build them. Play > Use PGN book... builds a book from a PGN file of up to about 20 MB (Dev > Hacks and kludges > Accept any file size lifts the limit). For a larger collection, such as a month of the [Lichess Elite Database](https://database.nikonoel.fr/), games of the strongest players of Lichess, build a Polyglot book with `polyglot`, packaged by Debian and Ubuntu: `polyglot make-book -pgn games.pgn -bin book.bin -max-ply 20`.

## Optional features

Each one is a menu checkbox, and your choice is kept: you can switch it on or off at any time.

| Feature | Where to switch it on or off | By default |
| --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | on |
| Board coordinates | Display > Coordinates | on |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > Evaluation | on |
| Check for a new version | File > Check for a new version at startup | on |
| Opening book reloaded at startup | Play > Reload book at startup | off, on if you accept the book included on the first start |

### Evaluation bar

A vertical bar on the left of the board shows the evaluation of the current position: it is the same value as the graph, so it follows the engine while it thinks, and it also shows the evaluations read from a PGN file. White's share fills the bar from the bottom, or from the top when the board is flipped. A position with no evaluation yet shows grey stripes. The width of the bar follows the size of the squares.

### Board coordinates

Files are written along the bottom edge and ranks up the left edge, in the corner of the squares: 16 discreet labels, coloured to stay readable on light and dark squares. They follow the board when it is flipped, and they are drawn above the pieces and the highlights, so they look the same whoever is to move. They never get in the way of dragging a piece.

### Evaluations kept in the PGN (`[%eval]`)

The entry File > PGN saved statistics > Evaluation, checked by default, keeps the evaluation of each saved move in the PGN file, as a `[%eval]` command, the one that Lichess writes in its exports. When you open the file again, the evaluations go back onto the graph and the evaluation bar, without running the engine. As soon as the engine analyses a position again, its own evaluation takes over. When this entry is unchecked, Nibbler-NG writes no `[%eval]` command and ignores those of the files it opens. The other entries of that menu, such as EV and Centipawns, write the statistics of the engine as text, which Nibbler-NG does not read back. Details: [Evaluations in the PGN](TECHNICAL.md#evaluations-in-the-pgn).

![The graph and the evaluation bar filled from a PGN file, with the engine halted](files/misc/screenshots/fork-pgn-eval.png)

*The engine is halted: the graph and the bar both come from the `[%eval]` comments of the file.*

### Opening book reloaded at startup

Nibbler-NG forgets the opening book every time it closes. With this option, the last book that loaded successfully, Polyglot or PGN, is loaded again at startup. If you accept the book included on the first start, this option is switched on with it. Book loads are written to the log, and if the file has been moved or deleted, Nibbler-NG says so in red and stops trying.

![Log messages when the book is reloaded, and when the file has gone](files/misc/screenshots/fork-book-reload.png)

### Check for a new version

At startup, Nibbler-NG asks GitHub which release of Nibbler-NG is the latest. If it is newer than yours, a box says so and offers Open the download page, which opens the page of that release in your browser, or Later. Nothing is downloaded or installed. Without an Internet connection, or if GitHub does not answer, nothing is shown. To stop this request, untick File > Check for a new version at startup. Details: [Check for a new version](TECHNICAL.md#check-for-a-new-version).

## Lichess

Nibbler-NG uses Lichess in five places.

| Function | Where | Lichess API token | Contacts Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported, Studies, Puzzles | required, with one permission for Studies and another for Puzzles | when you run the command |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | not needed | when you run the command |
| Load Lichess puzzle of the day | File > Load Lichess puzzle of the day | not needed | when you run the command |
| Opening explorer, Lichess results (masters) and (plebs) | Display > Online API | sent if you have one, and Nibbler-NG warns that it likely will not work without | at startup and at every new position, once you have chosen one |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | none of its own | no request of its own: it draws the results of the explorer |

They share one setting, the Lichess API token: to create it, see [Your Lichess API token](#your-lichess-api-token-optional), in "Installation". What each of them sends to Lichess, and the error messages, are described in [TECHNICAL.md](TECHNICAL.md#lichess).

### Load my Lichess games

File > Load my Lichess games is a submenu of nine entries: the seven types of games of the game tabs of a Lichess profile (All, Rated, Wins, Losses, Draws, Bookmarked and Imported), then Studies and Puzzles. Each one needs the token: without one, Nibbler-NG says so and sends nothing.

1. For games and puzzles, Nibbler-NG asks how many to load. The box offers 100: type any whole number, 1 or more, then click Load or press Enter. Anything else is refused in red under the box. Cancel closes the box and sends nothing. Studies does not ask: you get every chapter of every study of yours.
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

### Load Lichess puzzle of the day

File > Load Lichess puzzle of the day loads the puzzle of the day of Lichess, with no token: the game it comes from, with its players, up to the position of the puzzle, where the board opens. This game replaces the one that was open, with no confirmation, and the engine is halted. The solution of Lichess is kept apart: neither the move list nor the arrow keys give it away.

Play your moves on the board, as on Lichess. After a right move, the status bar says "Correct, keep going." in green, and Nibbler-NG plays the reply of the solution half a second later. A wrong move gets "Not the move, try again." in red and is taken back half a second later, but it stays in the move list. The last move of the solution, or any move that gives checkmate, gets "Puzzle solved!". As on Lichess, no engine helps you meanwhile: Analysis > Go and the other commands that start the engine are refused, with "Solve the puzzle first, or show its solution." in yellow, and Display > Online API asks nothing and shows nothing. Once the puzzle is solved, or its solution shown, the engine is free again and your moves are no longer judged.

To give up, run File > Show puzzle solution. The solution is added at the position of the puzzle, as the main line, and the board goes back there: the right arrow then plays it move by move. Your tries stay in the move list, as variations, and the moves you played that start the solution are kept. Show puzzle solution asks nothing of Lichess. Details: [Load Lichess puzzle of the day](TECHNICAL.md#load-lichess-puzzle-of-the-day).

### Opening explorer and frequency arrows

Display > Online API offers None (the default), ChessDB.cn evals, Lichess results (masters) and Lichess results (plebs). With a Lichess explorer, each move of the infobox gets a line such as `API win: 54.2% freq: 31% [12.3k]`: the score of the move (wins plus half the draws), how often it is played, and the number of games. Display > Lichess frequency arrows (Ctrl/Cmd+E) draws these frequencies as arrows instead of the engine's. Details: [Opening explorer](TECHNICAL.md#opening-explorer).

## Safe defaults

These two are not features you switch on: they set what a new installation, or a new engine, starts with. The values you already have are not changed.

**A new engine does not start an endless search.** A new engine starts with a limit of 1 node, so that its first search stops at once instead of using the processor until you halt it. Nibbler-NG asks for the limit as soon as you add the engine (Engine > Choose engine...), and on the first start for each of the engines it comes with (see "Engines included"): click a value, or Unlimited for a search that never stops by itself. Your choice is saved at once. If you close the box without choosing (Escape), the limit stays at 1. You can change it at any time in Engine > Limit - normal. An engine already listed in `engines.json` keeps its limit.

**Hardware acceleration of the interface is off on a new installation**, so that Nibbler-NG can be launched and used on small machines out of the box: the window is drawn without hardware acceleration (the engines are not affected). To use it, untick Dev > Disable hardware acceleration for GUI and restart Nibbler-NG.

## Engines included

The Windows and Linux archives come with engines, so that Nibbler-NG can analyse as soon as it starts. They are the official builds, unchanged, chosen among those that need the least: any x64 processor, no graphics card.

| Archive | Engines | In the `engines` folder |
| --- | --- | --- |
| Windows | Lc0 0.32.1, CPU build (DNNL), with the network 791556, and Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **First start.** When no engine has been chosen yet, Nibbler-NG starts the first engine of that list that can run: Lc0 on Windows, Stockfish on Linux. It then asks for the node limit of each engine of the list that can run, one box per engine, starting with the one it has started (see "Safe defaults"): afterwards, you only have to choose one in Engine > Choose known engine..., where each has its name and its folder. An engine you have chosen is never replaced.
* **Lc0 on Windows** needs the Microsoft Visual C++ Redistributable (x64). Without it, Nibbler-NG starts Stockfish instead and says which files are missing. Microsoft provides it on its [download page](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), whose permanent link to the latest x64 version is <https://aka.ms/vc14/vc_redist.x64.exe>. Once it is installed, choose Lc0 in Engine > Choose known engine... An older version of the Redistributable may be too old for Lc0: if Lc0 still does not start, install the latest one from the same page.
* **Stockfish on Linux** needs glibc 2.35 or later (`ldd --version` shows yours).
* **Your own engines and networks** work too: Engine > Choose engine... and Engine > Weights. In Engine > Choose known engine..., a right-click removes the settings of an engine that comes with Nibbler-NG, as for any other engine, but that engine stays in the list.
* **macOS.** No engine comes with the macOS version. If [Homebrew](https://brew.sh/) has installed Lc0 or Stockfish (`brew install lc0 stockfish`), Nibbler-NG starts it on the first start, Lc0 first, and lists both in Engine > Choose known engine... Without them, Nibbler-NG starts without an engine: choose one with Engine > Choose engine...
* **More details**, on the first start, the `engines` folder, updates, Homebrew, licences and sources, and provenance: [Engines included](TECHNICAL.md#engines-included) in TECHNICAL.md.

## Opening book included

Nibbler-NG comes with the opening book of [GNU Chess](https://www.gnu.org/software/chess/), a Polyglot book in the public domain. On the first start, after the node limits of the engines, a box offers it. Use this book loads it at once and switches on Play > Reload book at startup, so that it comes back at each start. No book, or Escape, leaves it aside.

* **What it is for.** A book is used when the engine plays. With Play > Play against an engine..., Play > Play this colour (F9) or Play > Start self-play (F11), as long as the position is in the book, the engine plays one of its moves, drawn at random according to their weights in the book, up to Play > Book depth limit (10 moves by default), then it searches as usual. Display > Book frequency arrows draws the moves of the book instead of those of the engine. The analysis does not use the book.
* **What it holds.** 149,694 positions and 180,358 moves, from games where one of the players is on the list of grandmasters of GNU Chess. In the starting position, 1. e4 and 1. d4 come first, then 1. Nf3 and 1. c4.
* **Later.** Play > Use the bundled book loads it at any time, and a second click on that entry, or Play > Unload book / abort load, unloads it. Play > Reload book at startup decides whether it comes back at the next start. A book loaded with Play > Use Polyglot book... or Play > Use PGN book... takes its place.
* **Settings you already had.** The box only shows on the first start, when Nibbler-NG finds no `config.json` in its settings folder. If you start with a `config.json` of your own, use Play > Use the bundled book.
* **A new installation.** Nibbler-NG remembers that you use the book included, not where its file is, so it finds it again in the folder of a new installation.
* **More details**, on the file, its provenance and how to check it: [Opening book included](TECHNICAL.md#opening-book-included) in TECHNICAL.md.

## Maia networks included

Nibbler-NG comes with the nine networks of [Maia](https://maiachess.com), a project of the University of Toronto. They are networks for Lc0, each trained on the games of Lichess players of one rating, from 1100 to 1900, to play as those players do. Play > Play against an engine... offers them as levels when the engine is Lc0 (see "Play against an engine").

* **Which Lc0.** Lc0 0.31 or later, in a file whose name contains `lc0`: the one included on Windows, the one of Homebrew on macOS, or your own on Linux, where no Lc0 comes with Nibbler-NG. With an older Lc0, the box only offers full strength, and says why.
* **How they play.** Without any search, as their authors use them: a level gives its move at once, and always the same move in the same position. The opening book varies its first moves, and Play > Temperature the others.
* **A label, not a rating.** The number of a level is the rating of the players its network learnt from, not the rating of the network. On Lichess, in December 2026, the bot that plays the level 1100 was rated about 1500 in blitz and in rapid, and the one that plays the level 1900 between 1600 and 1800.
* **Your network stays yours.** A Maia network is given to Lc0 for the moves of the game only. Before any analysis, Lc0 gets back its own network, the one you chose in Engine > Weights or the one it finds by itself, and no Maia network is ever saved in its settings.
* **Licence and authors.** The networks are free software under the GPL v3, like Nibbler-NG. They are the work of Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg and Ashton Anderson, who publish them in the repository [maia-chess](https://github.com/CSSLab/maia-chess).
* **More details**, on the files, their provenance and how to check them: [Maia networks included](TECHNICAL.md#maia-networks-included) in TECHNICAL.md.

## Credits

Questions, bug reports and suggestions: <github@deuza.net>.

Nibbler-NG started as a fork of [Nibbler](https://github.com/rooklift/nibbler), created by rooklift, and shares its GPL-3.0 licence. Nibbler-NG is developed by DeuZa.

The engines that come with Nibbler-NG are the work of their own projects, under their own licences (see [Engines included](TECHNICAL.md#engines-included)): Lc0 by the Leela Chess Zero project, Stockfish by the Stockfish developers.

The opening book that comes with Nibbler-NG is that of GNU Chess, put together by Stuart Cracraft and Simon Waters, in the public domain (see [Opening book included](TECHNICAL.md#opening-book-included)).

The Maia networks that come with Nibbler-NG are the work of Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg and Ashton Anderson, under the GPL-3.0 licence (see [Maia networks included](TECHNICAL.md#maia-networks-included)).

The pieces are from Lichess ([lichess.org](https://lichess.org)). The icon was designed by ciriousjoker, from a chess icon of SVG Repo.

The screenshots show Stockfish 16 on the Opera Game, Paul Morphy against the Duke of Brunswick and Count Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
