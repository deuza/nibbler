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

[English](README.md) | **Français**

Nibbler-NG est une interface d'analyse en temps réel pour moteurs d'échecs. Il fait tourner [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) en arrière-plan et affiche en permanence ce que le moteur pense de la position en cours ; il fonctionne aussi avec des moteurs classiques comme [Stockfish](https://stockfishchess.org/). Vous pouvez charger et analyser des parties, faire examiner au moteur des coups précis, jouer contre lui, et le laisser jouer contre lui-même.

Nibbler-NG est un fork maintenu de [rooklift/nibbler](https://github.com/rooklift/nibbler), le Nibbler officiel, publié sous la même licence GPL-3.0. Il a son propre nom, ses propres numéros de version, ses propres versions publiées et sa propre documentation, que vous êtes en train de lire. Il conserve les raccourcis clavier du Nibbler officiel et le format de ses fichiers de réglages, avec en plus :

* un **Electron à jour** : 45.6.1, alors que les versions officielles embarquent toujours Electron 9.4.4, qui n'est plus maintenu depuis mars 2021 ;
* une **barre d'évaluation** à côté de l'échiquier ;
* les **coordonnées** sur l'échiquier ;
* des **évaluations qui survivent à l'enregistrement et à la réouverture d'un PGN** (`[%eval]`) ;
* le **livre d'ouverture rechargé au démarrage** ;
* des **parties chargées depuis Lichess** : vos dernières parties, toutes ou seulement les parties classées, victoires, défaites, nulles, favoris ou parties importées, autant que vous en demandez (avec votre jeton d'API Lichess), ou une seule à partir de son URL ou de son identifiant ;
* deux **corrections de l'export PGN** ;
* des **moteurs fournis** : Lc0 et Stockfish dans l'archive Windows, Stockfish dans l'archive Linux, pour que Nibbler-NG puisse analyser dès le premier lancement ; sous macOS, les Lc0 et Stockfish de Homebrew, s'ils sont installés ;
* deux **réglages par défaut plus sûrs** : un nouveau moteur ne lance plus de recherche sans fin, et une nouvelle installation démarre sans accélération matérielle pour l'interface ;
* des **versions vérifiables** : archives construites de façon reproductible, avec des sommes de contrôle signées par la clé OpenPGP du mainteneur.

**Toutes les nouvelles fonctionnalités sont optionnelles et désactivées par défaut**, à ces exceptions près, toutes décrites plus bas : deux réglages par défaut plus sûrs, les moteurs fournis, deux entrées du menu File pour Lichess, et la barre d'évaluation et les coordonnées, affichées dès le premier lancement. Vous activez, ou désactivez, depuis les menus ce qui vous intéresse.

![Stockfish analysant la partie de l'Opéra, barre d'évaluation et coordonnées activées](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analyse la partie de l'Opéra (Morphy, Paris 1858) après 9...b5, avec la barre d'évaluation et les coordonnées activées. Le graphique a été rempli à partir des commentaires `[%eval]` du fichier PGN.*

Ce README explique comment installer et utiliser Nibbler-NG. Ses détails techniques (fichiers de réglages, Electron, ce qui est envoyé à Lichess, messages d'erreur, corrections de l'export PGN, vérification d'une version, construction d'une version, lancement depuis les sources) sont dans [TECHNICAL.fr.md](TECHNICAL.fr.md).

## Installation

Les archives sont jointes à chaque version, dans la section [Releases](https://github.com/deuza/nibbler-ng/releases) de ce dépôt. Pour la version 3.2.0 :

* **Windows** : `nibbler-ng-3.2.0-windows.zip`. Extrayez-la où vous voulez et lancez `nibbler-ng.exe`.
* **Linux** : `nibbler-ng-3.2.0-linux.tar.gz`. Extrayez-la avec `tar -xzf nibbler-ng-3.2.0-linux.tar.gz` et lancez `nibbler-ng-3.2.0-linux/nibbler-ng`. Vous pouvez aussi lancer `bash files/scripts/install.sh` depuis un clone de ce dépôt : il télécharge la dernière version et l'installe dans `/opt/nibbler-ng` avec une entrée de menu (il a besoin de `sudo`). Le script vérifie l'archive contre la liste `SHA256SUMS` de la version, mais il ne vérifie pas la signature OpenPGP de cette liste : voir [Vérifier une version](TECHNICAL.fr.md#vérifier-une-version). L'entrée de menu qu'il crée lance Nibbler-NG avec `--no-sandbox`, une option de Chromium qui désactive le bac à sable du moteur de navigateur.
* **macOS** : il n'y a pas d'application prête à l'emploi, car macOS bloque une application non signée téléchargée telle quelle. `bash files/scripts/install_mac.sh`, lancé depuis un clone de ce dépôt, construit `Nibbler-NG.app` sur votre Mac à partir des sources de la version et de l'Electron officiel, dont il vérifie l'archive contre la liste des sommes de contrôle d'Electron.

Les archives Windows et Linux contiennent aussi un dossier `engines`, à côté de l'exécutable : Lc0 et Stockfish sous Windows, Stockfish sous Linux. Sous macOS, `install_mac.sh` n'ajoute aucun moteur, mais Nibbler-NG utilise les Lc0 et Stockfish de Homebrew s'ils sont installés. Voir "Moteurs fournis".

Nibbler-NG demande un système 64 bits : Windows 10 ou plus récent, macOS 13 (Ventura) ou plus récent, ou Linux ; les archives Windows et Linux sont construites pour les processeurs x64. Voir [Un Electron à jour](TECHNICAL.fr.md#un-electron-à-jour).

## Reprendre vos réglages de Nibbler

Nibbler-NG range ses réglages dans un dossier à lui : il démarre donc sans les réglages de Nibbler, qu'il s'agisse du Nibbler officiel ou de ce fork jusqu'à la version 3.2.0. Pour garder les vôtres, copiez-les dans le nouveau dossier avant de lancer Nibbler-NG pour la première fois :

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
* **Moteurs fournis avec Nibbler.** Si votre moteur était l'un de ceux fournis avec Nibbler 3.2.0, son chemin vise toujours le dossier de cette installation, dont Nibbler-NG continuerait d'utiliser le moteur : choisissez-le de nouveau dans Engine > Choose known engine..., et Nibbler-NG demande sa limite de nœuds. Les moteurs que vous avez installés vous-même gardent leur chemin et leurs réglages.
* **Vos choix restent les vôtres.** Un `config.json` copié garde vos valeurs, y compris celles de la barre d'évaluation et des coordonnées, qui ne sont activées par défaut que si `config.json` ne les contient pas.
* **Nibbler reste installé.** Nibbler-NG s'installe à côté et ne touche jamais à ses réglages : vous pouvez garder les deux. Pour retirer Nibbler plus tard : sous Windows, supprimez son dossier ; sous Linux, après `install.sh`, `sudo rm -r /opt/nibbler /usr/local/bin/nibbler /usr/local/share/applications/nibbler.desktop /usr/local/share/icons/hicolor/512x512/apps/nibbler.png /usr/local/share/icons/hicolor/scalable/apps/nibbler.svg` ; sous macOS, supprimez `~/Applications/Nibbler.app`.

## Utiliser Nibbler-NG

Les libellés de menus ci-dessous sont ceux des menus en anglais, qui est la langue par défaut.

### Premiers pas

1. **Choisir un moteur.** Au premier lancement, Nibbler-NG démarre l'un des moteurs qu'il fournit, ou sous macOS un moteur de Homebrew, et Engine > Choose known engine... affiche les autres (voir "Moteurs fournis"). Pour ajouter un autre moteur : Engine > Choose engine..., puis sélectionnez l'exécutable de Lc0, de Stockfish ou de tout autre moteur UCI. Nibbler-NG le mémorise dans `engines.json`. Pour Lc0, choisissez le réseau dans Engine > Weights, sauf si Lc0 en trouve déjà un de lui-même.
2. **Choisir une limite de nœuds.** Nibbler-NG la demande la première fois qu'il démarre un moteur, et, au premier lancement, pour chacun des moteurs qu'il fournit, une boîte par moteur : Unlimited donne une analyse qui dure jusqu'à ce que vous l'arrêtiez, un nombre de nœuds donne une recherche qui s'arrête d'elle-même. Vous pourrez la modifier ensuite dans Engine > Limit - normal.
3. **Analyser.** Analysis > Go (Ctrl/Cmd+G) lance l'analyse, qui vous suit quand vous parcourez la partie ; Analysis > Halt (Ctrl/Cmd+H) l'arrête. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) garde le moteur sur la position qu'il analyse.
4. **Charger une partie.** File > Open PGN... (Ctrl/Cmd+O), ou déposez un fichier PGN sur la fenêtre, ou copiez un PGN ou une FEN et utilisez File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). Les parties peuvent aussi venir directement de Lichess : voir "Lichess".

### Ce que Nibbler-NG sait faire

* **Analyse en direct.** Les meilleurs coups du moteur sont tracés sur l'échiquier sous forme de flèches, avec leurs évaluations et leurs lignes dans le panneau de droite, et un graphique suit l'évaluation tout au long de la partie.
* **Statistiques.** Display > Infobox stats affiche, pour chaque coup et dans la mesure où le moteur les fournit : les nœuds (N), la politique (P), l'évaluation statique (V), l'évaluation (Q), l'incertitude (U), la priorité de recherche (S), les coups restants (M) et gain / nulle / perte (WDL).
* **Se concentrer sur des coups choisis.** Analysis > Show focus (searchmoves) buttons vous permet de choisir un ou plusieurs coups sur lesquels le moteur se concentre (la commande UCI `searchmoves`), utile quand il néglige un coup qui vous intéresse.
* **Analyse automatique.** Analysis > Auto-evaluate line (F12) évalue la position en cours, passe à la suivante, et ainsi de suite jusqu'à la fin de la ligne ; Auto-evaluate line, backwards (Shift+F12) fait le chemin inverse. La limite de recherche utilisée se règle dans Engine > Limit - auto-eval / play.
* **Jouer.** Play > Play this colour (F9) fait jouer au moteur le camp qui a le trait dans la position en cours, et vous jouez l'autre ; Play > Start self-play (F11) laisse le moteur jouer les deux camps.
* **Parties.** Fichiers PGN, PGN ou FEN du presse-papiers, variantes, Chess960 (si le moteur le gère), et File > Write PGN to clipboard (Ctrl/Cmd+K) pour copier la partie au format PGN.
* **Tables de finales et livres.** Engine > Choose Syzygy path... (plusieurs dossiers peuvent être sélectionnés à la fois) ; Play > Use Polyglot book... et Play > Use PGN book..., avec les flèches de Display > Book frequency arrows.
* **Données en ligne.** Display > Online API : évaluations de ChessDB.cn et explorateur d'ouvertures de Lichess. Voir "Lichess" pour ce dernier.
* **Langues.** Le menu Language change la langue des menus. Les entrées ajoutées par ce fork ne sont pas traduites et restent en anglais dans toutes les langues.

### Options des moteurs

Le menu Engine couvre les réglages courants : threads, hash, MultiPV, chemin Syzygy, fichier de réseau (Lc0 WeightsFile, Stockfish EvalFile), backend et limites de nœuds. Pour un moteur classique comme Stockfish, réglez MultiPV sur 1, et réglez Threads et Hash (plus c'est grand, mieux c'est), pour obtenir la force maximale.

Toute autre option UCI se place dans `options`, dans l'entrée du moteur de `engines.json` : Nibbler-NG les envoie au moteur quand il le démarre. Lc0 lit aussi un fichier `lc0.config` placé dans le même dossier que son exécutable, qui contient des options de ligne de commande, une par ligne (`#` commence un commentaire).

### Astuces

* Un moteur perd une partie de ce qu'il a calculé quand la position change. Display > Draw PV on mouseover (Ctrl/Cmd+D) permet de survoler une ligne du panneau de droite pour la voir jouée sur l'échiquier sans changer la position analysée. Vous pouvez arrêter le moteur pendant ce temps, pour que les lignes ne changent pas sous votre curseur.
* Lc0 peut manquer de mémoire si une recherche dure trop longtemps. Fixez une limite de nœuds dans Engine > Limit - normal, par exemple 10,000,000.

## Fonctionnalités optionnelles

Chacune correspond à une simple case à cocher dans un menu, enregistrée dans `config.json` comme n'importe quel autre réglage, sauf les parties Lichess : ce sont des commandes de menu (dont un sous-menu de sept types de parties), qui ne font rien tant que vous n'en lancez pas une. La barre d'évaluation et les coordonnées sont affichées dès le premier lancement ; les autres fonctionnalités sont désactivées par défaut.

| Fonctionnalité | Où l'activer ou la désactiver | Par défaut |
| --- | --- | --- |
| Barre d'évaluation | Display > Evaluation bar | activée |
| Coordonnées | Display > Coordinates | activées |
| `[%eval]` dans le PGN enregistré, relu à l'ouverture | File > PGN saved statistics > [%eval] (restored on load) | désactivé |
| Livre d'ouverture rechargé au démarrage | Play > Reload book at startup | désactivé |
| Parties Lichess | File > Load my Lichess games, File > Load Lichess game from clipboard | commandes (la première a besoin d'un jeton d'API Lichess) |

### Barre d'évaluation

Une barre verticale, à gauche de l'échiquier, affiche l'évaluation de la position en cours : c'est la même valeur que celle du graphique, elle suit donc le moteur pendant qu'il calcule, et elle affiche aussi les évaluations lues dans un fichier PGN. La part des Blancs remplit la barre par le bas, ou par le haut quand l'échiquier est retourné. Une position qui n'a pas encore d'évaluation affiche des rayures grises. La largeur de la barre suit la taille des cases.

### Coordonnées

Les colonnes sont indiquées le long du bord inférieur et les rangées le long du bord gauche, dans le coin des cases : 16 étiquettes discrètes, colorées pour rester lisibles sur les cases claires comme sur les sombres. Elles suivent l'échiquier quand vous le retournez, et elles sont dessinées au-dessus des pièces et des surbrillances, si bien que leur aspect ne dépend pas du camp qui a le trait. Elles ne gênent jamais le déplacement d'une pièce à la souris.

### Évaluations conservées dans le PGN (`[%eval]`)

Par défaut, les évaluations calculées par Nibbler-NG sont perdues dès que vous le fermez. Avec cette option, chaque coup enregistré reçoit une commande `[%eval]` dans son commentaire, du point de vue des Blancs, en pions (`#N` ou `#-N` pour un mat forcé) :

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

Quand vous ouvrez un fichier PGN avec l'option activée, ces valeurs reviennent sur le graphique et sur la barre d'évaluation, sans lancer le moteur. Dès que le moteur analyse de nouveau une position, sa propre évaluation prend le relais. Une valeur lue dans le fichier et non retouchée depuis est réécrite à l'identique au prochain enregistrement. Les autres statistiques PGN (EV, CP, N, WDL...) fonctionnent comme avant et peuvent être combinées avec elle.

![Le graphique et la barre d'évaluation remplis à partir d'un fichier PGN, moteur arrêté](files/misc/screenshots/fork-pgn-eval.png)

*Le moteur est arrêté : le graphique et la barre proviennent tous deux des commentaires `[%eval]` du fichier.*

### Livre d'ouverture rechargé au démarrage

Nibbler-NG oublie le livre d'ouverture à chaque fermeture. Avec cette option, le dernier livre chargé avec succès, Polyglot ou PGN, est rechargé au démarrage. Les chargements de livre sont désormais inscrits dans le journal, et si le fichier a été déplacé ou supprimé, Nibbler-NG l'indique en rouge et cesse de le chercher.

![Messages du journal quand le livre est rechargé, puis quand le fichier a disparu](files/misc/screenshots/fork-book-reload.png)

### Parties Lichess

Deux entrées du menu File chargent des parties de Lichess directement dans Nibbler-NG, sans fichier PGN à télécharger au préalable. Elles sont décrites, avec tout le reste de ce qui relie Nibbler-NG à Lichess, dans le chapitre suivant.

## Lichess

Nibbler-NG utilise Lichess à quatre endroits. Les deux premiers sont les commandes de ce fork ; les deux autres viennent du Nibbler officiel, qui ne les documente pas.

| Fonction | Où | Jeton d'API Lichess | Contacte Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported | obligatoire | quand vous lancez la commande |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | inutile | quand vous lancez la commande |
| Explorateur d'ouvertures, Lichess results (masters) et (plebs) | Display > Online API | envoyé si vous en avez un ; Nibbler-NG prévient que cela ne marchera probablement pas sans | au démarrage et à chaque nouvelle position, dès que vous en avez choisi un |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | aucun en propre | aucune requête en propre : elle dessine les résultats de l'explorateur |

Elles partagent un seul réglage, le jeton d'API Lichess, décrit ci-dessous. Ce que chacune envoie à Lichess, et les messages d'erreur, sont décrits dans [TECHNICAL.fr.md](TECHNICAL.fr.md#lichess).

### Le jeton d'API Lichess

Un jeton d'API personnel indique à Lichess de quel compte provient une requête. Nibbler-NG en a besoin pour savoir de qui charger les parties, et il l'envoie aussi avec les requêtes de l'explorateur d'ouvertures.

1. **Le créer** sur Lichess, sur la page que Lichess documente pour les jetons d'API personnels : <https://lichess.org/account/oauth/token>. Aucune permission n'a besoin d'être cochée : un jeton créé sans aucune fonctionne avec Load my Lichess games.
2. **Le renseigner** dans Nibbler-NG : Display > Online API > Set Lichess API token, collez le jeton, Save. Pour le supprimer, videz la boîte et cliquez sur Save : il n'y a pas de confirmation.
3. Nibbler-NG ne teste pas le jeton quand vous l'enregistrez. La première commande qui l'utilise vous dit si Lichess le refuse.

**Gardez-le pour vous.** Le jeton est stocké en clair dans `config.json`, et la boîte où vous le saisissez l'affiche en clair : traitez-le comme un mot de passe, ne partagez ni `config.json` ni une capture d'écran de cette boîte, et révoquez le jeton sur la page Lichess ci-dessus si vous pensez qu'il a fuité. Nibbler-NG ne l'envoie qu'avec Load my Lichess games et avec les requêtes de l'explorateur d'ouvertures. Détails : [Le jeton d'API Lichess](TECHNICAL.fr.md#le-jeton-dapi-lichess).

### Load my Lichess games

File > Load my Lichess games est un sous-menu de sept types de parties, ceux des onglets de parties d'un profil Lichess : All, Rated, Wins, Losses, Draws, Bookmarked et Imported. Chacun a besoin du jeton : sans lui, Nibbler-NG vous le dit et n'envoie rien.

1. Nibbler-NG demande combien de parties charger. La boîte propose 100 : tapez n'importe quel nombre entier, 1 ou plus, puis cliquez sur Load ou appuyez sur Entrée ; toute autre saisie est refusée en rouge sous la boîte. Cancel ferme la boîte et n'envoie rien.
2. Nibbler-NG demande à Lichess à qui appartient le jeton.
3. Il demande ensuite les parties de ce compte, les plus récentes d'abord, et les présente dans une liste, chaque ligne commençant par le début de la partie, à l'heure de votre ordinateur (pour une partie importée : la date de son PGN, sinon celle de l'import). Cliquez sur une partie pour la charger. Tant que les parties ne sont pas arrivées, la barre d'état affiche "Loading games from Lichess...".

| Entrée | Ce que Nibbler-NG demande à Lichess | Ce que Nibbler-NG garde |
| --- | --- | --- |
| All | vos dernières parties | toutes |
| Rated | vos dernières parties classées | toutes |
| Wins | vos dernières victoires (un filtre que la documentation de l'API de Lichess ne liste pas) | les parties dont le résultat est une victoire pour vous |
| Losses | vos dernières défaites (même remarque) | les parties dont le résultat est une défaite pour vous |
| Draws | vos dernières parties : Lichess n'a pas de filtre pour les nulles | les nulles seulement, donc moins de parties que demandé |
| Bookmarked | les parties que vous avez mises en favori, les plus récemment ajoutées d'abord | toutes |
| Imported | toutes les parties que vous avez importées sur Lichess, les plus récemment importées d'abord : Lichess n'offre aucune limite | autant que vous en avez demandé |

Ce que vous obtenez :

* **Au plus autant de parties que demandé.** Ni Nibbler-NG ni Lichess ne fixent de limite, en dehors des parties du compte. Lichess envoie au plus 60 de vos propres parties par seconde (1 000 parties prennent environ 17 secondes), 30 parties en favori et 20 parties importées par seconde, et moins à travers un VPN ou Tor. Pour Imported, Lichess envoie toutes vos parties importées, quel que soit le nombre demandé : 1 000 d'entre elles prennent environ 50 secondes. Il en vient moins quand le compte en a moins, ou après les filtres décrits ici ; aucune donne "No data found.".
* **Cadences habituelles et Chess960 seulement.** Nibbler-NG demande les parties en ultraBullet, bullet, blitz, rapid, classical, correspondence et Chess960. Les autres variantes (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) sont écartées, y compris de vos favoris et de vos parties importées.
* **Aucune partie en cours.** Lichess interdit toute aide extérieure pendant une partie : Nibbler-NG écarte donc les parties qui se jouent encore. Une partie que vous avez importée sur Lichess sans résultat n'est pas concernée.
* **Ni pendules ni analyse de Lichess.** Nibbler-NG demande le nom de l'ouverture, mais ni les temps de pendule ni les évaluations de l'ordinateur de Lichess. Les parties ne portent donc aucun `[%eval]`, et l'option [%eval] (restored on load), dans File > PGN saved statistics, n'a rien à restaurer sur elles. Pour obtenir des évaluations, analysez la partie dans Nibbler-NG et enregistrez-la. Les parties importées arrivent telles que vous les avez importées.
* **La partie ouverte n'est pas touchée** tant que vous ne cliquez pas sur une partie de la liste, mais la liste des parties d'un fichier PGN ouvert auparavant est remplacée dès que la liste apparaît. Si Lichess n'envoie qu'une seule partie, elle est chargée immédiatement et remplace la partie ouverte, sans confirmation.

### Load Lichess game from clipboard

Copiez l'adresse d'une partie Lichess, ou son identifiant, puis lancez File > Load Lichess game from clipboard. La partie est chargée aussitôt, sans liste, à sa première position. Elle remplace la partie qui était ouverte, sans confirmation, et le moteur est arrêté.

Acceptés :

* `lichess.org/<id>` et `lichess.org/game/<id>`, avec ou sans `https://` ou `http://`, `www.`, `/white`, `/black`, un `/` final, un suffixe `?...` ou `#...`, et avec des espaces ou des retours à la ligne autour ;
* l'identifiant seul, qui compte 8 lettres ou chiffres.

À savoir :

* ce qui suit `?` ou `#` est ignoré : un numéro de demi-coup après `#` ne déplace pas la partie, qui s'ouvre toujours à sa première position ;
* dans une adresse, un identifiant de 12 caractères est coupé à ses 8 premiers ; seul, il faut exactement 8 caractères ;
* le domaine et le schéma doivent être en minuscules ; un sous-domaine (`fr.lichess.org`), un port, plusieurs adresses ou un autre texte autour de l'adresse sont refusés, avec "The clipboard does not contain the URL or the ID of a Lichess game." ;
* sept pages de Lichess ont un nom qui a la forme d'un identifiant : `analysis`, `features`, `insights`, `practice`, `streamer`, `timeline` et `training`. Seules ou dans une adresse ([`lichess.org/analysis`](https://lichess.org/analysis)), elles sont refusées comme tout autre texte. Toute autre adresse dont la première partie fait 8 lettres ou chiffres est prise pour un identifiant de partie : si Lichess n'a aucune partie de ce nom, vous obtenez "Lichess says: not found.".

Autres points :

* **Aucun jeton.** La commande ne l'envoie jamais : un jeton enregistré que Lichess refuse ne la gêne donc pas.
* **Aucune partie en cours.** Lichess interdit toute aide extérieure pendant une partie : une partie qui se joue encore est refusée, avec "This game is still being played. Nibbler does not load Lichess games in progress.". Utilisez la commande une fois la partie terminée. Une partie que vous avez importée sur Lichess sans résultat n'est pas concernée.
* **Variantes.** Une partie isolée n'est pas filtrée. Une partie Chess960 s'ouvre, et Nibbler-NG vous prévient si le moteur ne gère pas Chess960. Une partie d'une autre variante peut ne pas se charger, avec une boîte d'erreur qui nomme le coup que Nibbler-NG n'a pas pu lire.

### Explorateur d'ouvertures et flèches de fréquence

Ces fonctions viennent du Nibbler officiel. Display > Online API propose None (par défaut), ChessDB.cn evals, Lichess results (masters) et Lichess results (plebs). Le choix est enregistré dans `config.json` (`looker_api`).

* Dès qu'un explorateur Lichess est choisi, Nibbler-NG interroge explorer.lichess.org sur la position en cours au démarrage et à chaque changement de position, pour les échecs standard seulement et jusqu'au coup 25 (Display > Allow API after move 25 lève cette limite). Les réponses sont gardées pendant la session. C'est la seule fonction Lichess qui contacte Lichess sans que vous fassiez quoi que ce soit, dès qu'elle est choisie.
* Dans l'infobox, chaque coup reçoit une ligne comme `API win: 54.2% freq: 31% [12.3k]` : le score du coup (victoires plus la moitié des nulles), la fréquence à laquelle il est joué, et le nombre de parties (12.3k signifie environ 12 300).
* Display > Lichess frequency arrows (Ctrl/Cmd+E) dessine ces fréquences sous forme de flèches à la place de celles du moteur. Elle a besoin d'un des deux explorateurs Lichess : sinon la barre d'état affiche "Lichess frequency arrows only! (API not selected)". Ce réglage n'est pas enregistré, et il désactive Book frequency arrows.
* Si Lichess répond "429 Too Many Requests", Nibbler-NG affiche ce message en rouge quelques secondes et cesse de demander pendant 60 secondes. Les autres erreurs sont silencieuses : l'infobox affiche `API: ?`.
* Sans jeton, Nibbler-NG vous prévient, quand vous choisissez un explorateur, que cela ne marchera probablement pas.

## Réglages par défaut plus sûrs

Ce ne sont pas des fonctionnalités que l'on active : ils changent ce avec quoi démarre une nouvelle installation, ou un nouveau moteur. Les valeurs que vous avez déjà ne sont pas modifiées.

**Un nouveau moteur ne lance pas de recherche sans fin.** Dans le Nibbler officiel, un nouveau moteur n'a aucune limite : la première recherche ne s'arrête pas d'elle-même, et le moteur occupe le processeur jusqu'à ce que vous l'arrêtiez. Dans Nibbler-NG, un nouveau moteur démarre avec une limite de 1 nœud, de sorte qu'une recherche s'arrête aussitôt, et Nibbler-NG vous demande la limite dès que vous ajoutez le moteur (Engine > Choose engine...), et, au premier lancement, pour chacun des moteurs qu'il fournit (voir "Moteurs fournis") : cliquez sur une valeur, ou sur Unlimited pour retrouver le comportement officiel. Votre choix est enregistré aussitôt. Si vous fermez la boîte sans choisir (Échap), la limite reste à 1. Vous pouvez la modifier à tout moment dans Engine > Limit - normal. Un moteur déjà présent dans `engines.json` garde sa limite.

**L'accélération matérielle de l'interface est désactivée sur une nouvelle installation.** Le réglage `disable_hw_accel` de `config.json` vaut désormais `true` par défaut, afin que Nibbler-NG puisse être lancé et utilisé d'emblée sur de petites machines : la fenêtre est dessinée sans accélération matérielle (les moteurs ne sont pas concernés). Pour retrouver le comportement officiel, décochez Dev > Disable hardware acceleration for GUI, puis relancez Nibbler-NG. Un `config.json` qui contient déjà ce réglage garde sa valeur : seule une nouvelle installation, ou un fichier sans ce réglage, reçoit la nouvelle valeur par défaut.

## Moteurs fournis

Les archives Windows et Linux contiennent des moteurs, pour que Nibbler-NG puisse analyser dès son démarrage. Ce sont les versions officielles, inchangées, choisies parmi les moins exigeantes : n'importe quel processeur x64, sans carte graphique.

| Archive | Moteurs | Dans le dossier `engines` |
| --- | --- | --- |
| Windows | Lc0 0.32.1, version CPU (DNNL), avec le réseau 791556 ; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **Premier lancement.** Tant qu'aucun moteur n'a été choisi, Nibbler-NG démarre le premier moteur de cette liste qui peut fonctionner : Lc0 sous Windows, Stockfish sous Linux. Il demande ensuite la limite de nœuds de chaque moteur de la liste qui peut fonctionner, une boîte par moteur, en commençant par celui qu'il a démarré (voir "Réglages par défaut plus sûrs") : il vous suffit ensuite d'en choisir un dans Engine > Choose known engine..., où chacun figure avec son nom et son dossier. Un moteur reçoit son entrée dans l'`engines.json` du dossier de réglages quand sa boîte s'affiche, et chaque valeur cliquée y est écrite aussitôt. Si vous fermez une boîte sans choisir (Échap), les boîtes suivantes ne s'affichent pas, et Nibbler-NG demande ces limites la première fois que vous choisissez ces moteurs. Un moteur que vous avez choisi n'est jamais remplacé.
* **Lc0 sous Windows** a besoin du Microsoft Visual C++ Redistributable (x64). Sans lui, Nibbler-NG démarre Stockfish à la place et indique les fichiers manquants. Microsoft le propose sur sa [page de téléchargement](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), dont le lien permanent vers la dernière version x64 est <https://aka.ms/vc14/vc_redist.x64.exe> ; une fois qu'il est installé, choisissez Lc0 dans Engine > Choose known engine... Une version plus ancienne du Redistributable peut être trop ancienne pour Lc0 : si Lc0 ne démarre toujours pas, installez la plus récente depuis la même page.
* **Stockfish sous Linux** a besoin de glibc 2.35 ou plus récente (`ldd --version` affiche la vôtre).
* **Vos propres moteurs et réseaux** fonctionnent comme avant : Engine > Choose engine... et Engine > Weights. Dans Engine > Choose known engine..., un clic droit retire les réglages d'un moteur fourni avec Nibbler-NG, comme pour tout autre moteur, mais ce moteur reste dans la liste.
* **macOS.** Aucun moteur n'est fourni avec la version macOS. Si [Homebrew](https://brew.sh/) a installé Lc0 ou Stockfish (`brew install lc0 stockfish`), Nibbler-NG le démarre au premier lancement, Lc0 d'abord, et affiche les deux dans Engine > Choose known engine... : il les cherche dans `/opt/homebrew/bin` (Apple Silicon), puis dans `/usr/local/bin` (Intel). Homebrew les tient à jour, et leurs chemins ne changent pas : ils gardent donc leurs réglages. Sans eux, Nibbler-NG démarre sans moteur, comme le Nibbler officiel.
* **Plus de détails**, sur le dossier `engines`, les mises à jour, les licences et les sources, et la provenance : [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis) dans TECHNICAL.fr.md.

## Crédits

Questions, signalements de bogues et suggestions : <github@deuza.net>.

Nibbler a été créé par [rooklift](https://github.com/rooklift/nibbler) et est publié sous licence GPL-3.0, tout comme Nibbler-NG. Les ajouts de Nibbler-NG sont de DeuZa.

Les moteurs fournis avec Nibbler-NG sont l'œuvre de leurs propres projets, sous leurs propres licences (voir [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis)) : Lc0 par le projet Leela Chess Zero, Stockfish par les développeurs de Stockfish.

Les pièces viennent de Lichess ([lichess.org](https://lichess.org)). L'icône a été dessinée par ciriousjoker, à partir d'une icône d'échecs de SVG Repo.

Les captures d'écran montrent Stockfish 16 sur la partie de l'Opéra, Paul Morphy contre le duc de Brunswick et le comte Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
