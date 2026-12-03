import { ANIMATIONS, getAnimationBySlug } from './animations';

describe('animation registry', () => {
  it('uses a unique slug for every registered animation', () => {
    const slugs = ANIMATIONS.map((animation) => animation.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('provides source for all code tabs and resolves unknown slugs safely', () => {
    for (const animation of ANIMATIONS) {
      expect(animation.code.html.length).toBeGreaterThan(0);
      expect(animation.code.css.length).toBeGreaterThan(0);
      expect(animation.code.js.length).toBeGreaterThan(0);
      expect(getAnimationBySlug(animation.slug)).toBe(animation);
    }

    expect(getAnimationBySlug('not-registered')).toBeUndefined();
  });
});
