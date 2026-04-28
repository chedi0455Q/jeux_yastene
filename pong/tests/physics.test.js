/**
 * physics.test.js
 * Seuls les tests qui détectent de vrais bugs de jeu.
 * Chaque test correspond à un bug qui s'est produit ou pourrait se produire.
 */

const W      = GAME_CONFIG.canvasWidth;
const H      = GAME_CONFIG.canvasHeight;
const PW     = GAME_CONFIG.paddleWidth;
const PH     = GAME_CONFIG.paddleHeight;
const BR     = GAME_CONFIG.ballRadius;
const OFFSET = GAME_CONFIG.paddleOffset;

/* ─────────────────────────────────────────────────────────────
   BUG 1 (original) : la touche W faisait descendre J1
   → movePaddle 'up' doit diminuer Y, pas l'augmenter
   ───────────────────────────────────────────────────────────── */
describe('movePaddle() — BUG 1 : W doit faire monter, pas descendre', () => {

  test('direction "up" diminue Y', () => {
    const avant  = 200;
    const apres  = movePaddle(avant, 5, 'up', H, PH);
    expect(apres).toBeLessThan(avant);
    // Si ce test échoue : appuyer sur W fait descendre J1
  });

  test('direction "down" augmente Y', () => {
    const avant  = 200;
    const apres  = movePaddle(avant, 5, 'down', H, PH);
    expect(apres).toBeGreaterThan(avant);
  });

});

/* ─────────────────────────────────────────────────────────────
   BUG 2 (original) : la balle traversait la raquette droite
   → bounceOffRight doit retourner vx NÉGATIF
   ───────────────────────────────────────────────────────────── */
describe('bounceOffRight() — BUG 2 : la balle doit repartir à gauche', () => {

  const paddle = { y: H / 2 - PH / 2 };

  test('vx devient négatif après rebond sur raquette droite', () => {
    const ball = { vx: 6, vy: 0, y: H / 2 };
    const r    = bounceOffRight(ball, paddle, PH);
    expect(r.vx).toBeLessThan(0);
    // Si ce test échoue : la balle traverse la raquette droite
  });

  test('une balle qui allait à droite (vx > 0) repart toujours à gauche (vx < 0)', () => {
    [3, 6, 9, 15].forEach(speed => {
      const ball = { vx: speed, vy: 0, y: H / 2 };
      const r    = bounceOffRight(ball, paddle, PH);
      expect(r.vx).toBeLessThan(0);
    });
  });

  test('symétrique : bounceOffLeft retourne toujours vx positif', () => {
    [3, 6, 9, 15].forEach(speed => {
      const ball = { vx: -speed, vy: 0, y: H / 2 };
      const r    = bounceOffLeft(ball, paddle, PH);
      expect(r.vx).toBeGreaterThan(0);
    });
  });

});

/* ─────────────────────────────────────────────────────────────
   BUG POTENTIEL : double rebond
   → collidesWithLeft exige vx < 0, collidesWithRight exige vx > 0
   Sinon la balle rebondit deux fois de suite et s'emballe
   ───────────────────────────────────────────────────────────── */
describe('Détection collision — pas de double rebond', () => {

  const paddle = { y: H / 2 - PH / 2 };

  test('collidesWithLeft ignoré si balle s\'éloigne (vx > 0)', () => {
    const ball = { x: OFFSET + PW, y: H / 2, vx: 5 }; // superposée mais qui s'éloigne
    expect(collidesWithLeft(ball, paddle, BR, PH, OFFSET, PW)).toBeFalsy();
    // Sans cette vérification : rebond infini, balle bloquée dans la raquette
  });

  test('collidesWithRight ignoré si balle s\'éloigne (vx < 0)', () => {
    const ball = { x: W - OFFSET - PW, y: H / 2, vx: -5 };
    expect(collidesWithRight(ball, paddle, BR, PH, OFFSET, PW, W)).toBeFalsy();
  });

});

/* ─────────────────────────────────────────────────────────────
   BUG POTENTIEL : balle qui sort du canvas
   → bounceOffWalls doit repositionner ET inverser vy
   ───────────────────────────────────────────────────────────── */
describe('bounceOffWalls() — la balle ne doit pas sortir du canvas', () => {

  test('après rebond en haut, la balle est dans le canvas', () => {
    const ball = { x: 100, y: -50, vx: 3, vy: -10 };
    const r    = bounceOffWalls(ball, H, BR);
    expect(r.y - BR).toBeGreaterThan(-1);
    // Si ce test échoue : la balle sort par le haut et disparaît
  });

  test('après rebond en bas, la balle est dans le canvas', () => {
    const ball = { x: 100, y: H + 50, vx: 3, vy: 10 };
    const r    = bounceOffWalls(ball, H, BR);
    expect(r.y + BR).toBeLessThan(H + 1);
  });

  test('après rebond en haut, vy est positif (repart vers le bas)', () => {
    const ball = { x: 100, y: 0, vx: 3, vy: -5 };
    const r    = bounceOffWalls(ball, H, BR);
    expect(r.vy).toBeGreaterThan(0);
    // Si vy reste négatif : la balle continue de sortir
  });

  test('après rebond en bas, vy est négatif (repart vers le haut)', () => {
    const ball = { x: 100, y: H, vx: 3, vy: 5 };
    const r    = bounceOffWalls(ball, H, BR);
    expect(r.vy).toBeLessThan(0);
  });

});

/* ─────────────────────────────────────────────────────────────
   BUG POTENTIEL : accélération qui rend la balle injouable
   → après N échanges, la vitesse ne doit pas dépasser un seuil
   ───────────────────────────────────────────────────────────── */
describe('accelerate() — la balle ne doit pas devenir incontrôlable', () => {

  test('après 30 échanges en MEDIUM, vitesse < 3x la vitesse initiale', () => {
    let vx = DIFFICULTY.medium.ballSpeed;
    let vy = DIFFICULTY.medium.ballSpeed;
    const f  = DIFFICULTY.medium.acceleration;

    for (let i = 0; i < 30; i++) {
      const r = accelerate(vx, vy, f);
      vx = r.vx; vy = r.vy;
    }

    expect(Math.abs(vx)).toBeLessThan(DIFFICULTY.medium.ballSpeed * 3);
    // Si ce test échoue : une partie longue rend la balle impossible à voir
  });

  test('après 30 échanges en EXTREME, vitesse < 5x la vitesse initiale', () => {
    let vx = DIFFICULTY.extreme.ballSpeed;
    let vy = DIFFICULTY.extreme.ballSpeed;
    const f  = DIFFICULTY.extreme.acceleration;

    for (let i = 0; i < 30; i++) {
      const r = accelerate(vx, vy, f);
      vx = r.vx; vy = r.vy;
    }

    expect(Math.abs(vx)).toBeLessThan(DIFFICULTY.extreme.ballSpeed * 5);
  });

});
