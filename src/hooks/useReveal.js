import { useLayoutEffect, useRef } from 'react';
import { PHONE, REDUCED_MOTION } from './useMediaQuery.js';

const LAPTOP_START = {
  up: 'translateY(44px)',
  left: 'translateX(-56px)',
  right: 'translateX(56px)',
  zoom: 'scale(0.9)',
};
// Shorter moves and quicker timing for a small screen scrolled by thumb.
const PHONE_START = {
  up: 'translateY(30px) scale(0.97)',
  left: 'translateX(-24px)',
  right: 'translateX(24px)',
  zoom: 'scale(0.95)',
};

/**
 * Animates parts of a section the first time each one scrolls into view.
 * Put the returned ref on the section and data-reveal="up | left | right | zoom"
 * on the parts (or on the section itself).
 *
 * Columns stack into tall blocks on phones. Add data-reveal-each to such a block
 * and its children rise in one by one there instead of all at once.
 */
export function useReveal() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) return undefined;
    const section = ref.current;
    const isPhone = window.matchMedia(PHONE).matches;
    const start = isPhone ? PHONE_START : LAPTOP_START;
    const duration = isPhone ? 600 : 800;
    const stagger = isPhone ? 70 : 90; // ms between items that appear together

    const marked = [...section.querySelectorAll('[data-reveal]')];
    if (section.matches('[data-reveal]')) marked.unshift(section);
    const items = marked.flatMap((item) =>
      isPhone && 'revealEach' in item.dataset ? [...item.children] : [item],
    );

    // Paused on the first frame, so an item stays invisible until it is reached.
    const animations = new Map(
      items.map((item) => {
        const animation = item.animate(
          [
            { opacity: 0, transform: start[item.dataset.reveal ?? 'up'] },
            { opacity: 1, transform: 'none' },
          ],
          { duration, easing: 'cubic-bezier(.2,.74,.17,1)', fill: 'backwards' },
        );
        animation.pause();
        return [item, animation];
      }),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            observer.unobserve(target);
            const animation = animations.get(target);
            animation.effect.updateTiming({ delay: index * stagger });
            animation.play();
          });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return ref;
}
