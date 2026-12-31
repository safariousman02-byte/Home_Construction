import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";

// Main landing page assembling sections in order
export default function LandingPage() {
  return (
    <div className="bg-dark text-white">
      <Navbar />
      <Hero />
      {/* Next sections will be added here step-by-step */}
    </div>
  );
}
