import { useLayoutEffect, useRef } from 'react';

/**
 * Keeps the liquid pill in Tabs.css under the selected button. Put the returned
 * ref on the row. It sets --left and --right (distances from the row's edges)
 * and data-moving="left | right" while the pill flows to a new button.
 */
export function useLiquidPill(buttons, activeIndex) {
  const listRef = useRef(null);
  const shownIndex = useRef(activeIndex);

  useLayoutEffect(() => {
    const list = listRef.current;
    const place = () => {
      const button = buttons.current[activeIndex];
      list.style.setProperty('--left', `${button.offsetLeft}px`);
      list.style.setProperty(
        '--right',
        `${list.clientWidth - button.offsetLeft - button.offsetWidth}px`,
      );
    };

    if (shownIndex.current !== activeIndex) {
      list.dataset.moving = activeIndex > shownIndex.current ? 'right' : 'left';
      shownIndex.current = activeIndex;
    }
    place();

    // Follow size changes (rotation, late fonts) at once, without flowing.
    let width = list.clientWidth;
    const observer = new ResizeObserver(() => {
      const sizeChanged = list.clientWidth !== width;
      width = list.clientWidth;
      if (sizeChanged) delete list.dataset.moving;
      place();
    });
    observer.observe(list);
    buttons.current.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [buttons, activeIndex]);

  return listRef;
}
