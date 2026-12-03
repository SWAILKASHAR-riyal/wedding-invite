import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ClockIcon, PinIcon, ShirtIcon, PartyIcon, BusIcon, BuildingIcon, GiftIcon,
} from "./Icons";
import { dateTimeShort } from "../lib/format";

export function Timeline({ items }) {
  return (
    <section className="sec">
      <SectionHeading icon={<ClockIcon />} title="Program Timeline" />
      <div className="tl">
        {items.map((e, i) => (
          <Reveal key={e.title} delay={i * 90} className="tl__item">
            <h3 className="tl__title">{e.title}</h3>
            <p className="tl__when">{dateTimeShort(e.when)}</p>
            {e.note ? <p className="tl__note">{e.note}</p> : null}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Venue({ venue }) {
  const q = encodeURIComponent(venue.mapQuery || `${venue.name} ${venue.address}`);
  return (
    <section className="sec">
      <SectionHeading icon={<PinIcon />} title="Venue" />
      <Reveal delay={100}>
        <h3 className="venue__name">{venue.name}</h3>
        <p className="venue__addr">{venue.address}</p>
      </Reveal>
      <Reveal delay={160}>
        <div className="map">
          <iframe
            title="Venue map"
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          className="btn-dark btn-dark--small"
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Google Maps
        </a>
      </Reveal>
    </section>
  );
}

export function DressCode({ items }) {
  return (
    <section className="sec">
      <SectionHeading icon={<ShirtIcon />} title="Dress Code" />
      <div className="dress">
        {items.map((d, i) => (
          <Reveal key={d.who} delay={i * 100}>
            <h3 className="sub">{d.who}</h3>
            <p className="body-text">{d.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PreWedding({ items }) {
  return (
    <section className="sec">
      <SectionHeading icon={<PartyIcon />} title="Pre-Wedding Events" />
      <div className="events">
        {items.map((e, i) => (
          <Reveal key={e.title} delay={i * 100}>
            <h3 className="tl__title">{e.title}</h3>
            <p className="tl__when">{dateTimeShort(e.when)}</p>
            {e.place ? <p className="tl__note">{e.place}</p> : null}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TextSection({ icon, title, text }) {
  return (
    <section className="sec">
      <SectionHeading icon={icon} title={title} />
      <Reveal delay={100}>
        <p className="body-text body-text--wide">{text}</p>
      </Reveal>
    </section>
  );
}

export const Transportation = ({ text }) => <TextSection icon={<BusIcon />} title="Transportation" text={text} />;
export const Accommodation = ({ text }) => <TextSection icon={<BuildingIcon />} title="Accommodation" text={text} />;
export const Gifts = ({ text }) => <TextSection icon={<GiftIcon />} title="Gifts" text={text} />;
