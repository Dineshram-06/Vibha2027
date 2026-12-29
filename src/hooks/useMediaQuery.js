import { useCallback, useSyncExternalStore } from 'react';

export const PHONE_AND_TABLET = '(max-width: 1023px)';
export const PHONE = '(max-width: 730px)';
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** True while the CSS media query matches. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}
