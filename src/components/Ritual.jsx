import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Ritual() {
  return (
    <section id="ritual" className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <SectionHeader
          eyebrow="The Ritual"
          title="A Sequence of"
          highlight="Purposeful Moments"
          delay={1}
          showRule={false}
        />

        <div className="gold-rule ritual-rule" />

        <Reveal delay={2}>
          <img
            className="ritual-img"
            src="/assets/products/ritual.png"
            alt="Ritual"
          />
        </Reveal>
      </div>
    </section>
  );
}
