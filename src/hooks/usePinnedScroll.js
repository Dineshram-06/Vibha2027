import { useLayoutEffect, useRef } from 'react';
import { startPinnedScroll } from '../animations/pinnedScroll.js';

/**
 * Runs animations/pinnedScroll.js. Put stageRef on the sticky screen and viewportRef
 * on the clipped box in it. The list starts from the top again when `contentKey` changes.
 */
export function usePinnedScroll(sectionRef, contentKey) {
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const pinned = useRef(null);
  const shownKey = useRef(contentKey);

  useLayoutEffect(() => {
    pinned.current = startPinnedScroll({
      section: sectionRef.current,
      stage: stageRef.current,
      viewport: viewportRef.current,
    });
    return () => pinned.current.stop();
  }, [sectionRef]);

  useLayoutEffect(() => {
    if (shownKey.current === contentKey) return;
    shownKey.current = contentKey;
    pinned.current.restart();
  }, [contentKey]);

  return { stageRef, viewportRef };
}
