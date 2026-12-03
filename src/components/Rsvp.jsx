"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { MailIcon, WhatsappIcon } from "./Icons";

// RSVP sends a ready-made WhatsApp message to the family — no backend needed.
export default function Rsvp({ data }) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");

  const send = (attending) => {
    const who = name.trim() || "A guest";
    const msg = attending
      ? `Assalamu alaikum! This is ${who}. We will be delighted to attend ${data.groom.name} & ${data.bride.name}'s wedding. Guests: ${guests}.`
      : `Assalamu alaikum! This is ${who}. We are sorry, we will not be able to attend ${data.groom.name} & ${data.bride.name}'s wedding. Our best wishes to you both!`;
    const url = `https://wa.me/${data.rsvp.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="sec rsvp">
      <SectionHeading icon={<MailIcon />} title="RSVP" />
      <Reveal delay={100}>
        <p className="body-text body-text--wide">{data.rsvp.text}</p>
        <div className="rsvp__form">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Your name"
          />
          <select value={guests} onChange={(e) => setGuests(e.target.value)} aria-label="Number of guests">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          <button type="button" className="btn-dark" onClick={() => send(true)}>
            <WhatsappIcon size={16} stroke={2} /> Joyfully Accept
          </button>
          <button type="button" className="btn-light" onClick={() => send(false)}>
            Regretfully Decline
          </button>
        </div>
      </Reveal>
    </section>
  );
}
