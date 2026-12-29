// Cards on the front of a turning drum, all on one level line. The one in the middle
// is the largest and highlighted. The others turn away and get smaller towards the
// sides, where they fade out before their backs would show, while new ones come round
// from the other side. Only the person in the middle has their name and details below.
// It pauses on hover, on tap and on keyboard focus, and can be dragged or swiped.

const RADIUS = 2.3; // of the drum, in card widths
const EYE = 3.2; // distance to the front card in card widths; nearer looks deeper
const STEP = (28 * Math.PI) / 180; // from one card to the next around the drum
const TURN = 0.6; // how far the cards turn with the drum: 0 always face us, 1 fully
const FADE_FROM = 2; // cards from the middle where the fading starts
const FADE_TO = 2.7; // and where they are gone
const LINGER = 0.4; // 0 turns evenly, 1 would stop at each card
const FRICTION = 3; // how quickly a flick slows down
const TAP_PAUSE = 4000; // ms a tap holds it on a touch screen
const DRAG_THRESHOLD = 6; // px before a press counts as a drag
const DETAILS_HEIGHT = 176; // px kept free under the front card

const clamp = (value) => Math.min(Math.max(value, 0), 1);

/**
 * stage: the clipped box. Its children are the items, each holding a card and its details.
 * speed: cards per second. Negative turns the front from right to left.
 * Returns a function that stops it.
 */
export function startCylinder(stage, { speed, autoplay = true }) {
  const items = [...stage.children].map((item) => {
    const [card, details] = item.children;
    return { card, details };
  });
  const count = items.length;

  let half = 0; // half the width of the stage
  let width = 0; // of a card
  let height = 0;
  let radius = 0;
  let eye = 0;
  let middleY = 0; // the level all the cards are centred on
  let footY = 0; // the bottom of the front card
  let position = 0;
  let velocity = 0;
  let pausedUntil = 0;
  let isHovered = false;
  let isFocused = false;
  let press = null;
  let frame = 0;
  let lastTime = 0;

  const draw = () => {
    items.forEach(({ card, details }, index) => {
      const turned = (((index + position + count / 2) % count) + count) % count;
      const place = turned - count / 2; // 0 is the middle, 1 the next card to the right
      const isHidden = Math.abs(place) >= FADE_TO;
      card.style.visibility = isHidden ? 'hidden' : '';
      if (isHidden) {
        details.style.visibility = 'hidden';
        return;
      }
      const angle = place * STEP;
      const x = radius * Math.sin(angle);
      const depth = radius * (1 - Math.cos(angle));
      const near = clamp(1 - Math.abs(place));
      const focus = near * near * (3 - 2 * near); // 1 in front, 0 one card away

      card.style.transform =
        `translate(${half}px,${middleY}px) perspective(${eye}px) ` +
        `translate3d(${x.toFixed(2)}px,0,${(-depth).toFixed(2)}px) ` +
        `rotateY(${(angle * TURN).toFixed(4)}rad) translate(-50%,-50%)`;
      card.style.opacity = clamp((FADE_TO - Math.abs(place)) / (FADE_TO - FADE_FROM)).toFixed(3);
      card.style.zIndex = Math.round(1000 - Math.abs(place) * 100);
      card.style.setProperty('--focus', focus.toFixed(3));
      card.style.setProperty('--shade', (depth / radius).toFixed(3));

      // The details fade out before the next person's fade in.
      const shown = clamp(focus * 2.4 - 1.4);
      details.style.visibility = shown ? '' : 'hidden';
      if (!shown) return;
      const footX = (x * eye) / (eye + depth);
      details.style.opacity = shown.toFixed(3);
      details.style.transform =
        `translate3d(${(half + footX).toFixed(1)}px,${(footY + 18).toFixed(1)}px,0) translateX(-50%)`;
    });
  };

  const measure = () => {
    if (!stage.clientWidth) return;
    half = stage.clientWidth / 2;
    width = items[0].card.offsetWidth;
    height = items[0].card.offsetHeight;
    radius = width * RADIUS;
    eye = width * EYE;
    middleY = height / 2 + 12;
    footY = middleY + height / 2;
    stage.style.height = `${Math.ceil(footY + DETAILS_HEIGHT)}px`;
    draw();
  };

  const tick = (time) => {
    const seconds = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    frame = requestAnimationFrame(tick);
    if (press?.isDragging) return;
    if (Math.abs(velocity) > 0.05) {
      position += velocity * seconds; // carries on after a flick
      velocity *= Math.exp(-FRICTION * seconds);
    } else {
      velocity = 0;
      if (!autoplay || press || isHovered || isFocused || time < pausedUntil) return;
      const pace = 1 - LINGER * Math.cos(position * 2 * Math.PI); // slow at whole numbers
      position = (position + speed * pace * seconds) % count;
    }
    draw();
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

  /** A drag of some px counted in cards, so the front card stays under the finger. */
  const toPlaces = (px) => px / (radius * STEP);

  const listeners = {
    pointerdown(event) {
      if (event.button !== 0) return;
      velocity = 0;
      press = { id: event.pointerId, startX: event.clientX, x: event.clientX, time: event.timeStamp };
    },
    pointermove(event) {
      if (press?.id !== event.pointerId) return;
      if (!press.isDragging) {
        if (Math.abs(event.clientX - press.startX) < DRAG_THRESHOLD) return;
        press.isDragging = true;
        stage.setPointerCapture(event.pointerId);
      }
      const moved = toPlaces(event.clientX - press.x);
      const seconds = Math.max(event.timeStamp - press.time, 1) / 1000;
      position += moved;
      velocity = velocity * 0.7 + (moved / seconds) * 0.3;
      press.x = event.clientX;
      press.time = event.timeStamp;
      draw();
    },
    pointerup(event) {
      if (press?.id !== event.pointerId) return;
      if (!press.isDragging && event.type === 'pointerup' && event.pointerType !== 'mouse') {
        pausedUntil = performance.now() + TAP_PAUSE;
      }
      if (event.timeStamp - press.time > 90) velocity = 0; // held still before letting go
      velocity = Math.max(-9, Math.min(9, velocity));
      press = null;
    },
    pointerenter(event) {
      if (event.pointerType === 'mouse') isHovered = true;
    },
    pointerleave() {
      isHovered = false;
    },
    focus() {
      isFocused = stage.matches(':focus-visible');
    },
    blur() {
      isFocused = false;
    },
    keydown(event) {
      const way = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
      if (!way) return;
      event.preventDefault();
      isFocused = true;
      velocity = (Math.round(position) + way - position) * FRICTION; // the next card to the front
    },
  };
  listeners.pointercancel = listeners.pointerup;
  Object.entries(listeners).forEach(([type, fn]) => stage.addEventListener(type, fn));
  // Two-finger sideways swipe on a laptop trackpad. Up and down still scrolls the page.
  const onWheel = (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    velocity = 0;
    position -= toPlaces(event.deltaX);
    draw();
  };
  stage.addEventListener('wheel', onWheel, { passive: false });

  let lastWidth = 0;
  const sizes = new ResizeObserver(() => {
    if (stage.clientWidth === lastWidth) return; // only the height changed, by us
    lastWidth = stage.clientWidth;
    measure();
  });
  sizes.observe(stage);
  // Rest while it is off screen.
  const visibility = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  visibility.observe(stage);
  measure();

  return () => {
    stop();
    sizes.disconnect();
    visibility.disconnect();
    Object.entries(listeners).forEach(([type, fn]) => stage.removeEventListener(type, fn));
    stage.removeEventListener('wheel', onWheel);
  };
}
