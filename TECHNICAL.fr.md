# Nibbler-NG : détails techniques

[English](TECHNICAL.md) | **Français**

Ce document complète le [README](README.fr.md) de Nibbler-NG par ses détails techniques : où sont rangés ses réglages et comment reprendre ceux de Nibbler, l'Electron avec lequel il est construit, ce qui sort de votre machine, les détails des commandes Lichess et leurs messages d'erreur, la recherche d'une nouvelle version, les évaluations conservées dans le PGN et les corrections de son export, la partie contre un moteur, les moteurs, le livre d'ouverture et les réseaux Maia fournis, les scripts d'installation, comment vérifier ou construire une version, et comment lancer Nibbler-NG depuis les sources et essayer une modification. Les noms de menus sont ceux des menus en français (Language > Français, puis relancez Nibbler-NG).

## Sommaire

* [Fichiers de réglages](#fichiers-de-réglages)
  * [Reprendre les réglages de Nibbler](#reprendre-les-réglages-de-nibbler)
* [Un Electron à jour](#un-electron-à-jour)
* [Ce qui sort de votre machine](#ce-qui-sort-de-votre-machine)
* [Lichess](#lichess)
  * [Le jeton d'API Lichess](#le-jeton-dapi-lichess)
  * [Charger mes parties Lichess](#charger-mes-parties-lichess)
  * [Charger une partie Lichess du presse-papiers](#charger-une-partie-lichess-du-presse-papiers)
  * [Charger le problème du jour Lichess](#charger-le-problème-du-jour-lichess)
  * [Explorateur d'ouvertures](#explorateur-douvertures)
  * [Messages d'erreur](#messages-derreur)
* [Recherche d'une nouvelle version](#recherche-dune-nouvelle-version)
* [Évaluations dans le PGN](#évaluations-dans-le-pgn)
* [Corrections de l'export PGN](#corrections-de-lexport-pgn)
* [Corrections de la lecture PGN](#corrections-de-la-lecture-pgn)
* [Jouer contre un moteur](#jouer-contre-un-moteur)
* [Moteurs fournis](#moteurs-fournis)
* [Livre d'ouverture fourni](#livre-douverture-fourni)
* [Réseaux Maia fournis](#réseaux-maia-fournis)
* [Scripts d'installation](#scripts-dinstallation)
* [Vérifier une version](#vérifier-une-version)
* [Construire votre propre version](#construire-votre-propre-version)
* [Lancer depuis les sources](#lancer-depuis-les-sources)
* [Essayer une modification](#essayer-une-modification)

## Fichiers de réglages

Nibbler-NG range ses réglages dans un dossier à lui, qui porte le nom de l'application (le `productName` de `files/src/package.json`), à l'endroit où Electron place les données d'une application sur chaque système :

| Système | Dossier |
| --- | --- |
| Windows | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler-NG`, ou `$XDG_CONFIG_HOME/Nibbler-NG` si `XDG_CONFIG_HOME` est définie |
| macOS | `~/Library/Application Support/Nibbler-NG` |

Dev > Afficher config.json et Dev > Afficher engines.json ouvrent ce dossier dans le gestionnaire de fichiers. Il contient :

* `config.json` : les réglages des menus et de la fenêtre, jeton d'API Lichess compris, et sous `path` le moteur en service, que Nibbler-NG démarre au lancement suivant. Nibbler-NG le réécrit en entier, avec toutes ses clés, chaque fois qu'il l'enregistre (au plus tard à la fermeture), et donne sa valeur par défaut à une clé absente. Ne le modifiez que lorsque Nibbler-NG est fermé : sinon Nibbler-NG écrase vos modifications.
* `engines.json` : une entrée par moteur, sous le chemin de son exécutable : ses arguments, ses options UCI et ses limites de nœuds. Dev > Recharger engines.json (et redémarrer moteur) le relit. Toute option UCI que le menu Moteur ne propose pas se place dans `options`, dans l'entrée du moteur : Nibbler-NG les envoie au moteur quand il le démarre.
* `scripts` : les scripts proposés dans Moteur > Scripts personnalisés, des commandes UCI brutes à envoyer au moteur (voir Moteur > Scripts personnalisés > Comment ajouter des scripts).
* Les autres fichiers et dossiers appartiennent à Chromium, le moteur de navigateur d'Electron (des caches, par exemple) : ils ne contiennent aucun réglage de Nibbler-NG.

Lc0 lit aussi un fichier `lc0.config` placé dans le même dossier que son exécutable, qui contient des options de ligne de commande, une par ligne (`#` commence un commentaire).

**Un nouveau moteur.** Son entrée démarre avec une limite de 1 nœud pour Moteur > Limite - normal (`search_nodes`) et de 10 000 nœuds pour Moteur > Limite - auto-éval / jeu (`search_nodes_special`). Nibbler-NG traite un moteur comme Leela quand le nom qu'il donne (UCI `id name`) contient l'un des mots de la clé `leelaish_names` de `config.json` : Lc0, Leela et Ceres. Quand il démarre tout autre moteur dont l'entrée n'a pas encore de MultiPV, il règle son MultiPV sur 3 et sa limite pour l'analyse automatique et le jeu sur 10 000 000 de nœuds. Avec Moteur > Limiter par temps au lieu des nœuds (`limit_by_time`), les deux limites sont des millisecondes, envoyées au moteur par `go movetime`. Une partie à une force choisie a sa propre limite (voir [Jouer contre un moteur](#jouer-contre-un-moteur)).

**Un fichier illisible.** Si `config.json` ou `engines.json` n'est pas du JSON valide, Nibbler-NG corrige d'abord trois erreurs courantes : un fichier vide, des guillemets typographiques, et des barres obliques inverses simples, comme dans un chemin Windows tapé à la main. Si le fichier reste illisible, Nibbler-NG affiche en bleu `While loading config.json: ...` (ou `engines.json`), démarre avec les réglages par défaut, et n'enregistre pas ce fichier, pour ne rien écraser de vos réglages : fermez Nibbler-NG et corrigez-le. `engines.json` peut aussi se corriger pendant que Nibbler-NG tourne, puis se relire avec Dev > Recharger engines.json (et redémarrer moteur). Un fichier enregistré avec une marque d'ordre des octets (BOM), comme le font certains outils sous Windows, est illisible.

Leur format est celui du Nibbler officiel : les fichiers de Nibbler se copient donc tels quels (voir [Reprendre les réglages de Nibbler](#reprendre-les-réglages-de-nibbler)). Une clé que le Nibbler officiel ne connaît pas manque à ses fichiers, et prend sa valeur par défaut. Les réglages que Nibbler-NG ajoute, ou dont il change la valeur par défaut :

| Réglage | Où | Clé de `config.json` | Par défaut |
| --- | --- | --- | --- |
| Barre d'évaluation | Affichage > Barre d'évaluation | `eval_bar` | `true` |
| Coordonnées | Affichage > Coordonnées | `coordinates` | `true` |
| `[%eval]` dans le PGN enregistré, relu au chargement | Fichier > Statistiques PGN sauvegardées > Évaluation | `pgn_eval_command` | `true` |
| Recherche d'une nouvelle version | Fichier > Rechercher une nouvelle version au démarrage | `check_new_version` | `true` |
| Livre d'ouverture rechargé au démarrage | Jouer > Recharger la bibliothèque au démarrage | `book_reload_at_startup` | `false` |
| Dernier Elo ou niveau Maia choisi pour une partie contre un moteur | la boîte de Jouer > Jouer contre un moteur... | `play_elo` | `1500` |
| Temps par coup du moteur à un Elo choisi, en millisecondes | `config.json` seulement | `play_movetime` | `1000` |
| Pas d'accélération matérielle pour l'interface | Dev > Désactiver accélération matérielle GUI | `disable_hw_accel` | `true` (Nibbler officiel : `false`) |

Le jeton d'API Lichess est rangé sous `lichess_token` (voir [Le jeton d'API Lichess](#le-jeton-dapi-lichess)), et le choix d'Affichage > API en ligne sous `looker_api`.

### Reprendre les réglages de Nibbler

Nibbler-NG démarre sans les réglages de Nibbler, puisque son dossier de réglages porte un autre nom. Pour garder les vôtres, copiez-les dans le dossier de Nibbler-NG avant de lancer Nibbler-NG pour la première fois :

| Système | Réglages de Nibbler | Réglages de Nibbler-NG |
| --- | --- | --- |
| Windows | `%APPDATA%\Nibbler` | `%APPDATA%\Nibbler-NG` |
| Linux | `~/.config/Nibbler` | `~/.config/Nibbler-NG` |
| macOS | `~/Library/Application Support/Nibbler` | `~/Library/Application Support/Nibbler-NG` |

Copiez `config.json`, `engines.json` et le dossier `scripts` : ils contiennent tous vos réglages, et leur format n'a pas changé. Les autres fichiers du dossier appartiennent au moteur de navigateur et ne servent pas. Sous Linux, si `XDG_CONFIG_HOME` est définie, les deux dossiers se trouvent dans `$XDG_CONFIG_HOME` au lieu de `~/.config`.

Windows, dans PowerShell :

```powershell
New-Item -ItemType Directory "$env:APPDATA\Nibbler-NG"
Copy-Item "$env:APPDATA\Nibbler\config.json", "$env:APPDATA\Nibbler\engines.json" "$env:APPDATA\Nibbler-NG"
Copy-Item -Recurse "$env:APPDATA\Nibbler\scripts" "$env:APPDATA\Nibbler-NG"
```

Linux :

```bash
mkdir -p ~/.config/Nibbler-NG
cp -R ~/.config/Nibbler/config.json ~/.config/Nibbler/engines.json ~/.config/Nibbler/scripts ~/.config/Nibbler-NG/
```

macOS :

```bash
cd ~/Library/Application\ Support
mkdir -p Nibbler-NG
cp -R Nibbler/config.json Nibbler/engines.json Nibbler/scripts Nibbler-NG/
```

À savoir :

* **Si Nibbler-NG a déjà démarré**, il a créé ses propres fichiers : fermez-le, supprimez son dossier, puis copiez les vôtres.
* **Vos choix restent les vôtres.** Un `config.json` copié garde ses valeurs : si l'accélération matérielle de l'interface était active dans Nibbler, elle le reste. Les réglages que Nibbler ne connaît pas prennent les valeurs par défaut de Nibbler-NG, qui active la barre d'évaluation, les coordonnées, `[%eval]` et la recherche d'une nouvelle version.
* **Le livre d'ouverture fourni** n'est proposé qu'au premier lancement, quand Nibbler-NG ne trouve pas de `config.json` : avec des réglages copiés, Jouer > Utiliser la bibliothèque fournie le charge (voir [Livre d'ouverture fourni](#livre-douverture-fourni)).
* **Retirer Nibbler.** Nibbler-NG ne touche jamais aux réglages de Nibbler : vous pouvez garder les deux. Pour retirer Nibbler plus tard : sous Windows, supprimez son dossier. Sous Linux, après `install.sh`, lancez `sudo rm -r /opt/nibbler /usr/local/bin/nibbler /usr/local/share/applications/nibbler.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler.png /usr/local/share/icons/hicolor/scalable/apps/nibbler.svg`. Sous macOS, supprimez `~/Applications/Nibbler.app`.

## Un Electron à jour

Nibbler-NG est une application Electron : Electron embarque le moteur de navigateur Chromium et l'environnement Node.js qui font tourner tout le programme. Les versions officielles pour Windows et Linux sont toujours construites avec Electron 9.4.4 (voir `files/scripts/builder.py` du dépôt officiel), et le script d'installation officiel pour macOS utilise Electron 41.0.3, dont le support a pris fin le 24 août 2026.

| | Nibbler officiel (Windows, Linux) | Nibbler-NG |
| --- | --- | --- |
| Electron | 9.4.4 | 45.7.0 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [terminé le 3 mars 2021](https://releases.electronjs.org/release/v9.4.4) | Branche Electron 45 [maintenue jusqu'au 27 avril 2027](https://endoflife.date/electron) |

Electron 9 ne reçoit plus aucune correction, y compris de sécurité. Dans Nibbler-NG, `builder.py` construit les versions Windows et Linux avec Electron 45.7.0. Cette version a été testée avec Lc0 et Stockfish sous Windows 11, Debian Trixie et macOS sur Apple Silicon. Fichier > À propos donne la version de Nibbler-NG et celle de l'Electron qui le fait tourner (`Nibbler-NG <version> in Electron <version>`).

Electron 45 demande un système 64 bits (x64 ou arm64), macOS 13 (Ventura) ou plus récent et Windows 10 ou plus récent ([plateformes prises en charge par Electron 45](https://github.com/electron/electron/blob/v45.7.0/README.md#platform-support), [Electron et Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). Sous Windows et Linux, les archives de Nibbler-NG sont construites pour les processeurs x64 uniquement, et Electron sur arm64 n'a pas été testé avec Nibbler-NG.

Electron est mis à jour régulièrement. Chaque mise à jour d'Electron donne une nouvelle version de Nibbler-NG et incrémente le troisième numéro de sa version (4.0.1, 4.0.2, ...). Une version qui apporte des fonctionnalités incrémente le deuxième (4.1.0). Le premier numéro ne change que si les réglages cessent d'être lus ou si la configuration minimale du système est relevée : la 4.0.0 renomme l'application, et avec elle le dossier de ses réglages (voir [Fichiers de réglages](#fichiers-de-réglages)).

## Ce qui sort de votre machine

| Quand | Hôte | Ce qui est envoyé |
| --- | --- | --- |
| Charger mes parties Lichess, les sept types de parties | [`lichess.org`](https://lichess.org) | le jeton, le type de parties et, sauf pour Importées, le nombre demandé et le nom de l'ouverture. Aussi votre nom d'utilisateur et les cadences listées dans [Charger mes parties Lichess](#charger-mes-parties-lichess), sauf pour Favoris et Importées |
| Charger mes parties Lichess > Études | [`lichess.org`](https://lichess.org) | le jeton et votre nom d'utilisateur |
| Charger mes parties Lichess > Problèmes | [`lichess.org`](https://lichess.org) | le jeton et le nombre de problèmes que vous avez demandés |
| Charger une partie Lichess du presse-papiers | [`lichess.org`](https://lichess.org) | l'identifiant de 8 caractères de la partie. Jamais le jeton, et rien d'autre du presse-papiers |
| Charger le problème du jour Lichess | [`lichess.org`](https://lichess.org) | rien qui vous concerne : ni le jeton, ni aucun réglage |
| Explorateur Lichess, une fois choisi | `explorer.lichess.org` | la position (placement des pièces, trait, droits de roque et case de prise en passant, sans numéros de coup), et le jeton s'il est enregistré |
| Évals ChessDB.cn, une fois choisies | `www.chessdb.cn` | les mêmes positions. Jamais le jeton |
| Recherche d'une nouvelle version, au démarrage | `api.github.com` | rien qui vous concerne : ni le jeton, ni aucun réglage |

Chaque requête porte aussi ce que porte toute requête d'un navigateur, comme votre adresse IP et le user agent d'Electron, qui nomme Nibbler-NG et sa version. L'interface n'a le droit de se connecter qu'aux trois hôtes de Lichess et de ChessDB.cn (politique de sécurité de contenu de la page). La recherche d'une nouvelle version est faite par le processus principal d'Electron, hors de la page, et le code de Nibbler-NG n'ouvre aucune autre connexion.

## Lichess

Le [README](README.fr.md#lichess) décrit les cinq endroits où Nibbler-NG utilise Lichess, et comment s'en servir. Ce chapitre en donne les détails et les messages d'erreur. Ce qu'ils envoient est dans [Ce qui sort de votre machine](#ce-qui-sort-de-votre-machine).

### Le jeton d'API Lichess

**À quoi il sert.** Un jeton d'API personnel indique à Lichess de quel compte provient une requête. Nibbler-NG en a besoin pour savoir de qui charger les parties, les études et les problèmes, et il l'envoie aussi avec les requêtes de l'explorateur d'ouvertures. Le [README](README.fr.md#votre-jeton-dapi-lichess-facultatif) donne les liens pour le créer, dans "Installation".

**Le créer.** Les deux liens du README ouvrent la page de Lichess qui crée un jeton, avec le nom Nibbler-NG : `https://lichess.org/account/oauth/token/create?description=Nibbler-NG`, sans aucune permission cochée, et l'adresse qu'ouvre aussi le lien de la boîte Affichage > API en ligne > Définir le jeton API Lichess, avec les deux permissions d'Études et de Problèmes déjà cochées (voir "Permissions" plus bas). Décochez-les si vous ne vous servez pas de ces deux entrées. Créez le jeton sur cette page, puis copiez-le aussitôt : Lichess ne l'affiche qu'une fois. Collez-le dans la boîte Définir le jeton API Lichess, puis cliquez sur Save. Pour le supprimer plus tard, videz la boîte et cliquez sur Save : il n'y a pas de confirmation. Nibbler-NG ne teste pas le jeton quand vous l'enregistrez : la première commande qui l'utilise vous dit si Lichess le refuse.

**Où il est conservé.** Le jeton est stocké en clair dans `config.json`, dans le dossier de réglages de Nibbler-NG (voir [Fichiers de réglages](#fichiers-de-réglages)), comme tous les autres réglages. Il n'est ni chiffré ni placé dans un trousseau du système. La boîte où vous le saisissez l'affiche en clair, deux fois (la ligne "Current:" et le champ de saisie) : ne partagez donc pas de capture d'écran de cette boîte. Le jeton n'arrive sur le disque que lorsque Nibbler-NG se ferme normalement : un jeton que vous venez de saisir est perdu si Nibbler-NG plante avant.

**Le protéger.** Traitez-le comme un mot de passe. Nibbler-NG ne restreint pas les droits de `config.json` : avec l'umask habituel (022), le fichier est créé en mode 644, ce qui permet aux autres comptes d'une machine Linux ou macOS de le lire, sauf si son dossier est protégé. Si d'autres personnes utilisent la machine, faites un `chmod 600` dessus. Nibbler-NG réécrit le fichier sur place, donc les droits restent. Ne partagez pas `config.json`. Si vous pensez que le jeton a fuité, révoquez-le sur la page de Lichess où vous l'avez créé, <https://lichess.org/account/oauth/token>.

**Permissions.** Les parties et l'explorateur d'ouvertures n'ont besoin d'aucune permission. Études demande la permission `study:read` ("Lire les études privées et les diffusions"), Problèmes la permission `puzzle:read` ("Lire l'activité des problèmes"). Le lien de la boîte Définir le jeton API Lichess ouvre `https://lichess.org/account/oauth/token/create?description=Nibbler-NG&scopes[]=study:read&scopes[]=puzzle:read`, la page de Lichess qui crée un jeton, avec le nom Nibbler-NG et ces deux permissions déjà cochées. Quand le jeton n'a pas la permission, Lichess répond HTTP 403 avec `Missing scope` : Nibbler-NG ouvre alors la boîte du jeton, avec ce lien et une explication, au lieu d'un message d'erreur. Lichess ne permet pas d'ajouter une permission à un jeton : créez-en un nouveau, par le lien de la boîte ou par le second lien du README, collez-le, Save, puis supprimez l'ancien sur Lichess.

**Envoyé seulement là où il sert.** Nibbler-NG envoie le jeton avec Charger mes parties Lichess, ses neuf entrées, et avec les requêtes de l'explorateur d'ouvertures, jamais avec Charger une partie Lichess du presse-papiers ni avec Charger le problème du jour Lichess, qui n'en ont pas besoin. Un jeton que Lichess refuse (erroné, expiré ou révoqué) fait échouer Charger mes parties Lichess, avec "Lichess rejected the API token.". Corrigez-le dans Définir le jeton API Lichess, ou videz-le.

### Charger mes parties Lichess

| Entrée | Ce que Nibbler-NG demande à Lichess | Ce que Nibbler-NG garde |
| --- | --- | --- |
| Toutes | vos dernières parties | toutes |
| Évaluées | vos dernières parties classées | toutes |
| Victoires | vos dernières victoires (un filtre que la documentation de l'API de Lichess ne liste pas) | les parties dont le résultat est une victoire pour vous |
| Défaites | vos dernières défaites (même remarque) | les parties dont le résultat est une défaite pour vous |
| Nulles | vos dernières parties : Lichess n'a pas de filtre pour les nulles | les nulles seulement, donc moins de parties que demandé |
| Favoris | les parties que vous avez mises en favori, les plus récemment ajoutées d'abord | toutes |
| Importées | toutes les parties que vous avez importées sur Lichess, les plus récemment importées d'abord : Lichess n'offre aucune limite | autant que vous en avez demandé |
| Études | tous les chapitres de toutes vos études, publiques, non listées ou privées, dans l'ordre de Lichess | tous |
| Problèmes | votre activité de problèmes : les problèmes que vous avez joués, les plus récents d'abord | tous, sauf un problème que Nibbler-NG ne sait pas lire |

* **Au plus autant que demandé.** Ni Nibbler-NG ni Lichess ne fixent de limite, en dehors de ce que le compte contient. Lichess envoie au plus 60 de vos propres parties par seconde (1 000 parties prennent environ 17 secondes), 30 parties en favori, 20 parties importées, 20 chapitres de vos études et 20 problèmes par seconde, et moins à travers un VPN ou Tor. Pour Importées, Lichess envoie toutes vos parties importées, quel que soit le nombre demandé : 1 000 d'entre elles prennent environ 50 secondes. Il en vient moins quand le compte en a moins, ou après les filtres décrits ici. Aucune donne "No data found.".
* **Cadences habituelles et Chess960 seulement.** Nibbler-NG demande les parties en ultraBullet, bullet, blitz, rapid, classical, correspondence et Chess960. Les autres variantes (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) sont écartées, y compris de vos favoris, de vos parties importées et des chapitres de vos études.
* **Aucune partie en cours.** Lichess interdit toute aide extérieure pendant une partie : Nibbler-NG écarte donc les parties qui se jouent encore. Une partie que vous avez importée sur Lichess sans résultat n'est pas concernée.
* **Ni pendules ni analyse de Lichess pour les parties.** Nibbler-NG demande le nom de l'ouverture, mais ni les temps de pendule ni les évaluations de l'ordinateur de Lichess : les parties ne portent aucun `[%eval]`. Pour obtenir des évaluations, analysez la partie dans Nibbler-NG et enregistrez-la. Les parties importées arrivent telles que vous les avez importées. Les chapitres d'études arrivent sans pendules, mais un chapitre que Lichess a analysé (analyse par ordinateur demandée dans l'étude) arrive avec ses commentaires `[%eval]`, que l'entrée Fichier > Statistiques PGN sauvegardées > Évaluation lit.
* **Les dates de la liste.** Pour une partie, son début (pour une partie importée : la date de son PGN, sinon celle de l'import). Pour un chapitre, sa création, ou la date de la partie qu'il contient. Pour un problème, le moment où vous l'avez joué. Nibbler-NG les lit dans les balises `UTCDate` et `UTCTime` qu'écrit Lichess, et les affiche à l'heure de votre ordinateur (`2026-12-05 21:53`). Une partie qui n'en a pas affiche sa balise `Date` (`2026-12-05`), et un fichier PGN ouvert depuis votre disque n'affiche aucune date.
* **Les problèmes en PGN.** Chaque problème devient une partie : son `Event` donne son identifiant, sa cote et `solved` ou `failed`, son `Site` sa page sur Lichess (`https://lichess.org/training/<id>`), sa `FEN` la position où vous deviez jouer (celle que donne Lichess, après le coup de l'adversaire), et ses coups la solution.
* **Les requêtes.** Nibbler-NG demande d'abord à `https://lichess.org/api/account` à qui appartient le jeton. Puis, pour les parties, `/api/games/user/<nom d'utilisateur>` avec `max`, `opening=true`, `pgnInJson=true` et `perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence,chess960`, plus `rated=true` pour Évaluées, et `wonBy` ou `lostBy` pour Victoires et Défaites. Favoris demande `/api/games/export/bookmarks`, Importées `/api/games/export/imports`, Études `/api/study/by/<nom d'utilisateur>/export.pgn?clocks=false&orientation=false` et Problèmes `/api/puzzle/activity?max=<n>`. Lichess envoie les parties et les problèmes en ND-JSON, un objet par ligne, et les parties importées et les études en PGN.
* **La liste.** Son titre indique `Lichess: <nom d'utilisateur> (<entrée>)`, avec le nom anglais de l'entrée (`Rated` pour Évaluées, par exemple), quelle que soit la langue des menus. Le nombre tapé dans la boîte n'est pas enregistré : la boîte propose 100 à chaque fois.

### Charger une partie Lichess du presse-papiers

Acceptés :

* `lichess.org/<id>` et `lichess.org/game/<id>`, avec ou sans `https://` ou `http://`, `www.`, `/white`, `/black`, un `/` final, un suffixe `?...` ou `#...`, et avec des espaces ou des retours à la ligne autour
* l'identifiant seul, qui compte 8 lettres ou chiffres

À savoir :

* Ce qui suit `?` ou `#` est ignoré : un numéro de demi-coup après `#` ne déplace pas la partie, qui s'ouvre toujours à sa première position.
* Dans une adresse, un identifiant de 12 caractères est coupé à ses 8 premiers. Seul, il faut exactement 8 caractères.
* Le domaine et le schéma doivent être en minuscules. Un sous-domaine (`fr.lichess.org`), un port, plusieurs adresses ou un autre texte autour de l'adresse sont refusés, avec "The clipboard does not contain the URL or the ID of a Lichess game.".
* Sept pages de Lichess ont un nom qui a la forme d'un identifiant : `analysis`, `features`, `insights`, `practice`, `streamer`, `timeline` et `training`. Seules ou dans une adresse ([`lichess.org/analysis`](https://lichess.org/analysis)), elles sont refusées comme tout autre texte. Toute autre adresse dont la première partie fait 8 lettres ou chiffres est prise pour un identifiant de partie : si Lichess n'a aucune partie de ce nom, vous obtenez "Lichess says: not found.".

Autres points :

* **Aucun jeton.** La commande ne l'envoie jamais : un jeton enregistré que Lichess refuse ne la gêne donc pas.
* **Aucune partie en cours.** Lichess interdit toute aide extérieure pendant une partie : une partie qui se joue encore est refusée, avec "This game is still being played. Nibbler-NG does not load Lichess games in progress.". Utilisez la commande une fois la partie terminée. Une partie que vous avez importée sur Lichess sans résultat n'est pas concernée.
* **La requête.** `https://lichess.org/game/export/<id>?pgnInJson=true&clocks=false&evals=false`, en JSON, qui dit si la partie est terminée. La partie devient une liste d'une seule partie, intitulée Lichess, avec sa date : Arbre > Afficher la liste des parties PGN (Ctrl/Cmd+P) l'affiche, à la place de la liste d'un fichier PGN ouvert auparavant.
* **Variantes.** Une partie isolée n'est pas filtrée. Une partie Chess960 s'ouvre, et Nibbler-NG vous prévient si le moteur ne gère pas Chess960. Une partie d'une autre variante peut ne pas se charger, avec une boîte d'erreur qui nomme le coup que Nibbler-NG n'a pas pu lire.

### Charger le problème du jour Lichess

* **La requête.** `https://lichess.org/api/puzzle/daily`, en JSON, jamais avec le jeton : un jeton enregistré que Lichess refuse ne la gêne pas. Comme pour les autres commandes qui chargent depuis Lichess, une requête à la fois, et aucune pendant 60 secondes après une réponse HTTP 429.
* **La partie.** Lichess envoie les coups de la partie, depuis son début jusqu'au coup de l'adversaire qui pose le problème, puis la solution. Nibbler-NG joue les coups de la partie sur un échiquier, vérifie que la position atteinte est celle du problème (pièces, trait et droits de roque), et ouvre la partie à cette position, où elle s'arrête. La partie devient une liste d'une seule partie, intitulée Lichess : Arbre > Afficher la liste des parties PGN (Ctrl/Cmd+P) l'affiche, à la place de la liste d'un fichier PGN ouvert auparavant, et un clic sur sa ligne rouvre la partie à sa première position. Le moteur est arrêté, comme pour toute partie chargée.
* **La solution.** Nibbler-NG la garde à part, en mémoire, jusqu'à sa fermeture ou jusqu'au chargement d'un autre problème du jour : ni la liste des coups, ni les flèches du clavier, ni Fichier > Sauvegarder cette partie... et Fichier > Copier PGN dans le presse-papiers ne la montrent. Fichier > Afficher la solution du problème la joue depuis la position du problème (voir plus bas), fait de cette ligne la ligne principale, et revient à la position du problème : la flèche droite joue alors la solution. Cela termine le problème (voir plus bas). Les coups déjà joués à cette position sont gardés : ceux qui commencent la solution en deviennent les premiers coups, les autres restent en variantes. Relancée, la commande ne double rien. Elle ne demande rien à Lichess. Si aucune position de la partie ouverte n'est celle du problème, après Nouvelle partie par exemple, elle donne "Load the Lichess puzzle of the day first.".
* **La position du problème.** Celle où s'arrête la partie chargée, tant que cette partie est ouverte. Une fois la partie remplacée, comme après un clic dans la liste des parties ou une partie sauvegardée rouverte, Nibbler-NG cherche cette position dans la partie ouverte : la dernière de sa ligne principale (la partie a pu l'atteindre plus tôt), sinon la première de ses variantes.
* **Vos coups.** Comme sur Lichess, Nibbler-NG juge les coups que vous jouez depuis la position du problème en suivant sa solution : le premier, puis chacun de ceux qui suivent un bon coup et sa réponse, jusqu'à la fin du problème. Une ligne qui quitte la solution n'est plus jugée, même si elle revient à la position du problème. Un bon coup passe en ligne principale, la barre d'état affiche "Correct, keep going." en vert, et 500 ms plus tard Nibbler-NG joue la réponse de la solution, elle aussi en ligne principale. Un mauvais coup reçoit "Not the move, try again." en rouge et il est repris 500 ms plus tard, mais il reste dans l'arbre : s'il était le premier coup joué à cette position, la liste des coups l'affiche en ligne principale jusqu'à ce que le bon coup prenne sa place. Un coup qui fait mat résout toujours le problème, même si ce n'est pas celui de la solution. Le dernier coup de la solution, ou un tel mat, reçoit "Puzzle solved!" en vert. Rien n'est joué ni repris si le curseur bouge pendant ces 500 ms. Ces messages sont en anglais dans toutes les langues, et la barre d'état les affiche, comme ses autres messages brefs, même pendant le démarrage du moteur.
* **Aucun moteur pendant la résolution.** Comme sur Lichess, le moteur ne démarre pas avant la fin du problème, sur aucune position de sa partie : Analyse > Démarrer, Analyse > Démarrer et verrouiller le moteur, Jouer > Jouer cette couleur, Jouer > Démarrer auto-jeu, Analyse > Auto-évaluer la ligne et Analyse > Auto-évaluer la ligne, en arrière sont refusés, et la barre d'état affiche "Solve the puzzle first, or show its solution." en jaune. Affichage > API en ligne ne demande ni n'affiche rien non plus, pas même des valeurs déjà reçues, puisque l'infobox classe les coups selon elles. Cela vaut tant que la partie du problème est ouverte, y compris après un clic dans la liste des parties ou une partie sauvegardée rouverte, et cesse avec Nouvelle partie ou une autre partie.
* **La fin du problème.** "Puzzle solved!" ou Fichier > Afficher la solution du problème termine le problème, comme le mode "view" de Lichess : le moteur et l'API en ligne sont de nouveau libres, et vos coups ne sont plus jugés. Charger de nouveau le problème du jour le recommence. L'état du problème n'est gardé qu'en mémoire : après un redémarrage de Nibbler-NG, une partie sauvegardée du problème est une partie ordinaire.
* **Ses balises.** `Event` donne `Lichess puzzle of the day`, puis l'identifiant et la cote du problème, `Site` sa page sur Lichess (`https://lichess.org/training/<id>`), `White` et `Black` les joueurs de la partie, affichés aussi dans le titre de la fenêtre, et `Date` le jour où vous la chargez, dans le fuseau horaire de votre ordinateur (Lichess ne donne pas la date de la partie). Un nom qui n'a pas la forme d'un nom d'utilisateur Lichess devient `?`, et une cote qui n'est pas un nombre entier est omise.
* **Si la partie ne correspond pas.** Si un coup de la partie est illisible, ou si la position atteinte n'est pas celle du problème, le problème s'ouvre seul, à sa position, sans coups, et sa solution est gardée à part de la même façon. Une solution qui ne peut pas être jouée donne "Lichess sent a reply that Nibbler-NG cannot read.".
* **Un nouveau problème toutes les 24 heures environ.** Lichess choisit un nouveau problème du jour quand le courant a plus de 24 heures : il ne change donc pas à heure fixe. Jusque-là, la commande charge le même problème.

### Explorateur d'ouvertures

Le choix d'Affichage > API en ligne est enregistré dans `config.json` (`looker_api`).

* Dès qu'un explorateur Lichess est choisi, Nibbler-NG interroge explorer.lichess.org sur la position en cours au démarrage et à chaque changement de position, pour les échecs standard seulement et jusqu'au coup 25 (Affichage > Autoriser API après coup 25 lève cette limite). Les réponses sont gardées pendant la session. C'est la seule fonction Lichess qui contacte Lichess sans que vous fassiez quoi que ce soit, dès qu'elle est choisie.
* Dans la ligne de l'infobox, le nombre de parties est arrondi : 12.3k signifie environ 12 300.
* Affichage > Flèches fréquence Lichess (Ctrl/Cmd+E) a besoin d'un des deux explorateurs Lichess : sinon la barre d'état affiche "Lichess frequency arrows only! (API not selected)". Ce réglage n'est pas enregistré, et il désactive Flèches fréquence bibliothèque.
* Si Lichess répond "429 Too Many Requests", Nibbler-NG affiche ce message en rouge quelques secondes et cesse de demander pendant 60 secondes. Les autres erreurs sont silencieuses : l'infobox affiche `API: ?`.
* Sans jeton, Nibbler-NG vous prévient, quand vous choisissez un explorateur, que cela ne marchera probablement pas.

### Messages d'erreur

Les erreurs s'affichent dans une boîte intitulée "Alert". Les messages sont en anglais dans toutes les langues. Quand le jeton n'a pas la permission d'Études ou de Problèmes, aucun message ne s'affiche : Nibbler-NG ouvre la boîte du jeton, qui l'explique (voir [Le jeton d'API Lichess](#le-jeton-dapi-lichess)).

| Message | Signification |
| --- | --- |
| `Please set a Lichess API token first (Display > Online API > Set Lichess API token).` | Charger mes parties Lichess a besoin d'un jeton et aucun n'est enregistré |
| `The clipboard does not contain the URL or the ID of a Lichess game.` | ce que vous avez copié n'est pas l'une des formes acceptées |
| `This game is still being played. Nibbler-NG does not load Lichess games in progress.` | Charger une partie Lichess du presse-papiers : la partie n'est pas terminée |
| `Load the Lichess puzzle of the day first.` | Afficher la solution du problème : aucun problème du jour chargé depuis le démarrage de Nibbler-NG, ou la partie ouverte n'atteint pas sa position |
| `Could not reach Lichess.` | la requête a échoué : pas de réseau, problème de DNS ou de pare-feu |
| `Lichess rejected the API token.` | HTTP 401 : le jeton est erroné, expiré ou révoqué |
| `Lichess says: not found.` | HTTP 404 : cette partie n'existe pas (identifiant erroné, partie supprimée, ou adresse qui n'est pas une partie), ou pas de problème du jour |
| `Lichess says: too many requests. Please wait a minute.` | HTTP 429 : les trois commandes qui chargent depuis Lichess (Charger mes parties Lichess, Charger une partie Lichess du presse-papiers et Charger le problème du jour Lichess) n'envoient alors plus rien à Lichess pendant 60 secondes |
| `Lichess asked Nibbler-NG to slow down. Please wait <n> seconds.` | l'une des trois commandes a reçu un HTTP 429 il y a moins de 60 secondes : rien n'est envoyé |
| `Nibbler-NG is already waiting for Lichess. Please wait.` | l'une des trois commandes n'a pas fini : Lichess demande une requête à la fois |
| `Lichess replied with HTTP status <n>.` | tout autre statut d'erreur |
| `Lichess sent a reply that Nibbler-NG cannot read.` | une réponse de Lichess n'était pas ce que Lichess envoie d'habitude |
| `Lichess did not say who the API token belongs to.` | la réponse à la première requête ne contenait pas de nom d'utilisateur |
| `No data found.` | Lichess n'a envoyé aucune partie, aucun chapitre ni aucun problème que Nibbler-NG puisse utiliser, ou aucun du type choisi |
| `"<move>" -- <error>` | une partie est arrivée mais l'un de ses coups est illisible, une variante que Nibbler-NG ne sait pas jouer par exemple |

Les 60 secondes qui suivent un HTTP 429 viennent de la règle de Lichess, qui demande d'attendre une minute entière. Nibbler-NG ne fixe aucun délai à une requête : si Lichess ne répondait jamais, les trois commandes continueraient d'afficher "Nibbler-NG is already waiting for Lichess. Please wait." jusqu'à l'échec de la requête ou au redémarrage de Nibbler-NG.

## Recherche d'une nouvelle version

Avec Fichier > Rechercher une nouvelle version au démarrage coché (`check_new_version`, activé par défaut), Nibbler-NG envoie une seule requête à chaque démarrage, une fois sa fenêtre prête : `https://api.github.com/repos/deuza/nibbler-ng/releases/latest`, sans jeton. Cette adresse de l'API de GitHub donne la dernière version publiée, jamais un brouillon ni une préversion. Nibbler-NG compare son tag (`v4.1.0`, par exemple) à sa propre version : si le tag est plus récent, il affiche la boîte, et sinon rien. Le tag doit être fait de trois nombres, `v4.1.0` ou `4.1.0` : tout autre tag est ignoré.

* **Muette en cas d'échec.** Sans réseau, quand GitHub est injoignable ou répond par une erreur (comme la limite de 60 requêtes par heure de son API sans jeton), ou quand sa réponse est illisible, rien ne s'affiche : Nibbler-NG écrit seulement une ligne dans la console de son processus principal, `Check for a new version: ...`, qui s'affiche dans le terminal quand Nibbler-NG est lancé depuis un terminal, sous Linux par exemple.
* **Hors de la page.** La requête est faite par le processus principal d'Electron, pas par l'interface : la politique de sécurité de contenu de la page n'a pas à autoriser GitHub.
* **Rien n'est téléchargé.** Open the download page ouvre `https://github.com/deuza/nibbler-ng/releases/latest` dans votre navigateur, et Later ferme la boîte. Nibbler-NG ne télécharge et n'installe jamais rien : pour mettre à jour, installez la nouvelle version comme vous avez installé celle-ci.
* **Rien n'est retenu.** Later ferme seulement la boîte : elle revient au démarrage suivant, tant que cette version est la dernière et qu'elle est plus récente que la vôtre.

## Évaluations dans le PGN

Avec Fichier > Statistiques PGN sauvegardées > Évaluation cochée (`pgn_eval_command`, activé par défaut), chaque coup enregistré reçoit une commande `[%eval]` dans son commentaire, du point de vue des Blancs, en pions (`#N` ou `#-N` pour un mat forcé) :

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

Quand un fichier PGN est ouvert avec l'option activée, Nibbler-NG lit la commande `[%eval]` de chaque commentaire et place sa valeur sur le graphique et sur la barre d'évaluation, sans lancer le moteur. Dès que le moteur analyse de nouveau une position, sa propre évaluation prend le relais. Une valeur lue dans le fichier et non retouchée depuis est réécrite à l'identique au prochain enregistrement. Les autres statistiques PGN (EV, CP, N, WDL...) sont écrites sous forme de texte, ne sont jamais relues, et peuvent être combinées avec elle. Avec l'option désactivée, les commandes `[%eval]` d'un fichier sont ignorées, et aucune n'est écrite.

## Corrections de l'export PGN

Il s'agit de corrections de bugs et non de fonctionnalités : elles sont donc toujours actives. Elles ne modifient que le texte PGN que Nibbler-NG enregistre ou copie dans le presse-papiers. La liste des coups affichée à l'écran n'est pas concernée.

**Numéro des coups noirs après une variante ou un commentaire** (issue #100 du dépôt officiel). Le standard PGN (section 8.2.2.2) veut qu'un coup noir porte son numéro quand une variante ou un commentaire le sépare du coup blanc précédent. Nibbler l'omettait :

```text
Avant :  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
Après :  2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistiques des coups que le moteur n'a jamais signalés** (issue #274 du dépôt officiel). Un moteur comme Stockfish ne signale que ses lignes MultiPV (3 par défaut) : un coup joué en dehors de ces lignes n'avait aucun commentaire dans le PGN enregistré, alors que le graphique affichait bien une valeur. Ces coups reçoivent désormais leurs statistiques (EV, CP, WDL, profondeur, selon ce qui est coché dans le menu) depuis l'analyse de la position à laquelle ils mènent, c'est-à-dire exactement ce qu'affiche le graphique. Les coups que le moteur a signalés sont écrits comme avant.

## Corrections de la lecture PGN

Il s'agit là aussi d'une correction de bug : elle est donc toujours active. Elle ne modifie que la lecture des coups d'un PGN, depuis un fichier ou depuis le presse-papiers.

**Roque écrit sans tous ses tirets.** Certains fichiers PGN écrivent un roque de façon approximative, comme `O-OO` pour `O-O-O`. Avant cette correction, Nibbler-NG ne connaissait que `O-O` et `O-O-O`, écrits aussi avec des zéros ou en minuscules : il prenait donc `O-OO` pour un coup ordinaire et refusait toute la partie :

```text
10. Bd2 O-OO 11. c4    ->    "O-OO" -- invalid destination
```

Nibbler-NG retire désormais les tirets d'un roque et en compte les `O`, les zéros comptant pour des `O` : deux pour `O-O`, trois pour `O-O-O`. Ainsi `O-OO`, `OO-O`, `OOO` et `0-00` valent `O-O-O`, et `OO` vaut `O-O`. Le roque lu doit toujours être légal : sinon, la partie est refusée avec `illegal castling`, comme avant. Les zéros seuls, comme `00` ou `000`, ne sont pas lus comme un roque : ils ressemblent à des numéros de coups, qui sont ignorés.

## Jouer contre un moteur

Le [README](README.fr.md#jouer-contre-un-moteur) présente Jouer > Jouer contre un moteur... et sa boîte. Les détails :

* **Ce que la boîte propose.** Elle s'en tient à ce que le moteur a annoncé à son démarrage (ses lignes UCI `option`). Un moteur qui annonce `UCI_LimitStrength` et `UCI_Elo` reçoit le champ Elo, avec le `min` et le `max` de son `UCI_Elo`. Un moteur de la famille de Lc0 (voir `leelaish_names` dans [Fichiers de réglages](#fichiers-de-réglages)) qui annonce `WeightsFile` et `ClearTree` reçoit les niveaux Maia (voir [Réseaux Maia fournis](#réseaux-maia-fournis)). Tout autre moteur joue à pleine force, comme avec Jouer > Jouer cette couleur. Tant que le moteur n'a pas répondu `uciok` et `readyok`, la boîte affiche `Waiting for the engine...`, puis elle est redessinée.
* **Pourquoi ces deux options.** `UCI_LimitStrength` et `UCI_Elo` sont les deux réglages que le protocole UCI lui-même définit pour limiter la force d'un moteur : un seul code sert donc tous les moteurs qui le suivent, avec les bornes que chacun annonce. Les autres façons sont propres à chaque moteur : un `Skill Level` dont l'échelle change d'un moteur à l'autre, des personnalités, un Elo sous un autre nom. Chacune demanderait son propre code, à tenir à jour avec les versions de son moteur : Nibbler-NG les laisse de côté.
* **Moteurs essayés.** Sous Linux, dans leurs versions officielles : Stockfish 19, qui accepte de 1320 à 3190, et Arasan 26.1, qui accepte de 1000 à 3450. Lc0 0.32.1 n'annonce aucune des deux options.
* **Un Elo est un repère approximatif.** Seul le moteur traduit le nombre en une façon de jouer, sur une échelle qui lui est propre. Le projet Stockfish dit de la sienne : "This Elo rating has been calibrated at a time control of 120s+1s and anchored to CCRL 40/4" ([UCI Protocol and Stockfish Commands](https://official-stockfish.github.io/docs/stockfish-wiki/UCI-Protocol-and-Stockfish-Commands.html)), soit un classement parmi des moteurs, à leur cadence. Un essai grossier de notre part, une position où un cavalier peut prendre une dame laissée en prise, jouée 12 fois par réglage à 0,3 seconde par coup : Stockfish 19 à 1320 et Arasan 26.1 à 1000 ont tous deux pris la dame 6 fois. Un nombre plus bas sur un moteur ne promet pas un adversaire plus faible qu'un nombre plus haut sur un autre.
* **Ce que le moteur reçoit.** Rien au début de la partie, et rien tant que le livre d'ouverture donne les coups. Avant sa première recherche de la partie, le moteur reçoit `setoption name UCI_LimitStrength value true` et `setoption name UCI_Elo value 1500` (pour 1500), une seule fois, puis chacun de ses coups lui est demandé par `go movetime 1000`. Pour un niveau Maia, il reçoit `setoption name WeightsFile value` suivi du fichier du réseau, puis `setoption name ClearTree value true`, et chaque coup lui est demandé par `go nodes 1`. Pour le voir, Dev > Journalisation > Utiliser fichier journal... écrit les échanges dans un fichier, où les lignes envoyées au moteur commencent par `-->`.
* **Une seconde par coup.** À un Elo choisi, le moteur joue au temps, quoi que disent Moteur > Limite - auto-éval / jeu et Moteur > Limiter par temps au lieu des nœuds. Un Stockfish limité choisit son coup affaibli à faible profondeur, puis continue de chercher jusqu'à sa limite : avec les 10 000 000 de nœuds qu'un nouveau moteur reçoit pour le jeu, il a mis 12,7 secondes par coup à 1320 Elo, sur un thread. Et Arasan ignore une limite en nœuds. Le temps est la clé `play_movetime` de `config.json`, en millisecondes, qu'aucun menu ne règle : 1000 par défaut, tout nombre à partir de 1.
* **La pleine force rendue avant toute autre recherche.** La force vaut pour les coups que le moteur joue contre vous dans cette partie. Avant toute autre recherche (Analyse > Démarrer, Analyse > Démarrer et verrouiller le moteur, Analyse > Auto-évaluer la ligne, Jouer > Démarrer auto-jeu), Nibbler-NG rend d'abord au moteur ce qu'il avait : `UCI_LimitStrength` et `UCI_Elo` reprennent les valeurs de votre `engines.json` si vous les y avez réglées, sinon `false` et la valeur par défaut que le moteur a annoncée, et `WeightsFile` reprend votre réseau, ou la valeur par défaut que Lc0 a annoncée, `<autodiscover>`. La raison : à la fin d'une recherche, un Stockfish limité place son coup affaibli en tête de ses lignes. La limite laissée active, l'analyse de la position de départ a affiché en tête 1. d4 ou 1. c4, à la place de 1. e4, 3 fois sur 4 lors de notre essai.
* **Jamais enregistrée.** La force est gardée en mémoire avec la partie, jamais dans `engines.json`. `config.json` ne garde que la dernière choisie, sous `play_elo`, que la boîte propose de nouveau, ramenée dans les bornes du moteur. Un moteur redémarré pendant la partie (Moteur > Redémarrer moteur) reçoit de nouveau la force à son coup suivant.
* **La partie et sa fin.** La boîte lance la partie comme le fait Fichier > Nouvelle partie, tourne l'échiquier de votre côté comme le fait Affichage > Retourner l'échiquier, et fait jouer au moteur l'autre camp comme le fait Jouer > Jouer cette couleur. La force dure ensuite autant que la partie : après un coup repris ou une analyse, Jouer > Jouer cette couleur (F9) rejoue à cette force, pour l'un ou l'autre camp, et la barre d'état l'affiche. Elle prend fin quand une autre partie est ouverte (Fichier > Nouvelle partie, un PGN, une FEN, une partie ou un problème de Lichess) ou lancée depuis la boîte. Elle ne vaut que pour le moteur pour lequel elle a été choisie : un autre moteur choisi pendant la partie joue à pleine force, à sa propre limite.
* **Options modifiées entre-temps.** Si autre chose modifie les mêmes options pendant la partie, comme Moteur > Poids > Fichier poids Lc0... ou un script personnalisé (Moteur > Scripts personnalisés), Nibbler-NG le voit avant le coup suivant de la partie et renvoie la force. Un réseau choisi dans le menu est désormais le vôtre : c'est lui qui revient pour l'analyse.
* **La boîte.** Un Elo qui n'est pas un nombre entier compris dans les bornes est refusé en rouge : `Please enter a whole number from 1320 to 3190.` Entrée, dans le champ Elo, vérifie le nombre puis demande la couleur : `Now click White, Black or Random.` Un clic sur un moteur de la liste fait ce que fait Moteur > Choisir moteur connu... : un moteur que Nibbler-NG n'a jamais démarré reçoit d'abord la boîte de sa limite de nœuds, puis la boîte de la partie revient. Sans moteur en service, la boîte ne fait que lister les moteurs, ou vous renvoie à Moteur > Choisir moteur... Le problème du jour de Lichess ne bloque pas la boîte : la nouvelle partie prend la place du problème.
* **Ce qu'elle ne fait pas.** Ni pendule, ni classement du joueur, ni Chess960, ni autre handicap que la force. Une partie de la boîte est une partie ordinaire de Nibbler-NG, depuis la position de départ, que vous pouvez enregistrer, analyser ou quitter à tout moment.
* **Rien ne sort de votre machine.** Le moteur tourne sur votre ordinateur et les réseaux sont des fichiers de l'application : ni la boîte ni la partie ne font de requête.

## Moteurs fournis

Le [README](README.fr.md#moteurs-fournis) présente les moteurs fournis avec Nibbler-NG, et ce qui se passe au premier lancement. Les détails :

* **Premier lancement.** Un moteur reçoit son entrée dans l'`engines.json` du dossier de réglages quand sa boîte s'affiche, et chaque valeur cliquée y est écrite aussitôt. Chaque boîte donne le dossier et le fichier de son moteur, et son nom (`Stockfish 19, bundled with Nibbler-NG`, par exemple), puis propose 1, 1 000, 10 000, 100 000, 1 000 000 et 10 000 000 de nœuds, ou Unlimited. Si vous fermez une boîte sans choisir (Échap), les boîtes suivantes ne s'affichent pas, et Nibbler-NG demande ces limites la première fois que vous choisissez ces moteurs.
* **Où.** Le dossier `engines` se trouve à côté de `nibbler-ng.exe` sous Windows, et à côté de `nibbler-ng` sous Linux (`/opt/nibbler-ng/engines` ou `~/.local/share/nibbler-ng/engines` avec `install.sh`). Son propre `engines.json` décrit les moteurs au format de l'`engines.json` du dossier de réglages, avec des chemins relatifs au dossier `engines` et un nom (`name`), affiché dans Moteur > Choisir moteur connu...
* **Mises à jour.** Seules les versions stables des moteurs sont fournies, jamais une version candidate ni une version de développement. Nibbler-NG ne met jamais à jour les moteurs qu'il fournit : une nouvelle version d'un moteur arrive avec une nouvelle version de ce fork. Les dossiers ne portent pas de numéro de version : un moteur garde donc ses réglages d'une version à l'autre quand la nouvelle version est installée au même endroit, comme le fait `install.sh` quand vous faites le même choix, pour tous les utilisateurs ou pour vous seulement.
* **Une nouvelle version dans un autre dossier.** Les moteurs sont retenus par leur chemin complet, dans `engines.json` et sous `path` dans `config.json`. Une nouvelle version décompressée dans un autre dossier (les dossiers des archives portent la version) continue de démarrer le moteur de l'ancien dossier tant que celui-ci existe, et affiche "Engine not found..." une fois qu'il est supprimé. Choisissez le moteur du nouveau dossier dans Moteur > Choisir moteur connu... : Nibbler-NG demande sa limite de nœuds, comme pour tout nouveau moteur. Le livre d'ouverture fourni, retenu par son type, est retrouvé sans cette étape.
* **Fichiers manquants sous Windows.** L'`engines.json` du dossier `engines` liste sous `requires` les DLL dont Lc0 a besoin : `MSVCP140.dll`, `VCRUNTIME140.dll`, `VCRUNTIME140_1.dll` et `VCOMP140.DLL`. Avant de démarrer un moteur fourni, Nibbler-NG les cherche à côté du moteur, puis dans `%SystemRoot%\System32`. S'il en manque une, Nibbler-NG ne démarre pas ce moteur et indique les fichiers qui manquent à Windows : en bleu au démarrage, où il démarre le moteur suivant à la place, et dans une boîte quand vous choisissez ce moteur.
* **Homebrew sous macOS.** Nibbler-NG cherche Lc0 et Stockfish dans `/opt/homebrew/bin` (Apple Silicon), puis dans `/usr/local/bin` (Intel). Homebrew les tient à jour, et leurs chemins ne changent pas : ils gardent donc leurs réglages. Homebrew installe un réseau avec Lc0, que Lc0 trouve seul : la ligne `Found pb network file: ...` le nomme au démarrage. Gatekeeper ne bloque pas ces moteurs, qui viennent de Homebrew.
* **Licences et sources.** Lc0 et Stockfish sont des logiciels libres sous licence GPL v3, comme Nibbler-NG. Le dossier `stockfish` contient la licence (`Copying.txt`) et les sources complètes de Stockfish, telles que le projet Stockfish les publie. Le dossier `lc0` contient la licence de Lc0 (`COPYING`), celles des bibliothèques qui l'accompagnent (DNNL sous licence Apache 2.0, mimalloc sous licence MIT), et les sources de Lc0 0.32.1 dans `lc0/src`.
* **Provenance.** `release.sh` vérifie les archives officielles des moteurs contre les SHA256 de `files/scripts/engines.lock`, qui donne aussi leurs adresses officielles (voir "Construire votre propre version") : ce fork garantit d'où viennent les moteurs, pas la façon dont ils ont été construits.

## Livre d'ouverture fourni

Le [README](README.fr.md#livre-douverture-fourni) présente le livre d'ouverture fourni avec Nibbler-NG, et la boîte qui le propose au premier lancement. Les détails :

* **Où.** `books/gnuchess/book.bin`, dans le dossier de l'application : `resources/app`, à côté de `nibbler-ng.exe` sous Windows et à côté de `nibbler-ng` sous Linux (`/opt/nibbler-ng/resources/app` ou `~/.local/share/nibbler-ng/resources/app` avec `install.sh`), et `Nibbler-NG.app/Contents/Resources/app` sous macOS. Dans ce dépôt, `files/src/books/gnuchess/` contient aussi un `README.md` sur sa provenance.
* **Premier lancement.** Nibbler-NG propose le livre quand, à son démarrage, il ne trouve pas de `config.json` dans le dossier de réglages et trouve `book.bin`. La boîte vient après celles des limites de nœuds des moteurs fournis. Si vous fermez l'une de celles-ci avec Échap, la boîte du livre ne s'affiche pas non plus. Use this book charge le livre, coche Jouer > Recharger la bibliothèque au démarrage et écrit `config.json` aussitôt.
* **Réglages.** Le dernier livre chargé est retenu dans `config.json` sous `book_type` et `book_path` : `polyglot` ou `pgn` avec le chemin du fichier, ou `bundled` avec un chemin vide pour le livre fourni. Au démarrage, avec Jouer > Recharger la bibliothèque au démarrage, `bundled` charge le `book.bin` de l'installation en cours. Si ce fichier manque, Nibbler-NG l'indique en rouge, comme pour un livre déplacé, et cesse de le chercher. Chaque chargement écrit `Loaded Polyglot book: <chemin>` dans Dev > Afficher journal erreurs, et chaque déchargement `Unloaded Polyglot book: <chemin>`, avec `Book unloaded` dans la ligne d'état (`PGN` à la place de `Polyglot` pour un livre PGN).
* **Contenu.** La source du livre compte 145 716 parties de maîtres, de 1792 à 2000, l'essentiel entre 1980 et 1995 : sa théorie s'arrête au milieu des années 1990. Mesuré avec Stockfish 19, à 1,5 million de nœuds par position, sur 600 parties tirées comme Nibbler-NG le fait en auto-jeu (coups tirés selon leurs poids, des deux côtés, jusqu'à 10 coups) : 75 % des positions où le livre s'arrête sont à moins d'un demi-pion, 95 % à moins d'un pion, et aucune au-delà de 2,13 pions. Une ligne du livre dure 17,5 demi-coups en moyenne, et atteint la limite de 10 coups dans 52 % des parties.
* **Taille.** Le livre ajoute 1,8 Mo aux archives compressées, et 2,9 Mo une fois décompressées.
* **Licence.** Domaine public. Le fichier `copyright` du paquet Debian l'indique : "This opening book is in the public domain." Stuart Cracraft et Simon Waters l'ont rassemblé et nettoyé, à partir de "FREE game collections" du serveur d'échecs de l'université de Pittsburgh, qui, selon les mots de Stuart Cracraft, "are NOT copyrighted and are PUBLIC".
* **Provenance.** Le fichier est le `book.bin` du paquet `gnuchess-book` de Debian et d'Ubuntu, inchangé : ses versions 1.02-2.1 et 1.02-2.2 contiennent le même fichier. Le paquet le compile avec `gnuchess --addbook` à partir de `book_1.02.pgn.gz`, que le projet GNU publie avec sa signature sur <https://ftp.gnu.org/gnu/chess/>. GNU Chess ne retient que les parties dont il connaît l'un des joueurs, d'après sa liste de grands maîtres.
* **Somme de contrôle.** 2 885 728 octets, SHA256 `4b59fd532267a3508f63780c40fd9b91ff13f7f75654abb5c934885ae36ea6a0`. Pour la comparer à celle du paquet, sous Debian ou Ubuntu :

```sh
apt-get download gnuchess-book
dpkg-deb --fsys-tarfile gnuchess-book_*.deb | tar -xO ./usr/share/games/gnuchess/book.bin | sha256sum
```

## Réseaux Maia fournis

Le [README](README.fr.md#réseaux-maia-fournis) présente les réseaux Maia fournis avec Nibbler-NG, que Jouer > Jouer contre un moteur... propose comme niveaux. Les détails :

* **Où.** `networks/maia`, dans le dossier de l'application, celui qui contient le livre d'ouverture (voir [Livre d'ouverture fourni](#livre-douverture-fourni)) : les neuf réseaux, `maia-1100.pb.gz` à `maia-1900.pb.gz`, leur licence (`LICENSE`) et un `README.md` sur leur provenance. La boîte propose un niveau par fichier nommé `maia-<nombre>.pb.gz` qu'elle y trouve.
* **Hors de portée de Lc0.** Livré à lui-même, Lc0 cherche un réseau à côté de son propre exécutable, et prend le fichier le plus récent qu'il y trouve. Ceux-ci sont rangés dans le dossier de l'application, où Lc0 ne regarde pas : Lc0 n'en charge jamais un de lui-même, et n'en reçoit un que pour les coups d'une partie à un niveau Maia.
* **Quel Lc0.** Les niveaux ont besoin de l'option `ClearTree` de Lc0, qu'il possède depuis la version 0.31 et n'annonce que lorsqu'il est lancé avec `--show-hidden` : Nibbler-NG passe cette option à un moteur dont le nom de fichier contient `lc0`. Lc0 0.32.1 la possède : c'est la version fournie dans l'archive Windows, et celle de Homebrew en décembre 2026. Sous Linux, aucun Lc0 n'est fourni avec Nibbler-NG, et Debian n'en a pas de paquet : les niveaux sont là pour qui a son propre Lc0. Sans `ClearTree`, la boîte ne propose que la pleine force, et affiche `The Maia levels need Lc0 0.31 or later, and lc0 in the name of its file.`
* **Pourquoi ClearTree.** Quand son réseau change, Lc0 repart d'un nouveau cache d'évaluations mais garde son arbre de recherche, et la recherche d'une position déjà présente dans l'arbre y puise sa réponse. Sans `ClearTree`, avec Lc0 0.32.1, un niveau interrogé à un nœud jouait le meilleur coup de l'analyse faite juste avant, et une analyse affichait le coup du niveau. Nibbler-NG envoie `ClearTree` après chaque changement de réseau que fait la partie, quand elle donne un niveau et quand elle rend votre réseau.
* **Comment joue un niveau.** À un nœud (`go nodes 1`), comme le disent ses auteurs : "a nodes limit of 1 is what we use". Le réseau donne le coup qu'il juge le plus probable, sans aucune recherche : la même position reçoit donc toujours le même coup. Le livre d'ouverture varie les premiers coups. Jouer > Température varie les suivants, au prix d'une partie de leur qualité : à 1.0, sur deux séries de 16 parties, le niveau 1100 a répondu à 1. e4 par quatre puis cinq coups différents, e5 le plus souvent (12 puis 6 fois), et à 0, par e5 dans les 12 parties.
* **Une étiquette, pas un classement.** Le nombre d'un niveau est le classement des joueurs de Lichess dont les parties ont entraîné son réseau. Les auteurs ajoutent : "the models are also stronger than the rating they are trained on since they make the _average_ move of a player at that rating". Sur Lichess, leurs bots `maia1`, `maia5` et `maia9` jouent les réseaux 1100, 1500 et 1900 avec un livre d'ouverture : le 12 décembre 2026, ils étaient classés 1477, 1419 et 1618 en blitz, et 1500, 1644 et 1759 en rapide.
* **Pas de niveau sous 1100.** Maia n'a pas de réseau pour Lc0 sous 1100. Maia-2 et Maia-3, les modèles suivants de la même équipe, ne sont pas des réseaux pour Lc0 : ils fonctionnent avec Python et PyTorch, que Nibbler-NG ne fournit pas.
* **Taille.** Les neuf réseaux pèsent 11,6 Mo, dans les archives comme une fois décompressés : ils sont déjà compressés.
* **Licence.** GPL-3.0, la licence du dépôt de leurs auteurs, dont le fichier `LICENSE` est dans le dossier, inchangé. Ce dépôt contient aussi le code qui les a entraînés.
* **Auteurs.** Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg et Ashton Anderson, qui demandent à être cités par leur article : [Aligning Superhuman AI with Human Behavior: Chess as a Model System](https://arxiv.org/abs/2006.01855) (KDD 2020).
* **Provenance.** Les fichiers sont ceux de la version publiée v1.0 du dépôt [CSSLab/maia-chess](https://github.com/CSSLab/maia-chess), inchangés, et les mêmes que ceux de son dossier `maia_weights`.
* **Sommes de contrôle.** 11 573 815 octets en tout. SHA256 :

| Fichier | Octets | SHA256 |
| --- | --- | --- |
| `maia-1100.pb.gz` | 1 313 193 | `e1cf1cd0c96b8a4fa6a275f4b9fd54ed1ffebf9fe44641b9fceded310e9619c4` |
| `maia-1200.pb.gz` | 1 249 692 | `ead4ba953f233ae732999ebc1e2b675378148527ebcfad2f0acbc5e4c224d98e` |
| `maia-1300.pb.gz` | 1 244 431 | `36195f87bf4761834baa0bf87472b18509a7261a9d7d6f1a8443261369a733f2` |
| `maia-1400.pb.gz` | 1 328 977 | `d5353ea6766356dad2d28920c6692f37a5f30963767f1a3105d33b4d0af011e8` |
| `maia-1500.pb.gz` | 1 258 199 | `35ab6f20421d59e1df3b17c5a5016947af4c6761368ef84044a9a9c7619a9a00` |
| `maia-1600.pb.gz` | 1 313 870 | `d2c9e5948581acf4b9fc0b1e720c5dc0fe64ce80cfc4a239d3f8a42e1176c876` |
| `maia-1700.pb.gz` | 1 313 415 | `d277eacd792d340a30abb464dc65127254e65cac57abca17facc469889b96478` |
| `maia-1800.pb.gz` | 1 289 431 | `0031ad7c4256b1fd09fbebd28418d644d68b26cd2a45df4967ccf5c7ec9c4965` |
| `maia-1900.pb.gz` | 1 262 607 | `e2f565f42d7cd9f122557e6dc4eb84e5bbaedceda1d404dc485d3611c7c97a12` |

Pour les comparer à celles des auteurs, dans un dossier vide :

```sh
for n in 1100 1200 1300 1400 1500 1600 1700 1800 1900
do
    curl -sSLO "https://github.com/CSSLab/maia-chess/releases/download/v1.0/maia-$n.pb.gz"
done
sha256sum maia-*.pb.gz
```

## Scripts d'installation

* **`install.sh`** (Linux) demande d'abord où installer Nibbler-NG. Pour tous les utilisateurs, le choix de la touche Entrée : dans `/opt/nibbler-ng`, avec la commande `/usr/local/bin/nibbler-ng`, et l'entrée de menu et les icônes dans `/usr/local/share`. Pour vous seulement : dans `~/.local/share/nibbler-ng`, avec la commande `~/.local/bin/nibbler-ng`, et l'entrée de menu et les icônes dans `~/.local/share` (`$XDG_DATA_HOME` prend la place de `~/.local/share` dans les deux dossiers, quand il contient un chemin absolu, comme le dit la spécification XDG Base Directory). Avant tout téléchargement, il demande avant de remplacer une installation antérieure, et refuse de remplacer un dossier qui n'est pas une installation de Nibbler-NG. Seule une installation pour tous les utilisateurs a besoin de `sudo`, que le script demande aussitôt, et cette installation appartient à root, comme les fichiers d'un paquet. Le script télécharge ensuite la dernière version, vérifie l'archive contre la liste `SHA256SUMS` de cette version, et l'installe. Il a besoin de `curl` et de `sha256sum`, travaille dans un dossier temporaire, et supprime ce dossier à la fin, même après une erreur, un refus ou un Ctrl-C. Une installation de l'autre sorte reste telle quelle, et le script le signale. Une installation de Nibbler dans `/opt/nibbler` reste elle aussi telle quelle. Il ne vérifie pas la signature OpenPGP de cette liste : voir [Vérifier une version](#vérifier-une-version). L'entrée de menu lance Nibbler-NG par son chemin complet, avec `--no-sandbox`, une option de Chromium qui désactive le bac à sable du moteur de navigateur. Quand les deux installations existent, votre menu montre celle qui est pour vous seulement : les deux entrées de menu s'appellent `nibbler-ng.desktop`, et celle de votre dossier personnel passe en premier. La commande `nibbler-ng` marche dès que son dossier est dans votre `PATH`. Le `~/.profile` que Debian donne à un nouveau compte ajoute `~/.local/bin` à la connexion quand ce dossier existe : après une première installation pour vous seulement, la commande marche donc à partir de votre prochaine connexion.
* **`install_mac.sh`** (macOS) construit `Nibbler-NG.app` sur votre Mac à partir des sources de la version et de l'Electron officiel, dont il vérifie l'archive contre la liste des sommes de contrôle d'Electron. Il demande d'abord où la ranger. Pour tous les utilisateurs du Mac, le choix de la touche Entrée : dans `/Applications/Nibbler-NG`, avec `sudo`, qui demande le mot de passe d'un administrateur, et l'application appartient alors à root, comme les applications installées par un administrateur. Pour vous seulement : dans `~/Applications/Nibbler-NG`, sans `sudo`. Avant tout téléchargement, il demande avant de remplacer un `Nibbler-NG.app` antérieur, et refuse d'en remplacer un qui n'est pas Nibbler-NG, ou d'utiliser un dossier `Nibbler-NG` qui ne contient aucun `Nibbler-NG.app`. Il travaille dans un dossier à lui, que `mktemp` crée dans le dossier temporaire de votre compte (ou dans `/tmp` quand `TMPDIR` n'est pas défini), au nom impossible à deviner, pour qu'aucun autre compte du Mac ne puisse y poser un dossier avant lui, ni modifier ce qu'il construit. Il prend l'Electron de votre processeur (arm64 ou x64, d'après `uname -m`), télécharge le zip du tag de la version depuis ce dépôt, et donne à l'application l'identifiant `com.deuza.nibbler-ng`. À côté de `Nibbler-NG.app`, le dossier contient `Nibbler-NG on GitHub.webloc`, un lien que le Finder ouvre dans votre navigateur, sur la page de ce dépôt. Jusqu'à la version 4.1.0, le script rangeait `Nibbler-NG.app` directement dans `~/Applications` : une installation pour vous seulement supprime cette copie une fois la nouvelle en place. Une installation de l'autre sorte reste telle quelle, et le script le signale. Une fois l'application en place, le script supprime son dossier de travail, comme après une erreur, un refus ou Ctrl-C, et montre l'application dans le Finder, quand le Finder est joignable.
* **En root.** Lancez les scripts depuis votre compte : ils n'utilisent `sudo` que pour une installation pour tous les utilisateurs, et lancés en root, ils installent sans lui. Ne lancez pas Nibbler-NG en root : Electron refuse de le démarrer en root sans `--no-sandbox` (`Running as root without --no-sandbox is not supported`), et cette option désactive le bac à sable de Chromium. L'entrée de menu d'`install.sh` passe cette option, la commande `nibbler-ng` ne la passe pas.
* **Supprimer Nibbler-NG.** Après une installation pour tous les utilisateurs par `install.sh`, lancez `sudo rm -r /opt/nibbler-ng /usr/local/bin/nibbler-ng /usr/local/share/applications/nibbler-ng.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler-ng.png /usr/local/share/icons/hicolor/scalable/apps/nibbler-ng.svg`. Après une installation pour vous seulement, lancez `rm -r ~/.local/share/nibbler-ng ~/.local/bin/nibbler-ng ~/.local/share/applications/nibbler-ng.desktop ~/.local/share/icons/hicolor/512x512/apps/nibbler-ng.png ~/.local/share/icons/hicolor/scalable/apps/nibbler-ng.svg`. Sous macOS, mettez le dossier `Nibbler-NG` de `/Applications` ou de `~/Applications` à la corbeille. Les réglages de chaque compte restent dans son dossier de réglages (voir [Fichiers de réglages](#fichiers-de-réglages)).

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

`gpg --verify` doit annoncer une signature valide de `root@deuza.net`, faite par la clé dont l'empreinte figure ci-dessus, et `sha256sum` doit afficher `OK` pour l'archive que vous avez téléchargée. Sous Windows, `Get-FileHash nibbler-ng-4.1.0-windows.zip -Algorithm SHA256` dans PowerShell donne la somme à comparer avec la ligne de `SHA256SUMS`, et Gpg4win fournit `gpg`.

gpg peut ajouter un avertissement indiquant que la clé "n'est pas certifiée par une signature de confiance". Il ne concerne pas la signature, qui est valide : il signifie que rien, sur votre machine, n'atteste encore que cette clé appartient bien au mainteneur, puisque n'importe qui peut créer une clé à n'importe quel nom. C'est à cela que sert l'empreinte. Comparez celle qu'affiche gpg avec celle donnée ci-dessus, qui figure aussi dans les notes de la version. Si elles concordent et que vous avez vous-même une clé OpenPGP, vous pouvez certifier cette clé sur votre seule machine, et l'avertissement disparaît :

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Sans clé personnelle, l'avertissement reste affiché. Une fois l'empreinte vérifiée, vous pouvez l'ignorer.

## Construire votre propre version

Vous n'êtes pas non plus obligé de croire les archives sur parole : vous pouvez les construire vous-même, à partir du tag signé, et comparer.

```bash
git clone https://github.com/deuza/nibbler-ng.git
cd nibbler-ng
git verify-tag v4.1.0
git checkout v4.1.0
sh files/scripts/release.sh
```

`git verify-tag` vérifie la signature du tag avec les clés de votre trousseau gpg : la clé du mainteneur doit donc y figurer d'abord. Si gpg répond `No public key` (ou son équivalent dans la langue du système), récupérez la clé avec la première commande de "Vérifier une version", ou depuis un serveur de clés :

```bash
gpg --keyserver hkps://keys.openpgp.org --recv-keys F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Relancez ensuite `git verify-tag v4.1.0`. Il doit annoncer une signature valide de `root@deuza.net`. S'il affiche une ligne d'empreinte de la clé primaire (`Primary key fingerprint` avec gpg en anglais), cette empreinte doit être celle donnée plus haut. Comme `gpg --verify`, il affiche aussi l'avertissement sur la certification, pour la même raison.

Si la version fournit des moteurs, c'est-à-dire si son `files/scripts/engines.lock` en décrit, déposez leurs archives officielles dans `files/scripts/engines_zipped` avant de lancer `release.sh`, qui les vérifie mais ne les télécharge jamais. Depuis la racine du clone :

```bash
mkdir -p files/scripts/engines_zipped
awk '$1 == "archive" { print $5 }' files/scripts/engines.lock |
	(cd files/scripts/engines_zipped && xargs -n 1 curl -fLO)
```

`files/scripts/release.sh` ensuite :

* Télécharge les archives officielles d'Electron indiquées dans `files/scripts/builder.py`, et les vérifie contre la liste des sommes de contrôle d'Electron.
* Refuse de construire si `files/src`, `files/res`, `files/engines` ou `files/scripts/engines.lock` diffèrent en quoi que ce soit du commit.
* Vérifie les archives des moteurs contre les SHA256 de `files/scripts/engines.lock`, et s'arrête si l'une manque ou diffère. Pour une archive manquante, il donne son adresse officielle.
* Lance `builder.py`, range les moteurs dans le dossier `engines` de chaque version construite, avec les sources de Lc0 récupérées par git au commit indiqué dans `engines.lock`, puis crée les archives et leur `SHA256SUMS` dans `files/scripts/dist`, avec toutes les dates fixées à celle du commit (ou à `SOURCE_DATE_EPOCH` si vous la définissez : ne la définissez pas pour obtenir les archives publiées) et des droits, un ordre des fichiers et des propriétaires normalisés.

Construites avec les mêmes outils (GNU tar, gzip et zip d'Info-ZIP), vos archives sont identiques aux archives publiées, octet pour octet : les deux fichiers `SHA256SUMS` sont donc identiques eux aussi. Si vos versions de ces outils produisent une archive différente, comparez plutôt les contenus, qui doivent être identiques quels que soient les outils :

```bash
mkdir publiee locale
tar -xzf /chemin/vers/nibbler-ng-4.1.0-linux.tar.gz -C publiee
tar -xzf files/scripts/dist/nibbler-ng-4.1.0-linux.tar.gz -C locale
diff -r publiee locale && echo "Contenus identiques"
```

Le script a besoin de `git`, `curl`, `sha256sum`, `python3`, `zip`, de GNU `tar` et de `gzip`, ainsi que de `find`, `sort`, `touch` (GNU coreutils, pour `touch -d @SECONDS`), `chmod`, `awk` et `sed`. Il est écrit pour un shell POSIX et a été testé sous Debian.

## Lancer depuis les sources

Pour lancer Nibbler-NG directement depuis les sources, installez Electron 45.7.0 (par exemple `npm install -g electron@45.7.0`), puis lancez `electron .` dans `files/src`. Nibbler-NG n'a alors pas de dossier `engines`, mais il a le livre d'ouverture, qui fait partie des sources. Il utilise le même dossier de réglages qu'un Nibbler-NG installé : sous Linux, donnez à `XDG_CONFIG_HOME` un autre dossier pour les séparer. En root, Chromium demande aussi `--no-sandbox`. Lancé de cette façon, et seulement ainsi, Nibbler-NG contrôle ses traductions au démarrage et écrit dans le terminal, pour chaque langue, les entrées que le français a et qui manquent à cette langue (`Español missing: Coordinates`, par exemple). Les entrées que Nibbler-NG ajoute aux menus ne sont traduites qu'en français : chaque autre langue les liste donc.

## Essayer une modification

**Dans une version installée.** Les sources sont le dossier `resources/app` d'une installation. Gardez-en une copie, puis copiez `files/src` par-dessus. Sous Windows, dans PowerShell, depuis la racine du clone, avec le dossier de la version dans `$R` :

```powershell
Copy-Item -Recurse "$R\resources\app" "$R\resources\app.avant-test"
robocopy files\src "$R\resources\app" /MIR
```

Pour revenir en arrière, supprimez `app` et renommez `app.avant-test` en `app`. Pour partir de réglages neufs, renommez le dossier de réglages pendant que Nibbler-NG est fermé (`Rename-Item "$env:APPDATA\Nibbler-NG" "Nibbler-NG.avant-test"`) : le démarrage suivant est un premier lancement. Le renommer à l'inverse rend vos réglages.

**Erreurs de Lichess.** Elles sont difficiles à obtenir exprès, et provoquer un 429 serait abuser de Lichess : on les simule dans la console de l'interface. Dev > Basculer outils développeur, onglet Console (si elle refuse le collage, tapez `allow pasting`). Gardez d'abord la vraie fonction, avec `nibbler_fetch = window.fetch.bind(window)`, puis remplacez-la :

| À coller dans la console | Une commande Lichess donne alors |
| --- | --- |
| `window.fetch = () => Promise.resolve(new Response("", {status: 429}))` | `Lichess says: too many requests. Please wait a minute.`, puis `Lichess asked Nibbler-NG to slow down. Please wait <n> seconds.` |
| `window.fetch = () => Promise.reject(new TypeError("Failed to fetch"))` | `Could not reach Lichess.` |
| `window.fetch = () => Promise.resolve(new Response("<html>oops</html>"))` | `Lichess sent a reply that Nibbler-NG cannot read.` |
| `window.fetch = (u, o) => new Promise(r => setTimeout(r, 20000)).then(() => nibbler_fetch(u, o))` | chaque requête attend 20 secondes, le temps de voir `Nibbler-NG is already waiting for Lichess. Please wait.` |

`window.fetch = nibbler_fetch` remet tout en place. L'explorateur d'ouvertures passe par la même fonction, et la recherche d'une nouvelle version, faite par le processus principal, n'est pas touchée.

**Sous Linux sans écran.** Nibbler-NG tourne sous un écran virtuel (`xvfb-run`), piloté par Playwright (`_electron.launch`), avec `--no-sandbox` en root et `XDG_CONFIG_HOME` qui pointe vers un dossier neuf, pour des réglages à part. Les menus se cliquent depuis le processus principal (`Menu.getApplicationMenu()`), et `hub`, `config` et `engineconfig` se lisent dans la page. Les boîtes de l'interface ne reviennent pas à la ligne et cachent ce qui dépasse à droite : mesurez chaque nouvelle boîte à la largeur par défaut de la fenêtre, 1280 pixels (`fullbox_content.scrollWidth - fullbox_content.clientWidth` doit valoir 0 ou moins). Pour vérifier ce qu'un moteur reçoit réellement, enveloppez le `stdin.write` de son processus (`hub.engine.exe`) : un `setoption` envoyé pendant une recherche attend dans une file, et ne part qu'une fois cette recherche terminée.
