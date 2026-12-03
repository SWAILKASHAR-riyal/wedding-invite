// The cream "TAP TO OPEN" cartouche on the cover

// Build one symmetrical outline from a single quarter (top-right)
const START = [100, 4];
const QUARTER = [
  [110, 4, 116, 12, 124, 14],
  [136, 17, 144, 8, 156, 14],
  [168, 20, 166, 34, 158, 42],
  [150, 50, 152, 60, 162, 68],
  [176, 78, 182, 90, 178, 102],
  [174, 112, 180, 122, 184, 132],
  [186, 136, 186, 138, 186, 140],
];

function reverseChain(start, segs) {
  const pts = [start, ...segs.map((s) => [s[4], s[5]])];
  const out = [];
  for (let i = segs.length - 1; i >= 0; i--) {
    const s = segs[i];
    out.push([s[2], s[3], s[0], s[1], pts[i][0], pts[i][1]]);
  }
  return { start: pts[pts.length - 1], segs: out };
}
const mirror = (segs, fx, fy) =>
  segs.map((s) => [fx(s[0]), fy(s[1]), fx(s[2]), fy(s[3]), fx(s[4]), fy(s[5])]);
const same = (v) => v;
const flipX = (x) => 200 - x;
const flipY = (y) => 280 - y;

function buildOutline() {
  const rev = reverseChain(START, QUARTER);
  const TR = QUARTER;
  const BR = mirror(rev.segs, same, flipY);
  const BL = mirror(QUARTER, flipX, flipY);
  const TL = mirror(rev.segs, flipX, same);
  const seg = (s) => `C${s.join(" ")}`;
  return `M${START.join(" ")} ${[...TR, ...BR, ...BL, ...TL].map(seg).join(" ")}Z`;
}
const OUTLINE = buildOutline();

function Fleuron({ flip = false }) {
  return (
    <g transform={flip ? "scale(1 -1)" : undefined} fill="#c4a064" stroke="#c4a064" strokeWidth=".6">
      <path d="M0,9 L0,-1" fill="none" />
      <path d="M0,5 C-6,3 -8,-2 -8,-5 C-3,-4 0,0 0,5Z" />
      <path d="M0,5 C6,3 8,-2 8,-5 C3,-4 0,0 0,5Z" />
      <path d="M0,0 C-3,-2 -3,-7 0,-10 C3,-7 3,-2 0,0Z" />
    </g>
  );
}

export default function Badge({ label = "TAP TO OPEN" }) {
  return (
    <svg className="badge" viewBox="0 0 200 280" aria-hidden="true">
      <defs>
        <linearGradient id="badgeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8e9d3" />
          <stop offset="100%" stopColor="#efd5b3" />
        </linearGradient>
        <radialGradient id="pearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#d9c4a4" />
        </radialGradient>
      </defs>
      <path d={OUTLINE} fill="url(#badgeFill)" stroke="#d4b27a" strokeWidth="2" />
      <g transform="translate(100 140) scale(.88) translate(-100 -140)">
        <path d={OUTLINE} fill="none" stroke="#c9a46a" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="translate(100 140) scale(.8) translate(-100 -140)">
        <path d={OUTLINE} fill="none" stroke="#dcc194" strokeWidth=".6" strokeDasharray="1.5 3" vectorEffect="non-scaling-stroke" />
      </g>
      {[[158, 42], [42, 42], [158, 238], [42, 238], [186, 140], [14, 140]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.4" fill="url(#pearl)" stroke="#c9ad82" strokeWidth=".4" />
      ))}
      <g transform="translate(100 98)">
        <Fleuron />
      </g>
      <g transform="translate(100 182)">
        <Fleuron flip />
      </g>
      <text
        x="100"
        y="144"
        textAnchor="middle"
        fontSize="12.5"
        letterSpacing="1.6"
        fill="#a8854d"
        style={{ fontFamily: "var(--font-body), Georgia, serif", fontWeight: 500 }}
      >
        {label}
      </text>
    </svg>
  );
}
