#!/bin/bash
set -euo pipefail

msg() {
	printf "=======================\n"
	printf "\033[93m%s\033[0m\n" "$1"
}

ok() {
	printf "\033[92m OK %s\033[0m\n" "$1"
}

# A private work folder, with a name that cannot be guessed, in the temporary folder of this
# account (TMPDIR, set by macOS in a Terminal) or else in /tmp: no other account of the Mac can
# plant a folder of that name beforehand, nor change what the script builds in it.
WORKDIR="$(mktemp -d "${TMPDIR:-/tmp}/nibbler-ng-install.XXXXXXXX")"
VERSION="4.1.0"
ELECTRON_VERSION="45.7.0"

# Remove the work folder when the script stops with an error, a refusal or Ctrl-C. A success
# decides below: the folder goes once the application is installed, and stays for the choice 3.
cleanup_on_failure() {
	local exit_code="$1"
	if [[ "$exit_code" -ne 0 ]]; then
		rm -rf "$WORKDIR"
	fi
}
trap 'cleanup_on_failure "$?"' EXIT

ARCH="$(uname -m)"
case "$ARCH" in
	arm64) ELECTRON_ARCH="arm64" ;;
	x86_64) ELECTRON_ARCH="x64" ;;
	*) msg "Unsupported architecture: $ARCH" >&2; exit 1 ;;
esac

# An installation of Nibbler-NG is an application that holds the package.json of Nibbler-NG.
is_nibbler_ng() {
	grep -qs '"name": "nibbler-ng"' "$1/Contents/Resources/app/package.json"
}

# Where to install, asked before anything is downloaded: for all the users of this Mac, in
# /Applications, with sudo; or for you only, in ~/Applications, without sudo. Either folder holds
# Nibbler-NG.app and a link to the repository.
SYSTEM_DIR="/Applications/Nibbler-NG"
USER_DIR="$HOME/Applications/Nibbler-NG"
# Up to 4.1.0, this script put the application straight into ~/Applications.
OLD_USER_APP="$HOME/Applications/Nibbler-NG.app"
msg "Where should Nibbler-NG be installed?"
printf "  1) for all the users of this Mac, in %s (needs sudo)\n" "$SYSTEM_DIR"
printf "  2) for you only, in %s\n" "$USER_DIR"
printf "  3) nowhere: leave Nibbler-NG.app in %s\n" "$WORKDIR/electron"
while true; do
	if ! read -r -p "Your choice [1]: " INSTALL_FOR; then
		printf "\n"
		msg "Aborting"
		exit 1
	fi
	INSTALL_FOR="${INSTALL_FOR:-1}"
	case "$INSTALL_FOR" in
		1 | 2 | 3) break ;;
		*) printf "Please answer 1, 2 or 3\n" ;;
	esac
done
DEST_DIR=""
OTHER_DIR=""
case "$INSTALL_FOR" in
	1)
		DEST_DIR="$SYSTEM_DIR"
		OTHER_DIR="$USER_DIR"
		;;
	2)
		DEST_DIR="$USER_DIR"
		OTHER_DIR="$SYSTEM_DIR"
		;;
esac

# Only an installation of Nibbler-NG is replaced, after a yes. An installation for you also
# replaces the application that this script put straight into ~/Applications.
EXISTING="no"
check_replaced() {
	if [[ -e "$1" ]]; then
		if ! is_nibbler_ng "$1"; then
			msg "$1 exists, but it is not an installation of Nibbler-NG"
			exit 1
		fi
		printf "%s already exists!\n" "$1"
		EXISTING="yes"
	fi
}
# The folder itself is reused only when it holds Nibbler-NG: anything else there is left alone.
if [[ "$INSTALL_FOR" != 3 && -e "$DEST_DIR" && ! -e "$DEST_DIR/Nibbler-NG.app" ]]; then
	msg "$DEST_DIR exists, but it is not an installation of Nibbler-NG"
	exit 1
fi
if [[ "$INSTALL_FOR" != 3 ]]; then
	check_replaced "$DEST_DIR/Nibbler-NG.app"
fi
if [[ "$INSTALL_FOR" == 2 ]]; then
	check_replaced "$OLD_USER_APP"
fi
if [[ "$EXISTING" == yes ]]; then
	printf "It looks like there is an existing installation of Nibbler-NG on your Mac\n"
	if ! read -r -p "Would you like to overwrite it? [y/n]" -n 1 CONFIRM_INSTALL; then
		CONFIRM_INSTALL=""
	fi
	printf "\n"
	if ! [[ "$CONFIRM_INSTALL" =~ ^[Yy]$ ]]; then
		msg "Aborting"
		exit 1
	fi
fi

# sudo is only for an installation for all the users, and not when the script runs as root.
USE_SUDO="no"
if [[ "$INSTALL_FOR" == 1 ]] && [[ "$(id -u)" -ne 0 ]]; then
	USE_SUDO="yes"
	msg "This will require sudo privilege (the password of an administrator)."
	if ! sudo -v; then
		msg "sudo failed: choose 2 to install Nibbler-NG for you only"
		exit 1
	fi
fi

# Run a command with sudo when the installation needs it.
as_installer() {
	if [[ "$USE_SUDO" == yes ]]; then
		sudo "$@"
	else
		"$@"
	fi
}

cd "$WORKDIR"

msg "Downloading nibbler-ng v${VERSION}..."
curl -# -fL -O "https://github.com/deuza/nibbler-ng/archive/refs/tags/v${VERSION}.zip"
unzip -q "v${VERSION}.zip"
# The folder of the zip is named after the repository: nibbler-ng-X.Y.Z for the tag vX.Y.Z.
NIBBLER="nibbler-ng-${VERSION}"
[[ -d "$NIBBLER" ]] || { msg "Failed to fetch nibbler-ng..."; exit 1; }
ok "Fetched nibbler-ng!"

msg "Downloading electron v${ELECTRON_VERSION}..."
ELECTRON_ZIP="electron-v${ELECTRON_VERSION}-darwin-${ELECTRON_ARCH}.zip"
curl -# -fL -O "https://github.com/electron/electron/releases/download/v${ELECTRON_VERSION}/${ELECTRON_ZIP}"

# Check the archive against Electron's own SHASUMS256.txt, whose lines read "<hash> *<name>".
curl -fsSL -O "https://github.com/electron/electron/releases/download/v${ELECTRON_VERSION}/SHASUMS256.txt"
awk -v name="$ELECTRON_ZIP" '{ n = $2; sub(/^\*/, "", n); if (n == name) print $1 "  " n }' SHASUMS256.txt |
	shasum -a 256 -c - || { msg "Electron archive does not match its SHASUMS256.txt..."; exit 1; }
ok "Verified electron!"

mkdir -p electron
cd electron
unzip -q "../${ELECTRON_ZIP}"
[[ -d "$WORKDIR/electron/Electron.app" ]] || { msg "Failed to fetch electron..."; exit 1; }
ok "Fetched electron!"

msg "Assembling Nibbler-NG.app..."
APP="$WORKDIR/electron/Electron.app"
APP_ROOT="$APP/Contents/Resources/app"

rm -f "$APP/Contents/Resources/default_app.asar"
rm -rf "$APP_ROOT"
cp -R "$WORKDIR/$NIBBLER/files/src" "$APP_ROOT"

# No engine comes with the macOS version: this list makes Nibbler start the Lc0 or Stockfish of Homebrew,
# if one is installed, when no engine has been chosen yet (see files/src/modules/bundled_engines.js).
ENGINES_JSON="$WORKDIR/$NIBBLER/files/engines/macos/engines.json"
if [[ -f "$ENGINES_JSON" ]]; then
	mkdir -p "$APP/Contents/Resources/engines"
	cp "$ENGINES_JSON" "$APP/Contents/Resources/engines/engines.json"
fi

PLIST="$APP/Contents/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName Nibbler-NG" "$PLIST"
/usr/libexec/PlistBuddy -c "Set :CFBundleName Nibbler-NG" "$PLIST"
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.deuza.nibbler-ng" "$PLIST"

mv "$APP" "$WORKDIR/electron/Nibbler-NG.app"
ok "Built Nibbler-NG.app!"

APP_DIR="$WORKDIR/electron"
APP="$APP_DIR/Nibbler-NG.app"

# The link to the repository, next to the application: a .webloc is a property list whose
# only key, URL, the Finder opens in the browser.
WEBLOC="$APP_DIR/Nibbler-NG on GitHub.webloc"
cat >"$WEBLOC" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>URL</key>
	<string>https://github.com/deuza/nibbler-ng</string>
</dict>
</plist>
EOF

msg "Nice, here you go!"
if [[ "$INSTALL_FOR" != 3 ]]; then
	DEST_APP="$DEST_DIR/Nibbler-NG.app"
	msg "Installing Nibbler-NG.app to ${DEST_DIR}..."
	as_installer mkdir -p "$DEST_DIR"
	# The old copy is renamed first, and removed once the new one is in place: should macOS
	# refuse to remove it, Nibbler-NG is installed all the same.
	if [[ -e "$DEST_APP" ]]; then
		as_installer mv "$DEST_APP" "$DEST_APP.old"
	fi
	as_installer mv -f "$APP" "$WEBLOC" "$DEST_DIR/"
	as_installer rm -rf "$DEST_APP.old"
	if [[ "$INSTALL_FOR" == 1 ]]; then
		# An installation for all the users belongs to root, not to the user who ran this
		# script; -h changes the symbolic links themselves, never the files they point to.
		as_installer chown -R -h root:wheel "$DEST_DIR"
	else
		rm -rf "$OLD_USER_APP"
	fi
	# Nothing in the work folder is needed any more: leave it, then remove it.
	cd /
	rm -rf "$WORKDIR"
	ok "Installed Nibbler-NG.app to ${DEST_APP}!"
	# An installation of the other kind is left as it is.
	if is_nibbler_ng "$OTHER_DIR/Nibbler-NG.app"; then
		msg "Another installation of Nibbler-NG, in ${OTHER_DIR}, is left as it is"
	fi
	if [[ "$INSTALL_FOR" == 1 ]] && is_nibbler_ng "$OLD_USER_APP"; then
		msg "Another installation of Nibbler-NG, ${OLD_USER_APP}, is left as it is"
	fi
	# The Finder may be out of reach, over ssh for instance: that is no error.
	open -R "$DEST_APP" || true
else
	msg "IMPORTANT: Make sure to move app under Applications/ or ~/Applications!"
	printf "Nibbler-NG.app and its link wait in %s\n" "$APP_DIR"
	open "$APP_DIR" || true
fi
