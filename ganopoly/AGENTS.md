# AGENTS.md — Ganopoly

## Aperçu du projet
**Ganopoly** est un jeu de plateau web parodique inspiré de Monopoly, dans un univers coloré autour de **Ganesh** (divinité hindoue de la sagesse, des arts et du succès).  
Le projet est une création indépendante, **non affiliée, non approuvée et non associée à Hasbro, Inc.** (Monopoly® est une marque de Hasbro).

- Joueurs : **1 humain + 3 ordinateurs** (4 joueurs au total).
- Objectif : accumuler des richesses, acheter des propriétés, construire maisons/hôtels et éviter la faillite. Le dernier joueur solvable gagne.
- Langue de l'interface : **anglais / français** (toggle EN/FR dans le header, via `LanguageService` + pipe `t`). Le contenu des cartes/propriétés reste celui des données JSON.

## Stack technique
- **Angular 19** (standalone components, `@angular/router`, RxJS).
- **TypeScript** (strict).
- **SCSS** pour les styles.
- **Bootstrap 5** + **Bootstrap Icons** + **Font Awesome** pour le layout/icônes.
- Assets statiques dans `public/` (images SVG/PNG, données JSON).

## Commandes
À exécuter depuis la racine de l'app (`ganopoly/ganopoly`) :

```bash
npm install        # installer les dépendances
npm start          # serveur de dev (ng serve) -> http://localhost:4200/
npm run build      # build de production -> dist/
npm test           # tests unitaires (Karma/Jasmine)
```

## Structure du projet
```
ganopoly/ganopoly/
├── public/
│   ├── img/                 # Assets visuels (logo, pions, cases, fond, win/lose)
│   └── cards/               # Données de jeu JSON
│       ├── ganopolycards.json   # Plateau/cases/propriétés (source principale)
│       ├── chance.json          # Cartes Chance
│       ├── communaute.json      # Cartes Caisse de communauté
│       └── game.json
├── src/
│   ├── styles.scss          # Styles globaux, thème, pions, boutons
│   ├── index.html
│   └── app/
│       ├── app.routes.ts    # Routes : '' -> /game, /game, '**' -> 404
│       ├── services/
│       │   └── game.service.ts  # État et logique de jeu (source de vérité)
│       ├── models/          # Modèles (Player, Card/Case, ccCard, Pawn, etc.)
│       ├── game/            # Écran principal de jeu
│       ├── board/           # Plateau
│       ├── cell/            # Case du plateau
│       ├── gamecontrol/     # Panneau d'actions/tour (dés, achat, cartes...)
│       ├── header/          # Barre de navigation
│       ├── human-player/    # Écran de démarrage (nom + choix du pion)
│       ├── info-player/     # Panneau joueur (solde, billets, propriétés, cartes)
│       ├── cards/ property-card/ banknote/ doubledice/ ...
│       └── win-lose-card/   # Écran fin de partie
└── docs/
    └── ux.md                # Direction design / UX (thème Ganesh)
```

## Architecture & état
- **`GameService`** (`src/app/services/game.service.ts`) centralise l'état et les règles :
  - joueurs exposés en `BehaviorSubject<Player>` (humain + 3 IA) ;
  - tour courant (`playerToPlay$`), tour humain (`isHumanTurn$`), flux de dés (`requestDiceRoll$`, `diceRollCompleted$`) ;
  - chargement des cartes via `HttpClient` depuis `/cards/*.json` ;
  - logique : lancer de dés, déplacement, achat de propriété, loyer, taxes, prison, cartes Chance/Communauté, construction de maisons/hôtels, paiement banque/joueur.
- Les composants consomment l'état via `async` pipe / Observables.
- Le plateau (`board`) est construit à partir de `ganopolycards.json` (tranches de cases top/left/right/bottom).

## Règles de jeu (implémentées)
- Départ avec un **solde initial de 1500** par joueur.
- Lancer de **2 dés** ; déplacement sur 40 cases (boucle).
- Cases : propriétés (immobilier), gares (éléphants), compagnies (eaux/électricité), Chance, Caisse, taxes/impôts, prison/allez en prison, parking, départ (+200).
- Achat d'une propriété libre ; si occupée, **paiement du loyer** au propriétaire (selon maisons/hôtel).
- Construction de **maisons/hôtels** quand un joueur possède la série de couleur complète (bonus "Buy house" par couleur dans le panneau de contrôle).
- **Prison** : sortie par double, paiement de 50, ou carte "sortie de prison".
- Cartes Chance/Communauté : effets (gain/perte, déplacement, prison, réparations, etc.).
- Tours IA joués séquentiellement après le tour humain (overlay bloque l'UI pendant le tour IA).
- Fin de partie : statut `won/lost` dans `GameService`, écran de fin avec message + action "Rejouer". Faillite simplifiée (solde insuffisant => joueur éliminé).

## Conventions
- Préfixe de sélecteur Angular : **`gano-`** (ex. `gano-game`, `gano-board`).
- Composants standalone, fichiers séparés `.ts/.html/.scss`.
- Nommage métier mixte FR/EN présent dans le code historique (ex. `communaute`, `solde`, `billets`) : rester cohérent avec l'existant lors des modifications.
- Pas de backend : données statiques JSON + état en mémoire côté client.
- Styles globaux et thème dans `src/styles.scss` ; styles de composants scopés.

## Design
- Thème **Ganesh / Inde** : couleurs chaudes, motif indien en fond, pions lotus/trident/hache/pot de miel, iconographie éléphants/Taj Mahal.
- Référence UX/design : voir [`docs/ux.md`](docs/ux.md).
- Le design a été réalisé par l'auteur du projet ; conserver l'identité visuelle Ganesh dans toute évolution.
