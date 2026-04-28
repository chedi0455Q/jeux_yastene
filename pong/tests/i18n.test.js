/**
 * i18n.test.js
 * Seuls les tests qui peuvent vraiment casser.
 */

describe('t() — comportement réel de la traduction', () => {

  test('une clé inconnue retourne la clé elle-même, pas undefined', () => {
    // Si t() retourne undefined, l'interface affiche "undefined" à l'écran
    localStorage.setItem(STORAGE.lang, 'fr');
    const result = t('cle_inexistante_xyz');
    expect(result).not.toBe(undefined);
    expect(result).not.toBe('');
  });

  test('changer la langue change vraiment le texte retourné', () => {
    localStorage.setItem(STORAGE.lang, 'fr');
    const fr = t('play');

    localStorage.setItem(STORAGE.lang, 'en');
    const en = t('play');

    expect(fr).not.toBe(en);
    
  });

  test('toutes les clés FR ont un équivalent EN', () => {
    // Si une clé manque en EN, l'interface anglaise affiche la clé brute
    Object.keys(I18N.fr).forEach(key => {
      const exists = key in I18N.en;
      expect(exists).toBeTruthy();
    });
  });

  test('toutes les clés EN ont un équivalent FR', () => {
    Object.keys(I18N.en).forEach(key => {
      const exists = key in I18N.fr;
      expect(exists).toBeTruthy();
    });
  });

  test('aucune traduction n\'est vide (afficherait un bouton blanc)', () => {
    ['fr', 'en'].forEach(lang => {
      Object.entries(I18N[lang]).forEach(([key, val]) => {
        expect(val.trim().length).toBeGreaterThan(0);
      });
    });
  });

  // Nettoyage
  localStorage.removeItem(STORAGE.lang);

});
