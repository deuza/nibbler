#!/bin/bash
set -euo pipefail

msg() {
	printf "=======================\n"
	printf "\033[93m%s\033[0m\n" "$1"
}

ok() {
	printf "\033[92m OK %s\033[0m\n" "$1"
}

WORKDIR="/tmp/nibbler-ng-install"
VERSION="4.0.0"
ELECTRON_VERSION="45.6.1"

ARCH="$(uname -m)"
case "$ARCH" in
	arm64) ELECTRON_ARCH="arm64" ;;
	x86_64) ELECTRON_ARCH="x64" ;;
	*) msg "Unsupported architecture: $ARCH" >&2; exit 1 ;;
esac

# robustness fix... clean exit
cleanup_on_failure() {
	local exit_code="$1"
	if [[ "$exit_code" -ne 0 ]]; then
		rm -rf "$WORKDIR"
	fi
}
trap 'cleanup_on_failure "$?"' EXIT

rm -rf "$WORKDIR"
mkdir -p "$WORKDIR"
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
APPS_DIR="$HOME/Applications"
APPS_APP="$APPS_DIR/Nibbler-NG.app"

read -r -p "Move Nibbler-NG.app to ~/Applications and overwrite any existing copy? [Y/n] " MOVE_APP

msg "Nice, here you go!"
if [[ -z "$MOVE_APP" || "$MOVE_APP" =~ ^[Yy]$ ]]; then
	msg "Installing Nibbler-NG.app to ~/Applications..."
	mkdir -p "$APPS_DIR"
	rm -rf "$APPS_APP"
	mv "$APP" "$APPS_DIR/"
	# Nothing in the work folder is needed any more: leave it, then remove it.
	cd /
	rm -rf "$WORKDIR"
	ok "Installed Nibbler-NG.app to ${APPS_APP}!"
	open -R "$APPS_APP"
else
	open "$APP_DIR"
	msg "IMPORTANT: Make sure to move app under Applications/ or ~/Applications!"
fi
