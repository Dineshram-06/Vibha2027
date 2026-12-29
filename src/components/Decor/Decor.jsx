import { useEffect, useRef } from 'react';
import { startScrollDrift } from '../../animations/scrollDrift.js';
import { PHONE_AND_TABLET, REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery.js';
import { layouts } from './layouts.js';
import './Decor.css';

/**
 * Poster shapes behind a section, moving as the page scrolls.
 * The section needs the `has-decor` class. `inside` keeps the shapes within the
 * section's own box; otherwise they use the full width of the page.
 */
export default function Decor({ name, inside = false }) {
  const ref = useRef(null);
  const isSmall = useMediaQuery(PHONE_AND_TABLET);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const shapes = layouts[name].filter(({ phone }) => !isSmall || phone !== false);

  useEffect(() => {
    if (reducedMotion) return undefined;
    return startScrollDrift(ref.current, isSmall);
  }, [isSmall, reducedMotion]);

  return (
    <div className={inside ? 'decor' : 'decor is-wide'} ref={ref} aria-hidden="true">
      {shapes.map(({ Shape, color, x, y, size, turn = 0, move = [0, 0], phone, phoneMove }, i) => {
        const place = (isSmall && phone) || { x, y };
        const [moveX, moveY] = (isSmall && phoneMove) || move;
        return (
          <svg
            key={i}
            viewBox="-50 -50 100 100"
            style={{ left: place.x, top: place.y, '--size': `${size}px` }}
            data-x={moveX}
            data-y={moveY}
            data-turn={turn}
          >
            <Shape color={color} />
          </svg>
        );
      })}
    </div>
  );
}
