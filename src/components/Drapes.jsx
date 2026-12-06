// Dusty-rose satin curtains. Closed = two panels meeting in the middle.
// Open = pulled into long, narrow drapes at the sides with gold tie-backs.

// points on a quadratic bezier (used to place pearls along the swags)
function pearlsAlong(p0, c, p1, n, r, keyPrefix) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0];
    const y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1];
    out.push(<circle key={`${keyPrefix}${i}`} cx={x} cy={y} r={r} fill="url(#dpearl)" stroke="#cdb594" strokeWidth=".3" />);
  }
  return out;
}

function Valance() {
  const swags = [0, 133, 266];
  return (
    <svg className="valance" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dband" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9c2c0" />
          <stop offset="100%" stopColor="#c58b93" />
        </linearGradient>
        <linearGradient id="dswag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6bcbb" />
          <stop offset="100%" stopColor="#cf9aa0" />
        </linearGradient>
        <radialGradient id="dpearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#d9c4a4" />
        </radialGradient>
        <filter id="dshadow" x="-5%" y="-5%" width="110%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#6a3a44" floodOpacity=".35" />
        </filter>
      </defs>
      <g filter="url(#dshadow)">
        <path d="M0,22 Q66.5,104 133,22 Q199.5,104 266,22 Q332.5,104 400,22 L400,0 L0,0Z" fill="url(#dswag)" />
        {swags.map((x) =>
          [0.22, 0.42, 0.62, 0.82].map((k, i) => (
            <path
              key={`${x}-${i}`}
              d={`M${x},22 Q${x + 66.5},${22 + 82 * k} ${x + 133},22`}
              fill="none"
              stroke="#8a4f5a"
              strokeOpacity=".3"
              strokeWidth="1"
            />
          ))
        )}
        <rect x="0" y="0" width="400" height="22" fill="url(#dband)" />
      </g>
      {swags.map((x) => (
        <g key={x}>{pearlsAlong([x, 22], [x + 66.5, 104], [x + 133, 22], 15, 2.4, `p${x}`)}</g>
      ))}
      {[0, 133, 266, 400].map((x) => (
        <g key={`t${x}`} transform={`translate(${x} 22)`}>
          <circle r="4.2" fill="url(#dpearl)" stroke="#cdb594" strokeWidth=".4" />
          <path d="M0,4 L0,12" stroke="#cdb594" />
          <circle cy="14" r="2.8" fill="url(#dpearl)" stroke="#cdb594" strokeWidth=".3" />
        </g>
      ))}
    </svg>
  );
}

function Tassel() {
  return (
    <svg viewBox="0 0 40 90" width="100%" aria-hidden="true">
      <defs>
        <radialGradient id="tpearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#d9c4a4" />
        </radialGradient>
        <linearGradient id="tskirt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a8803f" />
          <stop offset="50%" stopColor="#ecd49a" />
          <stop offset="100%" stopColor="#a8803f" />
        </linearGradient>
      </defs>
      <path d="M20,0 L20,22" stroke="#b8924f" strokeWidth="2" />
      <circle cx="20" cy="26" r="6" fill="url(#tpearl)" stroke="#b8924f" strokeWidth=".5" />
      <path d="M14,32 L26,32 L32,84 Q20,90 8,84 Z" fill="url(#tskirt)" stroke="#9a7740" strokeWidth=".5" />
      {[12, 16, 20, 24, 28].map((x) => (
        <path key={x} d={`M${x},36 L${x + (x - 20) * 0.6},84`} stroke="#8a6a35" strokeOpacity=".5" strokeWidth=".6" />
      ))}
      <path d="M12,46 L28,46" stroke="#9a7740" strokeWidth="1.2" />
    </svg>
  );
}

export default function Drapes({ open }) {
  return (
    <div className={`drapes ${open ? "is-open" : ""}`} aria-hidden="true">
      <div className="drape drape--l">
        <div className="drape__folds" />
      </div>
      <div className="drape drape--r">
        <div className="drape__folds" />
      </div>
      <div className="drapes__seam" />
      <Valance />
      <div className="tieback tieback--l" />
      <div className="tieback tieback--r" />
      <div className="tassel tassel--l">
        <Tassel />
      </div>
      <div className="tassel tassel--r">
        <Tassel />
      </div>
    </div>
  );
}
