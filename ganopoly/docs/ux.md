# UX & Direction Design — Ganopoly

> Référence visuelle du projet. Le design a été réalisé par l'auteur du projet ; toute évolution doit préserver l'identité **Ganesh**.

## 1. Vision
Ganopoly reprend les codes d'un jeu de plateau familial (type Monopoly) en les transposant dans un univers **Ganesh / Inde** : chaleureux, coloré, spirituel-ludique, avec une touche artisanale (motifs, symboles, couleurs profondes). L'expérience doit rester lisible, conviviale et immédiatement reconnaissable.

## 2. Identité visuelle

### Palette (extraite du projet)
| Rôle | Couleur | Usage |
|---|---|---|
| Prune / bordeaux profond | `#5A303C` | Centre du plateau, fond du header de carte "New Game" |
| Prune sombre (navbar) | `#4c242f` | Barre de navigation (`.bg-custom`) |
| Accent / primaire | `#f3264d` | Boutons primaires, sélection active (bordure pion) |
| Accent hover | `#d98a9c` / `#f2c9d1` | États hover/disabled des boutons |
| Fond de page | `#f9f9f9` | Fond global + motif indien en répétition |
| Texte clair | `#fff` / `#f8f9fa` | Texte sur fonds sombres |
| Sombre / panneaux | Bootstrap `bg-dark` / `#000` | Cartes/panneaux de contrôle |
| Couleurs joueurs | `#FF0000` (humain), `#F4D35E`, `#4ABDAC`, `#FF6F59` | Identité des 4 joueurs (pion + bordure panneau) |
| Couleurs séries propriétés | `SaddleBrown`, `Cyan`, `DeepPink`, `Orange`, `Red`, `Yellow`, `Green`, `Blue` | Groupes de propriétés / indicateurs d'achat de maison |

### Fond & motifs
- Fond de page : `#f9f9f9` avec le motif **`/img/indian_pattern.svg`** répété (`background-size: 20%`).
- Ambiance "papier/plateau" posée sur un tissu indien discret.

### Typographie & signes
- Base Bootstrap (sans police custom déclarée) ; le branding "Ganopoly" est porté par le **logo SVG** (`ganopoly2.svg`).
- Navbar en capitales / gras (`text-transform: uppercase; font-weight: bold`).
- Symbole monétaire stylisé : classe `.currency` (double barre horizontale en pseudo-éléments) pour évoquer une devise de jeu.

### Iconographie & assets
- **Pions** (choix du joueur) : `lotus`, `trident`, `honey` (pot de miel), `ax` — SVG dédiés, affichés dans un médaillon rond blanc avec bordure.
- **Logo** : `ganopoly2.svg` (navbar + écran d'accueil).
- **Plateau / cases** : imagerie thématique (éléphants de couleur pour les gares, `tajmahal`, `water`, `bulb_elec`, `tax`, `snake`/`prison_snake`, `chest`, `lotus_rainbow`, etc.).
- **Fin de partie** : `ganopoly_win.png` / `ganopoly_lose.png`.
- Favicon : `favicon.svg`.

## 3. Structure des écrans

### Écran d'accueil — "New Game"
- Carte sombre centrée avec en-tête prune + logo Ganopoly.
- Titre "New Game", invite "Select your pawn".
- Sélection du pion (4 médaillons) : état sélectionné marqué par une bordure rouge (`.selected`), animation de balancement au survol (`swing`).
- Champ nom du joueur + bouton **PLAY** (primaire rouge/rose).
- Au lancement : initialisation du jeu, distribution des pions aux IA.

### Écran de jeu principal
Disposition en 3 zones :
1. **Header** (navbar prune) : logo, bouton **Stop** (retour nouvel partie) et **Rotate** (rotation du plateau par paliers de 90°). Boutons visibles uniquement en partie.
2. **Plateau** (gauche/centre) : plateau carré avec ombre portée, centre prune affichant le logo + cartes Chance/Communauté décoratives (inclinées). Cases générées depuis les données JSON (bandes haut/bas/gauche/droite). Rotation animée (`transition: transform 0.5s`).
3. **Panneau de contrôle & joueurs** (droite) :
   - **Game control** : indique le joueur actif (nom + couleur), lancer de dés, puis actions contextuelles selon la case (acheter/passer, payer taxe, piocher carte Chance/Caisse, aller en prison, recevoir +200 départ, payer/sortir de prison, construire une maison par série de couleur).
   - **Panneaux joueurs** (`info-player`) : pour chaque joueur, pion + nom + solde total. Le panneau humain affiche un carrousel (Billets, Propriétés, Cartes communauté/chance). Les IA affichent leurs propriétés.

### Écran de fin
- Overlay de fin de partie avec message clair (victoire / défaite).
- Victoire joueur : message de félicitations + visuel SVG lumineux.
- Défaite (ordinateur gagne) : message sympathique + illustration SVG thématique.
- Bouton **Rejouer / Play again** pour relancer une partie.

### Langue
- Bascule **EN/FR** dans le header (service de traduction léger, pipe `t`).

## 4. Composants & comportements UI
- **Dés** (`doubledice`) : lancer déclenché par le joueur humain ou demandé par le service pour l'IA ; fin de lancer pilote la suite du tour.
- **Achat/Skip** : sur une propriété achetable, boutons "Buy" / "Skip" ; "Buy" désactivé si achat impossible.
- **Construction** : boutons "Buy house" par couleur, visibles uniquement quand la série est détenue (avec indicateur couleur).
- **Prison** : options payer 50, utiliser carte "Sortie de prison", ou lancer les dés.
- **Cartes Chance/Communauté** : affichage de la carte piochée puis action "OK" pour appliquer l'effet.
- **Tour IA** : un overlay semi-transparent (`rgba(0,0,0,0.3)`, curseur `not-allowed`, `z-index` élevé) bloque les interactions pendant que les 3 IA jouent.
- **Billets** : décomposition visuelle du solde en coupures (500→1) via le composant `banknote`.
- **Responsive** : réduction du plateau via `zoom: 0.45` sous 768px ; cartes/pions redimensionnés (pions 6rem → 4rem, carte d'accueil en largeur auto).

## 5. Ton & principes
- **Toujours Ganesh** : conserver les symboles (lotus, trident, hache, miel, éléphant, Taj Mahal), la palette prune/rose chaud et le motif indien.
- **Lisible et tactile** : gros boutons, contraste fort sur fond sombre, feedback visuel (hover, sélection, overlay de tour).
- **Ludique mais soigné** : animations légères (balancement du pion, rotation du plateau), cartes/panneau style "jeu de société".
- **Fidélité au plateau** : le plateau reste l'élément central ; les actions sont contextuelles à la case en cours.

## 6. Points d'attention pour les évolutions
- Conserver le préfixe `gano-` et la séparation composant/template/style.
- Toute nouvelle feature UI doit s'intégrer à la palette et aux motifs existants (pas de style générique hors thème).
- Les libellés visibles sont majoritairement en anglais ; garder la cohérence de langue sur un même écran.
- Vérifier le rendu mobile (le plateau est zoomé, pas reflow) lors de modifications de layout.
- Les données de jeu (noms, prix, textes de cartes) vivent dans `public/cards/*.json` : les changements de contenu passent par ces fichiers.