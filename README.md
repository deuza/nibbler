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

Nibbler-NG is a maintained fork of [rooklift/nibbler](https://github.com/rooklift/nibbler), the official Nibbler, released under the same GPL-3.0 licence. It has its own name, its own version numbers, its own releases and its own documentation, which you are reading. It keeps the keyboard shortcuts of the official Nibbler and the format of its settings files, plus:

* a **current Electron**: 45.6.1, where the official builds still ship Electron 9.4.4, out of support since March 2021;
* an **evaluation bar** next to the board;
* **board coordinates**;
* **evaluations that survive saving and reopening a PGN** (`[%eval]`);
* the **opening book reloaded at startup**;
* **games loaded from Lichess**: your latest games, all of them or only the rated games, wins, losses, draws, bookmarked or imported games, as many as you ask (with your Lichess API token), or a single game from its URL or its ID;
* two **fixes to the PGN export**;
* **engines included**: Lc0 and Stockfish in the Windows archive, Stockfish in the Linux archive, so that Nibbler-NG can analyse from the first start; on macOS, the Lc0 and Stockfish of Homebrew, if they are installed;
* two **safe defaults**: a new engine no longer starts an endless search, and a new installation starts without hardware acceleration for the interface;
* **releases you can verify**: archives built in a reproducible way, with checksums signed by the maintainer's OpenPGP key.

**Every new feature is optional and off by default**, with these exceptions, all described below: two safe defaults, the engines included, two entries of the File menu for Lichess, and the evaluation bar and the board coordinates, shown from the first start. You switch on, or off, what you want from the menus.

![Stockfish analysing the Opera Game, with the evaluation bar and the coordinates switched on](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analysing the Opera Game (Morphy, Paris 1858) after 9...b5, with the evaluation bar and the coordinates switched on. The graph was filled from the `[%eval]` comments of the PGN file.*

This README explains how to install and use Nibbler-NG. Its technical details (settings files, Electron, what is sent to Lichess, error messages, the fixes to the PGN export, verifying a release, building one, running from the sources) are in [TECHNICAL.md](TECHNICAL.md).

## Installation

The archives are attached to each release, in the [Releases](https://github.com/deuza/nibbler-ng/releases) section of this repository. For version 3.2.0:

* **Windows**: `nibbler-ng-3.2.0-windows.zip`. Extract it anywhere and run `nibbler-ng.exe`.
* **Linux**: `nibbler-ng-3.2.0-linux.tar.gz`. Extract it with `tar -xzf nibbler-ng-3.2.0-linux.tar.gz` and run `nibbler-ng-3.2.0-linux/nibbler-ng`. Alternatively, `bash files/scripts/install.sh` from a clone of this repository downloads the latest release and installs it in `/opt/nibbler-ng` with a menu entry (it needs `sudo`). The script checks the archive against the `SHA256SUMS` list of the release, but it does not check the OpenPGP signature of that list: see [Verifying a release](TECHNICAL.md#verifying-a-release). The menu entry it creates starts Nibbler-NG with `--no-sandbox`, a Chromium option that turns off the sandbox of the browser engine.
* **macOS**: there is no prebuilt application, because macOS blocks an unsigned application downloaded as such. `bash files/scripts/install_mac.sh`, from a clone of this repository, builds `Nibbler-NG.app` on your Mac from the sources of the release and from the official Electron, whose archive it checks against Electron's list of checksums.

The Windows and Linux archives also hold an `engines` folder, next to the executable: Lc0 and Stockfish on Windows, Stockfish on Linux. On macOS, `install_mac.sh` adds no engine, but Nibbler-NG uses the Lc0 and Stockfish of Homebrew if they are installed. See "Engines included".

Nibbler-NG needs a 64-bit system: Windows 10 or later, macOS 13 (Ventura) or later, or Linux; the Windows and Linux archives are built for x64 processors. See [A current Electron](TECHNICAL.md#a-current-electron).

## Keep your settings from Nibbler

Nibbler-NG keeps its settings in a folder of its own, so it starts without the settings of Nibbler, whether the official Nibbler or this fork up to version 3.2.0. To keep yours, copy them into the new folder before you start Nibbler-NG for the first time:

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
* **Engines that came with Nibbler.** If your engine was one of those that came with Nibbler 3.2.0, its path still points into the folder of that installation, whose engine Nibbler-NG would keep using: choose it again in Engine > Choose known engine..., and Nibbler-NG asks for its node limit. The engines you installed yourself keep their path and their settings.
* **Your choices stay yours.** A copied `config.json` keeps your values, including those of the evaluation bar and the coordinates, which are on by default only when `config.json` does not have them.
* **Nibbler stays installed.** Nibbler-NG installs next to it and never touches its settings, so you can keep both. To remove Nibbler later: on Windows, delete its folder; on Linux, after `install.sh`, `sudo rm -r /opt/nibbler /usr/local/bin/nibbler /usr/local/share/applications/nibbler.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler.png /usr/local/share/icons/hicolor/scalable/apps/nibbler.svg`; on macOS, delete `~/Applications/Nibbler.app`.

## Using Nibbler-NG

The menu names below are those of the English menus, which are the default.

### First steps

1. **Choose an engine.** On the first start, Nibbler-NG starts one of the engines it comes with, or on macOS an engine of Homebrew, and Engine > Choose known engine... lists the others (see "Engines included"). To add another engine: Engine > Choose engine..., then select the executable of Lc0, Stockfish or any other UCI engine. Nibbler-NG remembers it in `engines.json`. For Lc0, choose the network in Engine > Weights, unless Lc0 already finds one by itself.
2. **Choose a node limit.** Nibbler-NG asks for it the first time it starts an engine, and on the first start for each of the engines it comes with, one box per engine: Unlimited gives an analysis that runs until you stop it, a number of nodes gives a search that stops by itself. You can change it later in Engine > Limit - normal.
3. **Analyse.** Analysis > Go (Ctrl/Cmd+G) starts the analysis, which follows you as you move through the game; Analysis > Halt (Ctrl/Cmd+H) stops it. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) keeps the engine on the position it is analysing.
4. **Load a game.** File > Open PGN... (Ctrl/Cmd+O), or drop a PGN file on the window, or copy a PGN or a FEN and use File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). Games can also come straight from Lichess: see "Lichess".

### What Nibbler-NG can do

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

Any other UCI option goes in the `options` of the engine's entry in `engines.json`: Nibbler-NG sends them to the engine when it starts it. Lc0 also reads an `lc0.config` file placed in the same folder as its executable, which holds command-line flags, one per line (`#` starts a comment).

### Tips

* An engine loses part of what it has computed when the position changes. Display > Draw PV on mouseover (Ctrl/Cmd+D) lets you hover a line of the panel on the right to see it played on the board without changing the position being analysed. You may want to halt the engine while you look, so that the lines do not change under your cursor.
* Lc0 can run out of memory if a search goes on for too long. Set a node limit in Engine > Limit - normal, for instance 10,000,000.

## Optional features

Each one is a single menu checkbox, saved in `config.json` like any other setting, except the Lichess games: those are menu commands (one of them a submenu of seven types of games), which do nothing until you run one. The evaluation bar and the coordinates are on from the first start; the other features are off by default.

| Feature | Where to switch it on or off | By default |
| --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | on |
| Board coordinates | Display > Coordinates | on |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > [%eval] (restored on load) | off |
| Opening book reloaded at startup | Play > Reload book at startup | off |
| Games from Lichess | File > Load my Lichess games, File > Load Lichess game from clipboard | commands (the first one needs a Lichess API token) |

### Evaluation bar

A vertical bar on the left of the board shows the evaluation of the current position: it is the same value as the graph, so it follows the engine while it thinks, and it also shows the evaluations read from a PGN file. White's share fills the bar from the bottom, or from the top when the board is flipped. A position with no evaluation yet shows grey stripes. The width of the bar follows the size of the squares.

### Board coordinates

Files are written along the bottom edge and ranks up the left edge, in the corner of the squares: 16 discreet labels, coloured to stay readable on light and dark squares. They follow the board when it is flipped, and they are drawn above the pieces and the highlights, so they look the same whoever is to move. They never get in the way of dragging a piece.

### Evaluations kept in the PGN (`[%eval]`)

By default, the evaluations Nibbler-NG computes are lost once you close it. With this option, each saved move gets a `[%eval]` command in its comment, from White's point of view, in pawns (`#N` or `#-N` for a forced mate):

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

When you open a PGN file with the option on, these values go back onto the graph and the evaluation bar, without running the engine. As soon as the engine analyses a position again, its own evaluation takes over. A value read from the file and not touched since is written back unchanged on the next save. The other PGN statistics (EV, CP, N, WDL...) work as before and can be combined with it.

![The graph and the evaluation bar filled from a PGN file, with the engine halted](files/misc/screenshots/fork-pgn-eval.png)

*The engine is halted: the graph and the bar both come from the `[%eval]` comments of the file.*

### Opening book reloaded at startup

Nibbler-NG forgets the opening book every time it closes. With this option, the last book that loaded successfully, Polyglot or PGN, is loaded again at startup. Book loads are now written to the log, and if the file has been moved or deleted, Nibbler-NG says so in red and stops trying.

![Log messages when the book is reloaded, and when the file has gone](files/misc/screenshots/fork-book-reload.png)

### Games from Lichess

Two entries of the File menu load games from Lichess directly into Nibbler-NG, with no PGN file to download first. They are described, with everything else that connects Nibbler-NG to Lichess, in the next chapter.

## Lichess

Nibbler-NG uses Lichess in four places. The first two are the commands of this fork; the other two come from the official Nibbler, which does not document them.

| Function | Where | Lichess API token | Contacts Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported | required | when you run the command |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | not needed | when you run the command |
| Opening explorer, Lichess results (masters) and (plebs) | Display > Online API | sent if you have one; Nibbler-NG warns that it likely will not work without | at startup and at every new position, once you have chosen one |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | none of its own | no request of its own: it draws the results of the explorer |

They share one setting, the Lichess API token, described next. What each of them sends to Lichess, and the error messages, are described in [TECHNICAL.md](TECHNICAL.md#lichess).

### The Lichess API token

A personal API token tells Lichess which account a request comes from. Nibbler-NG needs it to find out whose games to load, and it also sends it with the requests of the opening explorer.

1. **Create it** on Lichess, on the page that Lichess documents for personal API tokens: <https://lichess.org/account/oauth/token>. No permission needs to be ticked: a token created without any works for Load my Lichess games.
2. **Set it** in Nibbler-NG: Display > Online API > Set Lichess API token, paste the token, Save. To remove it, empty the box and click Save: there is no confirmation.
3. Nibbler-NG does not test the token when you save it. The first command that uses it tells you if Lichess rejects it.

**Keep it private.** The token is stored as plain text in `config.json`, and the box where you enter it shows it in clear: treat it like a password, share neither `config.json` nor a screenshot of that box, and revoke the token on the Lichess page above if you think it has leaked. Nibbler-NG sends it only with Load my Lichess games and with the requests of the opening explorer. Details: [The Lichess API token](TECHNICAL.md#the-lichess-api-token).

### Load my Lichess games

File > Load my Lichess games is a submenu of seven types of games, those of the game tabs of a Lichess profile: All, Rated, Wins, Losses, Draws, Bookmarked and Imported. Each one needs the token: without one, Nibbler-NG says so and sends nothing.

1. Nibbler-NG asks how many games to load. The box offers 100: type any whole number, 1 or more, then click Load or press Enter; anything else is refused in red under the box. Cancel closes the box and sends nothing.
2. Nibbler-NG asks Lichess to whom the token belongs.
3. It then asks for the games of that account, the most recent first, and shows them in a list, each line starting with when the game started, in the time zone of your computer (for an imported game: the date of its PGN, or else when it was imported). Click a game to load it. Until the games have arrived, the status bar says "Loading games from Lichess...".

| Entry | What Nibbler-NG asks Lichess for | What Nibbler-NG keeps |
| --- | --- | --- |
| All | your latest games | all of them |
| Rated | your latest rated games | all of them |
| Wins | your latest wins (a filter that the API documentation of Lichess does not list) | the games whose result is a win for you |
| Losses | your latest losses (same remark) | the games whose result is a loss for you |
| Draws | your latest games: Lichess has no filter for draws | the draws only, so fewer games than asked |
| Bookmarked | the games you bookmarked, the most recently bookmarked first | all of them |
| Imported | all the games you imported on Lichess, the most recently imported first: Lichess offers no limit | as many as you asked |

What you get:

* **As many games as you ask, at most.** Neither Nibbler-NG nor Lichess sets a limit, beyond the games of the account. Lichess sends at most 60 of your own games per second (1,000 games take about 17 seconds), 30 bookmarked games and 20 imported games per second, and fewer through a VPN or Tor. For Imported, Lichess sends all your imported games, whatever the number asked: 1,000 of them take about 50 seconds. Fewer games come when the account has fewer, or after the filters described here; none at all gives "No data found.".
* **Usual time controls and Chess960 only.** Nibbler-NG requests ultraBullet, bullet, blitz, rapid, classical, correspondence and Chess960 games. The other variants (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) are left out, also from your bookmarked and imported games.
* **No game in progress.** Lichess forbids outside help during a game, so Nibbler-NG leaves out the games that are still being played. A game you imported on Lichess without a result is not concerned.
* **No clocks and no Lichess analysis.** Nibbler-NG asks for the opening name, but not for the clock times or for the computer evaluations of Lichess. The games therefore carry no `[%eval]`, and the option [%eval] (restored on load), in File > PGN saved statistics, has nothing to restore on them. To get evaluations, analyse the game in Nibbler-NG and save it. Imported games come as you imported them.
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
* **Variants.** A single game is not filtered. A Chess960 game opens, and Nibbler-NG warns you if the engine does not support Chess960. A game of another variant can fail to load, with an error box that names the move Nibbler-NG could not read.

### Opening explorer and frequency arrows

These come from the official Nibbler. Display > Online API offers None (the default), ChessDB.cn evals, Lichess results (masters) and Lichess results (plebs). The choice is saved in `config.json` (`looker_api`).

* Once a Lichess explorer is chosen, Nibbler-NG asks explorer.lichess.org about the current position at startup and each time the position changes, for standard chess only and up to move 25 (Display > Allow API after move 25 lifts that limit). The answers are kept for the session. This is the one Lichess feature that contacts Lichess without you doing anything, as soon as it is chosen.
* In the infobox, each move gets a line such as `API win: 54.2% freq: 31% [12.3k]`: the score of the move (wins plus half the draws), how often it is played, and the number of games (12.3k means about 12,300).
* Display > Lichess frequency arrows (Ctrl/Cmd+E) draws these frequencies as arrows instead of the engine's. It needs one of the two Lichess explorers: otherwise the status bar says "Lichess frequency arrows only! (API not selected)". This setting is not saved, and it turns off Book frequency arrows.
* If Lichess answers "429 Too Many Requests", Nibbler-NG shows that message in red for a few seconds and stops asking for 60 seconds. Other errors are silent: the infobox shows `API: ?`.
* Without a token, Nibbler-NG warns you, when you choose an explorer, that it "likely will not work".

## Safe defaults

These two are not features you switch on: they change what a new installation, or a new engine, starts with. The values you already have are not changed.

**A new engine does not start an endless search.** In the official Nibbler, a new engine has no limit: the first search never ends by itself, and the engine keeps using the CPU until you halt it. In Nibbler-NG, a new engine starts with a limit of 1 node, so that a search stops at once, and Nibbler-NG asks for the limit as soon as you add the engine (Engine > Choose engine...), and on the first start for each of the engines it comes with (see "Engines included"): click a value, or Unlimited to get the official behaviour. Your choice is saved at once. If you close the box without choosing (Escape), the limit stays at 1. You can change it at any time in Engine > Limit - normal. An engine already listed in `engines.json` keeps its limit.

**Hardware acceleration of the interface is off on a new installation.** The `disable_hw_accel` setting of `config.json` now defaults to `true`, so that Nibbler-NG can be launched and used on small machines out of the box: the window is drawn without hardware acceleration (the engines are not affected). To get the official behaviour back, untick Dev > Disable hardware acceleration for GUI and restart Nibbler-NG. A `config.json` that already has this setting keeps its value: only a new installation, or a file without the setting, gets the new default.

## Engines included

The Windows and Linux archives come with engines, so that Nibbler-NG can analyse as soon as it starts. They are the official builds, unchanged, chosen among those that need the least: any x64 processor, no graphics card.

| Archive | Engines | In the `engines` folder |
| --- | --- | --- |
| Windows | Lc0 0.32.1, CPU build (DNNL), with the network 791556; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **First start.** When no engine has been chosen yet, Nibbler-NG starts the first engine of that list that can run: Lc0 on Windows, Stockfish on Linux. It then asks for the node limit of each engine of the list that can run, one box per engine, starting with the one it has started (see "Safe defaults"): afterwards, you only have to choose one in Engine > Choose known engine..., where each has its name and its folder. An engine gets its entry in the `engines.json` of the settings folder when its box shows, and each value you click is written at once. If you close a box without choosing (Escape), the next boxes do not show, and Nibbler-NG asks for those limits the first time you choose those engines. An engine you have chosen is never replaced.
* **Lc0 on Windows** needs the Microsoft Visual C++ Redistributable (x64). Without it, Nibbler-NG starts Stockfish instead and says which files are missing. Microsoft provides it on its [download page](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), whose permanent link to the latest x64 version is <https://aka.ms/vc14/vc_redist.x64.exe>; once it is installed, choose Lc0 in Engine > Choose known engine... An older version of the Redistributable may be too old for Lc0: if Lc0 still does not start, install the latest one from the same page.
* **Stockfish on Linux** needs glibc 2.35 or later (`ldd --version` shows yours).
* **Your own engines and networks** work as before: Engine > Choose engine... and Engine > Weights. In Engine > Choose known engine..., a right-click removes the settings of an engine that comes with Nibbler-NG, as for any other engine, but that engine stays in the list.
* **macOS.** No engine comes with the macOS version. If [Homebrew](https://brew.sh/) has installed Lc0 or Stockfish (`brew install lc0 stockfish`), Nibbler-NG starts it on the first start, Lc0 first, and lists both in Engine > Choose known engine...: it looks in `/opt/homebrew/bin` (Apple Silicon), then in `/usr/local/bin` (Intel). Homebrew keeps them up to date, and their paths do not change, so they keep their settings. Without them, Nibbler-NG starts without an engine, as the official Nibbler does.
* **More details**, on the `engines` folder, updates, licences and sources, and provenance: [Engines included](TECHNICAL.md#engines-included) in TECHNICAL.md.

## Credits

Questions, bug reports and suggestions: <github@deuza.net>.

Nibbler was created by [rooklift](https://github.com/rooklift/nibbler) and is released under the GPL-3.0 licence, like Nibbler-NG. The additions of Nibbler-NG are by DeuZa.

The engines that come with Nibbler-NG are the work of their own projects, under their own licences (see [Engines included](TECHNICAL.md#engines-included)): Lc0 by the Leela Chess Zero project, Stockfish by the Stockfish developers.

The pieces are from Lichess ([lichess.org](https://lichess.org)). The icon was designed by ciriousjoker, from a chess icon of SVG Repo.

The screenshots show Stockfish 16 on the Opera Game, Paul Morphy against the Duke of Brunswick and Count Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
