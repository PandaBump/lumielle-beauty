import { FOOTER_LINK_GROUPS } from "../data/navigation";

export default function Footer() {
  return (
    <footer className="footer" style={{ padding: "4rem 4rem 2.5rem" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "3rem",
          marginBottom: "3rem",
        }}
      >
        <div>
          <div
            className="display gold-text"
            style={{
              fontSize: "1.5rem",
              fontStyle: "italic",
              fontWeight: 300,
              marginBottom: "1rem",
            }}
          >
            Maison Lumielle
          </div>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.88rem",
              lineHeight: 1.8,
              maxWidth: "280px",
            }}
          >
            Luxury cosmetics crafted for those who believe beauty is a form of
            self-expression.
          </p>
        </div>

        {FOOTER_LINK_GROUPS.map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.3em",
                color: "var(--gold)",
                marginBottom: "1.2rem",
              }}
            >
              {col.title.toUpperCase()}
            </div>
            <ul style={{ listStyle: "none" }}>
              {col.links.map((link) => (
                <li key={link} style={{ marginBottom: "0.65rem" }}>
                  <a
                    href="#"
                    style={{
                      color: "var(--muted)",
                      textDecoration: "none",
                      fontSize: "0.88rem",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.color = "var(--cream)")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.color = "var(--muted)")
                    }
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.15em",
            color: "var(--muted)",
          }}
        >
          © 2025 MAISON LUMIELLE. ALL RIGHTS RESERVED.
        </p>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.15em",
            color: "var(--muted)",
          }}
        >
          PRIVACY POLICY — TERMS OF SERVICE
        </p>
      </div>
    </footer>
  );
}
