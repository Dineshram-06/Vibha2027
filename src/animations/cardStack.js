// Phone and tablet hero: the cards sit in a stack. Each scroll step peels the
// top one off: it is thrown aside like a swiped card, left and right in turn.
// The last card stays, above the countdown.

const STEP = 20; // px each card behind sits lower
const SHRINK = 0.05; // how much smaller each card behind is
const THROW = 118; // how far a peeled card travels sideways, in % of its width
const LIFT = 46; // px a peeled card rises
const SPIN = 16; // degrees a peeled card turns

/** Starts the animation and returns a function that stops it. */
export function startCardStack({ deck, stage, cards }) {
  let frame = 0;

  const draw = () => {
    frame = 0;
    const range = Math.max(1, deck.offsetHeight - stage.offsetHeight);
    const scrolled = Math.min(Math.max(-deck.getBoundingClientRect().top, 0), range);
    const progress = (scrolled / range) * (cards.length - 1);

    cards.forEach((card, index) => {
      const behind = index - progress; // 0 is on top; below 0 is being peeled
      card.style.zIndex = String(cards.length - index);
      if (behind >= 0) {
        card.style.transform = `translate3d(0,${(behind * STEP).toFixed(2)}px,0) scale(${(1 - behind * SHRINK).toFixed(4)})`;
        card.style.opacity = '1';
        card.style.filter = `brightness(${(1 - behind * 0.05).toFixed(3)})`;
      } else {
        const peeled = Math.min(-behind, 1);
        const thrown = peeled * peeled * (3 - 2 * peeled); // eases in and out
        const side = index % 2 ? 1 : -1;
        card.style.transform =
          `translate3d(${(side * thrown * THROW).toFixed(2)}%,${(-thrown * LIFT).toFixed(2)}px,0) ` +
          `rotate(${(side * thrown * SPIN).toFixed(2)}deg)`;
        // Solid while it moves, so the next card is not seen through it.
        card.style.opacity = (1 - Math.max(0, (thrown - 0.7) / 0.3)).toFixed(3);
        card.style.filter = 'none';
      }
    });
  };
  const queue = () => {
    frame ||= requestAnimationFrame(draw);
  };

  draw();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', queue);
    window.removeEventListener('resize', queue);
  };
}
