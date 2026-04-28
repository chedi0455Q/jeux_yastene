

/**
 * @param {string}   containerId  – ID de l'élément conteneur
 * @param {Object[]} items        – Tableau de skins (depuis SKINS dans config.js)
 * @param {string}   storageKey   – Clé localStorage
 * @param {string}   defaultId    – Skin sélectionné par défaut
 * @param {boolean}  isPaddle     – true → forme raquette, false → cercle (balle)
 * @param {string}   theme        – 'dark' | 'light'
 */
function buildSkinGrid(containerId, items, storageKey, defaultId, isPaddle, theme) {
  const container = document.getElementById(containerId);
  container.innerHTML = ''; // vider en cas de re-rendu (changement de thème)

  const savedId = localStorage.getItem(storageKey) || defaultId;

  items.forEach(skin => {
    const card = document.createElement('button');
    card.className   = 'skin-card' + (skin.id === savedId ? ' is-selected' : '');
    card.dataset.id  = skin.id;

    const color    = getSkinColor(skin, theme);
    const dotClass = isPaddle ? 'skin-dot skin-dot--paddle' : 'skin-dot';

    card.innerHTML = `
      <span class="${dotClass}" style="background:${color}"></span>
      <span>${skin.label}</span>
    `;

    card.addEventListener('click', () => {
      container.querySelectorAll('.skin-card').forEach(c => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
      localStorage.setItem(storageKey, skin.id);
    });

    container.appendChild(card);
  });
}

/** Reconstruit toutes les grilles (utile si le thème change dans settings). */
function buildAllGrids() {
  const theme = document.body.getAttribute('data-theme') || 'dark';
  buildSkinGrid('grid-p1',   SKINS.paddles, STORAGE.p1Paddle, 'classic', true,  theme);
  buildSkinGrid('grid-p2',   SKINS.paddles, STORAGE.p2Paddle, 'cyan',    true,  theme);
  buildSkinGrid('grid-ball', SKINS.balls,   STORAGE.ball,     'classic', false, theme);
}

/* ── Initialisation ─────────────────────────────────────────── */
function init() {
  const theme = localStorage.getItem(STORAGE.theme) || 'dark';
  document.body.setAttribute('data-theme', theme);
  applyTranslations();

  buildAllGrids();

  document.getElementById('backBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  // Musique du menu (même piste que l'accueil)
  AudioManager.init();
  AudioManager.play('menu');
}

document.addEventListener('DOMContentLoaded', init);
