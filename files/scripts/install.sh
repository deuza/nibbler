#!/usr/bin/env bash
set -e

BASE_URL="https://github.com/deuza/nibbler-ng"

# check curl
if ! which curl 1>/dev/null 2>&1 ; then
    echo "Please install curl and make sure it's added to \$PATH"
    echo "Aborting"
    exit 1
fi

# check sha256sum, used to verify the download
if ! which sha256sum 1>/dev/null 2>&1 ; then
    echo "Please install sha256sum (coreutils) and make sure it's added to \$PATH"
    echo "Aborting"
    exit 1
fi

# start
echo "You are installing Nibbler-NG"

# an installation of Nibbler-NG holds its executable and the package.json of the application
is_nibbler_ng() {
    [[ -x "$1/nibbler-ng" ]] && grep -qs '"name": "nibbler-ng"' "$1/resources/app/package.json"
}

# choose where to install, before anything is downloaded: for all the users, in the
# folders of the system, with sudo; or for you only, in your home folder, without sudo
DATA_HOME="${XDG_DATA_HOME:-}"
# the XDG Base Directory Specification says to ignore a relative path
if [[ "${DATA_HOME}" != /* ]]; then
    DATA_HOME="${HOME}/.local/share"
fi
SYSTEM_DIR="/opt/nibbler-ng"
USER_DIR="${DATA_HOME}/nibbler-ng"
echo "Where should Nibbler-NG be installed?"
echo "  1) for all the users, in ${SYSTEM_DIR} (needs sudo)"
echo "  2) for you only, in ${USER_DIR}"
while true; do
    if ! read -r -p "Your choice [1]: " INSTALL_FOR; then
        echo
        echo "Aborting"
        exit 1
    fi
    INSTALL_FOR="${INSTALL_FOR:-1}"
    case "${INSTALL_FOR}" in
        1 | 2) break ;;
        *) echo "Please answer 1 or 2" ;;
    esac
done
if [[ "${INSTALL_FOR}" == 1 ]]; then
    INSTALL_DIR="${SYSTEM_DIR}"
    OTHER_DIR="${USER_DIR}"
    BIN_DIR="/usr/local/bin"
    SHARE_DIR="/usr/local/share"
else
    INSTALL_DIR="${USER_DIR}"
    OTHER_DIR="${SYSTEM_DIR}"
    BIN_DIR="${HOME}/.local/bin"
    SHARE_DIR="${DATA_HOME}"
fi

# the menu entry starts Nibbler-NG by its full path, between double quotes, where these
# characters would need an escape (Desktop Entry Specification); sed below uses | and &
case "${INSTALL_DIR}" in
    *[\"\`\$\\=%\|\&]* | *$'\n'*)
        echo "${INSTALL_DIR} holds a character that the menu entry cannot hold"
        echo "Aborting"
        exit 1
        ;;
esac

# check if already installed: only an installation of Nibbler-NG is replaced
if [[ -e "${INSTALL_DIR}" ]]; then
    if ! is_nibbler_ng "${INSTALL_DIR}"; then
        echo "${INSTALL_DIR} exists, but it is not an installation of Nibbler-NG"
        echo "Aborting"
        exit 1
    fi
    echo "${INSTALL_DIR} already exists!"
    echo "It looks like there is an existing installation of Nibbler-NG on your system"
    if ! read -r -p "Would you like to overwrite it? [y/n]" -n 1 CONFIRM_INSTALL; then
        CONFIRM_INSTALL=""
    fi
    echo
    if ! [[ "$CONFIRM_INSTALL" =~ ^[Yy]$ ]]; then
        echo "Aborting"
        exit 1
    fi
fi

# sudo is only for an installation for all the users, and not when the script runs as root
USE_SUDO="no"
if [[ "${INSTALL_FOR}" == 1 ]] && [[ "$(id -u)" -ne 0 ]]; then
    USE_SUDO="yes"
    echo "This will require sudo privilege."
    if ! sudo -v; then
        echo "sudo failed: choose 2 to install Nibbler-NG for you only"
        echo "Aborting"
        exit 1
    fi
fi

# run a command with sudo when the installation needs it
as_installer() {
    if [[ "${USE_SUDO}" == yes ]]; then
        sudo "$@"
    else
        "$@"
    fi
}

# get the latest release version
VERSION=$(curl -fs -o /dev/null -w "%{redirect_url}" "${BASE_URL}/releases/latest" | xargs basename)
echo "Latest release is ${VERSION}"
ARCHIVE_NAME="nibbler-ng-${VERSION#v}-linux.tar.gz"
ARCHIVE_URL="${BASE_URL}/releases/download/${VERSION}/${ARCHIVE_NAME}"
SUMS_URL="${BASE_URL}/releases/download/${VERSION}/SHA256SUMS"

# create and enter temp dir
TEMP_DIR=$(mktemp -d)
# remove it when the script ends, whatever the outcome (error, "n", Ctrl-C)
trap 'rm -rf "${TEMP_DIR}"' EXIT
cd "${TEMP_DIR}"

# download
echo "Downloading release from ${ARCHIVE_URL}"
if curl -fOL "${ARCHIVE_URL}" && curl -fsSL -o SHA256SUMS "${SUMS_URL}"; then
    echo "Successfully downloaded ${ARCHIVE_NAME} and SHA256SUMS"
else
    echo "Failed to download ${ARCHIVE_NAME} or SHA256SUMS"
    echo "Exiting"
    exit 1
fi

# verify: the archive must match its line in the SHA256SUMS of the release
if awk -v name="${ARCHIVE_NAME}" '$2 == name' SHA256SUMS | sha256sum -c -; then
    echo "Checksum verified"
else
    echo "${ARCHIVE_NAME} does not match the SHA256SUMS of the release"
    echo "Exiting"
    exit 1
fi

# extract
echo "Extracting..."
tar -xzf "${ARCHIVE_NAME}"
echo "Successfully extracted Nibbler-NG"
EXTRACTED_NAME="${ARCHIVE_NAME%.tar.gz}"

# prepare
chmod +x "${EXTRACTED_NAME}/nibbler-ng"
mv "${EXTRACTED_NAME}/resources/"{nibbler.png,nibbler.svg,linux} ./

# start install
BIN_SYMLINK_PATH="${BIN_DIR}/nibbler-ng"
DESKTOP_ENTRY_PATH="${SHARE_DIR}/applications/nibbler-ng.desktop"
ICON_PNG_PATH="${SHARE_DIR}/icons/hicolor/512x512/apps/nibbler-ng.png"
ICON_SVG_PATH="${SHARE_DIR}/icons/hicolor/scalable/apps/nibbler-ng.svg"
echo "Installing Nibbler-NG to ${INSTALL_DIR}"
echo "Creating binary symlink at ${BIN_SYMLINK_PATH}"
echo "Installing desktop entry to ${DESKTOP_ENTRY_PATH}"
echo "Installing icons to ${ICON_PNG_PATH} and ${ICON_SVG_PATH}"

# remove old and make sure directories are created
for FILE in "${INSTALL_DIR}" "${BIN_SYMLINK_PATH}" "${DESKTOP_ENTRY_PATH}" \
    "${ICON_PNG_PATH}" "${ICON_SVG_PATH}"; do
    as_installer rm -rf "$FILE"
    as_installer mkdir -p "$(dirname "$FILE")"
done

# install new
as_installer mv "${EXTRACTED_NAME}" "${INSTALL_DIR}"
as_installer ln -s "${INSTALL_DIR}/nibbler-ng" "${BIN_SYMLINK_PATH}"
sed -i "s|^Exec=.*|Exec=\"${INSTALL_DIR}/nibbler-ng\" --no-sandbox|" "linux/nibbler.desktop"
as_installer mv "linux/nibbler.desktop" "${DESKTOP_ENTRY_PATH}"
as_installer mv "nibbler.png" "${ICON_PNG_PATH}"
as_installer mv "nibbler.svg" "${ICON_SVG_PATH}"

# an installation for all the users belongs to root, not to the user who ran this script;
# -h changes the symbolic links themselves, never the files they point to
if [[ "${INSTALL_FOR}" == 1 ]]; then
    as_installer chown -R -h root:root "${INSTALL_DIR}" "${BIN_SYMLINK_PATH}" \
        "${DESKTOP_ENTRY_PATH}" "${ICON_PNG_PATH}" "${ICON_SVG_PATH}"
fi

# done
echo "Successfully installed Nibbler-NG ${VERSION} to ${INSTALL_DIR}"
echo "You will be able to find Nibbler-NG in your launcher shortly"
case ":${PATH}:" in
    *":${BIN_DIR}:"*) ;;
    *) echo "${BIN_DIR} is not in your PATH: the command nibbler-ng works once it is (Debian adds it at your next login)" ;;
esac
if is_nibbler_ng "${OTHER_DIR}"; then
    echo "Another installation of Nibbler-NG, in ${OTHER_DIR}, is left as it is"
fi
