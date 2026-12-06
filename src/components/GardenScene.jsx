// Garden scene: tiered stone fountain, balustrade with flower urns, cypress
// trees and roses. Drawn in SVG with stone grain, soft shading, falling water
// and layered rose petals so it reads as a real garden rather than a cartoon.
// If you add a garden photo in weddingData.js (images.garden) it replaces this
// drawing automatically -- a real photo will always look the most realistic.

const rnd = (n) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const ell = (u, a) => Math.sqrt(Math.max(0, 1 - (u / a) * (u / a))); // ellipse height factor

/* ---------- plants ---------- */
function Cypress({ x, base = 196, h = 150, w = 24, seed = 1 }) {
  const top = base - h;
  const d = `M${x},${top} C${x + w * 0.45},${top + h * 0.25} ${x + w},${top + h * 0.55} ${x + w * 0.8},${base} L${x - w * 0.8},${base} C${x - w},${top + h * 0.55} ${x - w * 0.45},${top + h * 0.25} ${x},${top}Z`;
  const dots = [];
  for (let i = 0; i < 70; i++) {
    const t = rnd(seed * 100 + i);
    const y = top + 8 + t * (h - 12);
    const span = Math.min(1, (y - top) / (h * 0.6)) * w * 0.8;
    const dx = (rnd(seed * 200 + i) - 0.5) * 2 * span;
    dots.push(
      <ellipse
        key={i}
        cx={x + dx}
        cy={y}
        rx={2.4}
        ry={1.1}
        fill={i % 3 ? "#2c4a34" : "#6f9370"}
        opacity=".6"
        transform={`rotate(${(rnd(i + seed) - 0.5) * 90} ${x + dx} ${y})`}
      />
    );
  }
  return (
    <g>
      <g filter="url(#gFoliage)">
        <path d={d} fill="url(#gCyp)" />
      </g>
      {/* light catching the left side */}
      <path
        d={`M${x - w * 0.15},${top + 14} C${x - w * 0.5},${top + h * 0.35} ${x - w * 0.55},${top + h * 0.65} ${x - w * 0.5},${base - 6} L${x - w * 0.1},${base - 6} C${x - w * 0.2},${top + h * 0.55} ${x - w * 0.15},${top + h * 0.3} ${x - w * 0.15},${top + 14}Z`}
        fill="rgba(150,190,140,.16)"
      />
      {dots}
    </g>
  );
}

function Leaf({ x, y, rot, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M0,0 C${3 * s},${-5 * s} ${10 * s},${-5.5 * s} ${16 * s},0 C${10 * s},${5.5 * s} ${3 * s},${5 * s} 0,0Z`}
        fill="url(#gLeaf)"
        stroke="#355a3a"
        strokeWidth=".4"
      />
      <path d={`M0,0 L${14 * s},0`} stroke="#a9cc9c" strokeWidth=".4" opacity=".7" />
    </g>
  );
}

// A rose built from overlapping petal edges, a shaded side and a soft highlight
function Rose({ x, y, r, tone = "pink" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={`url(#gRose-${tone})`} stroke="rgba(120,50,65,.45)" strokeWidth=".5" />
      <ellipse cx={r * 0.25} cy={r * 0.38} rx={r * 0.72} ry={r * 0.42} fill="rgba(110,40,55,.13)" />
      <path d={`M${-r * 0.85},${r * 0.15} C${-r * 0.8},${-r * 0.8} ${r * 0.8},${-r * 0.85} ${r * 0.88},${-r * 0.05}`} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".7" />
      <path d={`M${-r * 0.55},${r * 0.35} C${-r * 0.7},${-r * 0.4} ${r * 0.6},${-r * 0.65} ${r * 0.62},${r * 0.05}`} fill="none" stroke="rgba(120,50,65,.35)" strokeWidth=".7" />
      <path d={`M${-r * 0.3},${r * 0.2} C${-r * 0.4},${-r * 0.3} ${r * 0.3},${-r * 0.4} ${r * 0.32},${r * 0.02}`} fill="none" stroke="rgba(120,50,65,.4)" strokeWidth=".7" />
      <path d={`M${-r * 0.12},${-r * 0.02} C${-r * 0.1},${-r * 0.18} ${r * 0.16},${-r * 0.16} ${r * 0.12},${r * 0.04} C${r * 0.08},${r * 0.14} ${-r * 0.1},${r * 0.1} ${-r * 0.04},${-r * 0.04}`} fill="none" stroke="rgba(120,50,65,.5)" strokeWidth=".6" />
      <ellipse cx={-r * 0.3} cy={-r * 0.42} rx={r * 0.3} ry={r * 0.16} fill="rgba(255,255,255,.3)" />
    </g>
  );
}

/* ---------- stone pieces ---------- */
function Urn({ x }) {
  const ribs = [-9, -4.5, 0, 4.5, 9];
  const leaves = [
    [-14, 134, 200, 0.8], [14, 134, -20, 0.8], [-8, 128, 230, 0.9], [8, 127, -50, 0.9],
    [0, 124, -90, 1], [-18, 128, 185, 0.7], [18, 128, -5, 0.7],
  ];
  const roses = [
    [-9, 133, 8, "pink"], [8, 132, 8.5, "blush"], [0, 124, 8, "pink"],
    [-15, 126, 6, "cream"], [15, 125, 6.5, "cream"], [-4, 116, 6, "blush"], [6, 117, 5.5, "pink"],
  ];
  return (
    <g transform={`translate(${x} 0)`}>
      {/* pier */}
      <g filter="url(#gGrain)">
        <rect x="-11" y="178" width="22" height="38" fill="url(#gStone)" />
        <rect x="-14" y="174" width="28" height="6" rx="1" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".4" />
        <rect x="-13" y="213" width="26" height="4" fill="#dfc7ae" />
      </g>
      {/* urn */}
      <g filter="url(#gGrain)">
        <path d="M-9,174 L-7,170 L7,170 L9,174Z" fill="#dfc8b0" />
        <path d="M-7,170 C-17,166 -19,150 -13,141 L13,141 C19,150 17,166 7,170Z" fill="url(#gStone)" stroke="#cdb59b" strokeWidth=".5" />
        {ribs.map((k) => (
          <path key={k} d={`M${k},143 C${k * 1.35},152 ${k * 1.25},163 ${k * 0.7},169`} stroke="rgba(120,88,66,.3)" strokeWidth="1" fill="none" />
        ))}
        <path d="M-16,141 L16,141 L15,137 L-15,137Z" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".5" />
        <path d="M-14,144 C-25,143 -25,158 -15,159" fill="none" stroke="#d3bba1" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M14,144 C25,143 25,158 15,159" fill="none" stroke="#c9ae93" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* flowers */}
      {leaves.map(([lx, ly, rot, s], i) => (
        <Leaf key={i} x={lx} y={ly} rot={rot} s={s} />
      ))}
      {roses.map(([rx, ry, r, t], i) => (
        <Rose key={i} x={rx} y={ry} r={r} tone={t} />
      ))}
    </g>
  );
}

function Balustrade() {
  const posts = [];
  for (let x = 8; x < 400; x += 15) {
    if (Math.abs(x - 84) < 15 || Math.abs(x - 316) < 15) continue;
    posts.push(
      <path
        key={x}
        d={`M${x - 3},190 C${x - 3},194 ${x - 6},197 ${x - 6},200 C${x - 6},204 ${x - 3},205 ${x - 3},210 L${x + 3},210 C${x + 3},205 ${x + 6},204 ${x + 6},200 C${x + 6},197 ${x + 3},194 ${x + 3},190Z`}
        fill="url(#gStone)"
        stroke="#cdb59b"
        strokeWidth=".4"
      />
    );
  }
  return (
    <g filter="url(#gGrain)">
      <rect x="0" y="209" width="400" height="7" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".4" />
      {posts}
      <rect x="0" y="183" width="400" height="8" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".5" />
      <rect x="0" y="181.5" width="400" height="2.5" fill="#f6eadb" />
    </g>
  );
}

function Floor() {
  const radial = [-160, -90, -20, 50, 120, 190, 260, 330, 400, 470, 540, 610];
  return (
    <g>
      <rect x="0" y="216" width="400" height="114" fill="url(#gFloor)" />
      <g clipPath="url(#gFloorClip)" stroke="rgba(120,84,70,.22)" strokeWidth=".8" fill="none">
        {[228, 244, 264, 290, 322].map((y) => (
          <path key={y} d={`M0,${y} L400,${y}`} />
        ))}
        {radial.map((x) => (
          <path key={x} d={`M200,120 L${x},330`} />
        ))}
      </g>
      <rect x="0" y="216" width="400" height="14" fill="url(#gFloorShade)" />
    </g>
  );
}

/* ---------- fountain ---------- */
function Fountain() {
  const flutes = [];
  for (let k = -4; k <= 4; k++) {
    const x = 200 + k * 24;
    const s = ell(k * 24, 116);
    flutes.push(
      <path key={k} d={`M${x},${262 + 34 * s} L${x},${276 + 34 * s}`} stroke="rgba(110,80,60,.26)" strokeWidth="1.3" />
    );
  }
  // water sheets spilling from the top bowl into the middle bowl
  const sheet1 = [-18, -12, -6, 0, 6, 12, 18].map((u) => {
    const yl = 214 + 6 * ell(u, 22) + 1;
    const yw = 238 + 6 * ell(u, 31);
    return <path key={`a${u}`} d={`M${200 + u},${yl} L${200 + u},${yw}`} stroke="rgba(255,255,255,.55)" strokeWidth="1.4" />;
  });
  // ...and from the middle bowl into the basin
  const sheet2 = [-32, -24, -16, -8, 0, 8, 16, 24, 32].map((u) => {
    const yl = 236 + 11 * ell(u, 40) + 1;
    return <path key={`b${u}`} d={`M${200 + u},${yl} L${200 + u},${271 + 3 * ell(u, 40)}`} stroke="rgba(255,255,255,.5)" strokeWidth="1.5" />;
  });
  const drops = [
    [190, 190], [211, 186], [184, 200], [216, 199], [196, 182], [205, 180], [178, 206], [222, 205], [193, 172], [208, 170],
  ];

  return (
    <g>
      {/* contact shadow on the terrace */}
      <ellipse cx="200" cy="291" rx="124" ry="27" fill="rgba(70,40,36,.28)" filter="url(#gBlur)" />

      {/* basin: outer wall, rim, inner wall, water */}
      <g filter="url(#gGrain)">
        <path d="M84,262 L84,276 A116,34 0 0 0 316,276 L316,262 Z" fill="url(#gStone)" stroke="#c4a98e" strokeWidth=".8" />
        {flutes}
        <ellipse cx="200" cy="262" rx="116" ry="34" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".8" />
        <ellipse cx="200" cy="263" rx="105" ry="29.5" fill="#cdb298" />
      </g>
      <ellipse cx="200" cy="266" rx="99" ry="26" fill="url(#gWater)" />
      <ellipse cx="200" cy="266" rx="99" ry="26" fill="url(#gWaterShine)" />
      {/* ripples + reflections */}
      <g fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".9">
        <ellipse cx="200" cy="273" rx="46" ry="7.5" />
        <ellipse cx="200" cy="274" rx="64" ry="12" opacity=".7" />
        <ellipse cx="200" cy="275" rx="82" ry="17" opacity=".45" />
        <path d="M120,279 Q200,302 280,279" stroke="rgba(255,255,255,.28)" />
        <path d="M140,262 Q160,258 180,262" stroke="rgba(255,255,255,.22)" />
        <path d="M222,260 Q246,256 266,262" stroke="rgba(255,255,255,.22)" />
      </g>
      <ellipse cx="200" cy="262" rx="105" ry="29.5" fill="none" stroke="rgba(90,66,50,.25)" strokeWidth="1" />

      {/* lower pedestal + stem */}
      <g filter="url(#gGrain)">
        <ellipse cx="200" cy="268" rx="27" ry="7" fill="#d9c1a8" stroke="#c4a98e" strokeWidth=".5" />
        <path d="M192,268 C194,258 195,250 195,242 L205,242 C205,250 206,258 208,268Z" fill="url(#gStone)" stroke="#c4a98e" strokeWidth=".4" />
        <path d="M193,252 L207,252 L206,256 L194,256Z" fill="#e8d5bf" />

        {/* middle bowl */}
        <path d="M160,236 C162,248 180,254.5 200,254.5 C220,254.5 238,248 240,236 Z" fill="url(#gStone)" stroke="#c4a98e" strokeWidth=".6" />
        <ellipse cx="200" cy="236" rx="40" ry="11" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".7" />
        <ellipse cx="200" cy="237" rx="35.5" ry="8.5" fill="#cdb298" />
      </g>
      <ellipse cx="200" cy="238" rx="31.5" ry="6.5" fill="url(#gWater)" />
      <ellipse cx="200" cy="238" rx="31.5" ry="6.5" fill="url(#gWaterShine)" opacity=".7" />

      {/* upper stem + top bowl */}
      <g filter="url(#gGrain)">
        <path d="M196,238 C197,232 198,226 198,222 L202,222 C202,226 203,232 204,238Z" fill="url(#gStone)" />
        <path d="M178,214 C180,222.5 190,226.5 200,226.5 C210,226.5 220,222.5 222,214 Z" fill="url(#gStone)" stroke="#c4a98e" strokeWidth=".6" />
        <ellipse cx="200" cy="214" rx="22" ry="6.2" fill="url(#gStoneV)" stroke="#cdb59b" strokeWidth=".6" />
        <ellipse cx="200" cy="214.6" rx="18.5" ry="4.4" fill="#cdb298" />
        {/* finial */}
        <path d="M197,214 C198,208 198.5,204 198.5,200 L201.5,200 C201.5,204 202,208 203,214Z" fill="url(#gStone)" />
        <circle cx="200" cy="198" r="3.2" fill="url(#gStoneV)" stroke="#c4a98e" strokeWidth=".4" />
      </g>
      <ellipse cx="200" cy="215" rx="15.5" ry="3.4" fill="url(#gWater)" />

      {/* water sheets */}
      <g strokeLinecap="round">
        {sheet1}
        {sheet2}
      </g>
      {/* splash / foam where the water lands */}
      <g fill="rgba(255,255,255,.6)">
        <ellipse cx="200" cy="239.5" rx="22" ry="2.2" opacity=".45" />
        <ellipse cx="200" cy="274" rx="38" ry="3.6" opacity=".4" />
        <ellipse cx="200" cy="216.5" rx="11" ry="1.6" opacity=".55" />
      </g>

      {/* jet and arcs */}
      <g fill="none" stroke="rgba(255,255,255,.9)" strokeLinecap="round">
        <path d="M200,195 L200,172" strokeWidth="2.2" />
        <path d="M200,175 C198,168 190,172 187,190 C186,199 185,207 184,214" strokeWidth="1.5" opacity=".85" />
        <path d="M200,175 C202,168 210,172 213,190 C214,199 215,207 216,214" strokeWidth="1.5" opacity=".85" />
        <path d="M200,181 C197,175 193,178 191,194 C190,202 190,208 190,214" strokeWidth="1.1" opacity=".6" />
        <path d="M200,181 C203,175 207,178 209,194 C210,202 210,208 210,214" strokeWidth="1.1" opacity=".6" />
      </g>
      <g fill="rgba(255,255,255,.85)">
        {drops.map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r={i % 2 ? 0.9 : 1.3} opacity={0.5 + (i % 3) * 0.15} />
        ))}
      </g>
    </g>
  );
}

function RoseCorner() {
  const leaves = [
    [8, 296, -35, 1.5], [30, 276, -65, 1.35], [60, 304, 8, 1.4], [16, 324, 18, 1.5],
    [46, 326, -12, 1.4], [78, 320, 26, 1.3], [24, 262, -85, 1.2], [92, 308, 40, 1.15],
    [4, 268, -110, 1.2], [70, 288, -20, 1.1],
  ];
  const roses = [
    [18, 302, 17, "cream"], [50, 314, 15, "pink"], [12, 276, 12, "blush"], [38, 292, 11, "cream"],
    [72, 324, 13, "blush"], [26, 324, 14, "pink"], [86, 304, 8, "pink"], [6, 318, 9, "cream"], [60, 292, 8, "blush"],
    [44, 272, 7, "pink"],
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
          <stop offset="0%" stopColor="#1f3a29" />
          <stop offset="50%" stopColor="#3b5d42" />
          <stop offset="100%" stopColor="#1b3425" />
        </linearGradient>
        <linearGradient id="gHedge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f7350" />
          <stop offset="100%" stopColor="#233d2c" />
        </linearGradient>
        {/* horizontal = cylinder shading, vertical = flat top surfaces */}
        <linearGradient id="gStone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cdb299" />
          <stop offset="35%" stopColor="#f2e3d2" />
          <stop offset="70%" stopColor="#e2cdb6" />
          <stop offset="100%" stopColor="#c4a88e" />
        </linearGradient>
        <linearGradient id="gStoneV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6eadb" />
          <stop offset="100%" stopColor="#dcc4ab" />
        </linearGradient>
        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8cfc3" />
          <stop offset="100%" stopColor="#d6b3a6" />
        </linearGradient>
        <linearGradient id="gFloorShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(80,50,45,.28)" />
          <stop offset="100%" stopColor="rgba(80,50,45,0)" />
        </linearGradient>
        <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a7a82" />
          <stop offset="55%" stopColor="#6e9fa5" />
          <stop offset="100%" stopColor="#a4c9cb" />
        </linearGradient>
        <radialGradient id="gWaterShine" cx="38%" cy="70%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,.45)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <radialGradient id="gRose-pink" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f6c5c9" />
          <stop offset="100%" stopColor="#cf7a88" />
        </radialGradient>
        <radialGradient id="gRose-blush" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fbe3df" />
          <stop offset="100%" stopColor="#e1a0a4" />
        </radialGradient>
        <radialGradient id="gRose-cream" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#e8cdb3" />
        </radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7aa172" />
          <stop offset="100%" stopColor="#35593a" />
        </linearGradient>

        {/* stone grain */}
        <filter id="gGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .28  0 0 0 .32 0" result="g" />
          <feComposite in="g" in2="SourceAlpha" operator="in" result="gc" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="gc" />
          </feMerge>
        </filter>
        {/* feathery foliage edges */}
        <filter id="gFoliage" x="-15%" y="-5%" width="130%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="3" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="gBlur" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="gFloorClip">
          <rect x="0" y="216" width="400" height="114" />
        </clipPath>
      </defs>

      {/* clipped hedge wall behind everything */}
      <g filter="url(#gFoliage)">
        <rect x="-12" y="146" width="424" height="50" rx="14" fill="url(#gHedge)" />
      </g>
      {Array.from({ length: 110 }, (_, i) => (
        <circle
          key={i}
          cx={rnd(i + 5) * 400}
          cy={150 + rnd(i * 3 + 9) * 40}
          r={1.3}
          fill={i % 2 ? "#77a06f" : "#1f3a29"}
          opacity=".55"
        />
      ))}

      {/* cypress trees */}
      <Cypress x={46} base={196} h={158} w={25} seed={1} />
      <Cypress x={84} base={196} h={112} w={19} seed={2} />
      <Cypress x={316} base={196} h={112} w={19} seed={3} />
      <Cypress x={354} base={196} h={158} w={25} seed={4} />

      {/* stone balustrade + urns */}
      <Balustrade />
      <Urn x={84} />
      <Urn x={316} />

      {/* terrace */}
      <Floor />

      {/* fountain */}
      <Fountain />

      {/* foreground roses */}
      <RoseCorner />
      <g transform="translate(400 0) scale(-1 1)">
        <RoseCorner />
      </g>
    </svg>
  );
}
