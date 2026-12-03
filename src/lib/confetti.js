// Tiny dependency-free confetti burst (hearts, squares, dots)
export function burstConfetti(duration = 4200) {
  if (typeof window === "undefined") return;
  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "70",
  });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const colors = ["#3d2f4d", "#e0b8be", "#d8b98a", "#c98f8f", "#f3e6d2", "#a0707e"];
  const parts = Array.from({ length: 110 }, () => ({
    x: Math.random() * W,
    y: -20 - Math.random() * H * 0.6,
    vx: (Math.random() - 0.5) * 1.6,
    vy: 1.4 + Math.random() * 2.6,
    size: 4 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.18,
    sway: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: Math.floor(Math.random() * 3),
  }));

  const t0 = performance.now();
  function frame(now) {
    const elapsed = now - t0;
    ctx.clearRect(0, 0, W, H);
    const fade = elapsed > duration - 800 ? Math.max(0, (duration - elapsed) / 800) : 1;
    ctx.globalAlpha = fade;
    for (const p of parts) {
      p.sway += 0.05;
      p.x += p.vx + Math.sin(p.sway) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 0) {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else if (p.shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const s = p.size / 10;
        ctx.scale(s, s);
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.bezierCurveTo(-8, -3, -4, -9, 0, -4);
        ctx.bezierCurveTo(4, -9, 8, -3, 0, 4);
        ctx.fill();
      }
      ctx.restore();
    }
    if (elapsed < duration) requestAnimationFrame(frame);
    else canvas.remove();
  }
  requestAnimationFrame(frame);
}
