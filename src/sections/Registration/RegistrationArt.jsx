import {
  Bolt,
  CREAM,
  NAVY,
  ORANGE,
  Person as Figure,
  PURPLE,
  TEAL,
  YELLOW,
} from '../../components/Art/parts.jsx';
import './RegistrationArt.css';

// Flat scenes in the style of the VIBHA'27 posters: sunrays, bunting, solid
// colours and a tilted label. One scene per registration tab.
const GROUND = 292;

/** A half sun that turns slowly behind the scene. */
function Sunrays({ x = 240, radius = 215, color }) {
  const count = 20;
  const point = (step) => {
    const angle = (step * Math.PI) / count;
    return `${(x + radius * Math.cos(angle)).toFixed(1)} ${(GROUND + radius * Math.sin(angle)).toFixed(1)}`;
  };
  const rays = Array.from(
    { length: count },
    (_, i) => `M${x} ${GROUND}L${point(i * 2)}A${radius} ${radius} 0 0 1 ${point(i * 2 + 1)}Z`,
  );
  return (
    <g clipPath="url(#reg-horizon)">
      <path
        className="reg-rays"
        style={{ transformOrigin: `${x}px ${GROUND}px` }}
        d={rays.join('')}
        fill={color}
      />
    </g>
  );
}

const Person = (props) => <Figure y={GROUND} {...props} />;

function Label({ children, width, x = 14, y = 26 }) {
  return (
    <g className="reg-label">
      <g transform={`translate(${x} ${y}) rotate(-4)`}>
        <rect x="5" y="5" width={width} height="38" fill={ORANGE} />
        <rect width={width} height="38" fill={NAVY} />
        <text x={width / 2} y="25.5" textAnchor="middle" fill={YELLOW} fontSize="17">
          {children}
        </text>
      </g>
    </g>
  );
}

function Delegates() {
  return (
    <>
      <Sunrays color="#f8b48c" />
      <Label width={176}>500+ DELEGATES</Label>
      <Person x={70} color={TEAL} pass={YELLOW} />
      <Person x={138} color={ORANGE} pass={CREAM} arms="M0-94L-20-62M0-94L25-116L22-146" />
      <Person x={206} color={NAVY} pass={ORANGE} />
      <Person x={274} color={PURPLE} pass={YELLOW} arms="M0-94L-25-116L-22-146M0-94L20-62" />
      <g className="reg-float">
        <g transform="rotate(7 390 170)">
          <path d="M366 40L388 92L410 40" fill="none" stroke={ORANGE} strokeWidth="9" />
          <rect x="327" y="88" width="122" height="156" rx="14" fill={NAVY} />
          <rect x="368" y="98" width="40" height="8" rx="4" fill={CREAM} />
          <rect x="337" y="116" width="102" height="118" rx="8" fill={CREAM} />
          <circle cx="388" cy="146" r="15" fill={ORANGE} />
          <path d="M362 186a26 24 0 0 1 52 0Z" fill={ORANGE} />
          <text x="388" y="207" textAnchor="middle" fill={NAVY} fontSize="14">
            DELEGATE
          </text>
          <text x="388" y="224" textAnchor="middle" fill={TEAL} fontSize="12">
            VIBHA’27
          </text>
        </g>
      </g>
    </>
  );
}

function Expo() {
  const stripes = [TEAL, CREAM, TEAL, CREAM, TEAL, CREAM, TEAL];
  return (
    <>
      <Sunrays x={190} color="#f8b48c" />
      <Label width={204}>30 STARTUPS ONLY</Label>
      {/* Stall */}
      <path d="M222 120V292M418 120V292" stroke={NAVY} strokeWidth="8" />
      <rect x="226" y="120" width="188" height="110" fill={CREAM} />
      <g transform="translate(296 -6)">
        <Person x={0} color={NAVY} arms="M0-94L-26-108L-34-134M0-94L20-62" />
      </g>
      <g fill={ORANGE}>
        <rect x="360" y="196" width="30" height="26" rx="6" />
        <rect x="364" y="176" width="22" height="17" rx="5" />
        <path d="M375 177V168" stroke={ORANGE} strokeWidth="3" />
        <circle cx="375" cy="166" r="3.5" />
        <circle cx="371" cy="184" r="2.5" fill={CREAM} />
        <circle cx="380" cy="184" r="2.5" fill={CREAM} />
      </g>
      <rect x="212" y="222" width="216" height="70" fill={ORANGE} />
      <rect x="206" y="216" width="228" height="13" rx="4" fill={NAVY} />
      <path
        d="M222 268l16-16 16 16 16-16 16 16 16-16 16 16 16-16 16 16 16-16 16 16 16-16 16 16"
        fill="none"
        stroke={YELLOW}
        strokeWidth="6"
      />
      {stripes.map((color, i) => (
        <path
          key={i}
          d={`M${222 + i * 28} 76h28L${240 + i * 32} 126a16 16 0 0 1-32 0Z`}
          fill={color}
          stroke={NAVY}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ))}
      <Person x={76} color={PURPLE} />
      <Person x={148} color={NAVY} pass={YELLOW} arms="M0-94L-20-62M0-94L30-84L46-96" />
      {/* Rocket */}
      <g className="reg-float">
        <g transform="translate(432 44) rotate(48)">
          <path d="M-9 26L0 48L9 26Z" fill={YELLOW} />
          <path d="M-13 8L-24 28H24L13 8Z" fill={NAVY} />
          <path d="M0-34C17-18 17 8 11 26H-11C-17 8-17-18 0-34Z" fill={ORANGE} />
          <circle cy="-6" r="6" fill={CREAM} />
        </g>
      </g>
    </>
  );
}

function Masterclass() {
  return (
    <>
      <Sunrays color="#9dd3c8" />
      {/* Board */}
      <path d="M212 226L196 292M398 226L414 292" stroke={NAVY} strokeWidth="8" strokeLinecap="round" />
      <rect x="172" y="66" width="266" height="164" rx="12" fill={NAVY} />
      <rect x="183" y="77" width="244" height="142" rx="6" fill={CREAM} />
      <g className="reg-glow">
        <path
          d="M238 104a27 27 0 0 0-14 50c4 3 5 6 5 10h18c0-4 1-7 5-10a27 27 0 0 0-14-50Z"
          fill={YELLOW}
        />
        <path d="M229 171h18M232 179h12" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* One idea, two ways on */}
      <path
        d="M276 134l32-18m-15-3l15 3l-5 14M276 154l32 18m-5-14l5 14l-15 3"
        fill="none"
        stroke={ORANGE}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M338 90l20 10v23l-20 10l-20-10v-23Z" fill={TEAL} />
      <path d="M318 100l20 10l20-10M338 110v23" fill="none" stroke={CREAM} strokeWidth="3" />
      <rect x="320" y="158" width="36" height="46" rx="4" fill={PURPLE} />
      <path d="M328 168h20M328 176h20" stroke={CREAM} strokeWidth="3" strokeLinecap="round" />
      <circle cx="338" cy="191" r="6" fill={YELLOW} />
      <text x="238" y="205" textAnchor="middle" fill={NAVY} fontSize="14">
        IDEA
      </text>
      <text x="365" y="116" fill={NAVY} fontSize="11">
        PRODUCT
      </text>
      <text x="365" y="185" fill={NAVY} fontSize="11">
        PATENT
      </text>
      <Person x={112} color={ORANGE} arms="M0-94L-20-62M0-94L30-104L56-122" />
      <Label width={208}>2 MASTERCLASSES</Label>
      {/* Front row */}
      {[
        [246, PURPLE],
        [310, NAVY],
        [374, ORANGE],
      ].map(([x, color]) => (
        <g key={x} fill={color}>
          <circle cx={x} cy="250" r="14" />
          <path d={`M${x - 25} 292a25 24 0 0 1 50 0Z`} />
        </g>
      ))}
    </>
  );
}

function Sponsors() {
  return (
    <>
      <Sunrays x={210} color="#fbd27c" />
      <Label width={222}>BACK THE BIG IDEAS</Label>
      {/* Megaphone */}
      <g className="reg-shout">
        <g transform="rotate(-14 130 200)">
          <path d="M92 214L104 270a11 11 0 0 0 22-5L117 212Z" fill={NAVY} />
          <rect x="42" y="164" width="52" height="56" rx="12" fill={NAVY} />
          <path d="M88 162L200 112V272L88 222Z" fill={ORANGE} />
          <path d="M88 184L200 164V188L88 198Z" fill="#fff" opacity="0.28" />
          <ellipse cx="200" cy="192" rx="18" ry="82" fill={NAVY} />
          <ellipse cx="202" cy="192" rx="9" ry="60" fill={YELLOW} />
        </g>
      </g>
      <path
        className="reg-waves"
        d="M246 128l22-14M254 158h26M250 190l24 10"
        stroke={PURPLE}
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Sign */}
      <path d="M322 210V292M428 210V292" stroke={NAVY} strokeWidth="8" />
      <rect x="296" y="104" width="160" height="112" rx="10" fill={NAVY} />
      <rect x="306" y="114" width="140" height="92" rx="5" fill={CREAM} />
      <rect
        x="314"
        y="122"
        width="124"
        height="76"
        rx="4"
        fill="none"
        stroke={TEAL}
        strokeWidth="3"
        strokeDasharray="8 6"
      />
      <text x="376" y="156" textAnchor="middle" fill={NAVY} fontSize="18">
        YOUR LOGO
      </text>
      <text x="376" y="180" textAnchor="middle" fill={ORANGE} fontSize="18">
        HERE
      </text>
      <g className="reg-float">
        <Bolt x={398} y={36} color={PURPLE} />
        <Bolt x={436} y={50} color={ORANGE} scale={0.72} />
      </g>
    </>
  );
}

function Partner() {
  return (
    <>
      <Sunrays color="#d9a9e0" />
      <Label width={250}>BE THE MISSING PIECE</Label>
      <g className="reg-join-left">
        <Person x={96} color={NAVY} pass={YELLOW} arms="M0-94L26-88L52-98M0-94L24-72L50-74" />
        <path
          d="M142 126H236V160a17 17 0 1 1 0 28V222H142Z"
          fill={TEAL}
          stroke={NAVY}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <g className="reg-join-right">
        <Person x={384} color={PURPLE} pass={YELLOW} arms="M0-94L-26-88L-52-98M0-94L-24-72L-50-74" />
        <path
          d="M242 126H338V222H242V190a17 17 0 1 0 0-32Z"
          fill={ORANGE}
          stroke={NAVY}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <g className="reg-float" stroke={YELLOW} strokeWidth="8" strokeLinecap="round">
        <path d="M240 104V82M212 108L202 90M268 108L278 90" />
      </g>
    </>
  );
}

const scenes = {
  delegates: Delegates,
  expo: Expo,
  masterclass: Masterclass,
  sponsors: Sponsors,
  partner: Partner,
};

export default function RegistrationArt({ type }) {
  const Scene = scenes[type];
  if (!Scene) return null;

  return (
    <div className="registration-art" aria-hidden="true">
      {/* A new key replays the entrance when the tab changes */}
      <svg key={type} viewBox="0 0 480 298">
        <clipPath id="reg-horizon">
          <rect x="-30" width="540" height={GROUND} />
        </clipPath>
        <Scene />
        <path d={`M12 ${GROUND}H468`} stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
