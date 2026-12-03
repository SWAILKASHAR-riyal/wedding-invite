"use client";
import { useEffect, useRef, useState } from "react";

import Cover from "./Cover";
import Hero from "./Hero";
import Welcome from "./Welcome";
import ScratchReveal from "./ScratchReveal";
import Gallery from "./Gallery";
import Countdown from "./Countdown";
import { Timeline, Venue, DressCode,Gifts } from "./InfoSections";
import Rsvp from "./Rsvp";
import Reveal from "./Reveal";
import { Divider } from "./SectionHeading";
import { VolumeIcon, VolumeOffIcon } from "./Icons";

// phase: closed -> doors (doors slide apart) -> curtains (curtains part) -> open (scrollable)
export default function Invitation({ data }) {
  const [phase, setPhase] = useState("closed");
  const [muted, setMuted] = useState(false);
  const [hasAudio, setHasAudio] = useState(Boolean(data.music));
  const audioRef = useRef(null);
  const timers = useRef([]);

  // lock scrolling until the invitation is opened
  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== "closed") return;
    window.scrollTo(0, 0);
    setPhase("doors");
    audioRef.current?.play?.().catch(() => {});
    timers.current.push(setTimeout(() => setPhase("curtains"), 1150));
    timers.current.push(setTimeout(() => setPhase("open"), 1150 + 2000));
  };

  const toggleSound = () => {
    const a = audioRef.current;
    if (!a) return;
    const next = !muted;
    a.muted = next;
    if (!next) a.play?.().catch(() => {});
    setMuted(next);
  };

  return (
    <main className="shell">
      <Hero data={data} phase={phase} />

      <Welcome data={data} />
      <ScratchReveal data={data} />
      <Gallery photos={data.images?.gallery} />
      <Countdown dateISO={data.dateISO} />
      <Timeline items={data.timeline} />
      <Venue venue={data.venue} />
      <DressCode items={data.dressCode} />
      <Gifts text={data.gifts} />
      <Rsvp data={data} />

      <footer className="footer">
        <Reveal>
          <Divider />
          <p className="footer__names">
            {data.groom.name} &amp; {data.bride.name}
          </p>
          <p className="footer__line">{data.footerLine}</p>
        </Reveal>
      </footer>

      <Cover phase={phase} onOpen={open} texture={data.images?.coverTexture} />

      {hasAudio ? (
        <>
          <audio ref={audioRef} src={data.music} loop preload="auto" onError={() => setHasAudio(false)} />
          <button type="button" className="sound" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
            {muted ? <VolumeOffIcon size={18} stroke={1.8} /> : <VolumeIcon size={18} stroke={1.8} />}
          </button>
        </>
      ) : null}
    </main>
  );
}
