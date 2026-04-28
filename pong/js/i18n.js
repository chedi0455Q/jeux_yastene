

const I18N = {
  fr: {
    /* ── Menu ── */
    subtitle:       '2 JOUEURS · LOCAL',
    difficulty:     'DIFFICULTÉ',
    easy:           'FACILE',
    medium:         'MOYEN',
    extreme:        'EXTRÊME',
    desc_easy:      'Balle lente · sans accélération',
    desc_medium:    'Vitesse normale · légère accélération',
    desc_extreme:   'Balle rapide · accélération forte',
    player1:        'JOUEUR 1',
    player2:        'JOUEUR 2',
    p1_hint:        'W / S',
    p2_hint:        '↑ / ↓',
    p1_placeholder: 'Prénom J1',
    p2_placeholder: 'Prénom J2',
    play:           '▶ JOUER',
    btn_skins:      '🎨 SKINS',
    btn_settings:   '⚙ RÉGLAGES',
    footer_menu:    'Premier à 7 points · ÉCHAP pour pause',

    /* ── Skins ── */
    skins_title:    'SKINS',
    skins_p1:       'JOUEUR 1',
    skins_p2:       'JOUEUR 2',
    skins_ball:     'BALLE',
    back:           '← RETOUR',

    /* ── Paramètres ── */
    settings_title: 'PARAMÈTRES',
    sound:          'SON',
    sound_on:       'ACTIVÉ',
    sound_off:      'COUPÉ',
    theme_label:    'THÈME',
    theme_dark:     'SOMBRE',
    theme_light:    'CLAIR',
    lang_label:     'LANGUE',

    /* ── Jeu ── */
    restart:        '↺ RESTART',
    menu:           '← MENU',
    pause_title:    'PAUSE',
    pause_sub:      'Appuyez sur ÉCHAP pour reprendre',
    wins:           ' GAGNE !',
    restart_hint:   'Cliquez RESTART pour rejouer',
    footer_game:    'ÉCHAP : pause',
  },

  en: {
    /* ── Menu ── */
    subtitle:       '2 PLAYERS · LOCAL',
    difficulty:     'DIFFICULTY',
    easy:           'EASY',
    medium:         'MEDIUM',
    extreme:        'EXTREME',
    desc_easy:      'Slow ball · no acceleration',
    desc_medium:    'Normal speed · slight acceleration',
    desc_extreme:   'Fast ball · heavy acceleration',
    player1:        'PLAYER 1',
    player2:        'PLAYER 2',
    p1_hint:        'W / S',
    p2_hint:        '↑ / ↓',
    p1_placeholder: 'P1 name',
    p2_placeholder: 'P2 name',
    play:           '▶ PLAY',
    btn_skins:      '🎨 SKINS',
    btn_settings:   '⚙ SETTINGS',
    footer_menu:    'First to 7 points · ESC to pause',

    /* ── Skins ── */
    skins_title:    'SKINS',
    skins_p1:       'PLAYER 1',
    skins_p2:       'PLAYER 2',
    skins_ball:     'BALL',
    back:           '← BACK',

    /* ── Settings ── */
    settings_title: 'SETTINGS',
    sound:          'SOUND',
    sound_on:       'ON',
    sound_off:      'OFF',
    theme_label:    'THEME',
    theme_dark:     'DARK',
    theme_light:    'LIGHT',
    lang_label:     'LANGUAGE',

    /* ── Game ── */
    restart:        '↺ RESTART',
    menu:           '← MENU',
    pause_title:    'PAUSE',
    pause_sub:      'Press ESC to resume',
    wins:           ' WINS!',
    restart_hint:   'Click RESTART to play again',
    footer_game:    'ESC : pause',
  },
};

/** Retourne la traduction d'une clé dans la langue active. */
function t(key) {
  const lang = localStorage.getItem(STORAGE.lang) || 'fr';
  return I18N[lang]?.[key] ?? I18N.fr[key] ?? key;
}

/**
 * Met à jour tous les éléments [data-i18n] et [data-i18n-placeholder] du DOM.
 * À appeler après chaque changement de langue.
 */
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
}
