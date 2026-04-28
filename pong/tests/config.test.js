/**
 * config.test.js
 * Seuls les tests qui peuvent vraiment casser.
 */

describe('getSkinColor() — comportement thème clair/sombre', () => {

  const classic = SKINS.paddles.find(s => s.id === 'classic');

  test('Classic dark → blanc, light → noir : couleurs opposées', () => {
    const dark  = getSkinColor(classic, 'dark');
    const light = getSkinColor(classic, 'light');
    expect(dark).not.toBe(light);
    // Si quelqu'un met la même couleur pour les deux thèmes,
    // le skin devient invisible sur l'un des fonds
  });

  test('aucun skin paddle n\'a la même couleur en dark et en light', () => {
    SKINS.paddles.forEach(skin => {
      expect(skin.darkColor).not.toBe(skin.lightColor);
    });
  });

  test('aucun skin balle n\'a la même couleur en dark et en light', () => {
    SKINS.balls.forEach(skin => {
      expect(skin.darkColor).not.toBe(skin.lightColor);
    });
  });

});

describe('DIFFICULTY — ce qui peut casser le jeu si mal configuré', () => {

  test('easy est bien plus lent qu\'extreme', () => {
    expect(DIFFICULTY.easy.ballSpeed).toBeLessThan(DIFFICULTY.extreme.ballSpeed);
  });

  test('easy.acceleration = 0 sinon la balle accélère quand même', () => {
    expect(DIFFICULTY.easy.acceleration).toBe(0);
  });

  test('aucune difficulté n\'a une vitesse de balle à 0 ou négative', () => {
    Object.values(DIFFICULTY).forEach(d => {
      expect(d.ballSpeed).toBeGreaterThan(0);
    });
  });

  test('la vitesse de balle ne dépasse pas 15 (balle injouable)', () => {
    Object.values(DIFFICULTY).forEach(d => {
      expect(d.ballSpeed).toBeLessThan(15);
    });
  });

});
