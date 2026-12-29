// Background shapes: they grow in as their section arrives, then drift and turn
// with the scroll. The distances come from components/Decor/layouts.js.

const FOLLOW = 7; // how quickly the shapes catch up with the scroll position
const SMALL_DISTANCE = 0.5; // phones and tablets have less room, so shapes travel less

const clamp = (value) => Math.min(Math.max(value, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);

/** Starts the animation and returns a function that stops it. */
export function startScrollDrift(host, isSmall) {
  const distance = isSmall ? SMALL_DISTANCE : 1;
  const shapes = [...host.children].map((element) => ({
    element,
    x: Number(element.dataset.x) * distance,
    y: Number(element.dataset.y) * distance,
    turn: Number(element.dataset.turn),
  }));
  let frame = 0;
  let lastTime = 0;
  let isVisible = false;

  // 0 when the section's top reaches the bottom of the screen, 1 when it has left.
  const target = () => {
    const section = host.closest('section').getBoundingClientRect();
    return clamp((window.innerHeight - section.top) / (window.innerHeight + section.height));
  };
  let progress = target();

  const draw = () => {
    const travelled = progress - 0.5;
    const scale = 0.6 + 0.4 * smooth(clamp(progress / 0.3));
    shapes.forEach(({ element, x, y, turn }) => {
      element.style.transform =
        `translate3d(${(x * travelled).toFixed(1)}px,${(y * travelled).toFixed(1)}px,0) ` +
        `rotate(${(turn * travelled).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  };

  // Runs only until the shapes have caught up, then waits for the next scroll.
  const tick = (time) => {
    const elapsed = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    const goal = target();
    progress += (goal - progress) * (1 - Math.exp(-FOLLOW * elapsed));
    const isSettled = Math.abs(goal - progress) < 0.0003;
    if (isSettled) progress = goal;
    draw();
    frame = isSettled ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame || !isVisible) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };

  draw();
  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    wake();
  });
  visibility.observe(host.closest('section'));
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);

  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    window.removeEventListener('scroll', wake);
    window.removeEventListener('resize', wake);
    shapes.forEach(({ element }) => element.style.removeProperty('transform'));
  };
}
