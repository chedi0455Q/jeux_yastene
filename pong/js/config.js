
const SKINS = {
  paddles: [
    { id: 'classic', label: 'CLASSIC', darkColor: '#ffffff', lightColor: '#111111' },
    { id: 'cyan',    label: 'NEON',    darkColor: '#00c8ff', lightColor: '#0099cc' },
    { id: 'fire',    label: 'FIRE',    darkColor: '#ff5e1a', lightColor: '#e04a0a' },
    { id: 'matrix',  label: 'MATRIX',  darkColor: '#00ff88', lightColor: '#00aa55' },
    { id: 'purple',  label: 'PURPLE',  darkColor: '#b06aff', lightColor: '#7733cc' },
    { id: 'gold',    label: 'GOLD',    darkColor: '#ffd700', lightColor: '#b89000' },
  ],
  balls: [
    { id: 'classic', label: 'CLASSIC', darkColor: '#ffffff', lightColor: '#111111' },
    { id: 'cyan',    label: 'NEON',    darkColor: '#00c8ff', lightColor: '#0099cc' },
    { id: 'fire',    label: 'FIREBALL',darkColor: '#ffcc00', lightColor: '#cc8800' },
    { id: 'matrix',  label: 'MATRIX',  darkColor: '#00ff88', lightColor: '#00aa55' },
    { id: 'pink',    label: 'PINK',    darkColor: '#ff6af0', lightColor: '#cc22cc' },
    { id: 'red',     label: 'RED HOT', darkColor: '#ff4040', lightColor: '#cc1010' },
  ],
};

/**
 * Retourne la couleur d'un skin selon le thème actif.
 * @param {{ darkColor: string, lightColor: string }} skin
 * @param {string} theme  'dark' | 'light'
 * @returns {string}
 */
function getSkinColor(skin, theme) {
  return theme === 'light' ? skin.lightColor : skin.darkColor;
}

/* ── Niveaux de difficulté ──────────────────────────────────── */
const DIFFICULTY = {
  easy: {
    id:           'easy',
    ballSpeed:    3.5,
    acceleration: 0,
    paddleSpeed:  4,
  },
  medium: {
    id:           'medium',
    ballSpeed:    5.5,
    acceleration: 0.015,   // +1.5 % vitesse par échange
    paddleSpeed:  5,
  },
  extreme: {
    id:           'extreme',
    ballSpeed:    8.5,
    acceleration: 0.04,    // +4 % vitesse par échange
    paddleSpeed:  6,
  },
};

/* ── Paramètres physiques du canvas ─────────────────────────── */
const GAME_CONFIG = {
  canvasWidth:   700,
  canvasHeight:  420,
  paddleWidth:   12,
  paddleHeight:  80,
  ballRadius:    9,
  paddleOffset:  20,
  winScore:      7,
};

/* ── Clés localStorage ──────────────────────────────────────── */
const STORAGE = {
  theme:      'pong_theme',
  p1Paddle:   'pong_p1_paddle',
  p2Paddle:   'pong_p2_paddle',
  ball:       'pong_ball',
  difficulty: 'pong_difficulty',
  p1Name:     'pong_p1_name',
  p2Name:     'pong_p2_name',
  sound:      'pong_sound',
  lang:       'pong_lang',
};
