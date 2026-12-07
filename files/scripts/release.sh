#!/bin/sh
#
# Build the release archives of Nibbler-NG in a reproducible way.
#
# Usage, from a clean clone of the repository, at the commit or tag to release:
#
#     sh files/scripts/release.sh
#
# What it does:
#
#   1. Reads the Nibbler-NG version from files/src/package.json and the Electron
#      version from files/scripts/builder.py, and checks that
#      files/scripts/install_mac.sh, which builds the macOS version on the
#      user's Mac, names the same two versions.
#   2. Downloads the official Electron archives for Windows and Linux (x64),
#      with Electron's own SHA256SUMS list, and checks them against it.
#   3. Checks the official archives of the engines that come with Nibbler,
#      placed beforehand in files/scripts/engines_zipped/, against the SHA256
#      of files/scripts/engines.lock. It never downloads them.
#   4. Runs builder.py, which assembles the Windows and Linux versions, then
#      puts the engines in an engines folder next to the executable, with the
#      engines.json of the platform (files/engines) and, for Lc0, its sources,
#      fetched with git at the commit given in engines.lock.
#   5. Normalises what could differ from one build to another (dates, file
#      permissions, file order, owners) and creates:
#          files/scripts/dist/nibbler-ng-<version>-windows.zip
#          files/scripts/dist/nibbler-ng-<version>-linux.tar.gz
#          files/scripts/dist/SHA256SUMS
#
# All dates are set to SOURCE_DATE_EPOCH, see
# https://reproducible-builds.org/specs/source-date-epoch/
# If it is not set, the date of the current commit is used, so two builds of
# the same commit give the same archives, byte for byte, as long as the same
# tools are used (GNU tar, gzip and Info-ZIP zip). With other versions of these
# tools the archives may differ, but their contents must stay identical: the
# reliable check is then to extract both and compare them with diff -r.
#
# Needs: git, curl, sha256sum, python3, zip, GNU tar, gzip and GNU coreutils
# (touch -d @SECONDS). Written for a POSIX shell; tested on Debian.

set -eu

die() {
	printf 'release.sh: %s\n' "$1" >&2
	exit 1
}

info() {
	printf '==> %s\n' "$1"
}

# Everything below must not depend on the environment of whoever runs the
# script: fixed locale for sorting, UTC for the dates stored in zip files, and
# a umask that does not leave files group-writable.
LC_ALL=C
TZ=UTC
export LC_ALL TZ
umask 022

for tool in git curl sha256sum python3 zip tar gzip find sort touch chmod awk sed; do
	command -v "$tool" >/dev/null 2>&1 || die "$tool is needed but was not found"
done

# Locate the repository from the place of this script, wherever it is run from.
script_dir=$(cd "$(dirname "$0")" && pwd)
repo_dir=$(cd "$script_dir/../.." && pwd)
[ -f "$repo_dir/files/src/package.json" ] || die "cannot find files/src/package.json from $script_dir"
cd "$repo_dir"

# builder.py copies files/src and files/res as they are on disk, and this
# script adds what files/engines and engines.lock describe: any file that is
# not exactly the committed one (modified, untracked or ignored) would end up
# in the archives without being part of the commit.
committed="files/src files/res files/engines files/scripts/engines.lock"
# shellcheck disable=SC2086 # $committed is a list of paths without spaces.
if [ -n "$(git status --porcelain --ignored -- $committed)" ]; then
	git status --short --ignored -- $committed >&2
	die "$committed must not differ from the commit (see above): build from a clean checkout"
fi

version=$(python3 -I -c 'import json, sys; print(json.load(open(sys.argv[1]))["version"])' files/src/package.json)
electron_linux=$(sed -n 's/.*electron-v\([0-9][0-9.]*\)-linux-x64\.zip.*/\1/p' files/scripts/builder.py)
electron_windows=$(sed -n 's/.*electron-v\([0-9][0-9.]*\)-win32-x64\.zip.*/\1/p' files/scripts/builder.py)
[ -n "$electron_linux" ] || die "cannot read the Electron version from builder.py"
[ "$electron_linux" = "$electron_windows" ] || die "builder.py uses Electron $electron_windows for Windows but $electron_linux for Linux"
electron=$electron_linux

# install_mac.sh builds the macOS application on the user's Mac, so it carries
# its own copy of both versions: they must be those of this release.
mac_version=$(sed -n 's/^VERSION="\([^"]*\)".*/\1/p' files/scripts/install_mac.sh)
mac_electron=$(sed -n 's/^ELECTRON_VERSION="\([^"]*\)".*/\1/p' files/scripts/install_mac.sh)
[ -n "$mac_version" ] || die "cannot read VERSION from install_mac.sh"
[ -n "$mac_electron" ] || die "cannot read ELECTRON_VERSION from install_mac.sh"
[ "$mac_version" = "$version" ] || die "install_mac.sh installs Nibbler-NG $mac_version but package.json says $version"
[ "$mac_electron" = "$electron" ] || die "install_mac.sh uses Electron $mac_electron but builder.py uses $electron"

# The reference date of the build: the one given by the caller, or the date
# of the commit being built.
if [ -z "${SOURCE_DATE_EPOCH:-}" ]; then
	SOURCE_DATE_EPOCH=$(git log -1 --format=%ct)
fi
case $SOURCE_DATE_EPOCH in
'' | *[!0-9]*) die "SOURCE_DATE_EPOCH must be a number of seconds, not '$SOURCE_DATE_EPOCH'" ;;
esac
export SOURCE_DATE_EPOCH

info "Nibbler-NG $version, Electron $electron, commit $(git rev-parse HEAD)"
info "SOURCE_DATE_EPOCH=$SOURCE_DATE_EPOCH ($(date -u -d "@$SOURCE_DATE_EPOCH" '+%Y-%m-%d %H:%M:%S UTC'))"

# Electron archives: downloaded once into electron_zipped (ignored by git),
# and checked against Electron's SHA256SUMS on every run.
zip_dir=$script_dir/electron_zipped
base_url=https://github.com/electron/electron/releases/download/v$electron
mkdir -p "$zip_dir"
cd "$zip_dir"

info "Fetching Electron's SHA256SUMS"
curl --proto '=https' --tlsv1.2 -fsSL -o SHASUMS256.txt "$base_url/SHASUMS256.txt" ||
	die "cannot download $base_url/SHASUMS256.txt"

for platform in win32-x64 linux-x64; do
	archive=electron-v$electron-$platform.zip
	if [ ! -f "$archive" ]; then
		info "Downloading $archive"
		curl --proto '=https' --tlsv1.2 -fL -o "$archive.part" "$base_url/$archive" ||
			die "cannot download $base_url/$archive"
		mv "$archive.part" "$archive"
	fi
	# The list writes "<hash> *<name>": keep the line of this archive only, in
	# the "<hash>  <name>" form that sha256sum -c expects.
	expected=$(awk -v name="$archive" '{ n = $2; sub(/^\*/, "", n); if (n == name) print $1 "  " n }' SHASUMS256.txt)
	[ -n "$expected" ] || die "$archive is not listed in Electron's SHA256SUMS"
	if ! printf '%s\n' "$expected" | sha256sum -c --quiet -; then
		rm -f "$archive"
		die "$archive does not match Electron's SHA256SUMS; it has been deleted, run the script again"
	fi
	info "$archive matches Electron's SHA256SUMS"
done

# Engines that come with Nibbler: the maintainer places their official archives
# in engines_zipped (ignored by git), and this script only checks them against
# the SHA256 of engines.lock. A missing or different archive stops the build.
engines_lock=$script_dir/engines.lock
engines_zip_dir=$script_dir/engines_zipped
[ -f "$engines_lock" ] || die "cannot find $engines_lock"

while read -r kind platform target value url; do
	[ "$kind" = archive ] || continue
	archive=${url##*/}
	[ -f "$engines_zip_dir/$archive" ] ||
		die "$archive is not in $engines_zip_dir: place the official archive there ($url)"
	printf '%s  %s\n' "$value" "$engines_zip_dir/$archive" | sha256sum -c --quiet - ||
		die "$archive does not match its SHA256 in engines.lock ($platform, $target)"
	info "$archive matches engines.lock"
done <"$engines_lock"

# Fresh build directory, then builder.py.
cd "$repo_dir"
dist_dir=$script_dir/dist
rm -rf "$dist_dir"
info "Running builder.py"
python3 "$script_dir/builder.py"

windows=nibbler-ng-$version-windows
linux=nibbler-ng-$version-linux

# The engines folder of each build, next to the executable, in the order of
# engines.lock. An archive is unpacked by python3 (zip, with the zipfile module)
# or tar (tar.gz); if all it holds is a single folder, that folder becomes
# engines/<folder>. Then the engines.json of the platform, whose entries must
# all exist.
for platform in windows linux; do
	build=nibbler-ng-$version-$platform
	engines_dir=$dist_dir/$build/engines
	[ -d "$dist_dir/$build" ] || die "builder.py did not create $build"
	mkdir "$engines_dir"
	while read -r kind for_platform target value url; do
		case $kind in
		'' | '#'*) continue ;;
		esac
		[ "$for_platform" = "$platform" ] || continue
		case $kind in
		archive)
			archive=${url##*/}
			info "Unpacking $archive into $build/engines/$target"
			unpack_dir=$dist_dir/unpack.tmp
			rm -rf "$unpack_dir"
			mkdir "$unpack_dir"
			case $archive in
			*.zip)
				python3 -I -c 'import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])' \
					"$engines_zip_dir/$archive" "$unpack_dir" || die "cannot unpack $archive"
				;;
			*.tar.gz)
				tar -xzf "$engines_zip_dir/$archive" -C "$unpack_dir" || die "cannot unpack $archive"
				;;
			*)
				die "engines.lock: cannot unpack $archive (only .zip and .tar.gz)"
				;;
			esac
			python3 -I -c 'import os, sys
src, dest = sys.argv[1], sys.argv[2]
names = os.listdir(src)
if len(names) == 1 and os.path.isdir(os.path.join(src, names[0])):
    os.rename(os.path.join(src, names[0]), dest)
    os.rmdir(src)
else:
    os.rename(src, dest)' "$unpack_dir" "$engines_dir/$target" || die "cannot move $archive into $build/engines/$target"
			;;
		rename)
			[ -f "$engines_dir/$target" ] || die "engines.lock: $build/engines/$target does not exist"
			mv "$engines_dir/$target" "$(dirname "$engines_dir/$target")/$value"
			;;
		source)
			info "Fetching the sources of $build/engines/$target, commit $value"
			source_git=$dist_dir/source.git
			rm -rf "$source_git"
			git init -q --bare "$source_git"
			git --git-dir="$source_git" fetch -q --depth 1 "$url" "$value" ||
				die "cannot fetch commit $value from $url"
			mkdir -p "$engines_dir/$target"
			git --git-dir="$source_git" archive "$value" | tar -xf - -C "$engines_dir/$target" ||
				die "cannot extract commit $value into $build/engines/$target"
			rm -rf "$source_git"
			;;
		*)
			die "engines.lock: unknown step '$kind'"
			;;
		esac
	done <"$engines_lock"
	cp "files/engines/$platform/engines.json" "$engines_dir/engines.json"
	python3 -I -c 'import json, os, sys
folder = sys.argv[1]
for key in json.load(open(os.path.join(folder, "engines.json"))):
    if not os.path.isabs(key) and not os.path.isfile(os.path.join(folder, key)):
        sys.exit("engines.json names " + key + ", which is not in " + folder)' "$engines_dir" ||
		die "the engines.json of $platform does not match engines.lock"
done

for build in "$windows" "$linux"; do
	[ -d "$dist_dir/$build" ] || die "builder.py did not create $build"
	# Same permissions whatever the umask of the clone: read for everyone,
	# write for the owner only, execute only where the file already had it.
	chmod -R u+rwX,go+rX,go-w "$dist_dir/$build"
	# Same date for every file and directory.
	find "$dist_dir/$build" -exec touch -h -d "@$SOURCE_DATE_EPOCH" {} +
done

cd "$dist_dir"

# Windows: zip, files only (-D, no directory entries), in sorted order, with no
# extra field (-X: no uid, gid or extended timestamps).
info "Creating $windows.zip"
find "$windows" ! -type d | sort | zip -q -X -D -9 "$windows.zip" -@

# Linux: tar keeps the executable permissions that a zip extracted by most
# tools would lose. Sorted names, numeric owner 0:0, fixed dates, and gzip -n
# so that gzip does not store its own name and date.
info "Creating $linux.tar.gz"
tar --sort=name --format=gnu --owner=0 --group=0 --numeric-owner \
	--mtime="@$SOURCE_DATE_EPOCH" -cf - "$linux" | gzip -9 -n >"$linux.tar.gz"

sha256sum "$windows.zip" "$linux.tar.gz" >SHA256SUMS

info "Done, in $dist_dir:"
cat SHA256SUMS
cat <<EOF

To sign the list of checksums:
    gpg --armor --detach-sign $dist_dir/SHA256SUMS
EOF
