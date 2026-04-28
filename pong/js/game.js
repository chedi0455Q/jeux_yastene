
const {
  canvasWidth:   W,
  canvasHeight:  H,
  paddleWidth:   PW,
  paddleHeight:  PH,
  ballRadius:    BR,
  paddleOffset:  OFFSET,
  winScore:      WIN,
} = GAME_CONFIG;

/* ── Canvas ─────────────────────────────────────────────────── */
const canvas = document.getElementById('pong');
const ctx    = canvas.getContext('2d');

/* ── Préférences ─────────────────────────────────────────────── */
function loadPreferences() {
  const get = key => localStorage.getItem(key);
  const theme  = get(STORAGE.theme)      || 'dark';
  const diffId = get(STORAGE.difficulty) || 'medium';

  const p1Skin   = SKINS.paddles.find(s => s.id === (get(STORAGE.p1Paddle) || 'classic')) ?? SKINS.paddles[0];
  const p2Skin   = SKINS.paddles.find(s => s.id === (get(STORAGE.p2Paddle) || 'cyan'))    ?? SKINS.paddles[1];
  const ballSkin = SKINS.balls.find(s   => s.id === (get(STORAGE.ball)     || 'classic')) ?? SKINS.balls[0];

  return {
    theme,
    difficulty: DIFFICULTY[diffId] ?? DIFFICULTY.medium,
    p1Color:    getSkinColor(p1Skin,   theme),
    p2Color:    getSkinColor(p2Skin,   theme),
    ballColor:  getSkinColor(ballSkin, theme),
    p1Name:     get(STORAGE.p1Name) || t('player1'),
    p2Name:     get(STORAGE.p2Name) || t('player2'),
  };
}

const prefs = loadPreferences();
const diff  = prefs.difficulty;

/* ── État du jeu ─────────────────────────────────────────────── */
let p1, p2, ball, particles;
let keys     = {};
let paused   = false;
let gameOver = false;
let winner   = '';

/* ── Init ─────────────────────────────────────────────────────── */
function initGame() {
  p1        = { y: H / 2 - PH / 2, score: 0, color: prefs.p1Color };
  p2        = { y: H / 2 - PH / 2, score: 0, color: prefs.p2Color };
  particles = [];
  paused    = false;
  gameOver  = false;
  winner    = '';
  updateScoreDisplay();
  setPauseButtonState(false);
  resetBall(1);
}

function resetBall(dirX) {
  ball = {
    x:     W / 2,
    y:     H / 2,
    vx:    diff.ballSpeed * dirX,
    vy:    diff.ballSpeed * (Math.random() > 0.5 ? 1 : -1),
    color: prefs.ballColor,
  };
}

/* ── Particules ──────────────────────────────────────────────── */
function spawnParticles(x, y, color) {
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x, y,
      vx:    Math.cos(angle) * speed,
      vy:    Math.sin(angle) * speed,
      life:  1,
      decay: 0.025 + Math.random() * 0.025,
      size:  1.5 + Math.random() * 3,
      color,
    });
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p  = particles[i];
    p.x    += p.vx;
    p.y    += p.vy;
    p.life -= p.decay;
    p.vx   *= 0.95;
    p.vy   *= 0.95;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

/* ── Score ───────────────────────────────────────────────────── */
function updateScoreDisplay() {
  document.getElementById('s1').textContent = p1.score;
  document.getElementById('s2').textContent = p2.score;
}

/* ── Pause ───────────────────────────────────────────────────── */
function togglePause() {
  if (gameOver) return;
  paused = !paused;
  setPauseButtonState(paused);
}

function setPauseButtonState(isPaused) {
  const btn = document.getElementById('pauseBtn');
  if (!btn) return;
  btn.textContent = isPaused ? '▶' : '⏸';
  btn.classList.toggle('is-paused', isPaused);
}

/* ── Update ──────────────────────────────────────────────────── */
function update() {
  if (paused || gameOver) return;

  // — Mouvements raquettes via physics.movePaddle() —
  if (keys['w'] || keys['W']) p1.y = movePaddle(p1.y, diff.paddleSpeed, 'up',   H, PH);
  if (keys['s'] || keys['S']) p1.y = movePaddle(p1.y, diff.paddleSpeed, 'down', H, PH);
  if (keys['ArrowUp'])        p2.y = movePaddle(p2.y, diff.paddleSpeed, 'up',   H, PH);
  if (keys['ArrowDown'])      p2.y = movePaddle(p2.y, diff.paddleSpeed, 'down', H, PH);

  ball.x += ball.vx;
  ball.y += ball.vy;

  // — Rebonds muraux via physics.bounceOffWalls() —
  Object.assign(ball, bounceOffWalls(ball, H, BR));

  // — Collision raquette gauche via physics.collidesWithLeft() + bounceOffLeft() —
  if (collidesWithLeft(ball, p1, BR, PH, OFFSET, PW)) {
    const bounced     = bounceOffLeft(ball, p1, PH);
    const accelerated = accelerate(bounced.vx, bounced.vy, diff.acceleration);
    ball.vx = accelerated.vx;
    ball.vy = accelerated.vy;
  }

  // — Collision raquette droite via physics.collidesWithRight() + bounceOffRight() —
  if (collidesWithRight(ball, p2, BR, PH, OFFSET, PW, W)) {
    const bounced     = bounceOffRight(ball, p2, PH);
    const accelerated = accelerate(bounced.vx, bounced.vy, diff.acceleration);
    ball.vx = accelerated.vx;
    ball.vy = accelerated.vy;
  }

  // — Points —
  if (ball.x + BR < 0) {
    spawnParticles(60, ball.y, p2.color);
    p2.score++;
    updateScoreDisplay();
    if (p2.score >= WIN) { endGame('p2'); return; }
    resetBall(1);
  }
  if (ball.x - BR > W) {
    spawnParticles(W - 60, ball.y, p1.color);
    p1.score++;
    updateScoreDisplay();
    if (p1.score >= WIN) { endGame('p1'); return; }
    resetBall(-1);
  }

  updateParticles();
}

function endGame(winnerId) {
  gameOver = true;
  winner   = (winnerId === 'p1' ? prefs.p1Name : prefs.p2Name) + t('wins');
  setPauseButtonState(false);
  AudioManager.stop();
  AudioManager.play('victory');
}

/* ── Rendu ───────────────────────────────────────────────────── */
function cssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = cssVar('--canvas-bg');
  ctx.fillRect(0, 0, W, H);

  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = cssVar('--divider');
  ctx.lineWidth   = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = p1.color;
  ctx.beginPath();
  ctx.roundRect(OFFSET, p1.y, PW, PH, 4);
  ctx.fill();

  ctx.fillStyle = p2.color;
  ctx.beginPath();
  ctx.roundRect(W - OFFSET - PW, p2.y, PW, PH, 4);
  ctx.fill();

  ctx.fillStyle = ball.color;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, BR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth   = 1.5;
  ctx.stroke();

  particles.forEach(p => {
    ctx.globalAlpha = p.life;
    ctx.fillStyle   = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  if (paused && !gameOver) drawOverlay(t('pause_title'), t('pause_sub'));
  if (gameOver)            drawOverlay(winner, t('restart_hint'));
}

function drawOverlay(title, subtitle) {
  ctx.fillStyle = 'rgba(0,0,0,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = cssVar('--text');
  ctx.font      = '40px "Share Tech Mono", monospace';
  ctx.fillText(title, W / 2, H / 2 - 14);
  ctx.fillStyle = cssVar('--text-muted');
  ctx.font      = '14px "Share Tech Mono", monospace';
  ctx.fillText(subtitle, W / 2, H / 2 + 22);
}

/* ── Boucle ──────────────────────────────────────────────────── */
function loop() { update(); draw(); requestAnimationFrame(loop); }

/* ── Clavier ─────────────────────────────────────────────────── */
document.addEventListener('keydown', e => {
  keys[e.key] = true;
  if (['ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
  if (e.key === 'Escape') togglePause();
});
document.addEventListener('keyup', e => { keys[e.key] = false; });

/* ── Boutons ─────────────────────────────────────────────────── */
document.getElementById('pauseBtn').addEventListener('click', togglePause);
document.getElementById('settingsBtn').addEventListener('click', () => {
  AudioManager.stop(); window.location.href = 'settings.html';
});
document.getElementById('restartBtn').addEventListener('click', () => {
  AudioManager.stop(); AudioManager.play('game'); initGame();
});
document.getElementById('menuBtn').addEventListener('click', () => {
  AudioManager.stop(); window.location.href = 'index.html';
});

/* ── Démarrage ───────────────────────────────────────────────── */
document.body.setAttribute('data-theme', prefs.theme);
document.getElementById('p1Name').textContent    = prefs.p1Name;
document.getElementById('p2Name').textContent    = prefs.p2Name;
document.getElementById('diffBadge').textContent = t(diff.id);

AudioManager.init();
AudioManager.play('game');
initGame();
loop();
