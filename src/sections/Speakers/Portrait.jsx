import { CREAM, NAVY, ORANGE, PURPLE, TEAL, YELLOW } from '../../components/Art/parts.jsx';

// Drawn stand-ins in the poster style until there are photos.
const LOOKS = [
  { sky: ORANGE, rays: '#f68b51', body: NAVY, shirt: CREAM, skin: '#8d5a3b', hair: 'short' },
  { sky: TEAL, rays: '#33ab9d', body: PURPLE, shirt: YELLOW, skin: '#a9714b', hair: 'long' },
  { sky: '#f9cf6a', rays: '#fbe09a', body: TEAL, shirt: CREAM, skin: '#7a4a2f', hair: 'curly' },
  { sky: PURPLE, rays: '#9f58ae', body: ORANGE, shirt: CREAM, skin: '#b67c54', hair: 'bun' },
  { sky: '#1e3566', rays: '#2a4580', body: YELLOW, shirt: CREAM, skin: '#8d5a3b', hair: 'beard' },
];

const HAIR = {
  short: <path d="M103 150c-6-62 22-84 50-84s54 24 46 82c-8-26-22-36-48-36s-42 12-48 38Z" />,
  long: <path d="M96 240c-12-124 12-176 54-176s68 50 54 176h-26V130c-14 2-40-4-52-18-4 10-6 14-6 24v104Z" />,
  curly: (
    <path d="M100 148c-18-14-8-38 6-40-4-22 18-36 32-28 10-18 38-14 42 4 20-4 32 18 24 32 12 8 8 28-4 34-2-22-14-34-26-36-24 4-48 2-60-8-6 10-12 24-14 42Z" />
  ),
  bun: (
    <>
      <circle cx="150" cy="58" r="21" />
      <path d="M102 146c-6-56 20-76 48-76s54 20 48 76c-8-30-24-40-48-40s-42 12-48 40Z" />
    </>
  ),
  beard: (
    <>
      <path d="M104 134c-4-48 20-68 46-68s50 20 46 68c-8-16-20-24-46-24s-38 8-46 24Z" />
      <path d="M104 160c2 40 22 58 46 58s44-18 46-58c-2 20-12 28-24 24-15-5-29-5-44 0-12 4-22-4-24-24Z" />
    </>
  ),
};

const RAYS = Array.from({ length: 12 }, (_, i) => {
  const at = (degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(150 + 420 * Math.cos(angle)).toFixed(0)} ${(230 + 420 * Math.sin(angle)).toFixed(0)}`;
  };
  return `M150 230L${at(i * 30)}L${at(i * 30 + 15)}Z`;
}).join('');

export default function Portrait({ index }) {
  // The second round has the same backgrounds with other people, facing the other way.
  const isSecond = index % (LOOKS.length * 2) >= LOOKS.length;
  const { sky, rays, body, shirt } = LOOKS[index % LOOKS.length];
  const { skin, hair } = LOOKS[(index + (isSecond ? 2 : 0)) % LOOKS.length];

  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="400" fill={sky} />
      <path d={RAYS} fill={rays} />
      <g transform={isSecond ? 'matrix(-1 0 0 1 300 0)' : undefined}>
        <path d="M26 400c0-92 44-134 124-134s124 42 124 134Z" fill={isSecond ? shirt : body} />
        <path d="M112 270l38 62 38-62-12-8h-52Z" fill={isSecond ? body : shirt} />
        <path d="M128 205h44v62c0 14-10 24-22 24s-22-10-22-24Z" fill={skin} />
        <path d="M128 226c14 12 30 12 44 0v16c-14 10-30 10-44 0Z" fill={NAVY} opacity="0.18" />
        <ellipse cx="150" cy="154" rx="46" ry="58" fill={skin} />
        <g fill={NAVY}>{HAIR[hair]}</g>
        {/* Speaker's badge */}
        <path d="M92 282l34 76M208 282l-34 76" stroke={ORANGE} strokeWidth="6" fill="none" opacity="0.9" />
        <rect x="120" y="350" width="60" height="60" rx="8" fill={CREAM} />
        <path d="M134 372h32M134 386h20" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
