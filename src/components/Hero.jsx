import Drapes from "./Drapes";
import GardenScene from "./GardenScene";
import { HeartIcon, ChevronDown } from "./Icons";
import { Divider } from "./SectionHeading";

function Person({ person, nameIndex, tag: Tag = "h2" }) {
  const lines = [person.parents, ...(person.details || [])];
  return (
    <>
      <Tag className="hl hero__name" style={{ "--i": nameIndex }}>
        {person.name}
      </Tag>
      <p className="hl hero__parents" style={{ "--i": nameIndex + 1 }}>
        {lines.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </p>
    </>
  );
}

export default function Hero({ data, phase }) {
  const drapesOpen = phase === "curtains" || phase === "open";
  return (
    <section className={`hero ${phase === "open" ? "is-open" : ""}`}>
      <Drapes open={drapesOpen} />
      <div className="hero__garden">
        <GardenScene src={data.images?.garden} />
      </div>

      <div className="hero__text">
        <div className="hl" style={{ "--i": 0 }}>
          <HeartIcon size={20} className="hero__heart" />
        </div>
        <p className="hl hero__tagline" style={{ "--i": 1 }}>
          {data.tagline}
        </p>
        <div className="hl" style={{ "--i": 2 }}>
          <Divider small />
        </div>
        <Person person={data.groom} nameIndex={3} tag="h1" />
        <div className="hl hero__amp" style={{ "--i": 5 }}>
          &amp;
        </div>
        <Person person={data.bride} nameIndex={6} />
      </div>

      <div className="hero__scroll hl" style={{ "--i": 9 }}>
        <span>SCROLL</span>
        <ChevronDown size={16} stroke={1.8} />
      </div>
    </section>
  );
}
