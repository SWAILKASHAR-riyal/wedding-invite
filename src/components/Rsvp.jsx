"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { MailIcon, WhatsappIcon } from "./Icons";

// One guest box: the guest types their name and it opens WhatsApp
// with a ready-made message to that side of the family.
function GuestBox({ title, number, data }) {
  const [name, setName] = useState("");

  const send = (attending) => {
    const who = name.trim() || "A guest";
    const msg = attending
      ? `Assalamu alaikum! This is ${who} (${title}). I will be delighted to attend ${data.groom.name} & ${data.bride.name}'s wedding.`
      : `Assalamu alaikum! This is ${who} (${title}). I am sorry, I will not be able to attend ${data.groom.name} & ${data.bride.name}'s wedding. Best wishes to you both!`;
    const url = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rsvp__box">
      <h3 className="rsvp__box-title">{title}</h3>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label={`Your name (${title})`}
      />
      <button type="button" className="btn-dark btn-dark--compact" onClick={() => send(true)}>
        <WhatsappIcon size={14} stroke={2} /> Accept
      </button>
      <button type="button" className="btn-light btn-light--compact" onClick={() => send(false)}>
        Decline
      </button>
    </div>
  );
}

export default function Rsvp({ data }) {
  return (
    <section className="sec rsvp">
      <SectionHeading icon={<MailIcon />} title="RSVP" />
      <Reveal delay={100}>
        <p className="body-text body-text--wide">{data.rsvp.text}</p>
        <div className="rsvp__grid">
          <GuestBox title="Bride's Guests" number={data.rsvp.brideNumber} data={data} />
          <GuestBox title="Groom's Guests" number={data.rsvp.groomNumber} data={data} />
        </div>
      </Reveal>
    </section>
  );
}
