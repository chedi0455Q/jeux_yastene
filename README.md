# PONG — Documentation complète

## Description du projet

Jeu de **Pong** , 2 joueurs développé en HTML, CSS et JavaScript pur, dans le cadre d'un projet scolaire.

Le projet original contenait deux bugs volontaires. Ce README documente leur correction, ainsi que l'ensemble des nouvelles fonctionnalités ajoutées et les tests unitaires mis en place pour garantir la fiabilité du code.

---

## Lancement

Aucune installation requise. Ouvrir `index.html` dans un navigateur moderne (Chrome, Firefox, Edge, Safari).

```
pong/
└── index.html   ← point d'entrée
```

---

## Correction des bugs

### Bug n°1 — Contrôle du Joueur 1 (touche W)

**Problème :** Les deux touches `W` et `S` faisaient descendre la raquette du Joueur 1. La touche `W` était censée faire monter.

**Cause :** Dans un canvas HTML, l'axe Y est inversé — `y = 0` est en haut, `y = hauteur` est en bas. Pour monter, il faut donc **soustraire** la vitesse. Le code original ajoutait au lieu de soustraire.

```js
// ❌ Code original — les deux touches descendaient
if (keys['w'] || keys['W']) p1.y += 4;   // BUG : devrait être -=
if (keys['s'] || keys['S']) p1.y += 4;

// ✅ Code corrigé
if (keys['w'] || keys['W']) p1.y -= speed;  // monter = soustraire
if (keys['s'] || keys['S']) p1.y += speed;  // descendre = ajouter
```

---

### Bug n°2 — Rebond sur la raquette droite (Joueur 2)

**Problème :** La balle ne rebondissait pas sur la raquette du Joueur 2. Elle continuait dans la même direction et traversait la raquette.

**Cause :** Lors d'un rebond, la vitesse horizontale `vx` doit **changer de signe** pour inverser la direction. Le code original forçait `vx` à être positif avec `Math.abs()`, ce qui maintenait la balle dans la même direction.

```js
// ❌ Code original — la balle continuait vers la droite
ball.vx = Math.abs(ball.vx);    // BUG : toujours positif = toujours vers la droite

// ✅ Code corrigé
ball.vx = -Math.abs(ball.vx);   // négatif = repart vers la gauche
```

---

## Nouvelles fonctionnalités

### Navigation multi-pages

Le projet est désormais organisé en plusieurs pages HTML pour une meilleure lisibilité du code.

| Page | Rôle |
|---|---|
| `index.html` | Menu principal |
| `game.html` | Partie en cours |
| `skins.html` | Sélection des skins |
| `settings.html` | Paramètres |

---

### Prénoms des joueurs

Chaque joueur peut saisir son prénom avant la partie. Les noms s'affichent au-dessus du score pendant la partie et apparaissent dans l'écran de victoire.

---

### Skins — raquettes et balle

6 couleurs disponibles pour chaque raquette et pour la balle, sélectionnables sur une page dédiée.

| Skin | Couleur |
|---|---|
| Classic | Blanc / Noir selon le thème |
| Neon | Cyan |
| Fire | Orange |
| Matrix | Vert |
| Purple | Violet |
| Gold | Or |

Les couleurs s'adaptent automatiquement au thème actif — le skin *Classic* est blanc en mode sombre et noir en mode clair pour rester visible sur tous les fonds.

---

### Niveaux de difficulté

Trois niveaux sélectionnables avant la partie :

| Niveau | Vitesse balle | Accélération par échange |
|---|---|---|
| Facile | 3.5 | Aucune |
| Moyen | 5.5 | +1.5 % |
| Extrême | 8.5 | +4 % |

---

### Thème sombre / clair

Toggle disponible dans les paramètres. Le choix est sauvegardé et appliqué sur toutes les pages. Les couleurs du canvas s'adaptent au thème via des variables CSS.

---

### Langue — Français / Anglais

Toute l'interface est traduite. Le changement de langue est instantané, sans rechargement de page.

---

### Musique

Trois pistes audio à placer dans le dossier `audio/` :

| Fichier | Déclenchement |
|---|---|
| `menu.mp3` | Menus (boucle) |
| `jeux.mp3` | Pendant la partie (boucle) |
| `victoir.mp3` | Écran de victoire (une fois) |

Le son peut être coupé depuis les paramètres. Le choix est sauvegardé.

---

### Pause

La touche `Échap` ou le bouton `⏸` en haut à droite de la partie met le jeu en pause. La physique est complètement arrêtée. Appuyer à nouveau reprend la partie.

---

### Particules

Un burst de particules animées s'affiche à chaque point marqué, à la couleur du joueur qui a scoré.

---

### Responsive

L'interface s'adapte aux différentes tailles d'écran. Le canvas se redimensionne via CSS (`aspect-ratio: 700/420`) sans perte de qualité.

---

## Structure du projet

```
pong/
├── index.html          ← Menu principal
├── game.html           ← Partie
├── skins.html          ← Sélection des skins
├── settings.html       ← Paramètres
│
├── css/
│   ├── theme.css       ← Variables dark / light
│   ├── ui.css          ← Composants partagés
│   ├── menu.css        ← Styles du menu
│   ├── game.css        ← Styles du jeu
│   ├── skins.css       ← Styles des skins
│   └── settings.css    ← Styles des paramètres
│
├── js/
│   ├── config.js       ← Constantes, skins, difficulté
│   ├── physics.js      ← Fonctions de physique (pures, testables)
│   ├── i18n.js         ← Traductions FR / EN
│   ├── audio.js        ← Gestionnaire audio
│   ├── menu.js         ← Logique du menu
│   ├── skins.js        ← Logique des skins
│   ├── settings.js     ← Logique des paramètres
│   └── game.js         ← Boucle de jeu
│
├── audio/
│   ├── menu.mp3
│   ├── jeux.mp3
│   └── victoir.mp3
│
└── tests/
    ├── index.html      ← Lance tous les tests dans le navigateur
    ├── runner.js       ← Framework de test maison
    ├── config.test.js  ← Tests des constantes et skins
    ├── i18n.test.js    ← Tests des traductions
    └── physics.test.js ← Tests de la physique du jeu
```

---

## Tests unitaires

### Principe

Les fonctions de physique ont été extraites de `game.js` dans un fichier dédié `js/physics.js`. Ce fichier est chargé à la fois par `game.html` (le jeu) et par `tests/index.html` (les tests).

**C'est le même code qui est joué et testé.** Si une fonction est cassée dans `physics.js`, le jeu bug et le test échoue.

```
physics.js ──┬──► game.html       (le jeu utilise ce code)
             └──► tests/index.html (les tests testent CE MÊME code)
```

### Lancer les tests

Ouvrir `tests/index.html` dans le navigateur. Aucune installation, aucune commande.

---

### Les 25 tests

#### `config.test.js` — Constantes et skins (7 tests)

| # | Test | Risque couvert |
|---|---|---|
| 1 | Classic a une couleur différente en dark et en light | Skin invisible sur le fond |
| 2 | Aucun skin paddle n'a la même couleur dans les deux thèmes | Skin invisible sur le fond |
| 3 | Aucun skin balle n'a la même couleur dans les deux thèmes | Balle invisible sur le fond |
| 4 | Easy est plus lent qu'extreme | Niveaux inversés, jeu incohérent |
| 5 | `easy.acceleration` vaut exactement 0 | Easy accélère quand même |
| 6 | Aucune difficulté n'a une vitesse de balle ≤ 0 | Balle immobile ou qui recule |
| 7 | Aucune vitesse de balle ne dépasse 15 | Balle injouable, invisible |

#### `i18n.test.js` — Traductions (5 tests)

| # | Test | Risque couvert |
|---|---|---|
| 8 | Une clé inconnue retourne la clé, pas `undefined` | Affichage de `undefined` dans l'interface |
| 9 | Changer la langue change vraiment le texte affiché | Bouton de langue sans effet |
| 10 | Toutes les clés FR existent en EN | Interface anglaise affiche des clés brutes |
| 11 | Toutes les clés EN existent en FR | Interface française affiche des clés brutes |
| 12 | Aucune traduction n'est vide | Bouton ou label blanc dans l'interface |

#### `physics.test.js` — Physique du jeu (13 tests)

| # | Test | Risque couvert |
|---|---|---|
| 13 | `movePaddle('up')` diminue Y | **Bug 1** — W fait descendre au lieu de monter |
| 14 | `movePaddle('down')` augmente Y | Régression sur S |
| 15 | `bounceOffRight` retourne `vx < 0` | **Bug 2** — balle traverse la raquette droite |
| 16 | Toutes les vitesses positives rebondissent à gauche | Bug 2 sur différentes vitesses |
| 17 | `bounceOffLeft` retourne toujours `vx > 0` | Symétrie — raquette gauche cassée |
| 18 | `collidesWithLeft` ignoré si `vx > 0` | Double rebond, balle bloquée dans la raquette |
| 19 | `collidesWithRight` ignoré si `vx < 0` | Double rebond, balle bloquée dans la raquette |
| 20 | Après rebond haut : balle repositionnée dans le canvas | Balle qui disparaît par le haut |
| 21 | Après rebond bas : balle repositionnée dans le canvas | Balle qui disparaît par le bas |
| 22 | Après rebond haut : `vy > 0` (repart vers le bas) | Balle qui continue de sortir |
| 23 | Après rebond bas : `vy < 0` (repart vers le haut) | Balle qui continue de sortir |
| 24 | Après 30 échanges en Moyen : vitesse < 3× l'initiale | Partie qui devient injouable |
| 25 | Après 30 échanges en Extrême : vitesse < 5× l'initiale | Partie qui devient injouable |

---

## Contrôles

| Action | Joueur 1 | Joueur 2 |
|---|---|---|
| Monter | `W` | `↑` |
| Descendre | `S` | `↓` |
| Pause | `Échap` ou bouton `⏸` | — |

---

## Technologies

- HTML5
- CSS3 (variables, aspect-ratio, media queries)
- JavaScript ES6 (modules, localStorage, Web Audio API)
- Police : Share Tech Mono (Google Fonts)

