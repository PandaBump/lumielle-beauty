import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { PRODUCTS } from "../data/products";

function ProductCard({ product, delay }) {
  return (
    <Reveal delay={delay} className="product-card">
      <div className={`product-img bg-gradient-to-br ${product.color}`}>
        <div
          className="product-image"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        <div
          className="display gold-text product-icon"
          style={{ fontSize: "5rem", fontStyle: "italic" }}
        >
          {product.icon}
        </div>
      </div>

      <div style={{ padding: "1.8rem" }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.3em",
            color: "var(--gold)",
            marginBottom: "0.5rem",
          }}
        >
          {product.category.toUpperCase()}
        </div>
        <h3
          className="display"
          style={{
            fontSize: "1.4rem",
            fontWeight: 400,
            color: "var(--cream)",
            marginBottom: "0.5rem",
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "0.88rem",
            lineHeight: 1.6,
            marginBottom: "1.5rem",
          }}
        >
          {product.tagline}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            className="display"
            style={{
              fontSize: "1.3rem",
              fontWeight: 400,
              color: "var(--gold)",
            }}
          >
            {product.price}
          </span>
          <button
            className="btn-ghost"
            style={{ padding: "0.5rem 1.3rem", fontSize: "0.62rem" }}
          >
            Shop Now
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Collection() {
  return (
    <section
      id="collection"
      className="section"
      style={{
        background:
          "linear-gradient(180deg, transparent, var(--charcoal), transparent)",
      }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <SectionHeader
            eyebrow="Featured Collection"
            title="Curated for the"
            highlight="Discerning"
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
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} delay={i + 1} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <a href="#" className="btn-primary">
            View Full Collection
          </a>
        </div>
      </div>
    </section>
  );
}
