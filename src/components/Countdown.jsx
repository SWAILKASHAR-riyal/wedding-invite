"use client";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { toLocalDate } from "../lib/format";

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ dateISO }) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const target = toLocalDate(dateISO).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateISO]);

  const items = [
    ["days", "DAYS"],
    ["hours", "HOURS"],
    ["minutes", "MINUTES"],
    ["seconds", "SECONDS"],
  ];

  return (
    <section className="sec">
      <SectionHeading title="Counting Down to Forever" />
      <Reveal delay={120}>
        <div className="cd">
          {items.map(([key, label]) => (
            <div className="cd__box" key={key}>
              <div className="cd__num">{left ? pad(left[key]) : "--"}</div>
              <div className="cd__label">{label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
