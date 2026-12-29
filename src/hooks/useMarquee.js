import { useEffect, useRef } from 'react';
import { startMarquee } from '../animations/marquee.js';
import { REDUCED_MOTION, useMediaQuery } from './useMediaQuery.js';

/** Runs the endless row in animations/marquee.js. Put the returned ref on the clipped box. */
export function useMarquee({ speed, dwell = 0 }) {
  const ref = useRef(null);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  useEffect(
    () => startMarquee(ref.current, { speed, dwell, autoplay: !reducedMotion }),
    [speed, dwell, reducedMotion],
  );

  return ref;
}
