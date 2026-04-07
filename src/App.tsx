import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import USP from "./components/USP";
import Testimonials from "./components/Testimonials";
import Workflow from "./components/Workflow";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingWA from "./components/FloatingWA";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <USP />
        <Workflow />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
