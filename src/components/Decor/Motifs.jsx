// Shapes from the VIBHA'27 posters. Each is drawn around 0,0 in a 100 x 100 box.
const NAVY = '#16264a';
const ORANGE = '#f26a21';
const YELLOW = '#f4b324';
const TEAL = '#14998a';
const CREAM = '#fffaf0';

const rays = Array.from({ length: 18 }, (_, i) => {
  const at = (degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(50 * Math.cos(angle)).toFixed(2)} ${(50 * Math.sin(angle)).toFixed(2)}`;
  };
  return `M0 0L${at(i * 20)}A50 50 0 0 1 ${at(i * 20 + 10)}Z`;
}).join('');

const dots = [-40, -24, -8, 8, 24, 40].flatMap((y, row) =>
  [-40, -24, -8, 8, 24, 40].map((x) => ({ x, y, r: 5.6 - row * 0.8 })),
);

export const Rays = ({ color }) => <path d={rays} fill={color} />;

export const Dots = ({ color }) => (
  <g fill={color}>
    {dots.map(({ x, y, r }) => (
      <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
    ))}
  </g>
);

export const Bolt = ({ color }) => (
  <path d="M12-48L-28 10H-4L-14 48L30-14H6L24-48Z" fill={color} />
);

export const Burst = ({ color }) => (
  <path
    d="M0-48L9-20L34-34L20-9L48 0L20 9L34 34L9 20L0 48L-9 20L-34 34L-20 9L-48 0L-20-9L-34-34L-9-20Z"
    fill={color}
  />
);

export const Rocket = () => (
  <g transform="rotate(45)">
    <path className="decor-flame" d="M-10 26L0 50L10 26Z" fill={YELLOW} />
    <path d="M-14 6L-26 28H26L14 6Z" fill={NAVY} />
    <path d="M0-46C20-26 20 8 12 26H-12C-20 8-20-26 0-46Z" fill={ORANGE} />
    <circle cy="-10" r="7" fill={CREAM} stroke={NAVY} strokeWidth="3" />
  </g>
);

export const Bulb = () => (
  <g>
    <path
      d="M0-46a30 30 0 0 0-17 55c5 4 6 8 6 13h22c0-5 1-9 6-13a30 30 0 0 0-17-55Z"
      fill={YELLOW}
    />
    <path d="M-7 20V-4L0-12L7-4V20" fill="none" stroke={ORANGE} strokeWidth="4" />
    <path d="M-11 30H11M-7 40H7" stroke={NAVY} strokeWidth="7" strokeLinecap="round" />
  </g>
);

export const Puzzle = ({ color }) => (
  <path
    d="M-38-26H-14a11 11 0 1 1 18 0H26V-2a11 11 0 1 1 0 18V40H-38V16a11 11 0 1 0 0-18Z"
    fill={color}
    stroke={NAVY}
    strokeWidth="3.5"
    strokeLinejoin="round"
  />
);

export const Gear = ({ color }) => (
  <g>
    <g fill={color}>
      {[0, 45, 90, 135].map((angle) => (
        <rect key={angle} x="-9" y="-47" width="18" height="94" rx="4" transform={`rotate(${angle})`} />
      ))}
    </g>
    <circle r="24" fill="none" stroke={color} strokeWidth="24" />
    <circle r="13" fill={CREAM} stroke={NAVY} strokeWidth="4" />
  </g>
);

export const Laptop = () => (
  <g>
    <rect x="-34" y="-30" width="68" height="48" rx="5" fill={NAVY} />
    <rect x="-28" y="-24" width="56" height="36" rx="2" fill={CREAM} />
    <path
      d="M-12-14L-20-6L-12 2M12-14L20-6L12 2M4-17L-4 5"
      fill="none"
      stroke={TEAL}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M-46 20H46L40 30H-40Z" fill={ORANGE} />
  </g>
);

export const Mic = ({ color }) => (
  <g transform="rotate(28)">
    <path d="M-9-2H9L5 46H-5Z" fill={NAVY} />
    <rect x="-15" y="-8" width="30" height="9" rx="3" fill={YELLOW} />
    <circle cy="-26" r="20" fill={color} />
    <path d="M-17-34H17M-20-24H20" stroke={CREAM} strokeWidth="3" />
  </g>
);
