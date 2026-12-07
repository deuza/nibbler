# Nibbler-NG: technical details

**English** | [Français](TECHNICAL.fr.md)

This document completes the [README](README.md) of Nibbler-NG with its technical details: where its settings are kept, the Electron it is built with, what it sends to Lichess and its error messages, the fixes to the PGN export, the engines included, and how to verify a release or build one. Menu names are those of the English menus.

## Settings files

Nibbler-NG keeps its settings in a folder of its own, named after the application, in the place where Electron puts the data of an application on each system:

| System | Folder |
| --- | --- |
| Windows | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler-NG`, or `$XDG_CONFIG_HOME/Nibbler-NG` if `XDG_CONFIG_HOME` is set |
| macOS | `~/Library/Application Support/Nibbler-NG` |

Dev > Show config.json and Dev > Show engines.json open this folder in the file manager. It holds:

* `config.json`: the settings of the menus and of the window, the Lichess API token included. Nibbler-NG rewrites it whole, with all its keys, each time it saves it (at the latest when it closes), and gives its default value to a key that is missing. Edit it only while Nibbler-NG is closed: otherwise Nibbler-NG overwrites your changes.
* `engines.json`: one entry per engine, under the path of its executable: its arguments, its UCI options and its node limits. Dev > Reload engines.json (and restart engine) reads it again.
* `scripts`: the scripts listed in Engine > Custom scripts, raw UCI commands to send to the engine (see Engine > Custom scripts > How to add scripts).
* the other files and folders belong to Chromium, the browser engine of Electron (caches, for instance): they hold no setting of Nibbler-NG.

Their format is that of the official Nibbler, so the files of Nibbler can be copied as they are (see [Keep your settings from Nibbler](README.md#keep-your-settings-from-nibbler)); a key that the official Nibbler does not know is missing from its files, and takes its default value. The settings that Nibbler-NG adds, or whose default it changes:

| Setting | Where | `config.json` key | Default |
| --- | --- | --- | --- |
| Evaluation bar | Display > Evaluation bar | `eval_bar` | `true` |
| Board coordinates | Display > Coordinates | `coordinates` | `true` |
| `[%eval]` in saved PGN, read back on load | File > PGN saved statistics > [%eval] (restored on load) | `pgn_eval_command` | `false` |
| Opening book reloaded at startup | Play > Reload book at startup | `book_reload_at_startup` | `false` |
| No hardware acceleration for the interface | Dev > Disable hardware acceleration for GUI | `disable_hw_accel` | `true` (official Nibbler: `false`) |

The Lichess API token is kept under `lichess_token` (see [The Lichess API token](#the-lichess-api-token)), and the choice of Display > Online API under `looker_api`.

## A current Electron

Nibbler-NG is an Electron application: Electron bundles the Chromium browser engine and the Node.js runtime that run the whole program. The official Windows and Linux builds are still made with Electron 9.4.4 (see `files/scripts/builder.py` upstream), and the official macOS install script uses Electron 41.0.3, whose support ended on 24 August 2026.

| | Official Nibbler (Windows, Linux) | Nibbler-NG |
| --- | --- | --- |
| Electron | 9.4.4 | 45.6.1 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [ended on 3 March 2021](https://releases.electronjs.org/release/v9.4.4) | Electron 45 line [supported until 27 April 2027](https://endoflife.date/electron) |

Electron 9 no longer receives any fix, security fixes included. In Nibbler-NG, `builder.py` builds the Windows and Linux versions with Electron 45.6.1. This version has been tested with Lc0 and Stockfish on Windows 11, Debian Trixie and macOS on Apple Silicon.

Electron 45 needs a 64-bit system (x64 or arm64), macOS 13 (Ventura) or later and Windows 10 or later ([platform support of Electron 45](https://github.com/electron/electron/blob/v45.6.1/README.md#platform-support), [Electron and Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). On Windows and Linux, the archives of Nibbler-NG are built for x64 processors only, and Electron on arm64 has not been tested with Nibbler-NG.

Electron is updated regularly. Each update of Electron is a new release of Nibbler-NG and increments the third number of its version (4.0.1, 4.0.2, ...); a release that brings new features increments the second number (4.1.0). The first number changes only if the settings stop being read or if the minimum system requirements are raised: 4.0.0 renames the application, and with it the folder of its settings (see [Settings files](#settings-files)).

## Lichess

The [README](README.md#lichess) describes the four places where Nibbler-NG uses Lichess, and how to use them. This chapter gives what they keep and send, and the error messages they show.

### The Lichess API token

**Where it is kept.** The token is stored as plain text in `config.json`, in the settings folder of Nibbler-NG (see [Settings files](#settings-files)), like every other setting. It is not encrypted and it is not put in a system keychain. The box where you enter it shows it in clear, twice (the "Current:" line and the input field), so do not share a screenshot of that box. The token reaches the disk only when Nibbler-NG closes normally: a token you have just entered is lost if Nibbler-NG crashes before.

**Protecting it.** Treat it like a password. Nibbler-NG does not restrict the permissions of `config.json`: with the usual umask (022) the file is created with mode 644, which lets the other accounts of a Linux or macOS machine read it, unless its folder is protected. If other people use the machine, run `chmod 600` on it; Nibbler-NG rewrites the file in place, so the permissions stay. Do not share `config.json`. If you think the token has leaked, revoke it on the page of Lichess where you created it, <https://lichess.org/account/oauth/token>.

**Sent only where it is needed.** Nibbler-NG sends the token with Load my Lichess games and with the requests of the opening explorer, never with Load Lichess game from clipboard, which does not need it. A token that Lichess rejects (wrong, expired or revoked) makes Load my Lichess games fail, with "Lichess rejected the API token.". Fix it in Set Lichess API token, or empty it.

### What leaves your machine

| When | Host | What is sent |
| --- | --- | --- |
| Load my Lichess games | [`lichess.org`](https://lichess.org) | the token, the type and the number of games you asked for, and the opening name; also your user name and the time controls listed in the [README](README.md#load-my-lichess-games), except for Bookmarked and Imported |
| Load Lichess game from clipboard | [`lichess.org`](https://lichess.org) | the 8-character ID of the game. Never the token, and nothing else from the clipboard |
| Lichess explorer, once chosen | `explorer.lichess.org` | the position (piece placement, side to move, castling rights and en passant square, without move numbers), the token if one is saved, and the user agent `Nibbler` |
| ChessDB.cn evals, once chosen | `www.chessdb.cn` | the same positions. Never the token |

Every request also carries what any request from a browser carries, such as your IP address. The interface is allowed to connect to these three hosts only (content security policy of the page), and the code of Nibbler-NG opens no other connection.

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
| `No data found.` | Lichess sent no game that Nibbler-NG can use, or none of the type you chose |
| `"<move>" -- <error>` | a game arrived but one of its moves cannot be read, a variant Nibbler-NG cannot play for instance |

## PGN export fixes

These two are bug fixes rather than features, so they are always active. They only change the PGN text that Nibbler-NG saves or copies to the clipboard; the move list on screen is not affected.

**Black move numbers after a variation or a comment** (upstream issue #100). The PGN standard (section 8.2.2.2) wants a Black move to carry its move number when a variation or a comment comes between it and the previous White move. Nibbler left it out:

```text
Before:  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
After:   2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistics for moves the engine never reported** (upstream issue #274). An engine like Stockfish only reports its MultiPV lines (3 by default), so a move played outside them got no comment at all in the saved PGN, even though the graph showed a value for it. Such moves now get their statistics (EV, CP, WDL, depth, as selected in the menu) from the analysis of the position they lead to, which is exactly what the graph displays. Moves the engine did report are written as before.

## Engines included

The [README](README.md#engines-included) lists the engines that come with Nibbler-NG, and what happens on the first start. The details:

* **Where.** The `engines` folder is next to `nibbler-ng.exe` on Windows, and next to `nibbler-ng` on Linux (`/opt/nibbler-ng/engines` with `install.sh`). Its own `engines.json` lists the engines in the format of the `engines.json` of the settings folder, with paths relative to the `engines` folder and a `name`, shown in Engine > Choose known engine...
* **Updates.** Only stable releases of the engines are included, never a release candidate nor a development build. Nibbler-NG never updates the engines it comes with: a new version of an engine comes with a new release of this fork. The folders have no version number, so an engine keeps its settings from one release to the next when the new release is installed in the same place, as `install.sh` does.
* **Licences and sources.** Lc0 and Stockfish are free software under the GPL v3, like Nibbler-NG. The `stockfish` folder holds the licence (`Copying.txt`) and the complete sources of Stockfish, as the Stockfish project publishes them. The `lc0` folder holds the licence of Lc0 (`COPYING`), those of the libraries it comes with (DNNL under the Apache 2.0 licence, mimalloc under the MIT licence), and the sources of Lc0 0.32.1 in `lc0/src`.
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

`gpg --verify` must report a good signature from `root@deuza.net`, made by the key whose fingerprint is shown above, and `sha256sum` must report `OK` for the archive you downloaded. On Windows, `Get-FileHash nibbler-ng-3.2.0-windows.zip -Algorithm SHA256` in PowerShell gives the checksum to compare with the line of `SHA256SUMS`, and Gpg4win provides `gpg`.

gpg may add a warning that the key "is not certified with a trusted signature". It does not concern the signature, which is valid: it means that nothing on your machine yet states that this key really belongs to the maintainer, since anyone can create a key with any name. That is what the fingerprint is for. Compare the one shown by gpg with the one above, which is also given in the release notes. If they match and you have an OpenPGP key of your own, you can certify this key on your machine only, and the warning goes away:

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Without a key of your own, the warning stays; once the fingerprint has been checked, it can be ignored.

## Build it yourself

You don't have to take the archives on trust either: you can build them yourself, from the signed tag, and compare.

```bash
git clone https://github.com/deuza/nibbler-ng.git
cd nibbler-ng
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
tar -xzf /path/to/the/downloaded/nibbler-ng-3.2.0-linux.tar.gz -C published
tar -xzf files/scripts/dist/nibbler-ng-3.2.0-linux.tar.gz -C mine
diff -r published mine && echo "Identical contents"
```

The script needs `git`, `curl`, `sha256sum`, `python3`, `zip`, GNU `tar` and `gzip`, plus `find`, `sort`, `touch` (GNU coreutils, for `touch -d @SECONDS`), `chmod`, `awk` and `sed`. It is written for a POSIX shell and has been tested on Debian.

## Running from the sources

To run Nibbler-NG straight from the sources, install Electron 45.6.1 (for instance `npm install -g electron@45.6.1`), then run `electron .` in `files/src`. Nibbler-NG then has no `engines` folder.
