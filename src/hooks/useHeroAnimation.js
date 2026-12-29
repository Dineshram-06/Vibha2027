import { useLayoutEffect, useRef } from 'react';
import { startCardArc } from '../animations/cardArc.js';
import { startCardStack } from '../animations/cardStack.js';
import { PHONE_AND_TABLET, REDUCED_MOTION, useMediaQuery } from './useMediaQuery.js';

/**
 * Runs the right card animation for the screen size: the curve on laptops, the
 * stack on phones and tablets. It writes styles directly to the elements, so
 * React does not re-render while scrolling.
 */
export function useHeroAnimation() {
  const heroRef = useRef(null);
  const isStacked = useMediaQuery(PHONE_AND_TABLET);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const cards = [...hero.querySelectorAll('.session-card')];
    const intro = hero.querySelector('.hero-intro');
    const elements = {
      hero,
      intro,
      cards,
      stage: hero.querySelector('.card-stage'),
      deck: hero.querySelector('.card-deck'),
      clock: hero.querySelector('.hero-actions'),
    };

    const stop = isStacked ? startCardStack(elements) : startCardArc(elements, reducedMotion);

    return () => {
      stop();
      [intro, elements.clock, ...cards].forEach((element) => {
        ['transform', 'opacity', 'filter', 'z-index'].forEach((property) =>
          element.style.removeProperty(property),
        );
      });
    };
  }, [isStacked, reducedMotion]);

  return heroRef;
}
