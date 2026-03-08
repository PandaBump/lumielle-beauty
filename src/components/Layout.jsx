import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout({ children, scrolled }) {
  return (
    <div className="grain" style={{ minHeight: "100vh" }}>
      <Nav scrolled={scrolled} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
