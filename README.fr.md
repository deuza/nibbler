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

Nibbler-NG est un fork du Nibbler officiel, sous la même licence GPL-3.0, avec son propre nom, ses propres versions publiées et sa propre documentation, que vous êtes en train de lire. Il garde les raccourcis clavier de Nibbler et le format de ses fichiers de réglages, et ajoute :

* un **Electron à jour** : 45.6.1, alors que les versions officielles embarquent toujours Electron 9.4.4, qui n'est plus maintenu depuis mars 2021
* une **barre d'évaluation** à côté de l'échiquier
* les **coordonnées** sur l'échiquier
* des **évaluations qui survivent à l'enregistrement et à la réouverture d'un PGN** (`[%eval]`)
* le **livre d'ouverture rechargé au démarrage**
* **vos parties, vos études et vos problèmes Lichess**, chargés avec votre jeton d'API Lichess, ou une seule partie à partir de son URL ou de son identifiant
* une **recherche de nouvelle version** au démarrage
* des **menus entièrement en français**, entrées de Nibbler-NG comprises
* deux **corrections de l'export PGN**
* des **moteurs fournis** : Lc0 et Stockfish dans l'archive Windows, Stockfish dans l'archive Linux, pour que Nibbler-NG puisse analyser dès le premier lancement ; sous macOS, les Lc0 et Stockfish de Homebrew, s'ils sont installés
* un **livre d'ouverture fourni**, celui de GNU Chess, proposé au premier lancement
* deux **réglages par défaut plus sûrs** : un nouveau moteur ne lance plus de recherche sans fin, et une nouvelle installation démarre sans accélération matérielle pour l'interface
* des **versions vérifiables** : archives construites de façon reproductible, avec des sommes de contrôle signées par la clé OpenPGP du mainteneur

![Stockfish analysant la partie de l'Opéra, barre d'évaluation et coordonnées activées](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analyse la partie de l'Opéra (Morphy, Paris 1858) après 9...b5, avec la barre d'évaluation et les coordonnées activées. Le graphique a été rempli à partir des commentaires `[%eval]` du fichier PGN.*

Ce README explique comment installer et utiliser Nibbler-NG. Ses détails techniques (fichiers de réglages et copie de ceux de Nibbler, Electron, ce qui sort de votre machine, détails des commandes Lichess et leurs messages d'erreur, recherche d'une nouvelle version, PGN, moteurs et livre d'ouverture fournis, scripts d'installation, vérification d'une version, construction d'une version, lancement depuis les sources) sont dans [TECHNICAL.fr.md](TECHNICAL.fr.md).

## Installation

Les archives sont jointes à chaque version, dans la section [Releases](https://github.com/deuza/nibbler-ng/releases) de ce dépôt. Pour la version 3.2.0 :

* **Windows** : `nibbler-ng-3.2.0-windows.zip`. Extrayez-la où vous voulez et lancez `nibbler-ng.exe`.
* **Linux** : `nibbler-ng-3.2.0-linux.tar.gz`. Extrayez-la avec `tar -xzf nibbler-ng-3.2.0-linux.tar.gz` et lancez `nibbler-ng-3.2.0-linux/nibbler-ng`. Vous pouvez aussi lancer `bash files/scripts/install.sh` depuis un clone de ce dépôt : il télécharge la dernière version et l'installe dans `/opt/nibbler-ng` avec une entrée de menu (il a besoin de `sudo` ; voir [Scripts d'installation](TECHNICAL.fr.md#scripts-dinstallation)).
* **macOS** : il n'y a pas d'application prête à l'emploi, car macOS bloque une application non signée téléchargée telle quelle. `bash files/scripts/install_mac.sh`, lancé depuis un clone de ce dépôt, construit `Nibbler-NG.app` sur votre Mac à partir des sources de la version et de l'Electron officiel (voir [Scripts d'installation](TECHNICAL.fr.md#scripts-dinstallation)).

Les archives Windows et Linux contiennent aussi un dossier `engines`, à côté de l'exécutable : Lc0 et Stockfish sous Windows, Stockfish sous Linux. Sous macOS, `install_mac.sh` n'ajoute aucun moteur, mais Nibbler-NG utilise les Lc0 et Stockfish de Homebrew s'ils sont installés. Voir "Moteurs fournis".

Nibbler-NG demande un système 64 bits : Windows 10 ou plus récent, macOS 13 (Ventura) ou plus récent, ou Linux ; les archives Windows et Linux sont construites pour les processeurs x64. Voir [Un Electron à jour](TECHNICAL.fr.md#un-electron-à-jour).

## Reprendre vos réglages de Nibbler

Nibbler-NG range ses réglages dans un dossier à lui : il démarre donc sans les réglages de Nibbler. Pour garder les vôtres, copiez `config.json`, `engines.json` et le dossier `scripts` du dossier de réglages de Nibbler dans celui de Nibbler-NG, avant de lancer Nibbler-NG pour la première fois : [Reprendre les réglages de Nibbler](TECHNICAL.fr.md#reprendre-les-réglages-de-nibbler) donne les deux dossiers et les commandes pour Windows, Linux et macOS.

Nibbler reste installé : Nibbler-NG s'installe à côté et ne touche jamais à ses réglages, vous pouvez donc garder les deux.

## Utiliser Nibbler-NG

Les noms de menus ci-dessous sont ceux des menus en français. Nibbler-NG démarre en anglais : choisissez Language > Français, puis relancez-le.

### Premiers pas

1. **Choisir un moteur.** Au premier lancement, Nibbler-NG démarre l'un des moteurs qu'il fournit, ou sous macOS un moteur de Homebrew, et Moteur > Choisir moteur connu... affiche les autres (voir "Moteurs fournis"). Pour ajouter un autre moteur : Moteur > Choisir moteur..., puis sélectionnez l'exécutable de Lc0, de Stockfish ou de tout autre moteur UCI. Nibbler-NG le mémorise dans `engines.json`. Pour Lc0, choisissez le réseau dans Moteur > Poids, sauf si Lc0 en trouve déjà un de lui-même.
2. **Choisir une limite de nœuds.** Nibbler-NG la demande la première fois qu'il démarre un moteur, et, au premier lancement, pour chacun des moteurs qu'il fournit, une boîte par moteur : Unlimited donne une analyse qui dure jusqu'à ce que vous l'arrêtiez, un nombre de nœuds donne une recherche qui s'arrête d'elle-même. Vous pourrez la modifier ensuite dans Moteur > Limite - normal.
3. **Utiliser le livre d'ouverture, ou non.** Au premier lancement, après les limites de nœuds, Nibbler-NG propose le livre d'ouverture qu'il fournit (voir "Livre d'ouverture fourni"). Use this book le charge maintenant et à chaque démarrage. No book le laisse de côté, et Jouer > Utiliser la bibliothèque fournie permet de le charger plus tard.
4. **Analyser.** Analyse > Démarrer (Ctrl/Cmd+G) lance l'analyse, qui vous suit quand vous parcourez la partie. Analyse > Arrêter (Ctrl/Cmd+H) l'arrête. Analyse > Démarrer et verrouiller le moteur (Ctrl/Cmd+Shift+G) garde le moteur sur la position qu'il analyse.
5. **Charger une partie.** Fichier > Ouvrir PGN... (Ctrl/Cmd+O), ou déposez un fichier PGN sur la fenêtre, ou copiez un PGN ou une FEN et utilisez Fichier > Charger FEN / PGN du presse-papiers (Ctrl/Cmd+Shift+V). Les parties peuvent aussi venir directement de Lichess : voir "Lichess".

### Ce que Nibbler-NG sait faire

* **Analyse en direct.** Les meilleurs coups du moteur sont tracés sur l'échiquier sous forme de flèches, avec leurs évaluations et leurs lignes dans le panneau de droite, et un graphique suit l'évaluation tout au long de la partie.
* **Statistiques.** Affichage > Stats infobox affiche, pour chaque coup et dans la mesure où le moteur les fournit : les nœuds (N), la politique (P), l'évaluation statique (V), l'évaluation (Q), l'incertitude (U), la priorité de recherche (S), les coups restants (M) et gain / nulle / perte (WDL).
* **Se concentrer sur des coups choisis.** Analyse > Afficher les boutons de focus vous permet de choisir un ou plusieurs coups sur lesquels le moteur se concentre (la commande UCI `searchmoves`), utile quand il néglige un coup qui vous intéresse.
* **Analyse automatique.** Analyse > Auto-évaluer la ligne (F12) évalue la position en cours, passe à la suivante, et ainsi de suite jusqu'à la fin de la ligne ; Auto-évaluer la ligne, en arrière (Shift+F12) fait le chemin inverse. La limite de recherche utilisée se règle dans Moteur > Limite - auto-éval / jeu.
* **Jouer.** Jouer > Jouer cette couleur (F9) fait jouer au moteur le camp qui a le trait dans la position en cours, et vous jouez l'autre ; Jouer > Démarrer auto-jeu (F11) laisse le moteur jouer les deux camps.
* **Parties.** Fichiers PGN, PGN ou FEN du presse-papiers, variantes, Chess960 (si le moteur le gère), et Fichier > Copier PGN dans le presse-papiers (Ctrl/Cmd+K) pour copier la partie au format PGN.
* **Tables de finales et livres.** Moteur > Choisir chemin Syzygy... (plusieurs dossiers peuvent être sélectionnés à la fois). Jouer > Utiliser la bibliothèque fournie, Jouer > Utiliser bibliothèque Polyglot... et Jouer > Utiliser bibliothèque PGN..., avec les flèches d'Affichage > Flèches fréquence bibliothèque.
* **Données en ligne.** Affichage > API en ligne : évaluations de ChessDB.cn et explorateur d'ouvertures de Lichess. Voir "Lichess" pour ce dernier.
* **Langues.** Le menu Langue (Language en anglais) change la langue des menus, après un redémarrage de Nibbler-NG. En français, tous les menus sont traduits, y compris les entrées ajoutées par Nibbler-NG ; dans les autres langues, ces entrées restent en anglais.

### Options des moteurs

Le menu Moteur couvre les réglages courants : threads, hash, MultiPV, chemin Syzygy, fichier de réseau (Lc0 WeightsFile, Stockfish EvalFile), backend et limites de nœuds. Pour un moteur classique comme Stockfish, réglez MultiPV sur 1, et réglez Threads et Hash (plus c'est grand, mieux c'est), pour obtenir la force maximale.

Toute autre option UCI se règle dans `engines.json` : voir [Fichiers de réglages](TECHNICAL.fr.md#fichiers-de-réglages).

### Astuces

* Un moteur perd une partie de ce qu'il a calculé quand la position change. Affichage > Afficher PV au survol (Ctrl/Cmd+D) permet de survoler une ligne du panneau de droite pour la voir jouée sur l'échiquier sans changer la position analysée. Vous pouvez arrêter le moteur pendant ce temps, pour que les lignes ne changent pas sous votre curseur.
* Lc0 peut manquer de mémoire si une recherche dure trop longtemps. Fixez une limite de nœuds dans Moteur > Limite - normal, par exemple 10,000,000.

## Fonctionnalités optionnelles

Chacune est une case à cocher d'un menu, et votre choix est conservé : vous pouvez l'activer ou la désactiver à tout moment. Les entrées Lichess sont des commandes, qui ne font rien tant que vous n'en lancez pas une.

| Fonctionnalité | Où l'activer ou la désactiver | Par défaut |
| --- | --- | --- |
| Barre d'évaluation | Affichage > Barre d'évaluation | activée |
| Coordonnées | Affichage > Coordonnées | activées |
| `[%eval]` dans le PGN enregistré, relu au chargement | Fichier > Statistiques PGN sauvegardées > Évaluation | activé |
| Recherche d'une nouvelle version | Fichier > Rechercher une nouvelle version au démarrage | activée |
| Livre d'ouverture rechargé au démarrage | Jouer > Recharger la bibliothèque au démarrage | désactivé, activé si vous acceptez le livre fourni au premier lancement |
| Parties, études et problèmes Lichess | Fichier > Charger mes parties Lichess, Fichier > Charger une partie Lichess du presse-papiers | commandes (la première a besoin d'un jeton d'API Lichess) |

### Barre d'évaluation

Une barre verticale, à gauche de l'échiquier, affiche l'évaluation de la position en cours : c'est la même valeur que celle du graphique, elle suit donc le moteur pendant qu'il calcule, et elle affiche aussi les évaluations lues dans un fichier PGN. La part des Blancs remplit la barre par le bas, ou par le haut quand l'échiquier est retourné. Une position qui n'a pas encore d'évaluation affiche des rayures grises. La largeur de la barre suit la taille des cases.

### Coordonnées

Les colonnes sont indiquées le long du bord inférieur et les rangées le long du bord gauche, dans le coin des cases : 16 étiquettes discrètes, colorées pour rester lisibles sur les cases claires comme sur les sombres. Elles suivent l'échiquier quand vous le retournez, et elles sont dessinées au-dessus des pièces et des surbrillances, si bien que leur aspect ne dépend pas du camp qui a le trait. Elles ne gênent jamais le déplacement d'une pièce à la souris.

### Évaluations conservées dans le PGN (`[%eval]`)

L'entrée Fichier > Statistiques PGN sauvegardées > Évaluation, cochée par défaut, garde l'évaluation de chaque coup enregistré dans le fichier PGN, sous la forme d'une commande `[%eval]`, celle que Lichess écrit dans ses exports. Quand vous rouvrez le fichier, les évaluations reviennent sur le graphique et sur la barre d'évaluation, sans lancer le moteur ; dès que le moteur analyse de nouveau une position, sa propre évaluation prend le relais. Quand cette entrée est décochée, Nibbler-NG n'écrit aucune commande `[%eval]` et ignore celles des fichiers qu'il ouvre. Les autres entrées de ce menu, comme EV et Centipions, écrivent les statistiques du moteur sous forme de texte, que Nibbler-NG ne relit pas. Détails : [Évaluations dans le PGN](TECHNICAL.fr.md#évaluations-dans-le-pgn).

![Le graphique et la barre d'évaluation remplis à partir d'un fichier PGN, moteur arrêté](files/misc/screenshots/fork-pgn-eval.png)

*Le moteur est arrêté : le graphique et la barre proviennent tous deux des commentaires `[%eval]` du fichier.*

### Livre d'ouverture rechargé au démarrage

Nibbler-NG oublie le livre d'ouverture à chaque fermeture. Avec cette option, le dernier livre chargé avec succès, Polyglot ou PGN, est rechargé au démarrage. Si vous acceptez le livre fourni au premier lancement, cette option est activée avec lui. Les chargements de livre sont désormais inscrits dans le journal, et si le fichier a été déplacé ou supprimé, Nibbler-NG l'indique en rouge et cesse de le chercher.

![Messages du journal quand le livre est rechargé, puis quand le fichier a disparu](files/misc/screenshots/fork-book-reload.png)

### Recherche d'une nouvelle version

Au démarrage, Nibbler-NG demande à GitHub quelle est la dernière version publiée de Nibbler-NG. Si elle est plus récente que la vôtre, une boîte vous le dit et propose Open the download page, qui ouvre la page de cette version dans votre navigateur, ou Later. Rien n'est téléchargé ni installé. Sans connexion Internet, ou si GitHub ne répond pas, rien ne s'affiche. Pour ne plus faire cette requête, décochez Fichier > Rechercher une nouvelle version au démarrage. Détails : [Recherche d'une nouvelle version](TECHNICAL.fr.md#recherche-dune-nouvelle-version).

### Parties, études et problèmes Lichess

Deux entrées du menu Fichier chargent vos parties, vos études et vos problèmes Lichess, ou une seule partie, directement dans Nibbler-NG, sans fichier PGN à télécharger au préalable. Elles sont décrites, avec tout le reste de ce qui relie Nibbler-NG à Lichess, dans le chapitre suivant.

## Lichess

Nibbler-NG utilise Lichess à quatre endroits. Les deux premiers sont les commandes de Nibbler-NG ; les deux autres viennent du Nibbler officiel, qui ne les documente pas.

| Fonction | Où | Jeton d'API Lichess | Contacte Lichess |
| --- | --- | --- | --- |
| Charger mes parties Lichess | Fichier > Charger mes parties Lichess > Toutes, Évaluées, Victoires, Défaites, Nulles, Favoris, Importées, Études, Problèmes | obligatoire, avec une permission pour Études et une autre pour Problèmes | quand vous lancez la commande |
| Charger une partie Lichess du presse-papiers | Fichier > Charger une partie Lichess du presse-papiers | inutile | quand vous lancez la commande |
| Explorateur d'ouvertures, Résultats Lichess (maîtres) et (ordinaires) | Affichage > API en ligne | envoyé si vous en avez un ; Nibbler-NG prévient que cela ne marchera probablement pas sans | au démarrage et à chaque nouvelle position, dès que vous en avez choisi un |
| Flèches fréquence Lichess | Affichage > Flèches fréquence Lichess (Ctrl/Cmd+E) | aucun en propre | aucune requête en propre : elle dessine les résultats de l'explorateur |

Elles partagent un seul réglage, le jeton d'API Lichess, décrit ci-dessous. Ce que chacune envoie à Lichess, et les messages d'erreur, sont décrits dans [TECHNICAL.fr.md](TECHNICAL.fr.md#lichess).

### Le jeton d'API Lichess

Un jeton d'API personnel indique à Lichess de quel compte provient une requête. Nibbler-NG en a besoin pour savoir de qui charger les parties, les études et les problèmes, et il l'envoie aussi avec les requêtes de l'explorateur d'ouvertures.

1. **Le créer** sur Lichess. La boîte d'Affichage > API en ligne > Définir le jeton API Lichess contient un lien vers la page de Lichess qui crée un jeton, avec deux permissions déjà cochées : "Lire les études privées et les diffusions" et "Lire l'activité des problèmes". Seules Études et Problèmes en ont besoin : décochez-les si vous ne vous servez pas de ces deux entrées. Les parties et l'explorateur d'ouvertures n'ont besoin d'aucune permission.
2. **Le renseigner** dans Nibbler-NG : Affichage > API en ligne > Définir le jeton API Lichess, collez le jeton, Save. Pour le supprimer, videz la boîte et cliquez sur Save : il n'y a pas de confirmation.
3. Nibbler-NG ne teste pas le jeton quand vous l'enregistrez. La première commande qui l'utilise vous dit si Lichess le refuse.

**Ajouter une permission.** Lichess ne permet pas de modifier un jeton. Si le vôtre n'a pas la permission qu'Études ou Problèmes demande, Nibbler-NG ouvre la boîte du jeton et vous le dit : créez un nouveau jeton par le lien de la boîte, collez-le, Save, puis supprimez l'ancien sur Lichess.

**Gardez-le pour vous.** Le jeton est stocké en clair dans `config.json`, et la boîte où vous le saisissez l'affiche en clair : traitez-le comme un mot de passe, ne partagez ni `config.json` ni une capture d'écran de cette boîte, et révoquez le jeton sur <https://lichess.org/account/oauth/token> si vous pensez qu'il a fuité. Nibbler-NG ne l'envoie qu'avec Charger mes parties Lichess et avec les requêtes de l'explorateur d'ouvertures. Détails : [Le jeton d'API Lichess](TECHNICAL.fr.md#le-jeton-dapi-lichess).

### Charger mes parties Lichess

Fichier > Charger mes parties Lichess est un sous-menu de neuf entrées : les sept types de parties des onglets d'un profil Lichess (Toutes, Évaluées, Victoires, Défaites, Nulles, Favoris et Importées), puis Études et Problèmes. Chacune a besoin du jeton : sans lui, Nibbler-NG vous le dit et n'envoie rien.

1. Pour les parties et les problèmes, Nibbler-NG demande combien en charger. La boîte propose 100 : tapez n'importe quel nombre entier, 1 ou plus, puis cliquez sur Load ou appuyez sur Entrée ; toute autre saisie est refusée en rouge sous la boîte. Cancel ferme la boîte et n'envoie rien. Études ne pose pas la question : vous recevez tous les chapitres de toutes vos études.
2. Nibbler-NG demande à Lichess à qui appartient le jeton, puis les parties, les chapitres ou les problèmes de ce compte.
3. Il les présente dans une liste, chaque ligne commençant par une date, à l'heure de votre ordinateur. Cliquez sur une ligne pour la charger. Tant que la liste n'est pas arrivée, la barre d'état affiche "Loading games from Lichess..." (ou studies, ou puzzles).

Ce que vous obtenez :

* **Parties** : au plus autant que demandé, les plus récentes d'abord, sans les pendules ni l'analyse de Lichess. Seules les cadences habituelles et Chess960 sont gardées, et jamais une partie en cours, car Lichess interdit toute aide extérieure pendant une partie.
* **Études** : chaque chapitre de vos études, publiques, non listées ou privées, avec ses variantes. La liste affiche l'étude et le chapitre. Un chapitre analysé par l'ordinateur de Lichess arrive avec ses évaluations, qui vont sur le graphique avec l'option `[%eval]`.
* **Problèmes** : les derniers problèmes que vous avez joués, les plus récents d'abord. Chacun s'ouvre à la position où vous deviez jouer, avec la solution en ligne principale, et la liste affiche son identifiant, sa cote, et si vous l'avez résolu (solved) ou non (failed).
* **La partie ouverte n'est pas touchée** tant que vous ne cliquez pas sur une ligne de la liste, mais la liste d'un fichier PGN ouvert auparavant est remplacée dès que la nouvelle apparaît. Si la liste n'a qu'une ligne, elle est chargée aussitôt et remplace la partie ouverte, sans confirmation.

Ce que chaque entrée demande à Lichess, ses filtres et le débit de Lichess sont dans [Charger mes parties Lichess](TECHNICAL.fr.md#charger-mes-parties-lichess).

### Charger une partie Lichess du presse-papiers

Copiez l'adresse d'une partie Lichess, ou son identifiant de 8 lettres ou chiffres, puis lancez Fichier > Charger une partie Lichess du presse-papiers. La partie est chargée aussitôt, sans liste, à sa première position. Elle remplace la partie qui était ouverte, sans confirmation, et le moteur est arrêté. Le jeton n'est jamais envoyé, et une partie qui se joue encore est refusée. Les formes acceptées : [Charger une partie Lichess du presse-papiers](TECHNICAL.fr.md#charger-une-partie-lichess-du-presse-papiers).

### Explorateur d'ouvertures et flèches de fréquence

Ces fonctions viennent du Nibbler officiel. Affichage > API en ligne propose Aucun (par défaut), Évals ChessDB.cn, Résultats Lichess (maîtres) et Résultats Lichess (ordinaires). Avec un explorateur Lichess, chaque coup de l'infobox reçoit une ligne comme `API win: 54.2% freq: 31% [12.3k]` : le score du coup (victoires plus la moitié des nulles), la fréquence à laquelle il est joué, et le nombre de parties. Affichage > Flèches fréquence Lichess (Ctrl/Cmd+E) dessine ces fréquences sous forme de flèches à la place de celles du moteur. Détails : [Explorateur d'ouvertures](TECHNICAL.fr.md#explorateur-douvertures).

## Réglages par défaut plus sûrs

Ce ne sont pas des fonctionnalités que l'on active : ils changent ce avec quoi démarre une nouvelle installation, ou un nouveau moteur. Les valeurs que vous avez déjà ne sont pas modifiées.

**Un nouveau moteur ne lance pas de recherche sans fin.** Dans le Nibbler officiel, un nouveau moteur n'a aucune limite : la première recherche ne s'arrête pas d'elle-même, et le moteur occupe le processeur jusqu'à ce que vous l'arrêtiez. Dans Nibbler-NG, un nouveau moteur démarre avec une limite de 1 nœud, de sorte qu'une recherche s'arrête aussitôt, et Nibbler-NG vous demande la limite dès que vous ajoutez le moteur (Moteur > Choisir moteur...), et, au premier lancement, pour chacun des moteurs qu'il fournit (voir "Moteurs fournis") : cliquez sur une valeur, ou sur Unlimited pour retrouver le comportement officiel. Votre choix est enregistré aussitôt. Si vous fermez la boîte sans choisir (Échap), la limite reste à 1. Vous pouvez la modifier à tout moment dans Moteur > Limite - normal. Un moteur déjà présent dans `engines.json` garde sa limite.

**L'accélération matérielle de l'interface est désactivée sur une nouvelle installation**, afin que Nibbler-NG puisse être lancé et utilisé d'emblée sur de petites machines : la fenêtre est dessinée sans accélération matérielle (les moteurs ne sont pas concernés). Pour retrouver le comportement officiel, décochez Dev > Désactiver accélération matérielle GUI, puis relancez Nibbler-NG. Un `config.json` copié de Nibbler garde sa propre valeur.

## Moteurs fournis

Les archives Windows et Linux contiennent des moteurs, pour que Nibbler-NG puisse analyser dès son démarrage. Ce sont les versions officielles, inchangées, choisies parmi les moins exigeantes : n'importe quel processeur x64, sans carte graphique.

| Archive | Moteurs | Dans le dossier `engines` |
| --- | --- | --- |
| Windows | Lc0 0.32.1, version CPU (DNNL), avec le réseau 791556 ; Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **Premier lancement.** Tant qu'aucun moteur n'a été choisi, Nibbler-NG démarre le premier moteur de cette liste qui peut fonctionner : Lc0 sous Windows, Stockfish sous Linux. Il demande ensuite la limite de nœuds de chaque moteur de la liste qui peut fonctionner, une boîte par moteur, en commençant par celui qu'il a démarré (voir "Réglages par défaut plus sûrs") : il vous suffit ensuite d'en choisir un dans Moteur > Choisir moteur connu..., où chacun figure avec son nom et son dossier. Un moteur que vous avez choisi n'est jamais remplacé.
* **Lc0 sous Windows** a besoin du Microsoft Visual C++ Redistributable (x64). Sans lui, Nibbler-NG démarre Stockfish à la place et indique les fichiers manquants. Microsoft le propose sur sa [page de téléchargement](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), dont le lien permanent vers la dernière version x64 est <https://aka.ms/vc14/vc_redist.x64.exe> ; une fois qu'il est installé, choisissez Lc0 dans Moteur > Choisir moteur connu... Une version plus ancienne du Redistributable peut être trop ancienne pour Lc0 : si Lc0 ne démarre toujours pas, installez la plus récente depuis la même page.
* **Stockfish sous Linux** a besoin de glibc 2.35 ou plus récente (`ldd --version` affiche la vôtre).
* **Vos propres moteurs et réseaux** fonctionnent comme avant : Moteur > Choisir moteur... et Moteur > Poids. Dans Moteur > Choisir moteur connu..., un clic droit retire les réglages d'un moteur fourni avec Nibbler-NG, comme pour tout autre moteur, mais ce moteur reste dans la liste.
* **macOS.** Aucun moteur n'est fourni avec la version macOS. Si [Homebrew](https://brew.sh/) a installé Lc0 ou Stockfish (`brew install lc0 stockfish`), Nibbler-NG le démarre au premier lancement, Lc0 d'abord, et affiche les deux dans Moteur > Choisir moteur connu... Sans eux, Nibbler-NG démarre sans moteur, comme le Nibbler officiel.
* **Plus de détails**, sur le premier lancement, le dossier `engines`, les mises à jour, Homebrew, les licences et les sources, et la provenance : [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis) dans TECHNICAL.fr.md.

## Livre d'ouverture fourni

Nibbler-NG est fourni avec le livre d'ouverture de [GNU Chess](https://www.gnu.org/software/chess/), un livre Polyglot dans le domaine public. Au premier lancement, après les limites de nœuds des moteurs, une boîte vous le propose. Use this book le charge aussitôt et active Jouer > Recharger la bibliothèque au démarrage, pour qu'il revienne à chaque démarrage. No book, ou Échap, le laisse de côté.

* **À quoi il sert.** Un livre sert quand le moteur joue. Avec Jouer > Jouer cette couleur (F9) ou Jouer > Démarrer auto-jeu (F11), tant que la position est dans le livre, le moteur joue l'un de ses coups, tiré au hasard selon leurs poids dans le livre, jusqu'à Jouer > Limite profondeur bibliothèque (10 coups par défaut), puis il cherche comme d'habitude. Affichage > Flèches fréquence bibliothèque trace les coups du livre à la place de ceux du moteur. L'analyse n'utilise pas le livre.
* **Ce qu'il contient.** 149 694 positions et 180 358 coups, tirés de parties dont l'un des joueurs figure sur la liste de grands maîtres de GNU Chess. Dans la position de départ, 1. e4 et 1. d4 viennent en tête, puis 1. Cf3 et 1. c4.
* **Plus tard.** Jouer > Utiliser la bibliothèque fournie le charge à tout moment, et un second clic sur cette entrée, ou Jouer > Décharger biblio / annuler chargement, le décharge. Jouer > Recharger la bibliothèque au démarrage décide s'il revient au démarrage suivant. Un livre chargé avec Jouer > Utiliser bibliothèque Polyglot... ou Jouer > Utiliser bibliothèque PGN... prend sa place.
* **Réglages copiés de Nibbler.** La boîte ne s'affiche qu'au premier lancement, quand Nibbler-NG ne trouve pas de `config.json`. Si vous avez copié les réglages de Nibbler auparavant, utilisez Jouer > Utiliser la bibliothèque fournie.
* **Une nouvelle installation.** Nibbler-NG retient que vous utilisez le livre fourni, pas l'emplacement de son fichier : il le retrouve donc dans le dossier d'une nouvelle installation.
* **Plus de détails**, sur le fichier, sa provenance et sa vérification : [Livre d'ouverture fourni](TECHNICAL.fr.md#livre-douverture-fourni) dans TECHNICAL.fr.md.

## Crédits

Questions, signalements de bogues et suggestions : <github@deuza.net>.

Nibbler a été créé par [rooklift](https://github.com/rooklift/nibbler) et est publié sous licence GPL-3.0, tout comme Nibbler-NG. Les ajouts de Nibbler-NG sont de DeuZa.

Les moteurs fournis avec Nibbler-NG sont l'œuvre de leurs propres projets, sous leurs propres licences (voir [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis)) : Lc0 par le projet Leela Chess Zero, Stockfish par les développeurs de Stockfish.

Le livre d'ouverture fourni avec Nibbler-NG est celui de GNU Chess, constitué par Stuart Cracraft et Simon Waters, dans le domaine public (voir [Livre d'ouverture fourni](TECHNICAL.fr.md#livre-douverture-fourni)).

Les pièces viennent de Lichess ([lichess.org](https://lichess.org)). L'icône a été dessinée par ciriousjoker, à partir d'une icône d'échecs de SVG Repo.

Les captures d'écran montrent Stockfish 16 sur la partie de l'Opéra, Paul Morphy contre le duc de Brunswick et le comte Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
