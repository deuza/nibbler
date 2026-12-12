# Changelog

All notable changes to Nibbler-NG will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Play > Play against an engine... starts a new game against an engine, at the strength you choose. Its box names the engine that is running, lists the other engines that Nibbler-NG knows, so that one of them can be chosen instead, then asks for the strength of the engine and for your colour: White, Black or Random. An engine that announces `UCI_LimitStrength` and `UCI_Elo`, such as Stockfish (1320 to 3190), gets an Elo field with its own bounds, and plays in one second per move (`play_movetime` in `config.json`). With Lc0 0.31 or later, the box offers the nine Maia levels, from 1100 to 1900, each played at one node. Any other engine plays at full strength, and the box says so. The strength is that of the moves of the game: the status bar shows it, such as `Elo 1500` or `Maia 1100`, it is never saved in `engines.json`, and before any other search, an analysis or a self-play, the engine gets back its full strength, or its own network. It lasts until another game is opened or started. The entry is translated into French (Jouer > Jouer contre un moteur...), and `config.json` gets two keys, `play_elo` and `play_movetime`. README: a section "Play against an engine". `TECHNICAL.md`: a section of the same name, on what the engine is sent and when, on why only these two UCI options are handled, and on why an Elo is a rough guide.
- The nine Maia networks come with Nibbler-NG: `maia-1100.pb.gz` to `maia-1900.pb.gz`, networks for Lc0 trained to play like Lichess players of each of these ratings, under the GPL-3.0 licence (`networks/maia`, 11.6 MB, the files of the release v1.0 of CSSLab/maia-chess, unchanged, with their licence). Lc0 never loads them by itself: they only serve the levels of Play > Play against an engine... README and `TECHNICAL.md`: a section "Maia networks included", with their checksums and how to check them.
- `install.sh` and `install_mac.sh` ask where to install Nibbler-NG: for all the users of the computer, the choice of Enter, or for you only. On Linux, an installation for all the users goes to `/opt/nibbler-ng`, as before, with `sudo`, and an installation for you only goes to `~/.local/share/nibbler-ng`, with the command `~/.local/bin/nibbler-ng`, the menu entry and the icons in your home folder, without `sudo`. On macOS, `Nibbler-NG.app` goes to `/Applications/Nibbler-NG`, with `sudo`, where it belongs to root, or to `~/Applications/Nibbler-NG`, without `sudo`.
- On macOS, the folder of the application holds `Nibbler-NG on GitHub.webloc`, a link that opens the page of this repository.
- `TECHNICAL.md` says how to remove Nibbler-NG, for each choice of installation, and why not to start it as root: Electron refuses to start as root without `--no-sandbox`. The README asks to run `install.sh`, and Nibbler-NG, from your own account.
- README: a ShellCheck badge, after the one of Lichess. The three shell scripts of the repository, `install.sh`, `install_mac.sh` and `release.sh`, pass ShellCheck 0.12.0 with nothing to report.

### Changed

- `install.sh` asks whether to replace an earlier installation before it downloads anything, instead of after the download, and refuses to replace a folder that is not an installation of Nibbler-NG. `install_mac.sh` does the same, and refuses a `Nibbler-NG` folder that holds no `Nibbler-NG.app`.
- On macOS, Nibbler-NG goes into a folder of its own, `Nibbler-NG`, in `/Applications` or in `~/Applications`, instead of straight into `~/Applications`. An installation for you only removes the `~/Applications/Nibbler-NG.app` of the earlier versions once the new one is in place.
- The menu entry that `install.sh` creates starts Nibbler-NG by its full path instead of the command `nibbler-ng`, so that it works whether the command is in the `PATH` or not.
- `install.sh` says where it installed Nibbler-NG, when the folder of the command is not in the `PATH`, and when an installation of the other kind is left as it is. `install_mac.sh` says the same about the other installation.

### Removed

- `install_mac.sh` no longer leaves `Nibbler-NG.app` in its work folder for you to move, as answering no did: that folder is in a temporary folder, from which macOS may remove what has not been used for three days, and an installation for you only, in `~/Applications/Nibbler-NG`, needs no `sudo`.

### Fixed

- An installation of `install.sh` in `/opt/nibbler-ng`, with its command, menu entry and icons, belonged to the user who ran the script, who could thus change it for every other user: it now belongs to root. An earlier installation keeps its owner until the new `install.sh` replaces it.
- `install.sh` no longer calls `sudo` when it runs as root, where `sudo` may not be installed.
- `install.sh` ends with `Aborting` when its input ends at the question about replacing an installation, as it does at its other question, instead of stopping without a word.
- When the Finder could not be reached, over ssh for instance, `install_mac.sh` stopped with an error at its last step, once the application was installed. The Finder is now optional.
- When Ctrl-C stopped `install_mac.sh`, its work folder could stay, with what it had downloaded, until its next run removed it. It is now removed at once.
- A PGN that writes a castling without all its dashes, such as `O-OO` for `O-O-O`, was refused whole, with `invalid destination`. Nibbler-NG now reads a castling by its number of `O` once the dashes are removed, zeros counting as `O`: two for `O-O`, three for `O-O-O`. So `O-OO` and `OO-O` are `O-O-O`, and `OO` is `O-O`. As before, a castling that is not legal is refused.

### Security

- The work folder of `install_mac.sh` had a fixed name, `/tmp/nibbler-ng-install`, in a folder where every account of the Mac can write. Another account that took that name first, with a folder or a link, made the script stop. One that took it between the moment the script removed that folder and the moment it created it again, a race that can be won by trying again and again, had the script build `Nibbler-NG.app` in a folder of that account, which could then change the application before it was installed, and, with the installation for all the users that this version brings, before `sudo` moved it into `/Applications`. The folder now has a name that cannot be guessed, in the temporary folder of your account, and belongs to you alone. Each run gets a new folder, removed when the script ends, and a run no longer removes what an earlier one left.

## [4.1.0] - 2026-12-11

### Added

- File > Load Lichess puzzle of the day loads the puzzle of the day of Lichess from `https://lichess.org/api/puzzle/daily`, without the token: the game it comes from, with its players, up to the position of the puzzle, where the board opens and the game ends. The solution of Lichess is kept apart, so that neither the move list nor the arrow keys give it away. Your moves are judged as on Lichess: a right move gets "Correct, keep going." and the reply of the solution is played, a wrong one gets "Not the move, try again." and is taken back, but stays in the tree, and the last move of the solution, or any checkmate, gets "Puzzle solved!". As on Lichess, the engine and the online API stay off until the puzzle is solved or its solution shown, and your moves are no longer judged after that. To give up, File > Show puzzle solution adds the solution at the position of the puzzle, as the main line: the moves you played that start it are kept, your other tries stay as variations, and Lichess is not asked again. The engine is halted, as with any game loaded. If that game does not lead to the position of the puzzle, the puzzle opens alone, at its position. The two entries sit in File, after the submenu Load my Lichess games, whose entries all need the token. In French: Fichier > Charger le problème du jour Lichess and Fichier > Afficher la solution du problème.

### Changed

- Electron 45.7.0 on all platforms, instead of 45.6.2. Chromium (156.0.8078.129) and Node.js (24.23.0) do not change. Electron brings 84 fixes backported from ANGLE, Chromium, Dawn, ICU, Skia, V8 and WebRTC. The system requirements are unchanged.
- The status bar shows its short messages, such as those of the book, of the node limit, of the commands that load from Lichess and of the puzzle of the day, even while the engine is starting or when there is none. "Awaiting uciok from engine" and "Awaiting readyok from engine" come back once they are gone.
- README and `TECHNICAL.md`, in English and in French: a table of contents at the top of each. In the README, the Lichess API token comes down to what a user needs: two links to the page of Lichess that creates it, one without permission and one with the permissions of Studies and Puzzles already ticked, and where to paste it. The rest, what the token is for, how to create it step by step and how to add a permission, moves to The Lichess API token in `TECHNICAL.md`, which already said how the token is kept and protected.

## [4.0.1] - 2026-12-09

### Changed

- Electron 45.6.2 on all platforms, instead of 45.6.1. Chromium (156.0.8078.129) and Node.js (24.23.0) do not change. Electron fixes two bugs: on Windows, the console programs started by an application launched detached ignored Ctrl+C, and scripts loaded slowly from the V8 code cache. The system requirements are unchanged.

### Fixed

- `install.sh` removes its temporary folder when it ends, even after an error, a refusal or Ctrl-C. Each run left the downloaded archive there, about 200 MB, and a run that stopped before installing, after a no to replacing an existing installation for instance, also left the extracted application, about 400 MB more. Where `/tmp` is held in memory (tmpfs), as by default on Debian 13, these files took up memory until the next restart at the latest. Earlier runs left their files in folders named `/tmp/tmp.` followed by 10 random characters: `ls -d /tmp/tmp.*/nibbler*` finds them.
- `install_mac.sh` removes `/tmp/nibbler-ng-install` once `Nibbler-NG.app` is in `~/Applications`. It removed that folder only after an error, so an installation left there the zip of Electron, about 120 MB, and the sources of the release, until the next run of the script. If you answer no to the move, the folder stays as before, since `Nibbler-NG.app` is in it for you to move.

## [4.0.0] - 2026-12-08

This release renames the application Nibbler-NG, with a settings folder of its own. The settings of a 3.x version are no longer read, which is why the first number of the version changes. `TECHNICAL.md` says how to copy them, in "Keeping the settings of Nibbler".

### Added

- File > Load my Lichess games > Studies loads every chapter of your studies on Lichess, public, unlisted or private, as games, in the order of Lichess. Lichess sends them all at once, so Nibbler-NG does not ask how many. The list shows the study and the chapter of each one, after a date: the date of the game that the chapter holds, or else when the chapter was created. The chapters of a variant that Nibbler-NG cannot play are left out, and a chapter that Lichess has analysed comes with its `[%eval]` comments. The token needs the permission "Read private studies and broadcasts" (`study:read`).
- File > Load my Lichess games > Puzzles loads the puzzles you played last, the most recent first: Nibbler-NG asks how many, 100 by default. Each puzzle becomes a game that starts at the position where you had to play, after the move of the opponent, with the solution as its main line. Its `Event` gives the ID of the puzzle, its rating and `solved` or `failed`, its `Site` the page of the puzzle on Lichess, and the list shows that `Event` after the date you played it. The token needs the permission "Read puzzle activity" (`puzzle:read`).
- When the Lichess API token lacks the permission that Studies or Puzzles needs, Lichess refuses the request (HTTP 403, "Missing scope"), and Nibbler-NG opens the box of the token instead of showing an error. The box explains that Lichess cannot add a permission to a token: its link creates a new token with the permissions ticked, to paste and save in place of the old one, which can then be deleted on Lichess.
- File > Check for a new version at startup, checked by default. Once per start, Nibbler-NG asks the GitHub API for the latest release of Nibbler-NG (`https://api.github.com/repos/deuza/nibbler-ng/releases/latest`, without a token). If that release is newer than the running version, a box offers Open the download page, which opens the page of the release in the browser, or Later. Nothing is downloaded or installed. When the check fails (no network, GitHub unreachable or over its limit of requests, an answer that cannot be read), nothing is shown, and only one line goes to the console of the main process. The request is made by the main process of Electron, outside the page, whose content security policy does not change.
- With the language Français, the menus are now entirely in French: the entries that the fork adds have a French label too. In the other languages these entries stay in English, and the messages and boxes of the interface stay in English in every language.
- An opening book comes with Nibbler-NG: that of GNU Chess, in the public domain, a Polyglot book of 149,694 positions (`books/gnuchess/book.bin`, the file of the package `gnuchess-book` of Debian and Ubuntu, versions 1.02-2.1 and 1.02-2.2, unchanged). On the first start, when there is no `config.json` yet, a box offers it after the boxes of the node limits of the engines included. Use this book loads it and checks Play > Reload book at startup. No book, or Escape, leaves it aside. The new entry Play > Use the bundled book loads it at any time, and a click while it is checked unloads it. Nibbler-NG remembers it as the book type `bundled`, without its path, so that a new installation in another folder loads its own copy. The README and `TECHNICAL.md` describe it, with its provenance and how to check it.
- README: badges for Lc0, Stockfish and Lichess next to the one of Electron. Each one links to the site of its project. Next to the download page of the Microsoft Visual C++ Redistributable, which Lc0 needs on Windows, the permanent link of Microsoft to its latest x64 version.
- How to keep the settings of Nibbler: copy `config.json`, `engines.json` and the `scripts` folder into the settings folder of Nibbler-NG before its first start. `TECHNICAL.md` gives both folders, the commands for Windows, Linux and macOS, and what to know afterwards: a copied `config.json` keeps its values, the settings that Nibbler does not know take the defaults of Nibbler-NG, and how to remove Nibbler.

### Changed

- The application is renamed Nibbler-NG, and its repository becomes deuza/nibbler-ng. The window title and File > About say Nibbler-NG. The executables become `nibbler-ng.exe` on Windows and `nibbler-ng` on Linux, in the archives `nibbler-ng-<version>-windows.zip` and `nibbler-ng-<version>-linux.tar.gz`. `install.sh` installs into `/opt/nibbler-ng`, with the command `nibbler-ng` and a menu entry and icons of that name. `install_mac.sh` builds `Nibbler-NG.app`, whose identifier is `com.deuza.nibbler-ng`. The settings folder takes the new name: `%APPDATA%\Nibbler-NG` on Windows, `~/.config/Nibbler-NG` on Linux and `~/Library/Application Support/Nibbler-NG` on macOS. The settings of an earlier version, in the `Nibbler` folder, are no longer read, which makes this version 4.0.0. `TECHNICAL.md` says how to copy them into the new folder. An earlier installation stays where it is, next to the new one. The messages and help texts of the interface, and the names of the engines included, say Nibbler-NG too, except the message that recalls how Nibbler 2.1.1 changed the storage of engine options.
- The evaluation bar and the board coordinates are now on by default: Display > Evaluation bar and Display > Coordinates are checked on a new installation. A `config.json` copied from an earlier version keeps its own choice.
- File > PGN saved statistics > [%eval] (restored on load) is renamed Evaluation, and is now checked by default: the evaluations of a game are written into the PGN that you save, and put back onto the graph and the evaluation bar when you open it again. A `config.json` copied from an earlier version keeps its own choice.
- Display > Online API > Set Lichess API token: the link of the box now opens the page of Lichess that creates a token with the name Nibbler-NG and the two permissions of Studies and Puzzles already ticked, which can be unticked, and the box says that only Studies and Puzzles need them. It said that no permission was needed.
- README split in two. `README.md` and `README.fr.md` are now for the users: what Nibbler-NG does, its installation, its use, what to download yourself, the optional features, Lichess, the safe defaults, and the engines and the opening book included. The technical details move to `TECHNICAL.md` and `TECHNICAL.fr.md`, with the new name and links where they referred to a section left in the README: Electron, whose paragraph on version numbers now explains the 4.0.0, the Lichess API token, what leaves your machine, the details of the Lichess commands and their error messages, the evaluations in the PGN, the PGN export fixes, the folder, updates, licences and provenance of the engines included, the installation scripts, verifying a release, building one and running from the sources. `TECHNICAL.md` also gets a new section on the settings files: their folder on each system, what each one holds, the keys of the settings that Nibbler-NG adds or whose default it changes, and how to copy those of Nibbler. The README keeps a summary of each subject that moved, with a link. `README.fr.md` and `TECHNICAL.fr.md` name the menus as they appear in French.
- README: rewritten to describe Nibbler-NG as a whole, ready from its first start, without comparing it with Nibbler, which only the credits name, as the origin of the fork. Its opening says that the engines and an opening book come with it, and names engines that can be added. The list of what the fork adds and the section on keeping the settings of Nibbler leave the README: `TECHNICAL.md` still describes those settings and the fixes of the PGN export. The creation of the Lichess API token moves to the installation, and everything else about Lichess is in its own chapter, which the optional features no longer repeat. First steps now go from the node limits and the opening book to saving a game, through the language, loading, analysing, moving through a game and playing. What Nibbler-NG can do covers the whole application, and a new chapter, To download yourself, links to other engines, the networks and builds of Lc0, the Syzygy tablebases with get-tablebases, and other opening books.
- `TECHNICAL.md` and `TECHNICAL.fr.md` also collect what the tests of the fork brought to light: the limits of a new engine and how Nibbler-NG tells Leela-like engines from the others, what happens when a settings file cannot be read, the requests of the Lichess commands and the title of their list, the tags that the check for a new version accepts, the box of the node limits, a new release extracted into another folder, the files that Lc0 needs on Windows, the content and the size of the opening book, what the installation scripts check and ask, what running from the sources keeps, and a new chapter, Testing a change, which also shows how to simulate the errors of Lichess.
- README: two promises are withdrawn, since Nibbler-NG now has commands and defaults of its own: the same menus as the official Nibbler, and new features that are all optional and off by default. The table of the optional features gives the default of each one. The keyboard shortcuts and the format of the settings files stay those of the official Nibbler. The README links to the official Nibbler from its credits only.
- README: the badges of the repository and those of the software that Nibbler uses or comes with (Electron, Lc0, Stockfish, Lichess) each have their own row.
- README: the addresses cited in the text are now links: lichess.org, the page lichess.org/analysis, deuza.net and keys.openpgp.org. The models of addresses (`lichess.org/<id>`), the example of a sub-domain and explorer.lichess.org, the server of the opening explorer, which has no page, stay as they are.
- `files/src/package.json` names DeuZa, who maintains this fork, as its author, and Rooklift, the author of the official Nibbler, as a contributor. It named Rooklift as the author.
- Unloading a book, with Play > Unload book / abort load or with a second click on Play > Use the bundled book, now says which one: `Unloaded Polyglot book: <path>` (`Unloaded PGN book: <path>` for a PGN book) in Dev > Show error log, and `Book unloaded` in the status line. Nothing was said, so the log still ended with the `Loaded Polyglot book: <path>` line of that book.

### Fixed

- README: the "last commit" badge linked to the commits of the branch `integration`, which no longer exists since it became `main`. It now links to the commits of `main`.
- What leaves your machine: the requests of the opening explorer were said to carry the user agent `Nibbler`. Chromium does not let a page set that header: like every request of Nibbler-NG, they carry the user agent of Electron, which names the application and its version.

## [3.2.0] - 2026-12-05

### Added

- Load my Lichess games is now a submenu of seven types of games, those of the game tabs of a Lichess profile: All, Rated, Wins, Losses, Draws, Bookmarked and Imported. Nibbler first asks how many games to load, 100 by default, with no upper limit. Wins and Losses use a filter of Lichess that its API documentation does not list, so Nibbler checks the result of each game again. Lichess has no filter for draws: Draws keeps the draws among the latest games asked for. Bookmarked and Imported load the bookmarked and the imported games of the account; Lichess always sends all the imported games, and Nibbler keeps the number asked for. The variants that Nibbler cannot play are left out of all seven. In the lists of games that come from Lichess, each line starts with the date and time the game started, in the time zone of the computer (for an imported game: the date of its PGN, or else the time of the import).
- README: a row of badges above the title, in the English and the French README (license, release, Electron version, last commit, commit activity and code size), and a signature line at the end.
- Engines included. The Windows archive comes with Lc0 0.32.1 (CPU build, DNNL, with the network 791556) and Stockfish 19, the Linux archive with Stockfish 19: the official builds, unchanged, in an `engines` folder next to the executable. That folder has its own `engines.json`, in the format of `engines.json`, with paths relative to the folder, plus a `name` for each engine and, on Windows, the DLLs that Lc0 needs. When no engine has been chosen yet, Nibbler starts the first one that can run (Lc0 on Windows, Stockfish on Linux), and Engine > Choose known engine... lists them with their name, even before their first use. On that first start, Nibbler asks for the node limit of each of them that can run, one box per engine, so that afterwards the user only has to choose one. An engine gets its entry in the `engines.json` of the settings folder when its box shows; closing a box without choosing skips the next ones, which are asked when those engines are first chosen. An engine already chosen is never replaced, and Nibbler never updates these engines: a new version comes with a new release, and only stable releases are included. This is a new exception to "every new feature is optional and off by default", announced in the README.
- macOS: no engine comes with the macOS version, but when no engine has been chosen yet, Nibbler starts the Lc0 or Stockfish installed by Homebrew (`/opt/homebrew/bin`, then `/usr/local/bin`), Lc0 first, and lists them in Engine > Choose known engine.... Without them, nothing changes. `install_mac.sh` copies the list of these paths into the application.
- Windows: without the Microsoft Visual C++ Redistributable (x64), Lc0 cannot start. Nibbler then starts Stockfish and says which files are missing; choosing Lc0 later gives the same explanation, instead of "Failed to start this engine.".
- `release.sh` puts the engines in the archives. It checks their official archives, placed beforehand in `files/scripts/engines_zipped`, against the SHA256 of `files/scripts/engines.lock`, and stops if one is missing or differs: it never downloads them. It adds the sources of Lc0, fetched with git at the commit given in `engines.lock`, and refuses to build if `files/engines` or `engines.lock` differ from the commit. The archives stay reproducible.
- README: a new "Engines included" section (contents, first start, Visual C++ Redistributable, glibc 2.35 for the Stockfish of the Linux archive, updates, macOS and Homebrew, licences and sources, provenance), and in "Build it yourself", how to place the archives of the engines before running `release.sh`.

### Changed

- README: the engines that come with Nibbler join the exceptions to "every new feature is optional and off by default", and "First steps" and "Safe defaults" now mention them.
- The node limit box of a new engine shows the name of an engine that comes with Nibbler, and a click in it sets the limit of the engine it names, even when another engine has been started while it was open (the click was ignored). That choice is now saved at once, in `engines.json` and `config.json`, instead of at quit only.
- The two Lichess commands follow the pace that Lichess asks for: after Lichess answers "too many requests" (HTTP 429), they send nothing for 60 seconds and say how long to wait, and neither starts while the other is still waiting for Lichess, since Lichess asks for one request at a time.
- Games in progress are no longer loaded from Lichess, since Lichess forbids outside help during a game: Load my Lichess games leaves them out, and Load Lichess game from clipboard refuses them with "This game is still being played. Nibbler does not load Lichess games in progress.". A game imported on Lichess without a result is not concerned. To know whether a game is still being played, Nibbler now asks Lichess for its games in JSON, with the PGN inside.

### Fixed

- Load Lichess game from clipboard no longer sends the Lichess API token, which Lichess does not need to export a game: a saved token that Lichess rejects (wrong, expired or revoked) no longer makes the command fail.
- Load Lichess game from clipboard no longer takes seven pages of Lichess whose name has the shape of a game ID (`lichess.org/analysis`, `/features`, `/insights`, `/practice`, `/streamer`, `/timeline` and `/training`) for games: it says that the clipboard does not contain a Lichess game, instead of asking Lichess for a game that does not exist.
- The blue "Loading..." message of the two Lichess commands lasted 5 seconds whatever happened: it stayed after an error, and it disappeared before the end of a slow download. It now stays until Lichess has answered, and goes away as soon as the command ends.
- Load my Lichess games: an answer of Lichess about the owner of the token that cannot be read now gives "Lichess sent a reply that Nibbler cannot read." instead of a technical error.
- `files/src/package-lock.json`, which goes into the archives, still gave the version 2.5.9 inherited from the official Nibbler; it now gives the version of the release, as `package.json` does.

## [3.1.0] - 2026-12-04

This release starts the regular updates of Electron. From now on, the third number of the version follows Electron: each update of Electron, and each fix, increments it (3.1.1, 3.1.2, ...), and a release that brings new features increments the second number (3.2.0). The first number changes only if the configuration files stop being readable or if the minimum system requirements are raised; no 4.0.0 is planned.

### Added

- Two commands in the File menu to load games from Lichess: "Load my Lichess games" (up to the 100 most recent games of the owner of the Lichess API token, which is required) and "Load Lichess game from clipboard" (one game, from its URL or its ID; no token needed). They are commands, not options: they do nothing until used. "Load FEN / PGN from clipboard" and its shortcut are unchanged.
- A box that asks for the node limit when a new engine is added (Engine > Choose engine...): 1, 1,000, 10,000, 100,000, 1,000,000, 10,000,000 or Unlimited. Closing it without choosing keeps the limit of 1.
- README: what gpg's warning about an uncertified key means when verifying a release, and how to certify the key locally. How to check the signature of a tag with `git verify-tag`, and where to get the key: the Web Key Directory of deuza.net, or keys.openpgp.org.
- README: the address for questions, bug reports and suggestions, <github@deuza.net>.

### Changed

- Electron 45.6.1 (Chromium 156, Node.js 24) on all platforms, instead of 44.11.5. The system requirements are unchanged. The Windows build also renames `electron_wer.dll` to `nibbler_wer.dll`, next to `nibbler.exe`.
- **Safe defaults** (not options): a new engine starts with a node limit of 1 instead of Unlimited, so that its first search cannot run away with the CPU, and `disable_hw_accel` now defaults to `true`, so that Nibbler can be launched and used on small machines out of the box. Engines already listed in `engines.json`, and a `config.json` that already has `disable_hw_accel`, keep their values. The formats of both files are unchanged.
- `release.sh` also checks that `install_mac.sh` names the same Nibbler version as `package.json` and the same Electron version as `builder.py`, and stops with an error otherwise, so that a release cannot ship a macOS install script that builds another version.
- README: rewritten as the documentation of the fork itself, in English and in French. Installation now comes first, followed by first steps, what Nibbler can do, engine options and tips, all written for this fork. A new "Lichess" chapter describes the Lichess API token and how it is stored, the two new commands, the opening explorer and the frequency arrows, what is sent to Lichess, and the error messages. Out of the box, the fork now differs from the official Nibbler by the two safe defaults and the two additional entries in the File menu. A new "Safe defaults" section describes the two safe defaults.
- README: four statements corrected. `install.sh` checks the archive against the `SHA256SUMS` list of the release, but not the OpenPGP signature of that list, and the menu entry it creates starts Nibbler with `--no-sandbox`. The archives built by `release.sh` carry the date of the commit, unless `SOURCE_DATE_EPOCH` is set. The list of tools that `release.sh` needs is complete, and the script is said to be tested on Debian only. The maintainer's key signs the tags of the repository and its commits since 3.0.0, not all its commits: four earlier merge commits, made on the GitHub web interface, carry the signature of GitHub.

### Removed

- The official README that followed the README of the fork, with its links to the official repository, its install one-liners (which installed the official version, not this fork), its link to a Discord server and its list of third-party macOS builds.
- README: the "Status upstream" section, which listed the pull requests offered to the official project and stated that every change of the official Nibbler is merged here.

### Fixed

- `install.sh`: two warnings from shellcheck, inherited from upstream: the overwrite prompt uses `read -r`, and the folders to create are quoted.
- `install_mac.sh`: with the bash 3.2 of macOS, the progress messages showed `✔` instead of a check mark; they now show `OK`.

## [3.0.0] - 2026-11-24

First release of this fork, with its own version numbers from now on. It is based on the official Nibbler (rooklift/nibbler) as of commit 772a023, whose last release is 2.5.8; every change listed here is relative to that release.

### Changed

- **Breaking:** built with Electron 44.11.5 (Chromium 152, Node.js 24) instead of Electron 9.4.4, which has been out of support since March 2021. Nibbler now needs a 64-bit system, Windows 10 or later, or macOS 13 (Ventura) or later.
- The Linux release is a `.tar.gz` archive instead of a `.zip`, so that the executable files keep their permissions.
- `install.sh` (Linux) and `install_mac.sh` (macOS) install this fork. The macOS application identifier is `com.deuza.nibbler`.
- Links to the project point to this repository.

### Added

- Optional evaluation bar next to the board (Display > Evaluation bar).
- Optional board coordinates (Display > Coordinates).
- Optional `[%eval]` command in saved PGN files, read back when the file is opened (File > PGN saved statistics).
- Optional reload of the last opening book at startup (Play > Reload book at startup).
- Several Syzygy folders can be selected at once (also merged upstream).
- `files/scripts/release.sh`, which builds the release archives in a reproducible way, together with their `SHA256SUMS`.
- This changelog, and a French README (`README.fr.md`).

### Fixed

- Black move numbers after a variation or a comment in exported PGN (upstream issue #100).
- Statistics missing from exported PGN for moves the engine never reported (upstream issue #274).
- "Object has been destroyed" error on quit (also merged upstream).
- `builder.py` keeps the Unix permissions of the Electron archive, so the Linux binary is executable.
- Fixes made upstream since 2.5.8: clipboard with recent Electron versions, UCI check options sent as lowercase `true` / `false`, more text from engines and files escaped before display, online position lookups cached without move numbers, graph redrawn only when needed, and several robustness fixes.
