// Illustrated Italian-garden scene (fountain, cypress trees, urns, roses).
// Drawn in SVG so the site works without any image files. If you add a
// garden image in weddingData.js it replaces this drawing automatically.

const rnd = (n) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

function Cypress({ x, base = 192, h = 150, w = 26, seed = 1 }) {
  const top = base - h;
  const d = `M${x},${top} C${x + w * 0.45},${top + h * 0.25} ${x + w},${top + h * 0.55} ${x + w * 0.8},${base} L${x - w * 0.8},${base} C${x - w},${top + h * 0.55} ${x - w * 0.45},${top + h * 0.25} ${x},${top}Z`;
  const dots = [];
  for (let i = 0; i < 44; i++) {
    const t = rnd(seed * 100 + i);
    const y = top + 8 + t * (h - 12);
    const span = Math.min(1, (y - top) / (h * 0.6)) * w * 0.8;
    const dx = (rnd(seed * 200 + i) - 0.5) * 2 * span;
    dots.push(<ellipse key={i} cx={x + dx} cy={y} rx={2.6} ry={1.3} fill={i % 3 ? "#35553d" : "#5f8461"} opacity=".7" transform={`rotate(${(rnd(i + seed) - 0.5) * 80} ${x + dx} ${y})`} />);
  }
  return (
    <g>
      <path d={d} fill="url(#gCyp)" />
      {dots}
    </g>
  );
}

function Hedge({ x, y, w, h }) {
  const dots = [];
  for (let i = 0; i < Math.round(w / 3); i++) {
    dots.push(
      <circle key={i} cx={x + 3 + rnd(i + x) * (w - 6)} cy={y + 3 + rnd(i * 3 + y) * (h - 6)} r={1.4} fill={i % 2 ? "#66895f" : "#2f4d37"} opacity=".7" />
    );
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill="url(#gHedge)" />
      {dots}
    </g>
  );
}

function Rose({ x, y, r, tone = "pink" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={`url(#gRose-${tone})`} stroke="rgba(140,70,80,.35)" strokeWidth=".6" />
      <circle r={r * 0.68} fill="none" stroke="rgba(140,70,80,.3)" strokeWidth=".7" />
      <path d={`M${-r * 0.35},${r * 0.1} Q0,${-r * 0.5} ${r * 0.4},${-r * 0.05} Q${r * 0.1},${r * 0.35} ${-r * 0.15},${r * 0.1}`} fill="none" stroke="rgba(140,70,80,.4)" strokeWidth=".7" />
      <circle r={r * 0.2} fill="rgba(140,70,80,.25)" />
    </g>
  );
}

function Leaf({ x, y, rot, s = 1 }) {
  return <ellipse cx={x} cy={y} rx={10 * s} ry={4.2 * s} transform={`rotate(${rot} ${x} ${y})`} fill="url(#gLeaf)" stroke="#3f6040" strokeWidth=".4" />;
}

function Urn({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* pedestal */}
      <rect x="-13" y="176" width="26" height="22" fill="url(#gStone)" />
      <rect x="-16" y="172" width="32" height="6" rx="1.5" fill="#e8d3bd" />
      {/* urn */}
      <path d="M-13,172 C-16,156 -10,150 -6,146 L6,146 C10,150 16,156 13,172Z" fill="url(#gStone)" stroke="#cdb59b" strokeWidth=".6" />
      <rect x="-9" y="141" width="18" height="6" rx="2" fill="#ecd9c4" stroke="#cdb59b" strokeWidth=".5" />
      {/* bouquet */}
      {[[-14, 134, 0], [12, 132, 160], [0, 127, -90], [-8, 123, -40], [9, 122, 30]].map(([lx, ly, rot], i) => (
        <Leaf key={i} x={lx} y={ly} rot={rot} s={1.1} />
      ))}
      <Rose x={-8} y={132} r={9} tone="pink" />
      <Rose x={8} y={131} r={9.5} tone="blush" />
      <Rose x={0} y={121} r={9} tone="pink" />
      <Rose x={-12} y={120} r={6} tone="cream" />
      <Rose x={13} y={119} r={6.5} tone="cream" />
    </g>
  );
}

function Pillar({ x }) {
  return (
    <g>
      <circle cx={x} cy={166} r="8" fill="url(#gStone)" stroke="#cdb59b" strokeWidth=".5" />
      <rect x={x - 5} y="172" width="10" height="5" fill="#ecd9c4" />
      <rect x={x - 7} y="176" width="14" height="40" fill="url(#gStone)" stroke="#d4bda4" strokeWidth=".5" />
    </g>
  );
}

function RoseCorner() {
  const leaves = [
    [10, 292, -35, 1.6], [34, 276, -65, 1.4], [62, 300, 8, 1.5], [18, 322, 18, 1.6],
    [48, 324, -12, 1.5], [80, 318, 26, 1.4], [26, 262, -85, 1.3], [92, 304, 40, 1.2],
  ];
  const roses = [
    [18, 300, 17, "cream"], [50, 312, 15, "pink"], [12, 274, 12, "blush"], [38, 290, 11, "cream"],
    [72, 322, 13, "blush"], [26, 322, 14, "pink"], [86, 300, 8, "pink"], [6, 316, 9, "cream"], [60, 290, 8, "blush"],
  ];
  return (
    <g>
      {leaves.map(([x, y, r, s], i) => (
        <Leaf key={i} x={x} y={y} rot={r} s={s} />
      ))}
      {roses.map(([x, y, r, t], i) => (
        <Rose key={i} x={x} y={y} r={r} tone={t} />
      ))}
    </g>
  );
}

export default function GardenScene({ src }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="garden-img" src={src} alt="" />;
  }
  return (
    <svg className="garden" viewBox="0 0 400 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="gCyp" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#233f2c" />
          <stop offset="55%" stopColor="#3e5f43" />
          <stop offset="100%" stopColor="#223c2a" />
        </linearGradient>
        <linearGradient id="gHedge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b6e4c" />
          <stop offset="100%" stopColor="#2c4a35" />
        </linearGradient>
        <linearGradient id="gStone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dcc3a9" />
          <stop offset="45%" stopColor="#f3e4d2" />
          <stop offset="100%" stopColor="#d9bfa4" />
        </linearGradient>
        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ecd3bd" />
          <stop offset="100%" stopColor="#e4c6ac" />
        </linearGradient>
        <radialGradient id="gWater" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#9bbbbb" />
          <stop offset="100%" stopColor="#5f8b92" />
        </radialGradient>
        <radialGradient id="gRose-pink" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f6c5c9" />
          <stop offset="100%" stopColor="#d4818c" />
        </radialGradient>
        <radialGradient id="gRose-blush" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fbe0dc" />
          <stop offset="100%" stopColor="#e5a6a8" />
        </radialGradient>
        <radialGradient id="gRose-cream" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#ecd3b9" />
        </radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6f9468" />
          <stop offset="100%" stopColor="#3d6040" />
        </linearGradient>
        <filter id="gSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#7a5a40" floodOpacity=".25" />
        </filter>
      </defs>

      {/* back hedges */}
      <Hedge x={8} y={150} w={96} h={44} />
      <Hedge x={296} y={150} w={96} h={44} />

      {/* cypress trees */}
      <Cypress x={46} base={196} h={158} w={25} seed={1} />
      <Cypress x={84} base={196} h={112} w={19} seed={2} />
      <Cypress x={316} base={196} h={112} w={19} seed={3} />
      <Cypress x={354} base={196} h={158} w={25} seed={4} />

      {/* low stone wall */}
      <g filter="url(#gSoft)">
        <rect x="0" y="186" width="400" height="30" fill="url(#gStone)" />
        <rect x="0" y="184" width="400" height="5" fill="#f0dfcb" />
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${8 + i * 18},192 v18`} stroke="#d3b99f" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
        ))}
      </g>
      <Pillar x={118} />
      <Pillar x={282} />

      {/* urns with roses */}
      <Urn x={62} />
      <Urn x={338} />

      {/* terrace floor */}
      <path d="M0,214 L400,214 L400,330 L0,330Z" fill="url(#gFloor)" />
      <path d="M0,222 Q200,238 400,222" stroke="#d9bda3" strokeWidth="1" fill="none" opacity=".7" />

      {/* fountain */}
      <g filter="url(#gSoft)">
        <ellipse cx="200" cy="268" rx="112" ry="33" fill="url(#gStone)" stroke="#cfb69b" strokeWidth="1" />
        <ellipse cx="200" cy="264" rx="106" ry="30" fill="#f3e4d2" />
        <ellipse cx="200" cy="265" rx="94" ry="24" fill="url(#gWater)" />
        <ellipse cx="200" cy="266" rx="70" ry="16" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".9" />
        <ellipse cx="200" cy="267" rx="48" ry="10" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".9" />
      </g>
      <rect x="194" y="226" width="12" height="38" fill="url(#gStone)" />
      <ellipse cx="200" cy="262" rx="19" ry="5.5" fill="#e9d4be" stroke="#cfb69b" strokeWidth=".7" />
      <ellipse cx="200" cy="241" rx="30" ry="8" fill="#f0dfcb" stroke="#cfb69b" strokeWidth=".8" />
      <ellipse cx="200" cy="241" rx="25" ry="5.5" fill="url(#gWater)" />
      <rect x="196" y="214" width="8" height="26" fill="url(#gStone)" />
      <ellipse cx="200" cy="224" rx="15" ry="4.2" fill="#f0dfcb" stroke="#cfb69b" strokeWidth=".7" />
      <ellipse cx="200" cy="212" rx="5" ry="3" fill="#ecd9c4" />
      <path d="M200,208 q0,-8 0,-12" stroke="rgba(255,255,255,.8)" strokeWidth="1.4" fill="none" />
      <g stroke="rgba(255,255,255,.7)" strokeWidth="1.1" fill="none">
        <path d="M200,212 Q216,214 220,228" />
        <path d="M200,212 Q184,214 180,228" />
        <path d="M200,224 Q226,226 232,244" />
        <path d="M200,224 Q174,226 168,244" />
        <path d="M200,241 Q238,243 246,262" opacity=".7" />
        <path d="M200,241 Q162,243 154,262" opacity=".7" />
      </g>

      {/* foreground roses */}
      <RoseCorner />
      <g transform="translate(400 0) scale(-1 1)">
        <RoseCorner />
      </g>
    </svg>
  );
}
