import { CREAM, NAVY, ORANGE, TEAL, YELLOW } from './parts.jsx';

// The drawings on the session cards: one object each, in front of the
// poster sunrays, with little movement. Drawn like the scenes in scenes.jsx, so keep what matters between
// 60 and 340 across and 70 and 330 down.
const DEEP_NAVY = '#0f1a33';
const STEEL = '#8d9ab5';
const PALE = '#d9deea';
const round = { strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };

/** Conclave: a stage microphone between sound waves. */
function Microphone() {
  const waves = [[62, 30], [84, 62], [106, 104], [128, 56], [272, 56], [294, 104], [316, 62], [338, 30]];
  return (
    <>
      {waves.map(([x, height], index) => (
        <path
          key={x}
          className="art-level"
          style={{ transformOrigin: `${x}px 172px`, animationDelay: `${index * -0.37}s` }}
          d={`M${x} ${172 - height / 2}v${height}`}
          stroke={index % 3 === 1 ? ORANGE : '#6d87c0'}
          strokeWidth="9"
          strokeLinecap="round"
        />
      ))}
      <path d="M200 252V318" stroke={STEEL} strokeWidth="12" />
      <rect x="140" y="314" width="120" height="14" rx="7" fill={PALE} />
      <path d="M146 178v18a54 54 0 0 0 108 0v-18" {...round} stroke={STEEL} strokeWidth="11" />
      <rect x="162" y="78" width="76" height="150" rx="38" fill={PALE} />
      <path d="M200 78a38 38 0 0 1 38 38v74a38 38 0 0 1-38 38Z" fill="#b9c2d6" />
      <path d="M162 116h76M162 134h76M162 152h76M184 82v84M200 78v88M216 82v84" stroke={NAVY} strokeWidth="3.5" opacity="0.55" />
      <rect x="158" y="166" width="84" height="14" rx="4" fill={ORANGE} />
    </>
  );
}

/** Startup Expo: a stall with a screen, under two spotlights. */
function Stall() {
  return (
    <>
      <path d="M126 92L74 312H214ZM274 92L186 312H326Z" fill={CREAM} opacity="0.4" />
      <rect x="84" y="112" width="232" height="184" rx="5" fill={NAVY} />
      <rect x="84" y="112" width="232" height="32" rx="5" fill={ORANGE} />
      <path d="M104 128h70" stroke={CREAM} strokeWidth="7" strokeLinecap="round" />
      <path d="M66 82H334" stroke={DEEP_NAVY} strokeWidth="8" strokeLinecap="round" />
      <path d="M116 82h20l6 20h-32ZM264 82h20l6 20h-32Z" fill={DEEP_NAVY} />
      <rect x="146" y="158" width="108" height="72" rx="5" fill={CREAM} />
      <path d="M166 216v-18M186 216v-28M206 216v-22M226 216v-42" stroke={TEAL} strokeWidth="11" />
      <path className="art-draw" pathLength="100" d="M164 186l22-12 20 6 26-16" {...round} stroke={ORANGE} strokeWidth="4.5" />
      <rect x="112" y="246" width="176" height="66" rx="3" fill={CREAM} />
      <rect x="104" y="238" width="192" height="13" rx="4" fill={TEAL} />
      <path d="M136 272h58M136 289h36" stroke={STEEL} strokeWidth="6" strokeLinecap="round" />
      <circle cx="256" cy="281" r="13" {...round} stroke={ORANGE} strokeWidth="6" />
      <rect x="318" y="196" width="34" height="116" rx="3" fill={ORANGE} />
      <path d="M327 216h16M327 230h16M327 244h9" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
      <path d="M48 312H352" stroke={DEEP_NAVY} strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

/** Hackathon: a code editor and a test that has passed. */
function CodeEditor() {
  const lines = [
    [92, 150, 40, ORANGE], [142, 150, 74, PALE],
    [112, 174, 56, '#5fc7ba'], [178, 174, 92, STEEL],
    [112, 198, 104, PALE], [226, 198, 44, YELLOW],
    [132, 222, 70, STEEL], [212, 222, 38, '#5fc7ba'],
    [112, 246, 48, ORANGE],
  ]; // prettier-ignore
  return (
    <>
      <rect x="66" y="96" width="268" height="190" rx="13" fill={DEEP_NAVY} />
      <path d="M66 126v-17a13 13 0 0 1 13-13h242a13 13 0 0 1 13 13v17Z" fill="#24355f" />
      <g fill={STEEL}>
        <circle cx="86" cy="111" r="5" />
        <circle cx="103" cy="111" r="5" />
        <circle cx="120" cy="111" r="5" />
      </g>
      {lines.map(([x, y, length, color]) => (
        <path key={`${x} ${y}`} d={`M${x} ${y}h${length}`} stroke={color} strokeWidth="8" strokeLinecap="round" />
      ))}
      <path className="art-blink" d="M176 237v18" stroke={CREAM} strokeWidth="5" />
      <rect x="206" y="250" width="146" height="66" rx="11" fill={CREAM} />
      <circle cx="238" cy="283" r="17" fill={TEAL} />
      <path d="M230 283l6 6 11-12" {...round} stroke={CREAM} strokeWidth="5" />
      <path d="M268 275h62" stroke={NAVY} strokeWidth="7" strokeLinecap="round" />
      <path d="M268 293h40" stroke={STEEL} strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

/** Masterclass: an idea as a technical drawing, with the seal of a patent. */
function Patent() {
  return (
    <>
      <rect x="112" y="78" width="200" height="244" rx="8" fill="#d99f2b" />
      <rect x="96" y="70" width="200" height="244" rx="8" fill={CREAM} />
      <g stroke={PALE} strokeWidth="2">
        <path d="M116 116H276M116 146H276M116 176H276M116 206H276" />
        <path d="M136 92V226M166 92V226M196 92V226M226 92V226M256 92V226" />
      </g>
      <path
        className="art-draw"
        pathLength="100"
        d="M183 198c0-12-5-17-13-25a38 38 0 1 1 52 0c-8 8-13 13-13 25Z"
        {...round}
        stroke={NAVY}
        strokeWidth="6"
      />
      <path d="M184 210h24M188 221h16" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
      <path d="M187 176l-7-22 16 9 16-9-7 22" {...round} stroke={ORANGE} strokeWidth="4.5" />
      <path d="M124 107V221M119 107h10M119 221h10" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
      <path d="M118 250h96M118 268h74M118 286h52" stroke={STEEL} strokeWidth="7" strokeLinecap="round" />
      <path d="M250 268l-13 60 23-12 23 12-13-60Z" fill="#c9500f" />
      <circle cx="260" cy="258" r="33" fill={ORANGE} />
      <circle cx="260" cy="258" r="23" {...round} stroke={CREAM} strokeWidth="3.5" />
      <path d="M250 258l7 8 14-16" {...round} stroke={CREAM} strokeWidth="6" />
    </>
  );
}

/** Product launch: a new product on its stand, under stage lights. */
function Reveal() {
  return (
    <>
      <g className="art-pulse" fill={CREAM}>
        <path d="M96 0L122 286H278L304 0Z" opacity="0.1" />
        <path d="M150 0L150 286H250L250 0Z" opacity="0.12" />
      </g>
      <ellipse cx="200" cy="312" rx="132" ry="21" fill="#6f2a08" />
      <path d="M68 296v16a132 21 0 0 0 264 0v-16Z" fill={DEEP_NAVY} />
      <ellipse cx="200" cy="296" rx="132" ry="21" fill={NAVY} />
      <path d="M108 270v20a92 15 0 0 0 184 0v-20Z" fill="#d8cfbd" />
      <ellipse cx="200" cy="270" rx="92" ry="15" fill={CREAM} />
      <ellipse cx="200" cy="270" rx="50" ry="7" fill={NAVY} opacity="0.25" />
      <g className="art-float">
        <rect x="150" y="80" width="100" height="180" rx="17" fill={DEEP_NAVY} />
        <rect x="158" y="89" width="84" height="162" rx="10" fill={CREAM} />
        <path d="M188 98h24" stroke={DEEP_NAVY} strokeWidth="6" strokeLinecap="round" />
        <rect x="168" y="114" width="64" height="58" rx="7" fill={TEAL} />
        <path className="art-draw" pathLength="100" d="M177 160l15-15 11 8 20-24" {...round} stroke={CREAM} strokeWidth="5.5" />
        <path d="M170 189h60M170 204h40" stroke={STEEL} strokeWidth="6" strokeLinecap="round" />
        <rect x="168" y="219" width="64" height="20" rx="10" fill={ORANGE} />
      </g>
    </>
  );
}

export const cardScenes = {
  conclave: { Scene: Microphone, sky: '#1e3566', rays: '#2a4580', floor: '#111d3a' },
  expo: { Scene: Stall, sky: '#fbe3c8', rays: '#f8c4a0', floor: '#f6b48a' },
  hackathon: { Scene: CodeEditor, sky: '#14998a', rays: '#33ab9d', floor: '#0c7a6d' },
  masterclass: { Scene: Patent, sky: '#f9cf6a', rays: '#fbe09a', floor: '#eeb23a' },
  launch: { Scene: Reveal, sky: '#f26a21', rays: '#f68b51', floor: '#cf5210' },
};
