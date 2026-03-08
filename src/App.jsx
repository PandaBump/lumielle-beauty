import { useScroll } from "./hooks/useScroll";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import Ritual from "./components/Ritual";
import BrandStory from "./components/BrandStory";
import Collection from "./components/Collection";
import Testimonials from "./components/Testimonials";
import Capture from "./components/Capture";

export default function App() {
  const { scrollY, scrolled } = useScroll();

  return (
    <Layout scrolled={scrolled}>
      <Hero scrollY={scrollY} />
      <BrandStory />
      <Ritual />
      <Collection />
      <Testimonials />
      <Capture />
    </Layout>
  );
}
