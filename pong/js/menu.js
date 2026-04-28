

const DIFF_DESC_KEYS = {
  easy:    'desc_easy',
  medium:  'desc_medium',
  extreme: 'desc_extreme',
};

/* ── Difficulté ─────────────────────────────────────────────── */
function initDifficulty() {
  const saved  = localStorage.getItem(STORAGE.difficulty) || 'medium';
  const descEl = document.getElementById('diffDesc');

  document.querySelectorAll('.btn--diff').forEach(btn => {
    const id = btn.dataset.diff;
    btn.classList.toggle('is-selected', id === saved);

    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn--diff').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      localStorage.setItem(STORAGE.difficulty, id);
      descEl.textContent = t(DIFF_DESC_KEYS[id]);
    });
  });

  // Afficher la description initiale
  descEl.textContent = t(DIFF_DESC_KEYS[saved]);
}

/* ── Champs prénoms ─────────────────────────────────────────── */
function initNameInputs() {
  const p1Input = document.getElementById('p1NameInput');
  const p2Input = document.getElementById('p2NameInput');

  p1Input.value = localStorage.getItem(STORAGE.p1Name) || '';
  p2Input.value = localStorage.getItem(STORAGE.p2Name) || '';

  p1Input.addEventListener('input', () => localStorage.setItem(STORAGE.p1Name, p1Input.value.trim()));
  p2Input.addEventListener('input', () => localStorage.setItem(STORAGE.p2Name, p2Input.value.trim()));
}

/* ── Initialisation ─────────────────────────────────────────── */
function init() {
  // Appliquer le thème et la langue sauvegardés
  const theme = localStorage.getItem(STORAGE.theme) || 'dark';
  document.body.setAttribute('data-theme', theme);
  applyTranslations();

  initDifficulty();
  initNameInputs();

  // Navigation
  document.getElementById('btnSkins').addEventListener('click',    () => { window.location.href = 'skins.html';    });
  document.getElementById('btnSettings').addEventListener('click', () => { window.location.href = 'settings.html'; });
  document.getElementById('playBtn').addEventListener('click',     () => { window.location.href = 'game.html';     });

  // Musique du menu
  AudioManager.init();
  AudioManager.play('menu');
}

document.addEventListener('DOMContentLoaded', init);
