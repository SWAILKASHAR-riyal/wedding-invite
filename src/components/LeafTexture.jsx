// Embossed sage-green velvet with raised leaf sprigs (pure SVG, no image needed)

// One sprig: a stem with alternating leaves, drawn in a 100 x 160 box
function sprigLeaves() {
  const leaves = [];
  const count = 7;
  for (let i = 0; i < count; i++) {
    const y = 140 - i * 17;
    const size = 36 - i * 3.2;
    const side = i % 2 === 0 ? -1 : 1;
    const angle = side * 52;
    leaves.push(
      <g key={i} transform={`translate(50 ${y}) rotate(${angle})`}>
        <path
          d={`M0,0 C${size * 0.3},${-size * 0.62} ${size * 0.95},${-size * 0.55} ${size * 1.3},0 C${size * 0.95},${size * 0.55} ${size * 0.3},${size * 0.62} 0,0Z`}
          fill="url(#leafFill)"
          stroke="#bf97a1"
          strokeWidth=".5"
          transform={side === -1 ? "scale(-1 1)" : undefined}
        />
        <path
          d={`M0,0 L${size * 1.1},0`}
          stroke="#bf97a1"
          strokeWidth=".5"
          opacity=".7"
          transform={side === -1 ? "scale(-1 1)" : undefined}
        />
      </g>
    );
  }
  // terminal leaf
  leaves.push(
    <path
      key="tip"
      d="M50,30 C38,20 40,2 50,-6 C60,2 62,20 50,30Z"
      fill="url(#leafFill)"
      stroke="#bf97a1"
      strokeWidth=".5"
    />
  );
  return leaves;
}

// x, y, rotation, scale  (viewBox is 400 x 860)
const SPRIGS = [
  [-6, 10, -18, 1.25],
  [255, -4, 28, 1.5],
  [-30, 215, 12, 1.4],
  [240, 245, -32, 1.6],
  [90, 405, 14, 1.0],
  [-28, 500, -8, 1.5],
  [265, 560, 18, 1.45],
  [130, 610, -20, 0.95],
  [-6, 700, 8, 1.3],
  [235, 715, -12, 1.55],
  [140, 110, 20, 0.9],
];

export default function LeafTexture({ image }) {
  if (image) {
    return <div className="leaf-img" style={{ backgroundImage: `url(${image})` }} />;
  }
  return (
    <svg
      className="leaf-svg"
      viewBox="0 0 400 860"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="velvet" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#e3c4c8" />
          <stop offset="65%" stopColor="#9d92aa" />
          <stop offset="100%" stopColor="#b88e98" />
        </radialGradient>
        <linearGradient id="leafFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecd6da" />
          <stop offset="100%" stopColor="#d1aab2" />
        </linearGradient>
        <filter id="noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 .42  0 0 0 0 .26  0 0 0 0 .30  0 0 0 .55 0" />
        </filter>
        <filter id="emboss" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="-1.3" dy="-1.3" stdDeviation=".8" floodColor="#f7f1fb" floodOpacity=".5" result="hl" />
          <feDropShadow in="hl" dx="2.2" dy="2.4" stdDeviation="1.8" floodColor="#5a3a44" floodOpacity=".5" />
        </filter>
        <symbol id="sprig" viewBox="0 -6 100 166">
          <path d="M50,158 C49,120 51,70 50,26" stroke="#bf97a1" strokeWidth="1.4" fill="none" />
          {sprigLeaves()}
        </symbol>
      </defs>

      <rect width="400" height="860" fill="url(#velvet)" />
      <rect width="400" height="860" filter="url(#noise)" opacity=".35" />

      <g filter="url(#emboss)">
        {SPRIGS.map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r} 50 80) scale(${s})`}>
            <use href="#sprig" width="100" height="166" />
          </g>
        ))}
      </g>
    </svg>
  );
}
