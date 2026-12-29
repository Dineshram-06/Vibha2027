// Pieces shared by every drawing: the poster colours, sunrays, people and props.
export const NAVY = '#16264a';
export const ORANGE = '#f26a21';
export const YELLOW = '#f4b324';
export const TEAL = '#14998a';
export const PURPLE = '#8a3a9b';
export const CREAM = '#fffaf0';

/** Stands with its feet at x, y. `arms` is a path drawn from the shoulders at 0,-94. */
export function Person({
  x,
  y,
  color,
  arms = 'M0-94L-20-62M0-94L20-62',
  wave, // an extra arm that swings
  pass, // colour of the lanyard
  dress, // colour of the dress
  bun = false,
  scale = 1,
  flip = false,
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M-5-58L-9-7M5-58L9-7" strokeWidth="13" />
      <path d="M0-88V-62" strokeWidth="27" />
      {dress && <path d="M-10-96H10L27-32H-27Z" fill={dress} stroke={dress} strokeWidth="5" />}
      <path d={arms} strokeWidth="10" />
      {wave && (
        <path className="art-wave" style={{ transformOrigin: '0 -94px' }} d={wave} strokeWidth="10" />
      )}
      <circle cy="-126" r="16" fill={color} stroke="none" />
      {bun && <circle cx="-15" cy="-138" r="8" fill={color} stroke="none" />}
      {pass && (
        <g stroke="none">
          <path d="M-8-101L0-78L8-101" stroke={pass} strokeWidth="3" />
          <rect x="-8" y="-79" width="16" height="19" rx="3" fill={pass} />
        </g>
      )}
    </g>
  );
}

export function Gear({ x, y, color, hole, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="art-spin" style={{ transformOrigin: '0 0' }}>
        {[0, 45, 90, 135].map((angle) => (
          <rect
            key={angle}
            x="-8"
            y="-44"
            width="16"
            height="88"
            rx="4"
            fill={color}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="33" fill={color} />
        <circle r="13" fill={hole} />
      </g>
    </g>
  );
}

export const Bolt = ({ x, y, color, scale = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${scale})`}
    d="M16 0L0 26H12L6 48L28 18H15L24 0Z"
    fill={color}
  />
);
