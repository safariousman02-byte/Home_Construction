import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";

// Main landing page assembling sections in order
export default function LandingPage() {
  return (
    <div className="bg-dark text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
    </div>
  );
}
