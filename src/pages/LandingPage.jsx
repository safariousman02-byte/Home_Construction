import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Projects from "../components/sections/Projects";
import Featured from "../components/sections/Featured";
import Testimonials from "../components/sections/Testimonials";
import CTA from "../components/sections/CTA";
import Footer from "../components/layout/Footer";

// LandingPage: Assembles the entire single-page layout in visual order
export default function LandingPage() {
  return (
    <div className="bg-dark text-white antialiased selection:bg-gold selection:text-black">
      {/* Fixed/absolute top navigation */}
      <Navbar />

      {/* 1. Hero with giant title + stats */}
      <Hero />

      {/* 2. About studio + floating "Since 2000" badge */}
      <About />

      {/* 3. 6 Service cards */}
      <Services />

      {/* 4. 4-image selected projects grid */}
      <Projects />

      {/* 5. Wide featured project */}
      <Featured />

      {/* 6. Client testimonial */}
      <Testimonials />

      {/* 7. Contact CTA banner */}
      <CTA />

      {/* Bottom footer */}
      <Footer />
    </div>
  );
}
