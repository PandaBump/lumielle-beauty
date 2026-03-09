import Reveal from "./Reveal";

export default function Hero({ scrollY }) {
  const heroParallax = scrollY * 0.28;

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div
        className="hero-ornament"
        style={{
          transform: `translateY(${heroParallax * 0.2}px) rotate(${heroParallax * 0.05}deg)`,
        }}
      >
        <Reveal>
          <div className='display gold-text'
        >
          <h1 style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}>ML</h1>
        </div>
        </Reveal>
        
        <div className="hero-ornament-slides">
          <img
            src="/assets/products/rotating_slide_1.webp"
            alt="Product slide 1"
            className="hero-ornament-slide"
          />
          <img
            src="/assets/products/rotating_slide_2.webp"
            alt="Product slide 2"
            className="hero-ornament-slide"
          />
          <img
            src="/assets/products/rotating_slide_3.png"
            alt="Product slide 3"
            className="hero-ornament-slide"
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: "38%",
          left: "4rem",
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          transform: "rotate(180deg)",
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "0.58rem",
          letterSpacing: "0.3em",
          color: "var(--muted)",
        }}
      >
        MAISON LUMIELLE — EST. MMXX
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "680px",
          transform: `translateY(${heroParallax * -0.1}px)`,
        }}
      >
        <Reveal className="section-eyebrow" style={{ marginBottom: "1.25rem" }}>
          Luxury Cosmetics — New Collection
        </Reveal>

        <Reveal
          delay={1}
          className="display gold-text"
          style={{
            fontSize: "clamp(3rem, 7vw, 6.5rem)",
            lineHeight: 1.0,
            fontWeight: 300,
            marginBottom: "2rem",
          }}
        >
          The Art of
          <br />
          <em>Refined Beauty</em>
        </Reveal>

        <Reveal
          delay={2}
          style={{
            fontSize: "1.05rem",
            color: "rgba(245,240,232,0.65)",
            lineHeight: 1.75,
            maxWidth: "480px",
            marginBottom: "2.8rem",
            fontFamily: "'Tenor Sans', serif",
          }}
        >
          Rare formulations. Unapologetic luxury. Skincare, makeup, and
          fragrance for those who understand that beauty is a ritual, not a
          routine.
        </Reveal>

        <Reveal
          delay={3}
          style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap" }}
        >
          <a href="#collection" className="btn-primary">
            Explore Collection
          </a>
          <a href="#capture" className="btn-ghost">
            Claim Your Gift
          </a>
        </Reveal>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          right: "4rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: scrollY > 60 ? 0 : 1,
          transition: "opacity 0.4s",
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.58rem",
            letterSpacing: "0.3em",
            color: "var(--muted)",
          }}
        >
          SCROLL
        </div>
        <div
          style={{
            width: "1px",
            height: "50px",
            background: "linear-gradient(180deg, var(--gold), transparent)",
            animation: "fadeInDown 2s ease infinite",
          }}
        />
      </div>
    </section>
  );
}
