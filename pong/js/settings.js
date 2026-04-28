

/**
 * Crée un toggle ON/OFF et gère ses interactions.
 * @param {string}   trackId    – ID de l'élément .toggle-track
 * @param {string}   valueId    – ID de l'élément affichant la valeur textuelle
 * @param {boolean}  initial    – État initial (true = activé)
 * @param {string}   labelOn    – Clé i18n quand activé
 * @param {string}   labelOff   – Clé i18n quand désactivé
 * @param {function} onChange   – Callback(newValue: boolean)
 */
function createToggle(trackId, valueId, initial, labelOn, labelOff, onChange) {
  const track   = document.getElementById(trackId);
  const valueEl = document.getElementById(valueId);

  function update(active) {
    track.classList.toggle('is-active', active);
    valueEl.textContent = t(active ? labelOn : labelOff);
  }

  update(initial);

  track.addEventListener('click', () => {
    const next = !track.classList.contains('is-active');
    update(next);
    onChange(next);
  });
}

/* ── Son ─────────────────────────────────────────────────────── */
function initSound() {
  const isSoundOn = localStorage.getItem(STORAGE.sound) !== 'off';
  createToggle(
    'soundTrack', 'soundValue',
    isSoundOn,
    'sound_on', 'sound_off',
    isOn => { AudioManager.setMuted(!isOn); }
  );
}

/* ── Thème ──────────────────────────────────────────────────── */
function initTheme() {
  const isDark = (localStorage.getItem(STORAGE.theme) || 'dark') === 'dark';
  createToggle(
    'themeTrack', 'themeValue',
    isDark,
    'theme_dark', 'theme_light',
    isDarkNow => {
      const theme = isDarkNow ? 'dark' : 'light';
      localStorage.setItem(STORAGE.theme, theme);
      document.body.setAttribute('data-theme', theme);
    }
  );
}

/* ── Langue ─────────────────────────────────────────────────── */
function initLanguage() {
  const savedLang = localStorage.getItem(STORAGE.lang) || 'fr';

  document.querySelectorAll('.btn--lang').forEach(btn => {
    btn.classList.toggle('is-selected', btn.dataset.lang === savedLang);

    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn--lang').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      localStorage.setItem(STORAGE.lang, btn.dataset.lang);
      applyTranslations(); // re-traduire toute la page à la volée
    });
  });
}

/* ── Initialisation ─────────────────────────────────────────── */
function init() {
  const theme = localStorage.getItem(STORAGE.theme) || 'dark';
  document.body.setAttribute('data-theme', theme);
  applyTranslations();

  AudioManager.init();
  AudioManager.play('menu');

  initSound();
  initTheme();
  initLanguage();

  document.getElementById('backBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

document.addEventListener('DOMContentLoaded', init);
