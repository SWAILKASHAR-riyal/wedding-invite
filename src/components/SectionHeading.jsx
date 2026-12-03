import Reveal from "./Reveal";
import { HeartIcon } from "./Icons";

export function Divider({ small = false }) {
  return (
    <div className={`divider ${small ? "divider--small" : ""}`} aria-hidden="true">
      <span />
      <HeartIcon size={small ? 7 : 9} />
      <span />
    </div>
  );
}

// Icon + script title + heart divider (used by every section)
export default function SectionHeading({ icon, title }) {
  return (
    <Reveal className="sec__head">
      {icon ? <div className="sec__icon">{icon}</div> : null}
      <h2 className="script">{title}</h2>
      <Divider />
    </Reveal>
  );
}
