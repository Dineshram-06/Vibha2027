// Laptop hero: the cards fan out into a wide curve above the countdown.
// Scrolling gathers them together and lifts them away, while the countdown
// glides to the middle of the screen and grows.

const CURVE = (62 * Math.PI) / 180; // half-width of the curve, as an angle
const TILT = 22; // degrees the end cards lean
const CLOCK_GROWTH = 0.4; // how much larger the countdown ends up
const FOLLOW = 9; // how quickly the cards catch up with the scroll position

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const smooth = (t) => t * t * (3 - 2 * t);

/** Reads the layout once. Only needed again when the page size changes. */
function measure({ hero, deck, clock, cards }) {
  // Measure the countdown where the CSS puts it, not where the scroll moved it.
  const clockTransform = clock.style.transform;
  clock.style.transform = '';
  const deckBox = deck.getBoundingClientRect();
  const clockBox = clock.getBoundingClientRect();
  clock.style.transform = clockTransform;
  const width = cards[0].offsetWidth;
  const height = cards[0].offsetHeight;

  const centreX = clockBox.left + clockBox.width / 2;
  // As wide as possible without the end cards passing the screen edge.
  const radius = Math.min(width * 1.96, window.innerWidth - 24 - centreX - width * 0.66);
  const highest = height / 2 + 20;
  const room = clockBox.top - deckBox.top - 44 - height * 0.62 - highest;
  const drop = Math.max(40, Math.min(room, radius * 0.6));

  return {
    heroTop: hero.getBoundingClientRect().top + window.scrollY,
    scrollRange: Math.max(1, hero.offsetHeight - window.innerHeight),
    // Positions are relative to the centre of the deck.
    x: centreX - deckBox.left - deckBox.width / 2,
    // Any spare height goes above the curve, so it sits close to the countdown.
    peak: highest + Math.max(0, room - drop) * 0.9 - deckBox.height / 2,
    radius,
    drop,
    // How far the countdown travels to reach the middle of the screen.
    clockX: document.documentElement.clientWidth / 2 - centreX,
    clockY: deckBox.top + deckBox.height / 2 - (clockBox.top + clockBox.height / 2),
  };
}

function draw({ intro, clock, cards }, layout, progress, seconds, startedAt, reducedMotion) {
  const { x, peak, radius, drop } = layout;
  const gather = smooth(progress);
  const middle = (cards.length - 1) / 2;

  const introFade = clamp(progress / 0.4);
  intro.style.opacity = (1 - introFade).toFixed(3);
  intro.style.transform = `translate3d(0,${(-26 - introFade * 54).toFixed(2)}px,0)`;

  const glide = reducedMotion ? 0 : smooth(clamp((progress - 0.12) / 0.78));
  clock.style.transform =
    `translate(-50%,0) translate3d(${(layout.clockX * glide).toFixed(2)}px,${(layout.clockY * glide).toFixed(2)}px,0) ` +
    `scale(${(1 + CLOCK_GROWTH * glide).toFixed(4)})`;

  cards.forEach((card, index) => {
    const side = (index - middle) / middle; // -1 is the left end, 1 the right end
    const entered = reducedMotion ? 1 : smooth(clamp((seconds - startedAt - index * 0.08) / 0.6));
    const spread = entered * (1 - gather); // 1 is the full curve, 0 is gathered
    const angle = side * CURVE;
    const float = reducedMotion ? 0 : Math.sin(seconds * 0.75 + index * 1.3) * 4 * spread;

    const curveX = (Math.sin(angle) / Math.sin(CURVE)) * radius;
    const curveY = ((1 - Math.cos(angle)) / (1 - Math.cos(CURVE))) * drop + float;
    const left = x + curveX * spread + layout.clockX * glide;
    const top = peak + drop * 0.5 + (curveY - drop * 0.5) * spread - gather * gather * 360;
    const scale = (0.82 + 0.18 * spread) * (1 - 0.1 * gather);

    card.style.transform =
      `translate(-50%,-50%) translate3d(${left.toFixed(2)}px,${top.toFixed(2)}px,0) ` +
      `rotate(${(side * TILT * spread).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    card.style.opacity = (entered * (1 - Math.max(0, (gather - 0.45) / 0.55))).toFixed(3);
    card.style.zIndex = String(20 - Math.round(Math.abs(side) * 8));
  });
}

/** Starts the animation and returns a function that stops it. */
export function startCardArc(elements, reducedMotion) {
  const { hero, deck, clock } = elements;
  let layout = measure(elements);
  let frame = 0;
  let lastTime = 0;

  const scrollProgress = () => clamp((window.scrollY - layout.heroTop) / layout.scrollRange);
  let progress = scrollProgress();
  const startedAt = performance.now() / 1000;

  const tick = (time) => {
    const elapsed = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    const target = scrollProgress();
    // Same glide on 60, 90 and 120 Hz screens.
    progress += (target - progress) * (1 - Math.exp(-FOLLOW * elapsed));
    if (Math.abs(target - progress) < 0.0004) progress = target;
    draw(elements, layout, progress, time / 1000, startedAt, reducedMotion);
    frame = requestAnimationFrame(tick);
  };
  const start = () => {
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const remeasure = () => {
    layout = measure(elements);
  };
  const resizeObserver = new ResizeObserver(remeasure);
  resizeObserver.observe(deck);
  resizeObserver.observe(clock);
  window.addEventListener('resize', remeasure);

  // Rest while the hero is off screen.
  const visibility = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  visibility.observe(hero);

  return () => {
    stop();
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('resize', remeasure);
  };
}
