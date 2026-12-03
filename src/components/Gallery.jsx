"use client";
import { useEffect, useRef, useState } from "react";

// Soft illustrated fallback slides (used when no photos are provided)
const FALLBACKS = [
  ["#f4dfd2", "#e7c3b4"],
  ["#f1e3d3", "#dcc7ae"],
  ["#efdcd9", "#d8b4b3"],
  ["#e9e3d1", "#c9cfae"],
  ["#f3e1d0", "#e0b9a0"],
];

function FallbackSlide({ i }) {
  const [a, b] = FALLBACKS[i % FALLBACKS.length];
  return (
    <div className="slide__fallback" style={{ background: `linear-gradient(160deg, ${a}, ${b})` }}>
      <svg viewBox="0 0 200 200" width="46%" aria-hidden="true">
        <g fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="1.4">
          <circle cx="100" cy="86" r="34" />
          <circle cx="100" cy="86" r="22" />
          <circle cx="100" cy="86" r="10" />
          <path d="M100,120 C100,150 96,170 90,190 M100,140 C84,132 74,136 66,146 M100,150 C118,142 128,146 136,156" />
        </g>
      </svg>
      <span>Add your photo in /public/images/gallery</span>
    </div>
  );
}

export default function Gallery({ photos = [] }) {
  const slides = photos.length ? photos : FALLBACKS.map((_, i) => null);
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const timer = useRef(null);
  const n = slides.length;

  const restart = () => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setIndex((i) => (i + 1) % n), 4200);
  };

  useEffect(() => {
    restart();
    return () => clearInterval(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const go = (i) => {
    setIndex((i + n) % n);
    restart();
  };

  return (
    <section className="gallery" aria-label="Photo gallery">
      <div
        className="gallery__viewport"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current == null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="gallery__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((src, i) => (
            <div className="slide" key={i}>
              {src ? <img src={src} alt="" draggable="false" /> : <FallbackSlide i={i} />}
            </div>
          ))}
        </div>
        <div className="gallery__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === index ? "is-active" : ""}
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
