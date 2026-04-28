

/**
 * Augmente la vitesse de la balle d'un facteur donné.
 * @param {number} vx
 * @param {number} vy
 * @param {number} factor  – Ex. 0.015 = +1.5% par échange. 0 = pas d'accélération.
 * @returns {{ vx: number, vy: number }}
 */
function accelerate(vx, vy, factor) {
  if (factor === 0) return { vx, vy };
  return {
    vx: vx * (1 + factor),
    vy: vy * (1 + factor),
  };
}

/* ── Rebonds ──────────────────────────────────────────────── */

/**
 * Gère le rebond de la balle sur les murs haut et bas.
 * @param {{ x, y, vx, vy }} ball
 * @param {number} H   – Hauteur du canvas
 * @param {number} BR  – Rayon de la balle
 * @returns {{ x, y, vx, vy }}
 */
function bounceOffWalls(ball, H, BR) {
  let { x, y, vx, vy } = ball;
  if (y - BR < 0) { y = BR;      vy =  Math.abs(vy); }
  if (y + BR > H) { y = H - BR;  vy = -Math.abs(vy); }
  return { x, y, vx, vy };
}

/**
 * Applique le rebond sur la raquette gauche (J1).
 * vx devient positif (vers la droite).
 * @param {{ vx, vy, y }} ball
 * @param {{ y }}          paddle
 * @param {number}         PH  – Hauteur de la raquette
 * @returns {{ vx: number, vy: number }}
 */
function bounceOffLeft(ball, paddle, PH) {
  return {
    vx:  Math.abs(ball.vx),
    vy:  ball.vy + (ball.y - (paddle.y + PH / 2)) * 0.08,
  };
}

/**
 * Applique le rebond sur la raquette droite (J2).
 * vx devient négatif (vers la gauche).
 * @param {{ vx, vy, y }} ball
 * @param {{ y }}          paddle
 * @param {number}         PH
 * @returns {{ vx: number, vy: number }}
 */
function bounceOffRight(ball, paddle, PH) {
  return {
    vx: -Math.abs(ball.vx),   // négatif = vers la gauche
    vy:  ball.vy + (ball.y - (paddle.y + PH / 2)) * 0.08,
  };
}

/* ── Détection de collision ───────────────────────────────── */

/**
 * Vérifie si la balle entre en collision avec la raquette gauche.
 * On exige vx < 0 pour éviter un double rebond.
 * @param {{ x, y, vx }} ball
 * @param {{ y }}         paddle
 * @param {number} BR, PH, OFFSET, PW
 * @returns {boolean}
 */
function collidesWithLeft(ball, paddle, BR, PH, OFFSET, PW) {
  return (
    ball.vx < 0 &&
    ball.x - BR <= OFFSET + PW &&
    ball.x      >= OFFSET &&
    ball.y + BR >= paddle.y &&
    ball.y - BR <= paddle.y + PH
  );
}

/**
 * Vérifie si la balle entre en collision avec la raquette droite.
 * On exige vx > 0 pour éviter un double rebond.
 * @param {{ x, y, vx }} ball
 * @param {{ y }}         paddle
 * @param {number} BR, PH, OFFSET, PW, W
 * @returns {boolean}
 */
function collidesWithRight(ball, paddle, BR, PH, OFFSET, PW, W) {
  return (
    ball.vx > 0 &&
    ball.x + BR >= W - OFFSET - PW &&
    ball.x      <= W - OFFSET &&
    ball.y + BR >= paddle.y &&
    ball.y - BR <= paddle.y + PH
  );
}

/* ── Raquette ─────────────────────────────────────────────── */

/**
 * Contraint la position Y d'une raquette dans les bords du canvas.
 * @param {number} y   – Position actuelle
 * @param {number} H   – Hauteur du canvas
 * @param {number} PH  – Hauteur de la raquette
 * @returns {number}
 */
function clampPaddle(y, H, PH) {
  return Math.max(0, Math.min(H - PH, y));
}

/**
 * Calcule la nouvelle position Y d'une raquette après une touche.
 * @param {number} y
 * @param {number} speed
 * @param {'up'|'down'} direction
 * @param {number} H
 * @param {number} PH
 * @returns {number}
 */
function movePaddle(y, speed, direction, H, PH) {
  const next = direction === 'up' ? y - speed : y + speed;
  return clampPaddle(next, H, PH);
}
