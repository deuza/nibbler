# Nibbler-NG : détails techniques

[English](TECHNICAL.md) | **Français**

Ce document complète le [README](README.fr.md) de Nibbler-NG par ses détails techniques : où sont rangés ses réglages, l'Electron avec lequel il est construit, ce qu'il envoie à Lichess et ses messages d'erreur, les corrections de l'export PGN, les moteurs fournis, et comment vérifier ou construire une version. Les libellés de menus sont ceux des menus en anglais.

## Fichiers de réglages

Nibbler-NG range ses réglages dans un dossier à lui, qui porte le nom de l'application, à l'endroit où Electron place les données d'une application sur chaque système :

| Système | Dossier |
| --- | --- |
| Windows | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler-NG`, ou `$XDG_CONFIG_HOME/Nibbler-NG` si `XDG_CONFIG_HOME` est définie |
| macOS | `~/Library/Application Support/Nibbler-NG` |

Dev > Show config.json et Dev > Show engines.json ouvrent ce dossier dans le gestionnaire de fichiers. Il contient :

* `config.json` : les réglages des menus et de la fenêtre, jeton d'API Lichess compris. Nibbler-NG le réécrit en entier, avec toutes ses clés, chaque fois qu'il l'enregistre (au plus tard à la fermeture), et donne sa valeur par défaut à une clé absente. Ne le modifiez que lorsque Nibbler-NG est fermé : sinon Nibbler-NG écrase vos modifications.
* `engines.json` : une entrée par moteur, sous le chemin de son exécutable : ses arguments, ses options UCI et ses limites de nœuds. Dev > Reload engines.json (and restart engine) le relit.
* `scripts` : les scripts proposés dans Engine > Custom scripts, des commandes UCI brutes à envoyer au moteur (voir Engine > Custom scripts > How to add scripts).
* les autres fichiers et dossiers appartiennent à Chromium, le moteur de navigateur d'Electron (des caches, par exemple) : ils ne contiennent aucun réglage de Nibbler-NG.

Leur format est celui du Nibbler officiel : les fichiers de Nibbler se copient donc tels quels (voir [Reprendre vos réglages de Nibbler](README.fr.md#reprendre-vos-réglages-de-nibbler)) ; une clé que le Nibbler officiel ne connaît pas manque à ses fichiers, et prend sa valeur par défaut. Les réglages que Nibbler-NG ajoute, ou dont il change la valeur par défaut :

| Réglage | Où | Clé de `config.json` | Par défaut |
| --- | --- | --- | --- |
| Barre d'évaluation | Display > Evaluation bar | `eval_bar` | `true` |
| Coordonnées | Display > Coordinates | `coordinates` | `true` |
| `[%eval]` dans le PGN enregistré, relu à l'ouverture | File > PGN saved statistics > [%eval] (restored on load) | `pgn_eval_command` | `false` |
| Livre d'ouverture rechargé au démarrage | Play > Reload book at startup | `book_reload_at_startup` | `false` |
| Pas d'accélération matérielle pour l'interface | Dev > Disable hardware acceleration for GUI | `disable_hw_accel` | `true` (Nibbler officiel : `false`) |

Le jeton d'API Lichess est rangé sous `lichess_token` (voir [Le jeton d'API Lichess](#le-jeton-dapi-lichess)), et le choix de Display > Online API sous `looker_api`.

## Un Electron à jour

Nibbler-NG est une application Electron : Electron embarque le moteur de navigateur Chromium et l'environnement Node.js qui font tourner tout le programme. Les versions officielles pour Windows et Linux sont toujours construites avec Electron 9.4.4 (voir `files/scripts/builder.py` du dépôt officiel), et le script d'installation officiel pour macOS utilise Electron 41.0.3, dont le support a pris fin le 24 août 2026.

| | Nibbler officiel (Windows, Linux) | Nibbler-NG |
| --- | --- | --- |
| Electron | 9.4.4 | 45.6.1 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [terminé le 3 mars 2021](https://releases.electronjs.org/release/v9.4.4) | Branche Electron 45 [maintenue jusqu'au 27 avril 2027](https://endoflife.date/electron) |

Electron 9 ne reçoit plus aucune correction, y compris de sécurité. Dans Nibbler-NG, `builder.py` construit les versions Windows et Linux avec Electron 45.6.1. Cette version a été testée avec Lc0 et Stockfish sous Windows 11, Debian Trixie et macOS sur Apple Silicon.

Electron 45 demande un système 64 bits (x64 ou arm64), macOS 13 (Ventura) ou plus récent et Windows 10 ou plus récent ([plateformes prises en charge par Electron 45](https://github.com/electron/electron/blob/v45.6.1/README.md#platform-support), [Electron et Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). Sous Windows et Linux, les archives de Nibbler-NG sont construites pour les processeurs x64 uniquement, et Electron sur arm64 n'a pas été testé avec Nibbler-NG.

Electron est mis à jour régulièrement. Chaque mise à jour d'Electron donne une nouvelle version de Nibbler-NG et incrémente le troisième numéro de sa version (4.0.1, 4.0.2, ...) ; une version qui apporte des fonctionnalités incrémente le deuxième (4.1.0). Le premier numéro ne change que si les réglages cessent d'être lus ou si la configuration minimale du système est relevée : la 4.0.0 renomme l'application, et avec elle le dossier de ses réglages (voir [Fichiers de réglages](#fichiers-de-réglages)).

## Lichess

Le [README](README.fr.md#lichess) décrit les quatre endroits où Nibbler-NG utilise Lichess, et comment s'en servir. Ce chapitre donne ce qu'ils conservent et envoient, et les messages d'erreur qu'ils affichent.

### Le jeton d'API Lichess

**Où il est conservé.** Le jeton est stocké en clair dans `config.json`, dans le dossier de réglages de Nibbler-NG (voir [Fichiers de réglages](#fichiers-de-réglages)), comme tous les autres réglages. Il n'est ni chiffré ni placé dans un trousseau du système. La boîte où vous le saisissez l'affiche en clair, deux fois (la ligne "Current:" et le champ de saisie) : ne partagez donc pas de capture d'écran de cette boîte. Le jeton n'arrive sur le disque que lorsque Nibbler-NG se ferme normalement : un jeton que vous venez de saisir est perdu si Nibbler-NG plante avant.

**Le protéger.** Traitez-le comme un mot de passe. Nibbler-NG ne restreint pas les droits de `config.json` : avec l'umask habituel (022), le fichier est créé en mode 644, ce qui permet aux autres comptes d'une machine Linux ou macOS de le lire, sauf si son dossier est protégé. Si d'autres personnes utilisent la machine, faites un `chmod 600` dessus ; Nibbler-NG réécrit le fichier sur place, donc les droits restent. Ne partagez pas `config.json`. Si vous pensez que le jeton a fuité, révoquez-le sur la page de Lichess où vous l'avez créé, <https://lichess.org/account/oauth/token>.

**Envoyé seulement là où il sert.** Nibbler-NG envoie le jeton avec Load my Lichess games et avec les requêtes de l'explorateur d'ouvertures, jamais avec Load Lichess game from clipboard, qui n'en a pas besoin. Un jeton que Lichess refuse (erroné, expiré ou révoqué) fait échouer Load my Lichess games, avec "Lichess rejected the API token.". Corrigez-le dans Set Lichess API token, ou videz-le.

### Ce qui sort de votre machine

| Quand | Hôte | Ce qui est envoyé |
| --- | --- | --- |
| Load my Lichess games | [`lichess.org`](https://lichess.org) | le jeton, le type et le nombre de parties que vous avez demandés, et le nom de l'ouverture ; aussi votre nom d'utilisateur et les cadences listées dans le [README](README.fr.md#load-my-lichess-games), sauf pour Bookmarked et Imported |
| Load Lichess game from clipboard | [`lichess.org`](https://lichess.org) | l'identifiant de 8 caractères de la partie. Jamais le jeton, et rien d'autre du presse-papiers |
| Explorateur Lichess, une fois choisi | `explorer.lichess.org` | la position (placement des pièces, trait, droits de roque et case de prise en passant, sans numéros de coup), le jeton s'il est enregistré, et le user agent `Nibbler` |
| ChessDB.cn evals, une fois choisi | `www.chessdb.cn` | les mêmes positions. Jamais le jeton |

Chaque requête porte aussi ce que porte toute requête d'un navigateur, comme votre adresse IP. L'interface n'a le droit de se connecter qu'à ces trois hôtes (politique de sécurité de contenu de la page), et le code de Nibbler-NG n'ouvre aucune autre connexion.

### Messages d'erreur

Les erreurs s'affichent dans une boîte intitulée "Alert". Les messages sont en anglais dans toutes les langues.

| Message | Signification |
| --- | --- |
| `Please set a Lichess API token first (Display > Online API > Set Lichess API token).` | Load my Lichess games a besoin d'un jeton et aucun n'est enregistré |
| `The clipboard does not contain the URL or the ID of a Lichess game.` | ce que vous avez copié n'est pas l'une des formes acceptées |
| `This game is still being played. Nibbler does not load Lichess games in progress.` | Load Lichess game from clipboard : la partie n'est pas terminée |
| `Could not reach Lichess.` | la requête a échoué : pas de réseau, problème de DNS ou de pare-feu |
| `Lichess rejected the API token.` | HTTP 401 : le jeton est erroné, expiré ou révoqué |
| `Lichess says: not found.` | HTTP 404 : cette partie n'existe pas (identifiant erroné, partie supprimée, ou adresse qui n'est pas une partie) |
| `Lichess says: too many requests. Please wait a minute.` | HTTP 429 : les deux commandes n'envoient alors plus rien à Lichess pendant 60 secondes |
| `Lichess asked Nibbler to slow down. Please wait <n> seconds.` | l'une des deux commandes a reçu un HTTP 429 il y a moins de 60 secondes : rien n'est envoyé |
| `Nibbler is already waiting for Lichess. Please wait.` | l'autre commande n'a pas fini : Lichess demande une requête à la fois |
| `Lichess replied with HTTP status <n>.` | tout autre statut d'erreur |
| `Lichess sent a reply that Nibbler cannot read.` | une réponse de Lichess n'était pas ce que Lichess envoie d'habitude |
| `Lichess did not say who the API token belongs to.` | la réponse à la première requête ne contenait pas de nom d'utilisateur |
| `No data found.` | Lichess n'a envoyé aucune partie que Nibbler-NG puisse utiliser, ou aucune du type choisi |
| `"<move>" -- <error>` | une partie est arrivée mais l'un de ses coups est illisible, une variante que Nibbler-NG ne sait pas jouer par exemple |

## Corrections de l'export PGN

Il s'agit de corrections de bugs et non de fonctionnalités : elles sont donc toujours actives. Elles ne modifient que le texte PGN que Nibbler-NG enregistre ou copie dans le presse-papiers ; la liste des coups affichée à l'écran n'est pas concernée.

**Numéro des coups noirs après une variante ou un commentaire** (issue #100 du dépôt officiel). Le standard PGN (section 8.2.2.2) veut qu'un coup noir porte son numéro quand une variante ou un commentaire le sépare du coup blanc précédent. Nibbler l'omettait :

```text
Avant :  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
Après :  2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistiques des coups que le moteur n'a jamais signalés** (issue #274 du dépôt officiel). Un moteur comme Stockfish ne signale que ses lignes MultiPV (3 par défaut) : un coup joué en dehors de ces lignes n'avait aucun commentaire dans le PGN enregistré, alors que le graphique affichait bien une valeur. Ces coups reçoivent désormais leurs statistiques (EV, CP, WDL, profondeur, selon ce qui est coché dans le menu) depuis l'analyse de la position à laquelle ils mènent, c'est-à-dire exactement ce qu'affiche le graphique. Les coups que le moteur a signalés sont écrits comme avant.

## Moteurs fournis

Le [README](README.fr.md#moteurs-fournis) présente les moteurs fournis avec Nibbler-NG, et ce qui se passe au premier lancement. Les détails :

* **Où.** Le dossier `engines` se trouve à côté de `nibbler-ng.exe` sous Windows, et à côté de `nibbler-ng` sous Linux (`/opt/nibbler-ng/engines` avec `install.sh`). Son propre `engines.json` décrit les moteurs au format de l'`engines.json` du dossier de réglages, avec des chemins relatifs au dossier `engines` et un nom (`name`), affiché dans Engine > Choose known engine...
* **Mises à jour.** Seules les versions stables des moteurs sont fournies, jamais une version candidate ni une version de développement. Nibbler-NG ne met jamais à jour les moteurs qu'il fournit : une nouvelle version d'un moteur arrive avec une nouvelle version de ce fork. Les dossiers ne portent pas de numéro de version : un moteur garde donc ses réglages d'une version à l'autre quand la nouvelle version est installée au même endroit, comme le fait `install.sh`.
* **Licences et sources.** Lc0 et Stockfish sont des logiciels libres sous licence GPL v3, comme Nibbler-NG. Le dossier `stockfish` contient la licence (`Copying.txt`) et les sources complètes de Stockfish, telles que le projet Stockfish les publie. Le dossier `lc0` contient la licence de Lc0 (`COPYING`), celles des bibliothèques qui l'accompagnent (DNNL sous licence Apache 2.0, mimalloc sous licence MIT), et les sources de Lc0 0.32.1 dans `lc0/src`.
* **Provenance.** `release.sh` vérifie les archives officielles des moteurs contre les SHA256 de `files/scripts/engines.lock`, qui donne aussi leurs adresses officielles (voir "Construire votre propre version") : ce fork garantit d'où viennent les moteurs, pas la façon dont ils ont été construits.

## Vérifier une version

Ne faites pas confiance, vérifiez. Chaque version est accompagnée de `SHA256SUMS`, la liste des sommes de contrôle de ses archives, et de `SHA256SUMS.asc`, la signature de cette liste par la clé OpenPGP du mainteneur :

```text
root@deuza.net
F04C 74F3 6625 0DE2 A309  1E46 A91A D62A 5CB8 9279
```

C'est aussi la clé qui signe les tags de ce dépôt et ses commits depuis la version 3.0.0. Elle est publiée dans le Web Key Directory de [deuza.net](https://deuza.net) et sur [keys.openpgp.org](https://keys.openpgp.org). Dans le dossier où vous avez téléchargé les fichiers de la version :

```bash
gpg --auto-key-locate clear,wkd,nodefault --locate-external-keys root@deuza.net
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c --ignore-missing SHA256SUMS
```

`gpg --verify` doit annoncer une signature valide de `root@deuza.net`, faite par la clé dont l'empreinte figure ci-dessus, et `sha256sum` doit afficher `OK` pour l'archive que vous avez téléchargée. Sous Windows, `Get-FileHash nibbler-ng-3.2.0-windows.zip -Algorithm SHA256` dans PowerShell donne la somme à comparer avec la ligne de `SHA256SUMS`, et Gpg4win fournit `gpg`.

gpg peut ajouter un avertissement indiquant que la clé "n'est pas certifiée par une signature de confiance". Il ne concerne pas la signature, qui est valide : il signifie que rien, sur votre machine, n'atteste encore que cette clé appartient bien au mainteneur, puisque n'importe qui peut créer une clé à n'importe quel nom. C'est à cela que sert l'empreinte. Comparez celle qu'affiche gpg avec celle donnée ci-dessus, qui figure aussi dans les notes de la version. Si elles concordent et que vous avez vous-même une clé OpenPGP, vous pouvez certifier cette clé sur votre seule machine, et l'avertissement disparaît :

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Sans clé personnelle, l'avertissement reste affiché ; une fois l'empreinte vérifiée, vous pouvez l'ignorer.

## Construire votre propre version

Vous n'êtes pas non plus obligé de croire les archives sur parole : vous pouvez les construire vous-même, à partir du tag signé, et comparer.

```bash
git clone https://github.com/deuza/nibbler-ng.git
cd nibbler-ng
git verify-tag v3.2.0
git checkout v3.2.0
sh files/scripts/release.sh
```

`git verify-tag` vérifie la signature du tag avec les clés de votre trousseau gpg : la clé du mainteneur doit donc y figurer d'abord. Si gpg répond `No public key` (ou son équivalent dans la langue du système), récupérez la clé avec la première commande de "Vérifier une version", ou depuis un serveur de clés :

```bash
gpg --keyserver hkps://keys.openpgp.org --recv-keys F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Relancez ensuite `git verify-tag v3.2.0`. Il doit annoncer une signature valide de `root@deuza.net` ; s'il affiche une ligne d'empreinte de la clé primaire (`Primary key fingerprint` avec gpg en anglais), cette empreinte doit être celle donnée plus haut. Comme `gpg --verify`, il affiche aussi l'avertissement sur la certification, pour la même raison.

Si la version fournit des moteurs, c'est-à-dire si son `files/scripts/engines.lock` en décrit, déposez leurs archives officielles dans `files/scripts/engines_zipped` avant de lancer `release.sh`, qui les vérifie mais ne les télécharge jamais. Depuis la racine du clone :

```bash
mkdir -p files/scripts/engines_zipped
awk '$1 == "archive" { print $5 }' files/scripts/engines.lock |
	(cd files/scripts/engines_zipped && xargs -n 1 curl -fLO)
```

`files/scripts/release.sh` ensuite :

* télécharge les archives officielles d'Electron indiquées dans `files/scripts/builder.py`, et les vérifie contre la liste des sommes de contrôle d'Electron ;
* refuse de construire si `files/src`, `files/res`, `files/engines` ou `files/scripts/engines.lock` diffèrent en quoi que ce soit du commit ;
* vérifie les archives des moteurs contre les SHA256 de `files/scripts/engines.lock`, et s'arrête si l'une manque ou diffère ;
* lance `builder.py`, range les moteurs dans le dossier `engines` de chaque version construite, avec les sources de Lc0 récupérées par git au commit indiqué dans `engines.lock`, puis crée les archives et leur `SHA256SUMS` dans `files/scripts/dist`, avec toutes les dates fixées à celle du commit (ou à `SOURCE_DATE_EPOCH` si vous la définissez : ne la définissez pas pour obtenir les archives publiées) et des droits, un ordre des fichiers et des propriétaires normalisés.

Construites avec les mêmes outils (GNU tar, gzip et zip d'Info-ZIP), vos archives sont identiques aux archives publiées, octet pour octet : les deux fichiers `SHA256SUMS` sont donc identiques eux aussi. Si vos versions de ces outils produisent une archive différente, comparez plutôt les contenus, qui doivent être identiques quels que soient les outils :

```bash
mkdir publiee locale
tar -xzf /chemin/vers/nibbler-ng-3.2.0-linux.tar.gz -C publiee
tar -xzf files/scripts/dist/nibbler-ng-3.2.0-linux.tar.gz -C locale
diff -r publiee locale && echo "Contenus identiques"
```

Le script a besoin de `git`, `curl`, `sha256sum`, `python3`, `zip`, de GNU `tar` et de `gzip`, ainsi que de `find`, `sort`, `touch` (GNU coreutils, pour `touch -d @SECONDS`), `chmod`, `awk` et `sed`. Il est écrit pour un shell POSIX et a été testé sous Debian.

## Lancer depuis les sources

Pour lancer Nibbler-NG directement depuis les sources, installez Electron 45.6.1 (par exemple `npm install -g electron@45.6.1`), puis lancez `electron .` dans `files/src`. Nibbler-NG n'a alors pas de dossier `engines`.
