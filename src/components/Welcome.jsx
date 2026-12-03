import Reveal from "./Reveal";
import { Divider } from "./SectionHeading";
import { HeartIcon } from "./Icons";

export default function Welcome({ data }) {
  const text = data.welcome
    .replace("{groom}", data.groom.name)
    .replace("{bride}", data.bride.name);
  return (
    <section className="sec welcome">
      <Reveal>
        <HeartIcon size={16} className="welcome__heart" />
      </Reveal>
      <Reveal delay={120}>
        <p className="welcome__text">
          {text} <HeartIcon size={15} className="welcome__inline" />
        </p>
      </Reveal>
      <Reveal delay={200}>
        <Divider />
      </Reveal>
    </section>
  );
}
