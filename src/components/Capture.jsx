import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Capture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCapture = (event) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
    // TODO: Wire this up to an API endpoint / email marketing webhook.
    console.log("Lead captured:", email);
  };

  return (
    <section id="capture" className="section capture-section">
      <div
        className="container"
        style={{ maxWidth: "640px", textAlign: "center" }}
      >
        <SectionHeader
          eyebrow="Exclusive Welcome Offer"
          title="Receive"
          highlight="15% Off"
          subtitle="Your First Order"
          delay={1}
          showRule={false}
        />

        <div
          className="gold-rule"
          style={{
            marginTop: "1rem",
            marginBottom: "2.2rem",
            width: "120px",
          }}
        />

        <Reveal
          delay={2}
          style={{
            color: "rgba(245,240,232,0.6)",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
            fontSize: "0.97rem",
          }}
        >
          Join the Maison Lumielle inner circle. Receive your exclusive discount
          code, our complimentary <em>Luminous Skin Guide</em>, and first access
          to new collections and member-only events.
        </Reveal>

        {submitted ? (
          <Reveal
            style={{
              padding: "2.5rem",
              border: "1px solid rgba(201,169,110,0.4)",
              background: "rgba(201,169,110,0.05)",
            }}
          >
            <div
              className="display gold-text"
              style={{
                fontSize: "2rem",
                fontStyle: "italic",
                marginBottom: "0.75rem",
              }}
            >
              Bienvenue
            </div>
            <p style={{ color: "rgba(245,240,232,0.65)", fontSize: "0.95rem" }}>
              Your exclusive offer is on its way. Check your inbox for your 15%
              discount code and complimentary skincare guide.
            </p>
          </Reveal>
        ) : (
          <Reveal delay={3}>
            <form
              onSubmit={handleCapture}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                type="email"
                className="email-input"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%", textAlign: "center" }}
              >
                Claim My 15% Off + Free Guide
              </button>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  color: "var(--muted)",
                }}
              >
                No spam. Unsubscribe at any time. Your privacy is respected.
              </p>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}
