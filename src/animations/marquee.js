// An endless row. The track holds the same set of items several times, and the
// position wraps after one set, so there is never a first or last item.
// It pauses on hover, on tap and while it has a data-paused attribute, and can be dragged or swiped either way.

const GLIDE = 900; // ms to move one item along, in step mode
const SWIPE_GLIDE = 420; // ms to settle on the next item after a swipe, in step mode
const SWIPE_DISTANCE = 24; // px a swipe needs to move on to the next item
const WHEEL_PAUSE = 900; // ms the row waits after a trackpad swipe
const TAP_PAUSE = 4000; // ms a tap holds the row on a touch screen
const DRAG_THRESHOLD = 6; // px before a press counts as a drag
const FRICTION = 3.2; // how quickly a flick slows down

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * viewport: the clipped box. Its first child is the track, whose children are the sets.
 * speed: px per second. Positive moves the items from left to right.
 * dwell: if set, the row moves one item at a time and rests this many ms on each.
 * Returns a function that stops it.
 */
export function startMarquee(viewport, { speed, dwell = 0, autoplay = true }) {
  const track = viewport.firstElementChild;
  const set = track.firstElementChild;
  const direction = Math.sign(speed);

  let loop = 0; // width of one set
  let step = 0; // width of one item with its gap
  let centred = 0; // position at which an item sits in the middle
  let position = 0;
  let velocity = 0;
  let glide = null; // { from, to, start, isSwipe }
  let restUntil = 0;
  let pausedUntil = 0;
  let isHovered = false;
  let isFocused = false;
  let justDragged = false;
  let press = null;
  let frame = 0;
  let lastTime = 0;

  const nearestItem = (from) => centred + Math.round((from - centred) / step) * step;

  const draw = () => {
    const wrapped = ((position % loop) + loop) % loop;
    track.style.transform = `translate3d(${(wrapped - loop).toFixed(2)}px,0,0)`;
  };

  const measure = () => {
    const before = loop;
    loop = set.offsetWidth;
    if (!loop) return;
    step = loop / set.children.length;
    centred = viewport.clientWidth / 2 - set.firstElementChild.offsetWidth / 2;
    if (!before) position = dwell ? centred : 0;
    else if (before !== loop) position *= loop / before;
    if (dwell && !press) {
      glide = null;
      position = nearestItem(position);
    }
    draw();
  };

  const moveBySteps = (time) => {
    if (!glide) {
      if (time < restUntil) return;
      const aligned = nearestItem(position);
      const isAligned = Math.abs(aligned - position) < 1;
      if (isAligned && !autoplay) return;
      glide = { from: position, to: isAligned ? aligned + direction * step : aligned, start: time };
    }
    const progress = Math.min(Math.max(time - glide.start, 0) / (glide.isSwipe ? SWIPE_GLIDE : GLIDE), 1);
    position = glide.from + (glide.to - glide.from) * (glide.isSwipe ? easeOut : ease)(progress);
    if (progress === 1) {
      glide = null;
      restUntil = time + dwell;
    }
  };

  // Every clear swipe reaches at least the next item, and a fast one goes further.
  const settleAfterSwipe = (from, distance) => {
    let to = nearestItem(position + velocity / FRICTION);
    if (Math.abs(distance) >= SWIPE_DISTANCE) {
      const way = Math.sign(distance);
      const next = nearestItem(from) + way * step;
      if ((to - next) * way < 0) to = next;
    }
    velocity = 0;
    glide = { from: position, to, start: performance.now(), isSwipe: true };
  };

  const tick = (time) => {
    const seconds = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    frame = requestAnimationFrame(tick);
    if (!loop) return;

    if (!press?.isDragging) {
      if (Math.abs(velocity) > 12) {
        position += velocity * seconds; // carries on after a flick
        velocity *= Math.exp(-FRICTION * seconds);
      } else {
        velocity = 0;
        const isPaused =
          press || isHovered || isFocused || time < pausedUntil || 'paused' in viewport.dataset;
        if (dwell && (!isPaused || glide)) moveBySteps(time); // finish a started step
        else if (!dwell && !isPaused && autoplay) position += speed * seconds;
      }
      // Wrap here too, so the number never grows without end.
      if (!glide && Math.abs(position) > loop * 4) position %= loop;
    }
    draw();
  };
  const start = () => {
    if (frame) return;
    lastTime = performance.now();
    restUntil = lastTime + dwell;
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    justDragged = false;
    press = {
      id: event.pointerId,
      startX: event.clientX,
      startPosition: position,
      x: event.clientX,
      time: event.timeStamp,
    };
    velocity = 0;
    glide = null;
  };
  const onPointerMove = (event) => {
    if (press?.id !== event.pointerId) return;
    if (!press.isDragging) {
      if (Math.abs(event.clientX - press.startX) < DRAG_THRESHOLD) return;
      press.isDragging = true;
      justDragged = true;
      viewport.setPointerCapture(event.pointerId);
    }
    const moved = event.clientX - press.x;
    const seconds = Math.max(event.timeStamp - press.time, 1) / 1000;
    position += moved;
    velocity = velocity * 0.7 + (moved / seconds) * 0.3;
    press.x = event.clientX;
    press.time = event.timeStamp;
  };
  const onPointerEnd = (event) => {
    if (press?.id !== event.pointerId) return;
    const { isDragging, time, startX, startPosition, x: lastX } = press;
    press = null;
    if (!isDragging) {
      velocity = 0;
      if (event.type === 'pointerup' && event.pointerType !== 'mouse') {
        pausedUntil = performance.now() + TAP_PAUSE;
      }
      return;
    }
    setTimeout(() => { justDragged = false; }); // the click, if any, comes first
    pausedUntil = 0;
    restUntil = 0;
    if (event.timeStamp - time > 90) velocity = 0; // held still before letting go
    velocity = Math.max(-2200, Math.min(2200, velocity));
    if (dwell) settleAfterSwipe(startPosition, lastX - startX);
  };
  // Two-finger sideways swipe on a laptop trackpad. Up and down still scrolls the page.
  const onWheel = (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    velocity = 0;
    glide = null;
    position -= event.deltaX;
    pausedUntil = performance.now() + WHEEL_PAUSE;
  };
  // Letting go after a drag is not a click on an item.
  const onClick = (event) => {
    if (justDragged) event.stopPropagation();
  };
  const onPointerEnter = (event) => {
    if (event.pointerType === 'mouse') isHovered = true;
  };
  const onPointerLeave = () => {
    isHovered = false;
  };
  const onFocus = () => {
    isFocused = viewport.matches(':focus-visible');
  };
  const onBlur = () => {
    isFocused = false;
  };
  const onKeyDown = (event) => {
    const way = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    if (!way || !step) return;
    event.preventDefault();
    velocity = 0;
    glide = null;
    position += way * step;
  };

  const listeners = {
    pointerdown: onPointerDown,
    pointermove: onPointerMove,
    pointerup: onPointerEnd,
    pointercancel: onPointerEnd,
    pointerenter: onPointerEnter,
    pointerleave: onPointerLeave,
    focus: onFocus,
    blur: onBlur,
    keydown: onKeyDown,
  };
  Object.entries(listeners).forEach(([type, fn]) => viewport.addEventListener(type, fn));
  viewport.addEventListener('wheel', onWheel, { passive: false });
  viewport.addEventListener('click', onClick, { capture: true });

  const sizes = new ResizeObserver(measure);
  sizes.observe(viewport);
  sizes.observe(set);
  // Rest while the row is off screen or folded away.
  const visibility = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  visibility.observe(viewport);
  measure();

  return () => {
    stop();
    sizes.disconnect();
    visibility.disconnect();
    Object.entries(listeners).forEach(([type, fn]) => viewport.removeEventListener(type, fn));
    viewport.removeEventListener('wheel', onWheel);
    viewport.removeEventListener('click', onClick, { capture: true });
    track.style.removeProperty('transform');
  };
}
