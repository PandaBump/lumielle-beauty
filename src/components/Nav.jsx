import { NAV_LINKS } from "../data/navigation";

export default function Nav({ scrolled }) {
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div
        className="display"
        style={{
          fontSize: "1.25rem",
          letterSpacing: "0.25em",
          fontStyle: "italic",
          fontWeight: 300,
          color: "var(--gold)",
        }}
      >
        Maison Lumielle
      </div>

      <ul className="nav-links">
        {NAV_LINKS.map((item) => (
          <li key={item.label}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>

      <a
        href="#capture"
        className="btn-ghost"
        style={{ padding: "0.6rem 1.6rem" }}
      >
        Shop Now
      </a>
    </nav>
  );
}
