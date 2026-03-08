import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { TESTIMONIALS } from "../data/testimonials";

const PUBLISHERS = [
  "Vogue",
  "Harper's Bazaar",
  "Elle",
  "W Magazine",
  "Town & Country",
];

export default function Testimonials() {
  return (
    <section id="reviews" className="section">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <SectionHeader
            eyebrow="Client Voices"
            title="Worn by"
            highlight="Thousands"
            delay={1}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i + 1} className="testimonial-card">
              <div
                className="stars"
                style={{ marginBottom: "1rem", fontSize: "0.9rem" }}
              >
                {"★".repeat(t.rating)}
              </div>
              <p
                style={{
                  color: "rgba(245,240,232,0.75)",
                  lineHeight: 1.8,
                  fontSize: "0.95rem",
                  fontStyle: "italic",
                  fontFamily: "'Cormorant Garamond', serif",
                  marginBottom: "1.5rem",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {t.quote}
              </p>
              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    color: "var(--cream)",
                  }}
                >
                  {t.author}
                </div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    color: "var(--muted)",
                    marginTop: "0.25rem",
                  }}
                >
                  {t.title.toUpperCase()}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          style={{
            marginTop: "4rem",
            padding: "2rem",
            border: "1px solid var(--border)",
            textAlign: "center",
            background: "rgba(201,169,110,0.03)",
          }}
        >
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.62rem",
              letterSpacing: "0.35em",
              color: "var(--muted)",
              marginBottom: "1rem",
            }}
          >
            AS SEEN IN
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "3rem",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {PUBLISHERS.map((pub) => (
              <div
                key={pub}
                className="display"
                style={{
                  fontSize: "1.05rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "rgba(245,240,232,0.3)",
                  letterSpacing: "0.05em",
                }}
              >
                {pub}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
