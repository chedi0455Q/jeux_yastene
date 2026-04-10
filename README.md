# PONG — Jeu de débogage

## Description du projet

Ce projet est un jeu de **Pong** développé en HTML, CSS et JavaScript pur.
Il a été réalisé dans le cadre d'un projet scolaire.

L'objectif du jeu est simple : deux joueurs s'affrontent sur un terrain virtuel.
Chaque joueur contrôle une raquette et doit renvoyer la balle pour marquer des points.
Le premier joueur à atteindre **7 points** remporte la partie.

---

## Comment jouer

| Joueur | Monter | Descendre |
|--------|--------|-----------|
| Joueur 1 (gauche) | `W` | `S` |
| Joueur 2 (droite) | `↑` | `↓` |

Pour lancer ou relancer une partie, cliquer sur le bouton **RESTART**.

---

## Lancement de l'application

Aucune installation n'est requise. Il suffit d'ouvrir le fichier `pong.html`
dans un navigateur web moderne (Chrome, Firefox, Edge, Safari).

---

## Structure du code

Le projet est contenu dans un seul fichier `pong.html` qui comprend :

- **HTML** : structure de la page (canvas, score, bouton)
- **CSS** : mise en forme visuelle (couleurs, polices, disposition)
- **JavaScript** : logique du jeu (mouvement des raquettes, physique de la balle, détection des collisions, gestion du score)

---

## Bugs présents dans le code

Le code contient **deux bugs volontaires**. L'application fonctionne et se lance
normalement, mais certains comportements ne sont pas corrects.

Le but de l'exercice est d'identifier ces bugs en observant le jeu et en lisant
le code source, puis de les corriger.

### Bug n°1 — Contrôle du Joueur 1

Un problème existe dans la gestion des touches du **Joueur 1**.
Une des deux touches de déplacement ne produit pas l'effet attendu.
Au lieu d'aller dans deux directions opposées, les deux touches provoquent
le même mouvement.

> **Indice :** regarder comment les valeurs positives et négatives affectent
> la position verticale dans un canvas HTML.

### Bug n°2 — Rebond de la balle côté Joueur 2

La balle ne réagit pas correctement lorsqu'elle touche la **raquette du Joueur 2**.
Au lieu de rebondir dans la direction opposée, elle continue dans la même direction.

> **Indice :** réfléchir au signe de la vitesse horizontale de la balle au moment
> d'un rebond sur la raquette droite.

---

## Technologies utilisées

- HTML5 Canvas
- CSS3
- JavaScript (ES6)
- Police : Share Tech Mono (Google Fonts)

---

## Auteur

Projet réalisé dans le cadre d'un cours de développement mobile / web.

