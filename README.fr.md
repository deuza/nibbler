[![License: GPL v3](https://img.shields.io/badge/license-GPL_v3-blue.svg?style=plastic)](https://www.gnu.org/licenses/gpl-3.0.html)
![Hack The Planet](https://img.shields.io/badge/hack-the--planet-black?style=plastic&logo=Debian&logoColor=white)
![Built With Love](https://img.shields.io/badge/built%20with-%E2%9D%A4%20by%20DeuZa-red?style=plastic)

![GitHub release](https://img.shields.io/github/v/release/deuza/nibbler?label=release&style=plastic)
![Electron](https://img.shields.io/badge/Electron-45.6.1-47848F?style=plastic&logo=electron&logoColor=white)
[![Lichess](https://img.shields.io/badge/Lichess-API-000000?style=plastic&logo=lichess&logoColor=white)](https://lichess.org)
[![Fork of rooklift/nibbler](https://img.shields.io/badge/fork%20of-rooklift%2Fnibbler-informational?style=plastic&logo=data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEVmbWypq54cDhHSypzc3t8YHmCIfWL///8LGSEfKzM/UVxIUVZLVFmZlnuqqqrEroAmMjgAAAAiLTIaJy5KVFg5Rk311Zj36LFmeYZNWmMmMTcmMjcxNjZWZ3L+87gAVVUlMjcxPEJCSk0lMTgQHSWMh27Du5Tp2qYmKSslMjhpaVpudnWFjI+MlJiiqa0dHR0bNzcAf38iLjRecoD//cQjLjQkLjVVVVV6h5CPm6OZoKXQzKHly5IzADMkLjFdYljbkCZkAAAAQHRSTlP//yL+/hj/AWyR/2qR/wP//QD+/v7+///+/piuCP//A3P+/jT+////DEX//vz+/wgJAqz//0h0A/3/////BTH/G7C0dQAAAgVJREFUeNp1k+l24jAMhc3SdvaRJS/ZIYEQSIC20FKgdPr+bzWKk0CZOb1/kuP7xbmSbCEvihbjIAyD8SL6sCiax0jKSQBnBRO3dAFGchLClcIb+XIBHuX42gYi+iLvOmAkg2bxbEPsefFX+asBIucj5Tk0CKlj5fv74w+2GBi1+98am4Mj9VoTP9T6O+cQj3LSfGWNSUoCHdOqin3QnvaX/bsbMZJNfhTG3CKyES+/eUrHnoZVKF9EswHge17Y/B0B/dWRI3JIwKXuc4ZmA5o9WftUEKLerx2gAVbpRoqorSxPrE16U/6J6sV+HPspqSXBXCxaoKyBnAHU3lprnRKsU4RnMW5LN7VsSQje9tDbe5VYDcUUdqIZEWa/TWHMTDEQi9g7HJYV6mFFgWiHhPSa2AI4JJH2laYpcauG6Uacp1hwiIwBxMxXCrhgxiFsfwGoLUs5QDmAxUzQhgTKjBkUNUColPJTdILxuUxlTidT1gBcAOAyu0aVtihsNW0BpVtgfm51Vbf6578At7od1qXVlHJGXzcZn2U7bsxOrpWuUZ7Ybre69jfyvj0wdRG1xJRb7cQAwB/50Bw5UgOb2CSxryVlvlPGk9rJh6g5tKgGM6ca0E5ZCgH7b92xp07Yif37efT/xcHuZef8z68e56v9Ty5vuOBo0duH2319/eey3r7vFv8Cveday7Q0r+QAAAAASUVORK5CYII=)](https://github.com/rooklift/nibbler)
[![GitHub last commit](https://img.shields.io/github/last-commit/deuza/nibbler?style=plastic)](https://github.com/deuza/nibbler/commits/main)
![GitHub commit activity](https://img.shields.io/github/commit-activity/t/deuza/nibbler?style=plastic)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/deuza/nibbler?style=plastic)

# Nibbler, le fork de deuza

[English](README.md) | **Français**

Nibbler est une interface d'analyse en temps réel pour moteurs d'échecs. Il fait tourner [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) en arrière-plan et affiche en permanence ce que le moteur pense de la position en cours ; il fonctionne aussi avec des moteurs classiques comme [Stockfish](https://stockfishchess.org/). Vous pouvez charger et analyser des parties, faire examiner au moteur des coups précis, jouer contre lui, et le laisser jouer contre lui-même.

Ce dépôt est un fork maintenu de [rooklift/nibbler](https://github.com/rooklift/nibbler), publié sous la même licence GPL-3.0. Il a ses propres numéros de version, ses propres versions publiées et sa propre documentation, que vous êtes en train de lire. Il conserve les mêmes menus, les mêmes raccourcis clavier et les mêmes fichiers de réglages que le Nibbler officiel, avec en plus :

* un **Electron à jour** : 45.6.1, alors que les versions officielles embarquent toujours Electron 9.4.4, qui n'est plus maintenu depuis mars 2021 ;
* une **barre d'évaluation** à côté de l'échiquier ;
* les **coordonnées** sur l'échiquier ;
* des **évaluations qui survivent à l'enregistrement et à la réouverture d'un PGN** (`[%eval]`) ;
* le **livre d'ouverture rechargé au démarrage** ;
* des **parties chargées depuis Lichess** : vos dernières parties, toutes ou seulement les parties classées, victoires, défaites, nulles, favoris ou parties importées, autant que vous en demandez (avec votre jeton d'API Lichess), ou une seule à partir de son URL ou de son identifiant ;
* deux **corrections de l'export PGN** ;
* des **moteurs fournis** : Lc0 et Stockfish dans l'archive Windows, Stockfish dans l'archive Linux, pour que Nibbler puisse analyser dès le premier lancement ; sous macOS, les Lc0 et Stockfish de Homebrew, s'ils sont installés ;
* deux **réglages par défaut plus sûrs** : un nouveau moteur ne lance plus de recherche sans fin, et une nouvelle installation démarre sans accélération matérielle pour l'interface ;
* des **versions vérifiables** : archives construites de façon reproductible, avec des sommes de contrôle signées par la clé OpenPGP du mainteneur.

**Toutes les nouvelles fonctionnalités sont optionnelles et désactivées par défaut.** À l'installation, ce fork a l'apparence et le comportement du Nibbler officiel, à l'exception de deux réglages par défaut plus sûrs, des moteurs qu'il fournit et de deux entrées supplémentaires dans le menu File, tous décrits plus bas : vous activez depuis les menus ce qui vous intéresse, et rien d'autre ne change.

![Stockfish analysant la partie de l'Opéra, barre d'évaluation et coordonnées activées](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analyse la partie de l'Opéra (Morphy, Paris 1858) après 9...b5, avec la barre d'évaluation et les coordonnées activées. Le graphique a été rempli à partir des commentaires `[%eval]` du fichier PGN.*

## Installation

Les archives sont jointes à chaque version, dans la section [Releases](https://github.com/deuza/nibbler/releases) de ce dépôt. Pour la version 3.2.0 :

* **Windows** : `nibbler-3.2.0-windows.zip`. Extrayez-la où vous voulez et lancez `nibbler.exe`.
* **Linux** : `nibbler-3.2.0-linux.tar.gz`. Extrayez-la avec `tar -xzf nibbler-3.2.0-linux.tar.gz` et lancez `nibbler-3.2.0-linux/nibbler`. Vous pouvez aussi lancer `bash files/scripts/install.sh` depuis un clone de ce dépôt : il télécharge la dernière version et l'installe dans `/opt/nibbler` avec une entrée de menu (il a besoin de `sudo`). Le script vérifie l'archive contre la liste `SHA256SUMS` de la version, mais il ne vérifie pas la signature OpenPGP de cette liste : voir "Vérifier une version". L'entrée de menu qu'il crée lance Nibbler avec `--no-sandbox`, une option de Chromium qui désactive le bac à sable du moteur de navigateur.
* **macOS** : il n'y a pas d'application prête à l'emploi, car macOS bloque une application non signée téléchargée telle quelle. `bash files/scripts/install_mac.sh`, lancé depuis un clone de ce dépôt, construit `Nibbler.app` sur votre Mac à partir des sources de la version et de l'Electron officiel, dont il vérifie l'archive contre la liste des sommes de contrôle d'Electron.

Les archives Windows et Linux contiennent aussi un dossier `engines`, à côté de l'exécutable : Lc0 et Stockfish sous Windows, Stockfish sous Linux. Sous macOS, `install_mac.sh` n'ajoute aucun moteur, mais Nibbler utilise les Lc0 et Stockfish de Homebrew s'ils sont installés. Voir "Moteurs fournis".

Le fork utilise le même dossier de réglages que le Nibbler officiel : vos fichiers `config.json` et `engines.json` existants (moteurs, réseaux, options) sont repris tels quels. Le menu Dev vous indique où ils se trouvent (Dev > Show config.json, Dev > Show engines.json).

Pour le lancer directement depuis les sources, installez Electron 45.6.1 (par exemple `npm install -g electron@45.6.1`), puis lancez `electron .` dans `files/src`. Nibbler n'a alors pas de dossier `engines`.

## Utiliser Nibbler

Les libellés de menus ci-dessous sont ceux des menus en anglais, qui est la langue par défaut.

### Premiers pas

1. **Choisir un moteur.** Au premier lancement, Nibbler démarre l'un des moteurs qu'il fournit, ou sous macOS un moteur de Homebrew, et Engine > Choose known engine... affiche les autres (voir "Moteurs fournis"). Pour ajouter un autre moteur : Engine > Choose engine..., puis sélectionnez l'exécutable de Lc0, de Stockfish ou de tout autre moteur UCI. Nibbler le mémorise dans `engines.json`. Pour Lc0, choisissez le réseau dans Engine > Weights, sauf si Lc0 en trouve déjà un de lui-même.
2. **Choisir une limite de nœuds.** Dans ce fork, Nibbler la demande la première fois qu'il démarre un moteur, et, au premier lancement, pour chacun des moteurs qu'il fournit, une boîte par moteur : Unlimited donne une analyse qui dure jusqu'à ce que vous l'arrêtiez, un nombre de nœuds donne une recherche qui s'arrête d'elle-même. Vous pourrez la modifier ensuite dans Engine > Limit - normal.
3. **Analyser.** Analysis > Go (Ctrl/Cmd+G) lance l'analyse, qui vous suit quand vous parcourez la partie ; Analysis > Halt (Ctrl/Cmd+H) l'arrête. Analysis > Go and lock engine (Ctrl/Cmd+Shift+G) garde le moteur sur la position qu'il analyse.
4. **Charger une partie.** File > Open PGN... (Ctrl/Cmd+O), ou déposez un fichier PGN sur la fenêtre, ou copiez un PGN ou une FEN et utilisez File > Load FEN / PGN from clipboard (Ctrl/Cmd+Shift+V). Les parties peuvent aussi venir directement de Lichess : voir "Lichess".

### Ce que Nibbler sait faire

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

Toute autre option UCI se place dans `options`, dans l'entrée du moteur de `engines.json` : Nibbler les envoie au moteur quand il le démarre. Lc0 lit aussi un fichier `lc0.config` placé dans le même dossier que son exécutable, qui contient des options de ligne de commande, une par ligne (`#` commence un commentaire).

### Astuces

* Un moteur perd une partie de ce qu'il a calculé quand la position change. Display > Draw PV on mouseover (Ctrl/Cmd+D) permet de survoler une ligne du panneau de droite pour la voir jouée sur l'échiquier sans changer la position analysée. Vous pouvez arrêter le moteur pendant ce temps, pour que les lignes ne changent pas sous votre curseur.
* Lc0 peut manquer de mémoire si une recherche dure trop longtemps. Fixez une limite de nœuds dans Engine > Limit - normal, par exemple 10,000,000.

## Un Electron à jour

Nibbler est une application Electron : Electron embarque le moteur de navigateur Chromium et l'environnement Node.js qui font tourner tout le programme. Les versions officielles pour Windows et Linux sont toujours construites avec Electron 9.4.4 (voir `files/scripts/builder.py` du dépôt officiel), et le script d'installation officiel pour macOS utilise Electron 41.0.3, dont le support a pris fin le 24 août 2026.

| | Nibbler officiel (Windows, Linux) | Ce fork |
| --- | --- | --- |
| Electron | 9.4.4 | 45.6.1 |
| Chromium | 83.0.4103.122 | 156.0.8078.129 |
| Node.js | 12.14.1 | 24.23.0 |
| Support | [terminé le 3 mars 2021](https://releases.electronjs.org/release/v9.4.4) | Branche Electron 45 [maintenue jusqu'au 27 avril 2027](https://endoflife.date/electron) |

Electron 9 ne reçoit plus aucune correction, y compris de sécurité. Dans ce fork, `builder.py` construit les versions Windows et Linux avec Electron 45.6.1. Cette version a été testée avec Lc0 et Stockfish sous Windows 11, Debian Trixie et macOS sur Apple Silicon.

Electron 45 demande un système 64 bits (x64 ou arm64), macOS 13 (Ventura) ou plus récent et Windows 10 ou plus récent ([plateformes prises en charge par Electron 45](https://github.com/electron/electron/blob/v45.6.1/README.md#platform-support), [Electron et Windows 7/8/8.1](https://electronjs.org/blog/windows-7-to-8-1-deprecation-notice)). Sous Windows et Linux, les archives de ce fork sont construites pour les processeurs x64 uniquement, et Electron sur arm64 n'a pas été testé avec ce fork.

Electron est mis à jour régulièrement. Chaque mise à jour d'Electron donne une nouvelle version de ce fork et incrémente le troisième numéro de sa version (3.1.1, 3.1.2, ...) ; une version qui apporte des fonctionnalités incrémente le deuxième (3.2.0). Le premier numéro ne change que si les fichiers de configuration cessent d'être lisibles ou si la configuration minimale du système est relevée ; aucune version 4.0.0 n'est prévue.

## Fonctionnalités optionnelles

Elles sont toutes désactivées par défaut. Chacune correspond à une simple case à cocher dans un menu, enregistrée dans `config.json` comme n'importe quel autre réglage de Nibbler, sauf les parties Lichess : ce sont des commandes de menu (dont un sous-menu de sept types de parties), qui ne font rien tant que vous n'en lancez pas une.

| Fonctionnalité | Où l'activer | Clé de `config.json` |
| --- | --- | --- |
| Barre d'évaluation | Display > Evaluation bar | `eval_bar` |
| Coordonnées | Display > Coordinates | `coordinates` |
| `[%eval]` dans le PGN enregistré, relu à l'ouverture | File > PGN saved statistics > [%eval] (restored on load) | `pgn_eval_command` |
| Livre d'ouverture rechargé au démarrage | Play > Reload book at startup | `book_reload_at_startup` |
| Parties Lichess | File > Load my Lichess games, File > Load Lichess game from clipboard | aucune (la première commande utilise la clé existante `lichess_token`, et en a besoin) |

### Barre d'évaluation

Une barre verticale, à gauche de l'échiquier, affiche l'évaluation de la position en cours : c'est la même valeur que celle du graphique, elle suit donc le moteur pendant qu'il calcule, et elle affiche aussi les évaluations lues dans un fichier PGN. La part des Blancs remplit la barre par le bas, ou par le haut quand l'échiquier est retourné. Une position qui n'a pas encore d'évaluation affiche des rayures grises. La largeur de la barre suit la taille des cases.

### Coordonnées

Les colonnes sont indiquées le long du bord inférieur et les rangées le long du bord gauche, dans le coin des cases : 16 étiquettes discrètes, colorées pour rester lisibles sur les cases claires comme sur les sombres. Elles suivent l'échiquier quand vous le retournez, et elles sont dessinées au-dessus des pièces et des surbrillances, si bien que leur aspect ne dépend pas du camp qui a le trait. Elles ne gênent jamais le déplacement d'une pièce à la souris.

### Évaluations conservées dans le PGN (`[%eval]`)

Par défaut, les évaluations calculées par Nibbler sont perdues dès que vous le fermez. Avec cette option, chaque coup enregistré reçoit une commande `[%eval]` dans son commentaire, du point de vue des Blancs, en pions (`#N` ou `#-N` pour un mat forcé) :

```text
1. e4 {[%eval 0.36]} 1... e5 {[%eval 0.35]} 2. Nf3 {[%eval 0.37]} 2... d6 {[%eval 0.59]}
```

Quand vous ouvrez un fichier PGN avec l'option activée, ces valeurs reviennent sur le graphique et sur la barre d'évaluation, sans lancer le moteur. Dès que le moteur analyse de nouveau une position, sa propre évaluation prend le relais. Une valeur lue dans le fichier et non retouchée depuis est réécrite à l'identique au prochain enregistrement. Les autres statistiques PGN (EV, CP, N, WDL...) fonctionnent comme avant et peuvent être combinées avec elle.

![Le graphique et la barre d'évaluation remplis à partir d'un fichier PGN, moteur arrêté](files/misc/screenshots/fork-pgn-eval.png)

*Le moteur est arrêté : le graphique et la barre proviennent tous deux des commentaires `[%eval]` du fichier.*

### Livre d'ouverture rechargé au démarrage

Nibbler oublie le livre d'ouverture à chaque fermeture. Avec cette option, le dernier livre chargé avec succès, Polyglot ou PGN, est rechargé au démarrage. Les chargements de livre sont désormais inscrits dans le journal, et si le fichier a été déplacé ou supprimé, Nibbler l'indique en rouge et cesse de le chercher.

![Messages du journal quand le livre est rechargé, puis quand le fichier a disparu](files/misc/screenshots/fork-book-reload.png)

### Parties Lichess

Deux entrées du menu File chargent des parties de Lichess directement dans Nibbler, sans fichier PGN à télécharger au préalable. Elles sont décrites, avec tout le reste de ce qui relie Nibbler à Lichess, dans le chapitre suivant.

## Lichess

Nibbler utilise Lichess à quatre endroits. Les deux premiers sont les commandes de ce fork ; les deux autres viennent du Nibbler officiel, qui ne les documente pas.

| Fonction | Où | Jeton d'API Lichess | Contacte Lichess |
| --- | --- | --- | --- |
| Load my Lichess games | File > Load my Lichess games > All, Rated, Wins, Losses, Draws, Bookmarked, Imported | obligatoire | quand vous lancez la commande |
| Load Lichess game from clipboard | File > Load Lichess game from clipboard | inutile | quand vous lancez la commande |
| Explorateur d'ouvertures, Lichess results (masters) et (plebs) | Display > Online API | envoyé si vous en avez un ; Nibbler prévient que cela ne marchera probablement pas sans | au démarrage et à chaque nouvelle position, dès que vous en avez choisi un |
| Lichess frequency arrows | Display > Lichess frequency arrows (Ctrl/Cmd+E) | aucun en propre | aucune requête en propre : elle dessine les résultats de l'explorateur |

Elles partagent un seul réglage, le jeton d'API Lichess, décrit ci-dessous.

### Le jeton d'API Lichess

Un jeton d'API personnel indique à Lichess de quel compte provient une requête. Nibbler en a besoin pour savoir de qui charger les parties, et il l'envoie aussi avec les requêtes de l'explorateur d'ouvertures.

1. **Le créer** sur Lichess, sur la page que Lichess documente pour les jetons d'API personnels : <https://lichess.org/account/oauth/token>. Aucune permission n'a besoin d'être cochée : un jeton créé sans aucune fonctionne avec Load my Lichess games.
2. **Le renseigner** dans Nibbler : Display > Online API > Set Lichess API token, collez le jeton, Save. Pour le supprimer, videz la boîte et cliquez sur Save : il n'y a pas de confirmation.
3. Nibbler ne teste pas le jeton quand vous l'enregistrez. La première commande qui l'utilise vous dit si Lichess le refuse.

**Où il est conservé.** Le jeton est stocké en clair dans `config.json`, dans le dossier de réglages de Nibbler (Dev > Show config.json ouvre ce dossier), comme tous les autres réglages. Il n'est ni chiffré ni placé dans un trousseau du système. La boîte où vous le saisissez l'affiche en clair, deux fois (la ligne "Current:" et le champ de saisie) : ne partagez donc pas de capture d'écran de cette boîte. Le jeton n'arrive sur le disque que lorsque Nibbler se ferme normalement : un jeton que vous venez de saisir est perdu si Nibbler plante avant.

**Le protéger.** Traitez-le comme un mot de passe. Nibbler ne restreint pas les droits de `config.json` : avec l'umask habituel (022), le fichier est créé en mode 644, ce qui permet aux autres comptes d'une machine Linux ou macOS de le lire, sauf si son dossier est protégé. Si d'autres personnes utilisent la machine, faites un `chmod 600` dessus ; Nibbler réécrit le fichier sur place, donc les droits restent. Ne partagez pas `config.json`. Si vous pensez que le jeton a fuité, révoquez-le sur la page Lichess ci-dessus.

**Envoyé seulement là où il sert.** Nibbler envoie le jeton avec Load my Lichess games et avec les requêtes de l'explorateur d'ouvertures, jamais avec Load Lichess game from clipboard, qui n'en a pas besoin. Un jeton que Lichess refuse (erroné, expiré ou révoqué) fait échouer Load my Lichess games, avec "Lichess rejected the API token.". Corrigez-le dans Set Lichess API token, ou videz-le.

### Load my Lichess games

File > Load my Lichess games est un sous-menu de sept types de parties, ceux des onglets de parties d'un profil Lichess : All, Rated, Wins, Losses, Draws, Bookmarked et Imported. Chacun a besoin du jeton : sans lui, Nibbler vous le dit et n'envoie rien.

1. Nibbler demande combien de parties charger. La boîte propose 100 : tapez n'importe quel nombre entier, 1 ou plus, puis cliquez sur Load ou appuyez sur Entrée ; toute autre saisie est refusée en rouge sous la boîte. Cancel ferme la boîte et n'envoie rien.
2. Nibbler demande à Lichess à qui appartient le jeton.
3. Il demande ensuite les parties de ce compte, les plus récentes d'abord, et les présente dans une liste, chaque ligne commençant par le début de la partie, à l'heure de votre ordinateur (pour une partie importée : la date de son PGN, sinon celle de l'import). Cliquez sur une partie pour la charger. Tant que les parties ne sont pas arrivées, la barre d'état affiche "Loading games from Lichess...".

| Entrée | Ce que Nibbler demande à Lichess | Ce que Nibbler garde |
| --- | --- | --- |
| All | vos dernières parties | toutes |
| Rated | vos dernières parties classées | toutes |
| Wins | vos dernières victoires (un filtre que la documentation de l'API de Lichess ne liste pas) | les parties dont le résultat est une victoire pour vous |
| Losses | vos dernières défaites (même remarque) | les parties dont le résultat est une défaite pour vous |
| Draws | vos dernières parties : Lichess n'a pas de filtre pour les nulles | les nulles seulement, donc moins de parties que demandé |
| Bookmarked | les parties que vous avez mises en favori, les plus récemment ajoutées d'abord | toutes |
| Imported | toutes les parties que vous avez importées sur Lichess, les plus récemment importées d'abord : Lichess n'offre aucune limite | autant que vous en avez demandé |

Ce que vous obtenez :

* **Au plus autant de parties que demandé.** Ni Nibbler ni Lichess ne fixent de limite, en dehors des parties du compte. Lichess envoie au plus 60 de vos propres parties par seconde (1 000 parties prennent environ 17 secondes), 30 parties en favori et 20 parties importées par seconde, et moins à travers un VPN ou Tor. Pour Imported, Lichess envoie toutes vos parties importées, quel que soit le nombre demandé : 1 000 d'entre elles prennent environ 50 secondes. Il en vient moins quand le compte en a moins, ou après les filtres décrits ici ; aucune donne "No data found.".
* **Cadences habituelles et Chess960 seulement.** Nibbler demande les parties en ultraBullet, bullet, blitz, rapid, classical, correspondence et Chess960. Les autres variantes (Crazyhouse, Antichess, Atomic, Horde, King of the Hill, Racing Kings, Three-check) sont écartées, y compris de vos favoris et de vos parties importées.
* **Aucune partie en cours.** Lichess interdit toute aide extérieure pendant une partie : Nibbler écarte donc les parties qui se jouent encore. Une partie que vous avez importée sur Lichess sans résultat n'est pas concernée.
* **Ni pendules ni analyse de Lichess.** Nibbler demande le nom de l'ouverture, mais ni les temps de pendule ni les évaluations de l'ordinateur de Lichess. Les parties ne portent donc aucun `[%eval]`, et l'option [%eval] (restored on load), dans File > PGN saved statistics, n'a rien à restaurer sur elles. Pour obtenir des évaluations, analysez la partie dans Nibbler et enregistrez-la. Les parties importées arrivent telles que vous les avez importées.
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
* **Variantes.** Une partie isolée n'est pas filtrée. Une partie Chess960 s'ouvre, et Nibbler vous prévient si le moteur ne gère pas Chess960. Une partie d'une autre variante peut ne pas se charger, avec une boîte d'erreur qui nomme le coup que Nibbler n'a pas pu lire.

### Explorateur d'ouvertures et flèches de fréquence

Ces fonctions viennent du Nibbler officiel. Display > Online API propose None (par défaut), ChessDB.cn evals, Lichess results (masters) et Lichess results (plebs). Le choix est enregistré dans `config.json` (`looker_api`).

* Dès qu'un explorateur Lichess est choisi, Nibbler interroge explorer.lichess.org sur la position en cours au démarrage et à chaque changement de position, pour les échecs standard seulement et jusqu'au coup 25 (Display > Allow API after move 25 lève cette limite). Les réponses sont gardées pendant la session. C'est la seule fonction Lichess qui contacte Lichess sans que vous fassiez quoi que ce soit, dès qu'elle est choisie.
* Dans l'infobox, chaque coup reçoit une ligne comme `API win: 54.2% freq: 31% [12.3k]` : le score du coup (victoires plus la moitié des nulles), la fréquence à laquelle il est joué, et le nombre de parties (12.3k signifie environ 12 300).
* Display > Lichess frequency arrows (Ctrl/Cmd+E) dessine ces fréquences sous forme de flèches à la place de celles du moteur. Elle a besoin d'un des deux explorateurs Lichess : sinon la barre d'état affiche "Lichess frequency arrows only! (API not selected)". Ce réglage n'est pas enregistré, et il désactive Book frequency arrows.
* Si Lichess répond "429 Too Many Requests", Nibbler affiche ce message en rouge quelques secondes et cesse de demander pendant 60 secondes. Les autres erreurs sont silencieuses : l'infobox affiche `API: ?`.
* Sans jeton, Nibbler vous prévient, quand vous choisissez un explorateur, que cela ne marchera probablement pas.

### Ce qui sort de votre machine

| Quand | Hôte | Ce qui est envoyé |
| --- | --- | --- |
| Load my Lichess games | [`lichess.org`](https://lichess.org) | le jeton, le type et le nombre de parties que vous avez demandés, et le nom de l'ouverture ; aussi votre nom d'utilisateur et les cadences listées plus haut, sauf pour Bookmarked et Imported |
| Load Lichess game from clipboard | [`lichess.org`](https://lichess.org) | l'identifiant de 8 caractères de la partie. Jamais le jeton, et rien d'autre du presse-papiers |
| Explorateur Lichess, une fois choisi | `explorer.lichess.org` | la position (placement des pièces, trait, droits de roque et case de prise en passant, sans numéros de coup), le jeton s'il est enregistré, et le user agent `Nibbler` |
| ChessDB.cn evals, une fois choisi | `www.chessdb.cn` | les mêmes positions. Jamais le jeton |

Chaque requête porte aussi ce que porte toute requête d'un navigateur, comme votre adresse IP. L'interface n'a le droit de se connecter qu'à ces trois hôtes (politique de sécurité de contenu de la page), et le code de Nibbler n'ouvre aucune autre connexion.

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
| `No data found.` | Lichess n'a envoyé aucune partie que Nibbler puisse utiliser, ou aucune du type choisi |
| `"<move>" -- <error>` | une partie est arrivée mais l'un de ses coups est illisible, une variante que Nibbler ne sait pas jouer par exemple |

## Corrections de l'export PGN

Il s'agit de corrections de bugs et non de fonctionnalités : elles sont donc toujours actives. Elles ne modifient que le texte PGN que Nibbler enregistre ou copie dans le presse-papiers ; la liste des coups affichée à l'écran n'est pas concernée.

**Numéro des coups noirs après une variante ou un commentaire** (issue #100 du dépôt officiel). Le standard PGN (section 8.2.2.2) veut qu'un coup noir porte son numéro quand une variante ou un commentaire le sépare du coup blanc précédent. Nibbler l'omettait :

```text
Avant :  2. c3 (2. d3 a6) d5           1. e4 {EV: 55.5%} c6
Après :  2. c3 (2. d3 a6) 2... d5      1. e4 {EV: 55.5%} 1... c6
```

**Statistiques des coups que le moteur n'a jamais signalés** (issue #274 du dépôt officiel). Un moteur comme Stockfish ne signale que ses lignes MultiPV (3 par défaut) : un coup joué en dehors de ces lignes n'avait aucun commentaire dans le PGN enregistré, alors que le graphique affichait bien une valeur. Ces coups reçoivent désormais leurs statistiques (EV, CP, WDL, profondeur, selon ce qui est coché dans le menu) depuis l'analyse de la position à laquelle ils mènent, c'est-à-dire exactement ce qu'affiche le graphique. Les coups que le moteur a signalés sont écrits comme avant.

## Réglages par défaut plus sûrs

Ce ne sont pas des fonctionnalités que l'on active : ils changent ce avec quoi démarre une nouvelle installation, ou un nouveau moteur. Les valeurs que vous avez déjà ne sont pas modifiées.

**Un nouveau moteur ne lance pas de recherche sans fin.** Dans le Nibbler officiel, un nouveau moteur n'a aucune limite : la première recherche ne s'arrête pas d'elle-même, et le moteur occupe le processeur jusqu'à ce que vous l'arrêtiez. Dans ce fork, un nouveau moteur démarre avec une limite de 1 nœud, de sorte qu'une recherche s'arrête aussitôt, et Nibbler vous demande la limite dès que vous ajoutez le moteur (Engine > Choose engine...), et, au premier lancement, pour chacun des moteurs qu'il fournit (voir "Moteurs fournis") : cliquez sur une valeur, ou sur Unlimited pour retrouver le comportement officiel. Votre choix est enregistré aussitôt. Si vous fermez la boîte sans choisir (Échap), la limite reste à 1. Vous pouvez la modifier à tout moment dans Engine > Limit - normal. Un moteur déjà présent dans `engines.json` garde sa limite.

**L'accélération matérielle de l'interface est désactivée sur une nouvelle installation.** Le réglage `disable_hw_accel` de `config.json` vaut désormais `true` par défaut, afin que Nibbler puisse être lancé et utilisé d'emblée sur de petites machines : la fenêtre est dessinée sans accélération matérielle (les moteurs ne sont pas concernés). Pour retrouver le comportement officiel, décochez Dev > Disable hardware acceleration for GUI, puis relancez Nibbler. Un `config.json` qui contient déjà ce réglage garde sa valeur : seule une nouvelle installation, ou un fichier sans ce réglage, reçoit la nouvelle valeur par défaut.

## Moteurs fournis

Les archives Windows et Linux contiennent des moteurs, pour que Nibbler puisse analyser dès son démarrage. Ce sont les versions officielles, inchangées, choisies parmi les moins exigeantes : n'importe quel processeur x64, sans carte graphique.

| Archive | Moteurs | Dans le dossier `engines` |
| --- | --- | --- |
| Windows | Lc0 0.32.1, version CPU (DNNL), avec le réseau 791556 ; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **Où.** Le dossier `engines` se trouve à côté de `nibbler.exe` sous Windows, et à côté de `nibbler` sous Linux (`/opt/nibbler/engines` avec `install.sh`). Son propre `engines.json` décrit les moteurs au format de l'`engines.json` du dossier de réglages, avec des chemins relatifs au dossier `engines` et un nom (`name`), affiché dans Engine > Choose known engine...
* **Premier lancement.** Tant qu'aucun moteur n'a été choisi, Nibbler démarre le premier moteur de cette liste qui peut fonctionner : Lc0 sous Windows, Stockfish sous Linux. Il demande ensuite la limite de nœuds de chaque moteur de la liste qui peut fonctionner, une boîte par moteur, en commençant par celui qu'il a démarré (voir "Réglages par défaut plus sûrs") : il vous suffit ensuite d'en choisir un dans Engine > Choose known engine..., où chacun figure avec son nom et son dossier. Un moteur reçoit son entrée dans l'`engines.json` du dossier de réglages quand sa boîte s'affiche, et chaque valeur cliquée y est écrite aussitôt. Si vous fermez une boîte sans choisir (Échap), les boîtes suivantes ne s'affichent pas, et Nibbler demande ces limites la première fois que vous choisissez ces moteurs. Un moteur que vous avez choisi n'est jamais remplacé.
* **Lc0 sous Windows** a besoin du Microsoft Visual C++ Redistributable (x64). Sans lui, Nibbler démarre Stockfish à la place et indique les fichiers manquants. Microsoft le propose sur sa [page de téléchargement](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), dont le lien permanent vers la dernière version x64 est <https://aka.ms/vc14/vc_redist.x64.exe> ; une fois qu'il est installé, choisissez Lc0 dans Engine > Choose known engine... Une version plus ancienne du Redistributable peut être trop ancienne pour Lc0 : si Lc0 ne démarre toujours pas, installez la plus récente depuis la même page.
* **Stockfish sous Linux** a besoin de glibc 2.35 ou plus récente (`ldd --version` affiche la vôtre).
* **Vos propres moteurs et réseaux** fonctionnent comme avant : Engine > Choose engine... et Engine > Weights. Dans Engine > Choose known engine..., un clic droit retire les réglages d'un moteur fourni avec Nibbler, comme pour tout autre moteur, mais ce moteur reste dans la liste.
* **Mises à jour.** Seules les versions stables des moteurs sont fournies, jamais une version candidate ni une version de développement. Nibbler ne met jamais à jour les moteurs qu'il fournit : une nouvelle version d'un moteur arrive avec une nouvelle version de ce fork. Les dossiers ne portent pas de numéro de version : un moteur garde donc ses réglages d'une version à l'autre quand la nouvelle version est installée au même endroit, comme le fait `install.sh`.
* **macOS.** Aucun moteur n'est fourni avec la version macOS. Si [Homebrew](https://brew.sh/) a installé Lc0 ou Stockfish (`brew install lc0 stockfish`), Nibbler le démarre au premier lancement, Lc0 d'abord, et affiche les deux dans Engine > Choose known engine... : il les cherche dans `/opt/homebrew/bin` (Apple Silicon), puis dans `/usr/local/bin` (Intel). Homebrew les tient à jour, et leurs chemins ne changent pas : ils gardent donc leurs réglages. Sans eux, Nibbler démarre sans moteur, comme le Nibbler officiel.
* **Licences et sources.** Lc0 et Stockfish sont des logiciels libres sous licence GPL v3, comme Nibbler. Le dossier `stockfish` contient la licence (`Copying.txt`) et les sources complètes de Stockfish, telles que le projet Stockfish les publie. Le dossier `lc0` contient la licence de Lc0 (`COPYING`), celles des bibliothèques qui l'accompagnent (DNNL sous licence Apache 2.0, mimalloc sous licence MIT), et les sources de Lc0 0.32.1 dans `lc0/src`.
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

`gpg --verify` doit annoncer une signature valide de `root@deuza.net`, faite par la clé dont l'empreinte figure ci-dessus, et `sha256sum` doit afficher `OK` pour l'archive que vous avez téléchargée. Sous Windows, `Get-FileHash nibbler-3.2.0-windows.zip -Algorithm SHA256` dans PowerShell donne la somme à comparer avec la ligne de `SHA256SUMS`, et Gpg4win fournit `gpg`.

gpg peut ajouter un avertissement indiquant que la clé "n'est pas certifiée par une signature de confiance". Il ne concerne pas la signature, qui est valide : il signifie que rien, sur votre machine, n'atteste encore que cette clé appartient bien au mainteneur, puisque n'importe qui peut créer une clé à n'importe quel nom. C'est à cela que sert l'empreinte. Comparez celle qu'affiche gpg avec celle donnée ci-dessus, qui figure aussi dans les notes de la version. Si elles concordent et que vous avez vous-même une clé OpenPGP, vous pouvez certifier cette clé sur votre seule machine, et l'avertissement disparaît :

```bash
gpg --lsign-key F04C74F366250DE2A3091E46A91AD62A5CB89279
```

Sans clé personnelle, l'avertissement reste affiché ; une fois l'empreinte vérifiée, vous pouvez l'ignorer.

## Construire votre propre version

Vous n'êtes pas non plus obligé de croire les archives sur parole : vous pouvez les construire vous-même, à partir du tag signé, et comparer.

```bash
git clone https://github.com/deuza/nibbler.git
cd nibbler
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
tar -xzf /chemin/vers/nibbler-3.2.0-linux.tar.gz -C publiee
tar -xzf files/scripts/dist/nibbler-3.2.0-linux.tar.gz -C locale
diff -r publiee locale && echo "Contenus identiques"
```

Le script a besoin de `git`, `curl`, `sha256sum`, `python3`, `zip`, de GNU `tar` et de `gzip`, ainsi que de `find`, `sort`, `touch` (GNU coreutils, pour `touch -d @SECONDS`), `chmod`, `awk` et `sed`. Il est écrit pour un shell POSIX et a été testé sous Debian.

## Crédits

Questions, signalements de bogues et suggestions : <github@deuza.net>.

Nibbler a été créé par [rooklift](https://github.com/rooklift/nibbler) et est publié sous licence GPL-3.0, tout comme ce fork. Les ajouts de ce fork sont de DeuZa.

Les moteurs fournis avec Nibbler sont l'œuvre de leurs propres projets, sous leurs propres licences (voir "Moteurs fournis") : Lc0 par le projet Leela Chess Zero, Stockfish par les développeurs de Stockfish.

Les pièces viennent de Lichess ([lichess.org](https://lichess.org)). L'icône a été dessinée par ciriousjoker, à partir d'une icône d'échecs de SVG Repo.

Les captures d'écran montrent Stockfish 16 sur la partie de l'Opéra, Paul Morphy contre le duc de Brunswick et le comte Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
