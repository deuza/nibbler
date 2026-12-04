# Changelog

All notable changes to this fork of Nibbler will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- README: a row of badges above the title, in the English and the French README (license, release, Electron version, last commit, commit activity and code size), and a signature line at the end.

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
