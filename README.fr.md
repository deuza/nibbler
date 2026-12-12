[![License: GPL v3](https://img.shields.io/badge/license-GPL_v3-blue.svg?style=plastic)](https://www.gnu.org/licenses/gpl-3.0.html)
![Hack The Planet](https://img.shields.io/badge/hack-the--planet-black?style=plastic&logo=Debian&logoColor=white)
![Built With Love](https://img.shields.io/badge/built%20with-%E2%9D%A4%20by%20DeuZa-red?style=plastic)

![GitHub release](https://img.shields.io/github/v/release/deuza/nibbler-ng?label=release&style=plastic)
[![GitHub last commit](https://img.shields.io/github/last-commit/deuza/nibbler-ng?style=plastic)](https://github.com/deuza/nibbler-ng/commits/main)
![GitHub commit activity](https://img.shields.io/github/commit-activity/t/deuza/nibbler-ng?style=plastic)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/deuza/nibbler-ng?style=plastic)

![Electron](https://img.shields.io/badge/Electron-45.7.0-47848F?style=plastic&logo=electron&logoColor=white)
[![Lc0](https://img.shields.io/badge/Lc0-0.32.1-blue?style=plastic)](https://lczero.org)
[![Stockfish](https://img.shields.io/badge/Stockfish-19-blue?style=plastic)](https://stockfishchess.org)
[![Lichess](https://img.shields.io/badge/Lichess-API-000000?style=plastic&logo=lichess&logoColor=white)](https://lichess.org)
![shellcheck](https://img.shields.io/badge/shellcheck-clean-brightgreen?style=plastic)

# Nibbler-NG

[English](README.md) | **Français**

Nibbler-NG est une interface d'analyse en temps réel pour moteurs d'échecs : un moteur tourne en arrière-plan, et Nibbler-NG affiche en permanence ce qu'il pense de la position en cours. Il est prêt dès le premier lancement. Ses moteurs sont fournis : [Leela Chess Zero](https://github.com/LeelaChessZero/lc0) (Lc0) et [Stockfish](https://stockfishchess.org/) sous Windows, Stockfish sous Linux, et sous macOS il utilise ceux de Homebrew. Un livre d'ouverture est fourni aussi, et ses réglages ménagent un ordinateur modeste. Vous pouvez ajouter tout autre moteur UCI, comme Rodent IV, Texel ou Berserk (voir "À télécharger vous-même"). Vous pouvez charger et analyser des parties, faire examiner au moteur des coups précis, jouer contre lui à la force de votre choix, et le laisser jouer contre lui-même.

![Stockfish analysant la partie de l'Opéra, barre d'évaluation et coordonnées activées](files/misc/screenshots/fork-analysis.png)

*Stockfish 16 analyse la partie de l'Opéra (Morphy, Paris 1858) après 9...b5, avec la barre d'évaluation et les coordonnées activées. Le graphique a été rempli à partir des commentaires `[%eval]` du fichier PGN.*

Ce README explique comment installer et utiliser Nibbler-NG. Ses détails techniques (fichiers de réglages, Electron, ce qui sort de votre machine, jeton d'API Lichess, détails des commandes Lichess et leurs messages d'erreur, recherche d'une nouvelle version, PGN, partie contre un moteur, moteurs, livre d'ouverture et réseaux Maia fournis, scripts d'installation, vérification d'une version, construction d'une version, lancement depuis les sources, essai d'une modification) sont dans [TECHNICAL.fr.md](TECHNICAL.fr.md).

## Sommaire

* [Installation](#installation)
  * [Votre jeton d'API Lichess (facultatif)](#votre-jeton-dapi-lichess-facultatif)
* [Utiliser Nibbler-NG](#utiliser-nibbler-ng)
  * [Premiers pas](#premiers-pas)
  * [Ce que Nibbler-NG sait faire](#ce-que-nibbler-ng-sait-faire)
  * [Jouer contre un moteur](#jouer-contre-un-moteur)
  * [Options des moteurs](#options-des-moteurs)
  * [Astuces](#astuces)
* [À télécharger vous-même](#à-télécharger-vous-même)
  * [D'autres moteurs](#dautres-moteurs)
  * [Réseaux et versions de Lc0](#réseaux-et-versions-de-lc0)
  * [Tables de finales Syzygy](#tables-de-finales-syzygy)
  * [D'autres livres d'ouverture](#dautres-livres-douverture)
* [Fonctionnalités optionnelles](#fonctionnalités-optionnelles)
  * [Barre d'évaluation](#barre-dévaluation)
  * [Coordonnées](#coordonnées)
  * [Évaluations conservées dans le PGN (`[%eval]`)](#évaluations-conservées-dans-le-pgn-eval)
  * [Livre d'ouverture rechargé au démarrage](#livre-douverture-rechargé-au-démarrage)
  * [Recherche d'une nouvelle version](#recherche-dune-nouvelle-version)
* [Lichess](#lichess)
  * [Charger mes parties Lichess](#charger-mes-parties-lichess)
  * [Charger une partie Lichess du presse-papiers](#charger-une-partie-lichess-du-presse-papiers)
  * [Charger le problème du jour Lichess](#charger-le-problème-du-jour-lichess)
  * [Explorateur d'ouvertures et flèches de fréquence](#explorateur-douvertures-et-flèches-de-fréquence)
* [Réglages par défaut plus sûrs](#réglages-par-défaut-plus-sûrs)
* [Moteurs fournis](#moteurs-fournis)
* [Livre d'ouverture fourni](#livre-douverture-fourni)
* [Réseaux Maia fournis](#réseaux-maia-fournis)
* [Crédits](#crédits)

## Installation

Les archives sont jointes à chaque version, dans la section [Releases](https://github.com/deuza/nibbler-ng/releases) de ce dépôt. Pour la version 4.1.0 :

* **Windows** : `nibbler-ng-4.1.0-windows.zip`. Extrayez-la où vous voulez et lancez `nibbler-ng.exe`.
* **Linux** : `nibbler-ng-4.1.0-linux.tar.gz`. Extrayez-la avec `tar -xzf nibbler-ng-4.1.0-linux.tar.gz` et lancez `nibbler-ng-4.1.0-linux/nibbler-ng`. Vous pouvez aussi lancer `bash files/scripts/install.sh` depuis un clone de ce dépôt : il télécharge la dernière version et l'installe avec une entrée de menu, au choix pour tous les utilisateurs de l'ordinateur (dans `/opt/nibbler-ng`, avec `sudo`) ou pour vous seulement (dans `~/.local/share/nibbler-ng`). Lancez-le, ainsi que Nibbler-NG, depuis votre compte, pas en root (voir [Scripts d'installation](TECHNICAL.fr.md#scripts-dinstallation)).
* **macOS** : il n'y a pas d'application prête à l'emploi, car macOS bloque une application non signée téléchargée telle quelle. `bash files/scripts/install_mac.sh`, lancé depuis un clone de ce dépôt, construit `Nibbler-NG.app` sur votre Mac à partir des sources de la version et de l'Electron officiel, puis le range, avec un lien vers ce dépôt, au choix dans `/Applications/Nibbler-NG` pour tous les utilisateurs du Mac, avec `sudo`, ou dans `~/Applications/Nibbler-NG` pour vous seulement (voir [Scripts d'installation](TECHNICAL.fr.md#scripts-dinstallation)).

Les archives Windows et Linux contiennent aussi un dossier `engines`, à côté de l'exécutable : Lc0 et Stockfish sous Windows, Stockfish sous Linux. Sous macOS, `install_mac.sh` n'ajoute aucun moteur, mais Nibbler-NG utilise les Lc0 et Stockfish de Homebrew s'ils sont installés. Voir "Moteurs fournis".

Nibbler-NG est construit sur Electron 45.7.0, une version toujours maintenue, et demande un système 64 bits : Windows 10 ou plus récent, macOS 13 (Ventura) ou plus récent, ou Linux. Les archives Windows et Linux sont construites pour les processeurs x64. Voir [Un Electron à jour](TECHNICAL.fr.md#un-electron-à-jour).

Chaque version est accompagnée de la liste des sommes de contrôle de ses archives, signée par la clé OpenPGP du mainteneur ([Vérifier une version](TECHNICAL.fr.md#vérifier-une-version)), et ses archives peuvent être reconstruites à l'identique depuis les sources ([Construire votre propre version](TECHNICAL.fr.md#construire-votre-propre-version)).

### Votre jeton d'API Lichess (facultatif)

Charger mes parties Lichess a besoin d'un jeton d'API personnel de Lichess, et l'explorateur d'ouvertures de Lichess ne fonctionnera probablement pas sans (voir "Lichess"). Si vous ne vous en servez pas, passez cette étape. Sinon, créez-le sur Lichess avec l'un de ces deux liens :

* [Jeton sans permission](https://lichess.org/account/oauth/token/create?description=Nibbler-NG), pour vos parties et l'explorateur d'ouvertures
* [Jeton avec les deux permissions déjà cochées](https://lichess.org/account/oauth/token/create?description=Nibbler-NG&scopes[]=study:read&scopes[]=puzzle:read), pour Études et Problèmes en plus

Copiez-le, collez-le dans Affichage > API en ligne > Définir le jeton API Lichess, puis cliquez sur Save. Gardez-le aussi secret qu'un mot de passe. Tous les détails : [Le jeton d'API Lichess](TECHNICAL.fr.md#le-jeton-dapi-lichess).

## Utiliser Nibbler-NG

Les noms de menus ci-dessous sont ceux des menus en français. Nibbler-NG démarre en anglais : l'étape 3 des premiers pas le passe en français.

### Premiers pas

1. **Régler les limites de nœuds.** Au premier lancement, Nibbler-NG démarre l'un des moteurs qu'il fournit, ou sous macOS un moteur de Homebrew, puis demande la limite de nœuds de chacun d'eux, une boîte par moteur (voir "Moteurs fournis"). Unlimited donne une analyse qui dure jusqu'à ce que vous l'arrêtiez, un nombre de nœuds donne une recherche qui s'arrête d'elle-même. Vous pourrez la modifier ensuite dans Moteur > Limite - normal.
2. **Utiliser le livre d'ouverture, ou non.** Après les limites de nœuds, Nibbler-NG propose le livre d'ouverture qu'il fournit (voir "Livre d'ouverture fourni"). Use this book le charge maintenant et à chaque démarrage. No book le laisse de côté, et Jouer > Utiliser la bibliothèque fournie permet de le charger plus tard.
3. **Choisir la langue.** Les menus sont d'abord en anglais. Le menu Language propose 18 langues : choisissez Français, puis relancez Nibbler-NG, comme il vous le demande.
4. **Charger une partie.** Fichier > Ouvrir PGN... (Ctrl/Cmd+O), ou déposez un fichier PGN sur la fenêtre, ou copiez un PGN ou une FEN et utilisez Fichier > Charger FEN / PGN du presse-papiers (Ctrl/Cmd+Shift+V). Un fichier de plusieurs parties s'ouvre sous forme de liste : cliquez sur une partie pour la charger, et Arbre > Afficher la liste des parties PGN (Ctrl/Cmd+P) affiche de nouveau la liste. Les parties peuvent aussi venir directement de Lichess : voir "Lichess".
5. **Analyser.** Analyse > Démarrer (Ctrl/Cmd+G) lance l'analyse, qui vous suit quand vous parcourez la partie. Analyse > Arrêter (Ctrl/Cmd+H) l'arrête. Analyse > Démarrer et verrouiller le moteur (Ctrl/Cmd+Shift+G) garde le moteur sur la position qu'il analyse, et Analyse > Retour à la position verrouillée vous y ramène.
6. **Parcourir la partie.** Les flèches gauche et droite du clavier reculent et avancent, haut et bas passent à la variante précédente ou suivante, Origine et Fin (Home et End) vont au début de la partie et à la fin de la ligne. Un clic sur un coup de la liste des coups vous y emmène. Pour jouer un coup, faites glisser la pièce, ou cliquez sur elle puis sur la case d'arrivée : un coup qui diffère de la partie ouvre une variante.
7. **Jouer contre le moteur.** Jouer > Jouer contre un moteur... lance une nouvelle partie contre lui : vous choisissez sa force et votre couleur (voir "Jouer contre un moteur"). Depuis n'importe quelle position, Jouer > Jouer cette couleur (F9) fait jouer au moteur le camp qui a le trait, et vous jouez l'autre. Jouer > Démarrer auto-jeu (F11) le laisse jouer les deux camps. Jouer > Arrêter arrête le moteur. Il joue chaque coup quand il atteint la limite de Moteur > Limite - auto-éval / jeu, sauf dans une partie à la force que vous avez choisie.
8. **Enregistrer.** Fichier > Sauvegarder cette partie... (Ctrl/Cmd+S) écrit la partie, avec ses variantes, dans un fichier PGN. La première fois, Nibbler-NG affiche un avertissement à la place : il n'enregistre que la partie en cours, et un fichier existant que vous choisissez est remplacé, avec toutes ses parties. Une fois l'avertissement lu, Dev > Activer sauvegarde permanente autorise l'enregistrement. Fichier > Copier PGN dans le presse-papiers (Ctrl/Cmd+K) copie la partie.

### Ce que Nibbler-NG sait faire

* **Analyse en direct.** Les meilleurs coups du moteur sont tracés sur l'échiquier sous forme de flèches, avec leurs évaluations et leurs lignes dans le panneau de droite, l'infobox. La barre d'évaluation, à côté de l'échiquier, et un graphique suivent l'évaluation tout au long de la partie. Analyse > Oublier toutes les analyses (Ctrl/Cmd+.) efface tout ce que le moteur a calculé.
* **Statistiques.** Affichage > Stats infobox affiche, pour chaque coup et dans la mesure où le moteur les fournit : les centipions (Ctrl/Cmd+T), les nœuds (N), la profondeur, la politique (P), l'évaluation statique (V), l'évaluation (Q), l'incertitude (U), la priorité de recherche (S), les coups restants (M) et gain / nulle / perte (WDL). Analyse > PDV taux de victoire, Analyse > PDV centipions et Analyse > PDV gain / nulle / perte choisissent le camp du point de vue duquel elles sont données. Analyse > Copier infobox dans le presse-papiers copie le panneau.
* **Se concentrer sur des coups choisis.** Analyse > Afficher les boutons de focus vous permet de choisir un ou plusieurs coups sur lesquels le moteur se concentre (la commande UCI `searchmoves`), utile quand il néglige un coup qui vous intéresse. Analyse > Inverser le focus (Ctrl/Cmd+I) échange les coups choisis et les autres, et Analyse > Effacer le focus oublie le choix.
* **Analyse automatique.** Analyse > Auto-évaluer la ligne (F12) évalue la position en cours, passe à la suivante, et ainsi de suite jusqu'à la fin de la ligne. Analyse > Auto-évaluer la ligne, en arrière (Shift+F12) fait le chemin inverse. Chaque position reçoit la limite de Moteur > Limite - auto-éval / jeu.
* **Les choix du moteur.** Arbre > Jouer le choix du moteur joue son premier à son quatrième choix (F1 à F4). Analyse > Clics PV règle ce que fait un clic sur une ligne de l'infobox : rien, aller à sa position, ou l'ajouter à la partie comme variante.
* **Parties et variantes.** Fichiers PGN, PGN ou FEN du presse-papiers, variantes de toute profondeur, et Chess960 (Fichier > Nouvelle partie 960, si le moteur le gère). Le menu Arbre revient à la ligne principale (Ctrl/Cmd+R), promeut une variante en ligne principale (Ctrl/Cmd+L) ou d'un niveau (Ctrl/Cmd+Up), et supprime le coup en cours avec sa suite (Ctrl/Cmd+Backspace) ou les autres lignes. La liste d'un fichier de plusieurs parties les présente par pages de 100. Une partie enregistrée garde les évaluations du moteur (`[%eval]`), qui reviennent sur le graphique et sur la barre d'évaluation quand vous la rouvrez.
* **Jouer.** Jouer > Jouer contre un moteur... lance une nouvelle partie contre le moteur, à la force de votre choix : un Elo pour Stockfish et les autres moteurs qui ont ce réglage, un niveau Maia pour Lc0 (voir "Jouer contre un moteur"). Jouer > Jouer cette couleur (F9) et Jouer > Démarrer auto-jeu (F11) partent de n'importe quelle position. Avec Lc0, Jouer > Température et Jouer > Décroissance temp. coups rendent ses coups moins prévisibles, au prix d'une partie de leur qualité, sans changer l'analyse.
* **Moteurs.** Lc0 et Stockfish sont fournis avec Nibbler-NG (voir "Moteurs fournis"), et tout moteur UCI fonctionne : Moteur > Choisir moteur..., puis son exécutable. Nibbler-NG demande la limite de nœuds de chaque nouveau moteur (voir "Réglages par défaut plus sûrs"). Moteur > Choisir moteur connu... passe de l'un à l'autre de ceux que vous avez utilisés, chacun avec ses propres réglages (voir "Options des moteurs"). Pour Lc0, choisissez son réseau dans Moteur > Poids, sauf si Lc0 en trouve déjà un de lui-même. Moteur > Scripts personnalisés envoie au moteur des commandes à vous, et Moteur > Redémarrer moteur le redémarre.
* **Tables de finales et livres.** Moteur > Choisir chemin Syzygy... (plusieurs dossiers peuvent être sélectionnés à la fois). Le livre d'ouverture de GNU Chess est fourni avec Nibbler-NG (voir "Livre d'ouverture fourni"), et Jouer > Utiliser bibliothèque Polyglot... et Jouer > Utiliser bibliothèque PGN... en chargent d'autres, jusqu'à Jouer > Limite profondeur bibliothèque, avec les flèches d'Affichage > Flèches fréquence bibliothèque. Jouer > Recharger la bibliothèque au démarrage recharge le dernier livre à chaque démarrage.
* **Affichage.** Affichage > Retourner l'échiquier (Ctrl/Cmd+F), les coordonnées de l'échiquier (Affichage > Coordonnées), le type des flèches (Affichage > Type de flèche, F5 à F8) et les coups qui en reçoivent une (Affichage > Filtre flèches (Lc0) et Affichage > Filtre flèches (autres)), les seules flèches de la pièce sur laquelle vous cliquez (Affichage > Surbrillance pièce-clic), le coup réellement joué (Affichage > Toujours montrer le coup joué (si connu)), vos propres pièces (Affichage > Pièces > Choisir dossier pièces... : fichiers SVG ou PNG nommés comme `Q.png` pour une dame blanche et `_Q.png` pour une dame noire) et votre propre arrière-plan (Affichage > Arrière-plan > Choisir image d'arrière-plan...).
* **Tailles.** Le menu Tailles règle l'échiquier (de 416 à 1280 pixels), les polices de l'infobox et de la liste des coups, les flèches et le graphique (0 le masque). Des valeurs plus fines se règlent dans `config.json` (voir [Fichiers de réglages](TECHNICAL.fr.md#fichiers-de-réglages)).
* **Lichess et données en ligne.** Fichier > Charger mes parties Lichess charge vos parties, vos études et vos problèmes Lichess, Fichier > Charger une partie Lichess du presse-papiers une seule partie à partir de son adresse, et Fichier > Charger le problème du jour Lichess le problème du jour de Lichess, avec la partie dont il est tiré : Nibbler-NG juge vos coups comme Lichess, sans moteur jusqu'à la fin, et Fichier > Afficher la solution du problème donne la solution (voir "Lichess"). Affichage > API en ligne ajoute à chaque coup de l'infobox une ligne tirée d'une base en ligne : l'évaluation de ChessDB.cn, comme `API: +0.35`, ou les résultats de l'explorateur d'ouvertures de Lichess, pour les parties des maîtres ou de tous ses joueurs. Les coups que le moteur n'a pas encore examinés sont classés selon ces données. Les recherches s'arrêtent après le coup 25, sauf si Affichage > Autoriser API après coup 25 est coché.
* **Langues.** Le menu Langue (Language en anglais) propose 18 langues. En français, tous les menus sont traduits. Dans les autres langues, les entrées qui ne sont pas encore traduites restent en anglais. Les messages et les boîtes sont en anglais dans toutes les langues.
* **Mises à jour.** Au démarrage, Nibbler-NG demande à GitHub si une nouvelle version est sortie, et propose alors d'ouvrir sa page (voir "Recherche d'une nouvelle version"). Il ne télécharge et n'installe jamais rien de lui-même.
* **Réglages.** Vos choix sont conservés d'un démarrage à l'autre. Dev > Afficher config.json et Dev > Afficher engines.json ouvrent le dossier où ils sont enregistrés, décrit dans [Fichiers de réglages](TECHNICAL.fr.md#fichiers-de-réglages).
* **Journaux.** Dev > Afficher journal erreurs affiche les messages du moteur et de Nibbler-NG. Dev > Journalisation > Utiliser fichier journal... écrit les échanges avec le moteur dans un fichier.

### Jouer contre un moteur

Jouer > Jouer contre un moteur... ouvre une boîte qui demande trois choses, puis lance une nouvelle partie :

1. **Quel moteur.** La boîte nomme le moteur en service. En dessous viennent les autres moteurs que Nibbler-NG connaît, ceux de Moteur > Choisir moteur connu... : cliquez sur l'un d'eux pour jouer contre lui à la place, et la boîte revient quand ce moteur est prêt.
2. **Quelle force.** Avec un moteur qui a un réglage d'Elo, comme Stockfish, tapez un Elo : la boîte donne le plus bas et le plus haut que ce moteur accepte, 1320 et 3190 pour Stockfish 19. Avec Lc0, qui n'a pas ce réglage, cliquez sur l'un des neuf niveaux Maia, de 1100 à 1900, ou sur full strength, la pleine force (voir "Réseaux Maia fournis"). Tout autre moteur joue à pleine force, et la boîte le dit.
3. **Votre couleur.** Cliquez sur White (les Blancs), Black (les Noirs) ou Random (au hasard) : la partie commence aussitôt, sur un nouvel échiquier tourné de votre côté. Cancel, ou la touche Échap, ferme la boîte sans lancer de partie.

À savoir :

* **Pendant la partie.** La barre d'état affiche en bleu la force du moteur, par exemple `Elo 1500` ou `Maia 1100`. À un Elo choisi, le moteur dispose d'une seconde par coup, quelles que soient ses limites, et un niveau Maia répond aussitôt. Si un livre d'ouverture est chargé, le moteur joue d'abord les coups du livre (voir "Livre d'ouverture fourni").
* **Seulement pour la partie.** La force n'est jamais enregistrée dans les réglages du moteur. Avant toute autre recherche du moteur, comme Analyse > Démarrer ou Jouer > Démarrer auto-jeu, Nibbler-NG lui rend sa pleine force : une analyse ne vient jamais d'un moteur affaibli.
* **Reprendre un coup.** Les flèches du clavier fonctionnent comme d'habitude, et le moteur cesse de jouer quand vous parcourez la partie. Jouer > Jouer cette couleur (F9) le fait rejouer, pour le camp qui a le trait, à la force de la partie. Cette force dure jusqu'à ce qu'une autre partie soit ouverte ou lancée.
* **Un Elo est un repère approximatif.** Chaque moteur a sa propre échelle : le même nombre ne donne pas la même force à deux moteurs, et ce n'est pas un classement parmi des joueurs humains. Essayez, et gardez pour chaque moteur le nombre qui vous convient.
* **D'autres moteurs.** Tout moteur qui a les deux réglages habituels pour cela, `UCI_LimitStrength` et `UCI_Elo`, reçoit le champ Elo avec ses propres bornes. [Arasan](https://www.arasanchess.org/), logiciel libre prêt à l'emploi pour Windows et Linux, accepte de 1000 à 3450. Pour ajouter un moteur, voir "D'autres moteurs".
* **Pour aller plus loin.** Nibbler-NG fait simple : ni profil de joueur, ni pendule, ni classement. Pour un programme complet de jeu et d'entraînement, avec de nombreux moteurs de tous niveaux, voyez [Lucas Chess](https://lucaschess.pythonanywhere.com/).
* **Plus de détails**, sur ce que le moteur reçoit et quand, le temps par coup et les limites : [Jouer contre un moteur](TECHNICAL.fr.md#jouer-contre-un-moteur) dans TECHNICAL.fr.md.

### Options des moteurs

Le menu Moteur couvre les réglages courants : threads, hash, MultiPV, chemin Syzygy, fichier de réseau (Lc0 WeightsFile, Stockfish EvalFile), backend et autres options de Lc0, comme Contempt et Score Type, et les limites. Moteur > Limite - normal est celle de l'analyse (Ctrl/Cmd+U pour illimitée), Moteur > Limite - auto-éval / jeu celle de l'analyse automatique et du jeu, en nœuds ou, avec Moteur > Limiter par temps au lieu des nœuds, en millisecondes. Une partie à la force que vous avez choisie a sa propre limite (voir "Jouer contre un moteur"). Pour un moteur classique comme Stockfish, réglez MultiPV sur 1, et réglez Threads et Hash (plus c'est grand, mieux c'est), pour obtenir la force maximale. Avec une carte graphique, 2 threads suffisent en général à Lc0, et davantage peut l'affaiblir.

Toute autre option UCI se règle dans `engines.json` : voir [Fichiers de réglages](TECHNICAL.fr.md#fichiers-de-réglages).

### Astuces

* Un moteur perd une partie de ce qu'il a calculé quand la position change. Affichage > Afficher PV au survol (Ctrl/Cmd+D) permet de survoler une ligne du panneau de droite pour la voir jouée sur l'échiquier sans changer la position analysée. Vous pouvez arrêter le moteur pendant ce temps, pour que les lignes ne changent pas sous votre curseur.
* Lc0 peut manquer de mémoire si une recherche dure trop longtemps. Fixez une limite de nœuds dans Moteur > Limite - normal, par exemple 10 000 000.

## À télécharger vous-même

Nibbler-NG est fourni avec ce qu'il lui faut pour analyser et pour jouer. Ce qui suit fonctionne aussi avec lui, mais se télécharge à part.

### D'autres moteurs

Tout moteur UCI fonctionne : Moteur > Choisir moteur..., puis son exécutable. Quelques moteurs libres, sous licence GPL v3 :

* [Rodent IV](https://chessengeria.eu/post/final-rodent-review), dans sa version finale, pour Windows, Linux et macOS : ses personnalités jouent dans le style de joueurs célèbres (Tal, Morphy, Petrosian...)
* [Texel](https://github.com/peterosterlund2/texel), prêt à l'emploi pour Windows et Linux
* [Berserk](https://github.com/jhonnold/berserk), l'un des plus forts, prêt à l'emploi pour Windows

Pour en trouver d'autres, la liste [CCRL](https://www.computerchess.org.uk/ccrl/4040/) classe les moteurs qu'elle a testés.

### Réseaux et versions de Lc0

Le Lc0 fourni tourne sur le processeur. Le projet liste ses [meilleurs réseaux](https://lczero.org/play/networks/bestnets/) par taille : choisissez le plus grand que votre matériel supporte, sachant que seuls les moyens et les petits conviennent à un processeur, puis Moteur > Poids > Fichier poids Lc0... Avec une carte graphique, les [versions publiées de Lc0](https://github.com/LeelaChessZero/lc0/releases) proposent des versions Windows qui s'en servent : `gpu-nvidia-cuda` pour les cartes NVIDIA, et `onnx-dml` pour toute carte qui gère DirectX 12.

### Tables de finales Syzygy

[get-tablebases](https://github.com/deuza/get-tablebases), du mainteneur de Nibbler-NG, les télécharge depuis le miroir de Lichess, vérifie leur MD5 et reprend un téléchargement interrompu, avec un script pour PowerShell et un pour sh. Elles occupent 938 Mio jusqu'à 5 pièces, 150 Gio jusqu'à 6 pièces, et 16,87 Tio jusqu'à 7 pièces. Choisissez ensuite leur dossier dans Moteur > Choisir chemin Syzygy...

### D'autres livres d'ouverture

Jouer > Utiliser bibliothèque Polyglot... charge tout livre au format Polyglot (`.bin`), comme les livres gratuits de la page [Polyglot opening books](https://rebel13.nl/download/polyglot.html) du site du moteur ProDeo, qui propose aussi POLY, un outil pour en construire. Jouer > Utiliser bibliothèque PGN... construit un livre à partir d'un fichier PGN d'au plus 20 Mo environ (Dev > Hacks et bidouilles > Accepter toute taille fichier lève la limite). Pour une collection plus grande, comme un mois de la [Lichess Elite Database](https://database.nikonoel.fr/), des parties des plus forts joueurs de Lichess, construisez un livre Polyglot avec `polyglot`, empaqueté par Debian et Ubuntu : `polyglot make-book -pgn parties.pgn -bin livre.bin -max-ply 20`.

## Fonctionnalités optionnelles

Chacune est une case à cocher d'un menu, et votre choix est conservé : vous pouvez l'activer ou la désactiver à tout moment.

| Fonctionnalité | Où l'activer ou la désactiver | Par défaut |
| --- | --- | --- |
| Barre d'évaluation | Affichage > Barre d'évaluation | activée |
| Coordonnées | Affichage > Coordonnées | activées |
| `[%eval]` dans le PGN enregistré, relu au chargement | Fichier > Statistiques PGN sauvegardées > Évaluation | activé |
| Recherche d'une nouvelle version | Fichier > Rechercher une nouvelle version au démarrage | activée |
| Livre d'ouverture rechargé au démarrage | Jouer > Recharger la bibliothèque au démarrage | désactivé, activé si vous acceptez le livre fourni au premier lancement |

### Barre d'évaluation

Une barre verticale, à gauche de l'échiquier, affiche l'évaluation de la position en cours : c'est la même valeur que celle du graphique, elle suit donc le moteur pendant qu'il calcule, et elle affiche aussi les évaluations lues dans un fichier PGN. La part des Blancs remplit la barre par le bas, ou par le haut quand l'échiquier est retourné. Une position qui n'a pas encore d'évaluation affiche des rayures grises. La largeur de la barre suit la taille des cases.

### Coordonnées

Les colonnes sont indiquées le long du bord inférieur et les rangées le long du bord gauche, dans le coin des cases : 16 étiquettes discrètes, colorées pour rester lisibles sur les cases claires comme sur les sombres. Elles suivent l'échiquier quand vous le retournez, et elles sont dessinées au-dessus des pièces et des surbrillances, si bien que leur aspect ne dépend pas du camp qui a le trait. Elles ne gênent jamais le déplacement d'une pièce à la souris.

### Évaluations conservées dans le PGN (`[%eval]`)

L'entrée Fichier > Statistiques PGN sauvegardées > Évaluation, cochée par défaut, garde l'évaluation de chaque coup enregistré dans le fichier PGN, sous la forme d'une commande `[%eval]`, celle que Lichess écrit dans ses exports. Quand vous rouvrez le fichier, les évaluations reviennent sur le graphique et sur la barre d'évaluation, sans lancer le moteur. Dès que le moteur analyse de nouveau une position, sa propre évaluation prend le relais. Quand cette entrée est décochée, Nibbler-NG n'écrit aucune commande `[%eval]` et ignore celles des fichiers qu'il ouvre. Les autres entrées de ce menu, comme EV et Centipions, écrivent les statistiques du moteur sous forme de texte, que Nibbler-NG ne relit pas. Détails : [Évaluations dans le PGN](TECHNICAL.fr.md#évaluations-dans-le-pgn).

![Le graphique et la barre d'évaluation remplis à partir d'un fichier PGN, moteur arrêté](files/misc/screenshots/fork-pgn-eval.png)

*Le moteur est arrêté : le graphique et la barre proviennent tous deux des commentaires `[%eval]` du fichier.*

### Livre d'ouverture rechargé au démarrage

Nibbler-NG oublie le livre d'ouverture à chaque fermeture. Avec cette option, le dernier livre chargé avec succès, Polyglot ou PGN, est rechargé au démarrage. Si vous acceptez le livre fourni au premier lancement, cette option est activée avec lui. Les chargements de livre sont inscrits dans le journal, et si le fichier a été déplacé ou supprimé, Nibbler-NG l'indique en rouge et cesse de le chercher.

![Messages du journal quand le livre est rechargé, puis quand le fichier a disparu](files/misc/screenshots/fork-book-reload.png)

### Recherche d'une nouvelle version

Au démarrage, Nibbler-NG demande à GitHub quelle est la dernière version publiée de Nibbler-NG. Si elle est plus récente que la vôtre, une boîte vous le dit et propose Open the download page, qui ouvre la page de cette version dans votre navigateur, ou Later. Rien n'est téléchargé ni installé. Sans connexion Internet, ou si GitHub ne répond pas, rien ne s'affiche. Pour ne plus faire cette requête, décochez Fichier > Rechercher une nouvelle version au démarrage. Détails : [Recherche d'une nouvelle version](TECHNICAL.fr.md#recherche-dune-nouvelle-version).

## Lichess

Nibbler-NG utilise Lichess à cinq endroits.

| Fonction | Où | Jeton d'API Lichess | Contacte Lichess |
| --- | --- | --- | --- |
| Charger mes parties Lichess | Fichier > Charger mes parties Lichess > Toutes, Évaluées, Victoires, Défaites, Nulles, Favoris, Importées, Études, Problèmes | obligatoire, avec une permission pour Études et une autre pour Problèmes | quand vous lancez la commande |
| Charger une partie Lichess du presse-papiers | Fichier > Charger une partie Lichess du presse-papiers | inutile | quand vous lancez la commande |
| Charger le problème du jour Lichess | Fichier > Charger le problème du jour Lichess | inutile | quand vous lancez la commande |
| Explorateur d'ouvertures, Résultats Lichess (maîtres) et (ordinaires) | Affichage > API en ligne | envoyé si vous en avez un, et Nibbler-NG prévient que cela ne marchera probablement pas sans | au démarrage et à chaque nouvelle position, dès que vous en avez choisi un |
| Flèches fréquence Lichess | Affichage > Flèches fréquence Lichess (Ctrl/Cmd+E) | aucun en propre | aucune requête en propre : elle dessine les résultats de l'explorateur |

Elles partagent un seul réglage, le jeton d'API Lichess : pour le créer, voir [Votre jeton d'API Lichess](#votre-jeton-dapi-lichess-facultatif), dans "Installation". Ce que chacune envoie à Lichess, et les messages d'erreur, sont décrits dans [TECHNICAL.fr.md](TECHNICAL.fr.md#lichess).

### Charger mes parties Lichess

Fichier > Charger mes parties Lichess est un sous-menu de neuf entrées : les sept types de parties des onglets d'un profil Lichess (Toutes, Évaluées, Victoires, Défaites, Nulles, Favoris et Importées), puis Études et Problèmes. Chacune a besoin du jeton : sans lui, Nibbler-NG vous le dit et n'envoie rien.

1. Pour les parties et les problèmes, Nibbler-NG demande combien en charger. La boîte propose 100 : tapez n'importe quel nombre entier, 1 ou plus, puis cliquez sur Load ou appuyez sur Entrée. Toute autre saisie est refusée en rouge sous la boîte. Cancel ferme la boîte et n'envoie rien. Études ne pose pas la question : vous recevez tous les chapitres de toutes vos études.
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

### Charger le problème du jour Lichess

Fichier > Charger le problème du jour Lichess charge le problème du jour de Lichess, sans jeton : la partie dont il est tiré, avec ses joueurs, jusqu'à la position du problème, où l'échiquier s'ouvre. Cette partie remplace celle qui était ouverte, sans confirmation, et le moteur est arrêté. La solution de Lichess est gardée à part : ni la liste des coups ni les flèches du clavier ne la dévoilent.

Jouez vos coups sur l'échiquier, comme sur Lichess. Après un bon coup, la barre d'état affiche "Correct, keep going." en vert, et Nibbler-NG joue la réponse de la solution une demi-seconde plus tard. Un mauvais coup reçoit "Not the move, try again." en rouge et il est repris une demi-seconde plus tard, mais il reste dans la liste des coups. Le dernier coup de la solution, ou tout coup qui fait mat, reçoit "Puzzle solved!". Comme sur Lichess, aucun moteur ne vous aide pendant ce temps : Analyse > Démarrer et les autres commandes qui lancent le moteur sont refusées, avec "Solve the puzzle first, or show its solution." en jaune, et Affichage > API en ligne ne demande ni n'affiche rien. Une fois le problème résolu, ou sa solution affichée, le moteur est de nouveau libre et vos coups ne sont plus jugés.

Pour abandonner, lancez Fichier > Afficher la solution du problème. La solution s'ajoute à la position du problème, en ligne principale, et l'échiquier y revient : la flèche droite la joue alors coup par coup. Vos essais restent dans la liste des coups, en variantes, et les coups joués qui commencent la solution sont gardés. Afficher la solution du problème ne demande rien à Lichess. Détails : [Charger le problème du jour Lichess](TECHNICAL.fr.md#charger-le-problème-du-jour-lichess).

### Explorateur d'ouvertures et flèches de fréquence

Affichage > API en ligne propose Aucun (par défaut), Évals ChessDB.cn, Résultats Lichess (maîtres) et Résultats Lichess (ordinaires). Avec un explorateur Lichess, chaque coup de l'infobox reçoit une ligne comme `API win: 54.2% freq: 31% [12.3k]` : le score du coup (victoires plus la moitié des nulles), la fréquence à laquelle il est joué, et le nombre de parties. Affichage > Flèches fréquence Lichess (Ctrl/Cmd+E) dessine ces fréquences sous forme de flèches à la place de celles du moteur. Détails : [Explorateur d'ouvertures](TECHNICAL.fr.md#explorateur-douvertures).

## Réglages par défaut plus sûrs

Ce ne sont pas des fonctionnalités que l'on active : ils fixent ce avec quoi démarre une nouvelle installation, ou un nouveau moteur. Les valeurs que vous avez déjà ne sont pas modifiées.

**Un nouveau moteur ne lance pas de recherche sans fin.** Un nouveau moteur démarre avec une limite de 1 nœud, de sorte que sa première recherche s'arrête aussitôt au lieu d'occuper le processeur jusqu'à ce que vous l'arrêtiez. Nibbler-NG vous demande la limite dès que vous ajoutez le moteur (Moteur > Choisir moteur...), et, au premier lancement, pour chacun des moteurs qu'il fournit (voir "Moteurs fournis") : cliquez sur une valeur, ou sur Unlimited pour une recherche qui ne s'arrête jamais d'elle-même. Votre choix est enregistré aussitôt. Si vous fermez la boîte sans choisir (Échap), la limite reste à 1. Vous pouvez la modifier à tout moment dans Moteur > Limite - normal. Un moteur déjà présent dans `engines.json` garde sa limite.

**L'accélération matérielle de l'interface est désactivée sur une nouvelle installation**, afin que Nibbler-NG puisse être lancé et utilisé d'emblée sur de petites machines : la fenêtre est dessinée sans accélération matérielle (les moteurs ne sont pas concernés). Pour l'utiliser, décochez Dev > Désactiver accélération matérielle GUI, puis relancez Nibbler-NG.

## Moteurs fournis

Les archives Windows et Linux contiennent des moteurs, pour que Nibbler-NG puisse analyser dès son démarrage. Ce sont les versions officielles, inchangées, choisies parmi les moins exigeantes : n'importe quel processeur x64, sans carte graphique.

| Archive | Moteurs | Dans le dossier `engines` |
| --- | --- | --- |
| Windows | Lc0 0.32.1, version CPU (DNNL), avec le réseau 791556, et Stockfish 19 | `lc0`, `stockfish` |
| Linux | Stockfish 19 | `stockfish` |

* **Premier lancement.** Tant qu'aucun moteur n'a été choisi, Nibbler-NG démarre le premier moteur de cette liste qui peut fonctionner : Lc0 sous Windows, Stockfish sous Linux. Il demande ensuite la limite de nœuds de chaque moteur de la liste qui peut fonctionner, une boîte par moteur, en commençant par celui qu'il a démarré (voir "Réglages par défaut plus sûrs") : il vous suffit ensuite d'en choisir un dans Moteur > Choisir moteur connu..., où chacun figure avec son nom et son dossier. Un moteur que vous avez choisi n'est jamais remplacé.
* **Lc0 sous Windows** a besoin du Microsoft Visual C++ Redistributable (x64). Sans lui, Nibbler-NG démarre Stockfish à la place et indique les fichiers manquants. Microsoft le propose sur sa [page de téléchargement](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), dont le lien permanent vers la dernière version x64 est <https://aka.ms/vc14/vc_redist.x64.exe>. Une fois qu'il est installé, choisissez Lc0 dans Moteur > Choisir moteur connu... Une version plus ancienne du Redistributable peut être trop ancienne pour Lc0 : si Lc0 ne démarre toujours pas, installez la plus récente depuis la même page.
* **Stockfish sous Linux** a besoin de glibc 2.35 ou plus récente (`ldd --version` affiche la vôtre).
* **Vos propres moteurs et réseaux** fonctionnent aussi : Moteur > Choisir moteur... et Moteur > Poids. Dans Moteur > Choisir moteur connu..., un clic droit retire les réglages d'un moteur fourni avec Nibbler-NG, comme pour tout autre moteur, mais ce moteur reste dans la liste.
* **macOS.** Aucun moteur n'est fourni avec la version macOS. Si [Homebrew](https://brew.sh/) a installé Lc0 ou Stockfish (`brew install lc0 stockfish`), Nibbler-NG le démarre au premier lancement, Lc0 d'abord, et affiche les deux dans Moteur > Choisir moteur connu... Sans eux, Nibbler-NG démarre sans moteur : choisissez-en un avec Moteur > Choisir moteur...
* **Plus de détails**, sur le premier lancement, le dossier `engines`, les mises à jour, Homebrew, les licences et les sources, et la provenance : [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis) dans TECHNICAL.fr.md.

## Livre d'ouverture fourni

Nibbler-NG est fourni avec le livre d'ouverture de [GNU Chess](https://www.gnu.org/software/chess/), un livre Polyglot dans le domaine public. Au premier lancement, après les limites de nœuds des moteurs, une boîte vous le propose. Use this book le charge aussitôt et active Jouer > Recharger la bibliothèque au démarrage, pour qu'il revienne à chaque démarrage. No book, ou Échap, le laisse de côté.

* **À quoi il sert.** Un livre sert quand le moteur joue. Avec Jouer > Jouer contre un moteur..., Jouer > Jouer cette couleur (F9) ou Jouer > Démarrer auto-jeu (F11), tant que la position est dans le livre, le moteur joue l'un de ses coups, tiré au hasard selon leurs poids dans le livre, jusqu'à Jouer > Limite profondeur bibliothèque (10 coups par défaut), puis il cherche comme d'habitude. Affichage > Flèches fréquence bibliothèque trace les coups du livre à la place de ceux du moteur. L'analyse n'utilise pas le livre.
* **Ce qu'il contient.** 149 694 positions et 180 358 coups, tirés de parties dont l'un des joueurs figure sur la liste de grands maîtres de GNU Chess. Dans la position de départ, 1. e4 et 1. d4 viennent en tête, puis 1. Cf3 et 1. c4.
* **Plus tard.** Jouer > Utiliser la bibliothèque fournie le charge à tout moment, et un second clic sur cette entrée, ou Jouer > Décharger biblio / annuler chargement, le décharge. Jouer > Recharger la bibliothèque au démarrage décide s'il revient au démarrage suivant. Un livre chargé avec Jouer > Utiliser bibliothèque Polyglot... ou Jouer > Utiliser bibliothèque PGN... prend sa place.
* **Réglages que vous aviez déjà.** La boîte ne s'affiche qu'au premier lancement, quand Nibbler-NG ne trouve pas de `config.json` dans son dossier de réglages. Si vous partez d'un `config.json` à vous, utilisez Jouer > Utiliser la bibliothèque fournie.
* **Une nouvelle installation.** Nibbler-NG retient que vous utilisez le livre fourni, pas l'emplacement de son fichier : il le retrouve donc dans le dossier d'une nouvelle installation.
* **Plus de détails**, sur le fichier, sa provenance et sa vérification : [Livre d'ouverture fourni](TECHNICAL.fr.md#livre-douverture-fourni) dans TECHNICAL.fr.md.

## Réseaux Maia fournis

Nibbler-NG est fourni avec les neuf réseaux de [Maia](https://maiachess.com), un projet de l'université de Toronto. Ce sont des réseaux pour Lc0, chacun entraîné sur les parties de joueurs de Lichess d'un même classement, de 1100 à 1900, pour jouer comme ces joueurs. Jouer > Jouer contre un moteur... les propose comme niveaux quand le moteur est Lc0 (voir "Jouer contre un moteur").

* **Quel Lc0.** Lc0 0.31 ou plus récent, dans un fichier dont le nom contient `lc0` : celui qui est fourni sous Windows, celui de Homebrew sous macOS, ou le vôtre sous Linux, où aucun Lc0 n'est fourni avec Nibbler-NG. Avec un Lc0 plus ancien, la boîte ne propose que la pleine force, et dit pourquoi.
* **Comment ils jouent.** Sans aucune recherche, comme leurs auteurs les utilisent : un niveau donne son coup aussitôt, et toujours le même coup dans la même position. Le livre d'ouverture varie ses premiers coups, et Jouer > Température les suivants.
* **Une étiquette, pas un classement.** Le nombre d'un niveau est le classement des joueurs dont son réseau a appris, pas le classement du réseau. Sur Lichess, en décembre 2026, le bot qui joue le niveau 1100 était classé vers 1500 en blitz et en rapide, et celui qui joue le niveau 1900 entre 1600 et 1800.
* **Votre réseau reste le vôtre.** Un réseau Maia n'est donné à Lc0 que pour les coups de la partie. Avant toute analyse, Lc0 retrouve son propre réseau, celui que vous avez choisi dans Moteur > Poids ou celui qu'il trouve de lui-même, et aucun réseau Maia n'est jamais enregistré dans ses réglages.
* **Licence et auteurs.** Les réseaux sont des logiciels libres sous licence GPL v3, comme Nibbler-NG. Ils sont l'œuvre de Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg et Ashton Anderson, qui les publient dans le dépôt [maia-chess](https://github.com/CSSLab/maia-chess).
* **Plus de détails**, sur les fichiers, leur provenance et leur vérification : [Réseaux Maia fournis](TECHNICAL.fr.md#réseaux-maia-fournis) dans TECHNICAL.fr.md.

## Crédits

Questions, signalements de bogues et suggestions : <github@deuza.net>.

Nibbler-NG est initialement un fork de [Nibbler](https://github.com/rooklift/nibbler), créé par rooklift, dont il partage la licence GPL-3.0. Nibbler-NG est développé par DeuZa.

Les moteurs fournis avec Nibbler-NG sont l'œuvre de leurs propres projets, sous leurs propres licences (voir [Moteurs fournis](TECHNICAL.fr.md#moteurs-fournis)) : Lc0 par le projet Leela Chess Zero, Stockfish par les développeurs de Stockfish.

Le livre d'ouverture fourni avec Nibbler-NG est celui de GNU Chess, constitué par Stuart Cracraft et Simon Waters, dans le domaine public (voir [Livre d'ouverture fourni](TECHNICAL.fr.md#livre-douverture-fourni)).

Les réseaux Maia fournis avec Nibbler-NG sont l'œuvre de Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg et Ashton Anderson, sous licence GPL-3.0 (voir [Réseaux Maia fournis](TECHNICAL.fr.md#réseaux-maia-fournis)).

Les pièces viennent de Lichess ([lichess.org](https://lichess.org)). L'icône a été dessinée par ciriousjoker, à partir d'une icône d'échecs de SVG Repo.

Les captures d'écran montrent Stockfish 16 sur la partie de l'Opéra, Paul Morphy contre le duc de Brunswick et le comte Isouard, Paris 1858.

<p align="center">With ❤️ by <a href="https://github.com/deuza">DeuZa</a></p>
