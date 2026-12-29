// Holds a full-screen stage still while the page's scroll moves a long list
// inside it. When the list reaches its end, the page carries on as normal.

/** Too little height to hold still. Agenda.css uses the same limit. */
const TOO_SHORT = '(max-height: 599px)';
const FADE = 32; // px faded at an edge that hides more of the list

/**
 * section: the tall outer box. stage: the sticky screen inside it.
 * viewport: the clipped box in the stage. Its first child is the list.
 */
export function startPinnedScroll({ section, stage, viewport }) {
  const list = viewport.firstElementChild;
  const tooShort = window.matchMedia(TOO_SHORT);
  let travel = 0; // px of the list that do not fit
  let frame = 0;

  const draw = () => {
    frame = 0;
    const moved = Math.min(Math.max(-section.getBoundingClientRect().top, 0), travel);
    list.style.transform = travel ? `translate3d(0,${-moved.toFixed(1)}px,0)` : '';
    viewport.style.setProperty('--fade-top', `${Math.min(moved, FADE)}px`);
    viewport.style.setProperty('--fade-bottom', `${Math.min(travel - moved, FADE)}px`);
  };
  const measure = () => {
    travel = tooShort.matches ? 0 : Math.max(list.offsetHeight - viewport.clientHeight, 0);
    section.style.height = travel ? `${stage.offsetHeight + travel}px` : '';
    draw();
  };
  const queue = () => {
    frame ||= requestAnimationFrame(draw);
  };

  const sizes = new ResizeObserver(measure);
  sizes.observe(list);
  sizes.observe(viewport);
  tooShort.addEventListener('change', measure);
  window.addEventListener('scroll', queue, { passive: true });
  measure();

  return {
    /** Call after the list's content changes: shows it from the top, with the stage in place. */
    restart() {
      measure();
      const { top } = section.getBoundingClientRect();
      if (top < 0 && !tooShort.matches) window.scrollBy({ top, behavior: 'instant' });
      draw();
    },
    stop() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      tooShort.removeEventListener('change', measure);
      window.removeEventListener('scroll', queue);
      section.style.height = '';
      list.style.transform = '';
    },
  };
}
