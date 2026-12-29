import { cardScenes } from './cardScenes.jsx';
import { CREAM, Gear, NAVY, ORANGE, Person, PURPLE, TEAL, YELLOW } from './parts.jsx';

// Every scene is drawn in a 400 x 400 square with the floor at y = 300. Boxes on the
// page crop it to their own shape, so keep what matters between 40 and 360 across and
// 80 and 325 down. `sky`, `rays` and `floor` are its background colours.

function Campus() {
  return (
    <>
      <path d="M200 104V66" stroke={NAVY} strokeWidth="5" />
      <path className="art-flag" style={{ transformOrigin: '200px 68px' }} d="M200 66H240L230 78L240 90H200Z" fill={ORANGE} />
      <path d="M96 160L200 100L304 160Z" fill={NAVY} />
      <rect x="106" y="160" width="188" height="144" fill={CREAM} />
      <rect x="44" y="194" width="62" height="110" fill={CREAM} />
      <rect x="294" y="194" width="62" height="110" fill={CREAM} />
      <path d="M38 194H106M294 194H362" stroke={NAVY} strokeWidth="10" strokeLinecap="round" />
      <g fill={TEAL}>
        <path d="M56 212h14v24H56ZM82 212h14v24H82ZM304 212h14v24h-14ZM330 212h14v24h-14Z" />
        <path d="M56 252h14v24H56ZM82 252h14v24H82ZM304 252h14v24h-14ZM330 252h14v24h-14Z" />
      </g>
      <path d="M124 204V304M276 204V304" stroke={YELLOW} strokeWidth="14" />
      <path d="M176 304V250a24 24 0 0 1 48 0V304Z" fill={NAVY} />
      <g className="art-sway" style={{ transformOrigin: '200px 160px' }}>
        <rect x="114" y="168" width="172" height="40" rx="4" fill={ORANGE} />
        <text x="200" y="197" textAnchor="middle" fill={CREAM} fontSize="26">
          VIBHA’27
        </text>
      </g>
      <Person x={56} y={322} scale={0.88} color={PURPLE} pass={YELLOW} arms="M0-94L-20-62" wave="M0-94L24-116L22-144" />
      <Person x={106} y={322} scale={0.88} color={NAVY} dress={TEAL} bun />
      <Person x={294} y={322} scale={0.88} color={ORANGE} pass={CREAM} />
      <Person x={344} y={322} scale={0.88} color={NAVY} pass={YELLOW} flip arms="M0-94L-20-62" wave="M0-94L24-116L22-144" />
    </>
  );
}

/** Seen from above */
function TeamTable() {
  const seats = [
    [136, 86, 0, NAVY, ORANGE],
    [264, 86, 0, PURPLE, TEAL],
    [264, 314, 180, NAVY, PURPLE],
    [136, 314, 180, ORANGE, TEAL],
  ];
  return (
    <>
      <rect x="52" y="112" width="296" height="176" rx="26" fill={CREAM} />
      <rect x="52" y="112" width="296" height="176" rx="26" fill="none" stroke={NAVY} strokeWidth="6" />
      {seats.map(([x, y, turn, color, code], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <g className="art-nod" style={{ animationDelay: `${i * -0.5}s` }}>
            <path d="M-26 16L-18 46M26 16L18 46" stroke={color} strokeWidth="11" strokeLinecap="round" />
            <rect x="-36" y="-14" width="72" height="34" rx="17" fill={color} />
            <circle r="17" fill={color} stroke={YELLOW} strokeWidth="4" />
          </g>
          <rect x="-28" y="44" width="56" height="13" rx="3" fill="#9aa3b8" />
          <rect x="-28" y="57" width="56" height="26" rx="3" fill={NAVY} />
          <path className="art-type" d="M-18 65H4M-18 74H14" stroke={code} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <Gear x={200} y={200} color={ORANGE} hole={CREAM} scale={0.62} />
      <g className="art-pulse">
        <rect x="76" y="178" width="26" height="26" fill={YELLOW} transform="rotate(-9 89 191)" />
        <rect x="76" y="210" width="26" height="26" fill={TEAL} transform="rotate(6 89 223)" />
      </g>
      <rect x="300" y="170" width="26" height="26" fill={PURPLE} transform="rotate(8 313 183)" />
      <circle cx="314" cy="222" r="13" fill={ORANGE} />
      <circle cx="314" cy="222" r="7" fill={NAVY} />
    </>
  );
}

const MINT = { sky: '#c9e8e1', rays: '#a4d8cd', floor: '#79bfb1' };
const GOLD = { sky: '#f9cf6a', rays: '#fbe09a', floor: '#eeb23a' };

export const scenes = {
  ...cardScenes,
  campus: { Scene: Campus, ...MINT },
  teamTable: { Scene: TeamTable, ...GOLD, floor: null },
};
