import Reveal from "./Reveal";

const STATS = [
  { value: "14+", label: "Rare Ingredients" },
  { value: "97%", label: "Satisfaction Rate" },
  { value: "PETA", label: "Cruelty-Free Certified" },
  { value: "Clean", label: "No Harmful Additives" },
];

export default function BrandStory() {
  return (
    <section id="about" className="section">
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: "100%",
              paddingBottom: "120%",
              background:
                "linear-gradient(160deg, var(--smoke) 0%, var(--charcoal) 100%)",
              border: "1px solid var(--border)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div
                className="display gold-text"
                style={{
                  fontSize: "5rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                }}
              >
                ML
              </div>
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.4em",
                  color: "var(--muted)",
                }}
              >
                MAISON LUMIELLE
              </div>
              <div
                style={{
                  width: "80px",
                  height: "1px",
                  background:
                    "linear-gradient(90deg, transparent, var(--gold), transparent)",
                }}
              />
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.3em",
                  color: "var(--muted)",
                }}
              >
                EST. MMXX
              </div>
            </div>

            {[
              "top-3 left-3",
              "top-3 right-3",
              "bottom-3 left-3",
              "bottom-3 right-3",
            ].map((pos, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  [pos.includes("top") ? "top" : "bottom"]: "12px",
                  [pos.includes("left") ? "left" : "right"]: "12px",
                  width: "20px",
                  height: "20px",
                  borderTop: pos.includes("top")
                    ? "1px solid rgba(201,169,110,0.4)"
                    : "none",
                  borderBottom: pos.includes("bottom")
                    ? "1px solid rgba(201,169,110,0.4)"
                    : "none",
                  borderLeft: pos.includes("left")
                    ? "1px solid rgba(201,169,110,0.4)"
                    : "none",
                  borderRight: pos.includes("right")
                    ? "1px solid rgba(201,169,110,0.4)"
                    : "none",
                }}
              />
            ))}
          </div>
        </div>

        <div>
          <Reveal className="section-eyebrow">Our Philosophy</Reveal>
          <Reveal
            delay={1}
            className="display"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 300,
              lineHeight: 1.2,
              marginBottom: "1.5rem",
              color: "var(--cream)",
            }}
          >
            Where Science
            <br />
            <em className="gold-text">Meets Artistry</em>
          </Reveal>

          <div className="gold-rule" style={{ margin: "0 0 1.8rem" }} />

          <Reveal
            delay={2}
            style={{
              color: "rgba(245,240,232,0.65)",
              lineHeight: 1.9,
              marginBottom: "1.2rem",
              fontSize: "0.97rem",
            }}
          >
            Maison Lumielle was founded on a single conviction: that luxury
            cosmetics should be as intelligent as they are beautiful. Every
            formulation begins in our Parisian atelier, where rare botanicals
            meet cutting-edge biotechnology.
          </Reveal>

          <Reveal
            delay={3}
            style={{
              color: "rgba(245,240,232,0.55)",
              lineHeight: 1.9,
              marginBottom: "2.5rem",
              fontSize: "0.97rem",
            }}
          >
            We source the world's most potent ingredients — Bulgarian rose
            extract, Japanese snow algae, Saharan mineral clay — and pair them
            with clinical efficacy. The result is luxury you can feel, and
            results you can see.
          </Reveal>

          <Reveal
            delay={4}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem",
            }}
          >
            {STATS.map((item) => (
              <div
                key={item.value}
                style={{
                  borderLeft: "1px solid var(--border)",
                  paddingLeft: "1rem",
                }}
              >
                <div
                  className="display gold-text"
                  style={{ fontSize: "1.6rem", fontWeight: 400, lineHeight: 1 }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "var(--muted)",
                    marginTop: "0.3rem",
                  }}
                >
                  {item.label.toUpperCase()}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
