import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Projects from "../components/sections/Projects";
import Featured from "../components/sections/Featured";
import Testimonials from "../components/sections/Testimonials";

// Main landing page assembling all sections in order
export default function LandingPage() {
  return (
    <div className="bg-dark text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Featured />
      <Testimonials />
    </div>
  );
}
