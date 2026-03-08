import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  delay = 1,
  className = "",
  showRule = true,
}) {
  return (
    <div className={`section-header ${className}`}>
      {eyebrow && <Reveal className="section-eyebrow">{eyebrow}</Reveal>}
      {title && (
        <Reveal
          delay={delay}
          className="display"
          style={{ color: "var(--cream)" }}
        >
          {title}
          {highlight && (
            <>
              {title ? " " : ""}
              <em className="gold-text">{highlight}</em>
            </>
          )}
        </Reveal>
      )}
      {subtitle && (
        <Reveal
          delay={delay + 1}
          className="section-subtitle"
          style={{ marginTop: "1.5rem" }}
        >
          {subtitle}
        </Reveal>
      )}
      {showRule && <div className="gold-rule" style={{ marginTop: "1.5rem" }} />}
    </div>
  );
}
