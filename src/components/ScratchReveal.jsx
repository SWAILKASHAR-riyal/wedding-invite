"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { Divider } from "./SectionHeading";
import { CalendarIcon } from "./Icons";
import { burstConfetti } from "../lib/confetti";
import { downloadCalendarFile } from "../lib/calendar";
import { dateLong, weekdayOf, timeOf } from "../lib/format";

// Heart outline in a 100 x 90 box
const HEART =
  "M50,88 C20,62 2,44 2,26 C2,12 13,2 26,2 C36,2 45,8 50,18 C55,8 64,2 74,2 C87,2 98,12 98,26 C98,44 80,62 50,88 Z";

export default function ScratchReveal({ data }) {
  const canvasRef = useRef(null);
  const state = useRef({ drawing: false, last: null, total: 1, moves: 0, done: false });
  const [revealed, setRevealed] = useState(false);

  // Paint the green glitter heart "scratch card"
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function paint() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // clip to heart
      ctx.save();
      ctx.scale((w * dpr) / 100, (h * dpr) / 90);
      ctx.clip(new Path2D(HEART));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = ctx.createRadialGradient(w * 0.42, h * 0.35, w * 0.04, w * 0.5, h * 0.5, w * 0.62);
      g.addColorStop(0, "#f1e0e3");
      g.addColorStop(0.5, "#dcb9c0");
      g.addColorStop(1, "#b88f9a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // glitter
      const colors = ["#ffffff", "#fbeff1", "#fff7f8", "#8a5f6c", "#c79ba6"];
      for (let i = 0; i < 1100; i++) {
        ctx.globalAlpha = 0.25 + Math.random() * 0.7;
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        const r = 0.35 + Math.random() * 1.3;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // remember how much "paint" there is so we can measure progress
      state.current.total = Math.max(1, countOpaque(ctx, canvas));
    }

    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, []);

  function countOpaque(ctx, canvas) {
    const { width, height } = canvas;
    const img = ctx.getImageData(0, 0, width, height).data;
    let n = 0;
    for (let i = 3; i < img.length; i += 4 * 6) if (img[i] > 20) n++;
    return n;
  }

  function point(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function scratch(e) {
    const s = state.current;
    if (!s.drawing || s.done) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const p = point(e);
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(26, canvas.clientWidth * 0.1);
    ctx.beginPath();
    ctx.moveTo(s.last.x, s.last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.restore();
    s.last = p;

    s.moves++;
    if (s.moves % 6 === 0) {
      const left = countOpaque(ctx, canvas) / s.total;
      if (left < 0.5) finish();
    }
  }

  function finish() {
    const s = state.current;
    if (s.done) return;
    s.done = true;
    setRevealed(true);
    burstConfetti();
  }

  const onDown = (e) => {
    const s = state.current;
    if (s.done) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    s.drawing = true;
    s.last = point(e);
    scratch(e);
  };
  const onUp = () => {
    state.current.drawing = false;
  };

  return (
    <section className="sec scratch">
      <Reveal className="sec__head">
        <div className="title-swap">
          <h2 className={`script title-swap__a ${revealed ? "is-off" : ""}`}>Scratch to Reveal</h2>
          <h2 className={`script title-swap__b ${revealed ? "is-on" : ""}`}>Our forever begins</h2>
        </div>
        <Divider />
      </Reveal>

      <Reveal delay={120}>
        <div className="heart-box">
          <svg className="heart-box__outline" viewBox="0 0 100 90" aria-hidden="true">
            <path d={HEART} fill="#fbfaf7" stroke="#bdb8ac" strokeWidth=".6" />
          </svg>
          <div className="heart-box__content">
            <p className="hb__small">You&rsquo;re Invited!</p>
            <p className="hb__date">{dateLong(data.dateISO)}</p>
            <p className="hb__small">{weekdayOf(data.dateISO)}</p>
            <p className="hb__small">{timeOf(data.dateISO)}</p>
          </div>
          <canvas
            ref={canvasRef}
            className={`heart-box__canvas ${revealed ? "is-clear" : ""}`}
            onPointerDown={onDown}
            onPointerMove={scratch}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            aria-label="Scratch the heart to reveal the wedding date"
          />
        </div>
      </Reveal>

      <Reveal delay={200}>
        <button type="button" className="btn-dark" onClick={() => downloadCalendarFile(data)}>
          <CalendarIcon size={16} stroke={2} />
          Save the Date
        </button>
      </Reveal>
    </section>
  );
}
