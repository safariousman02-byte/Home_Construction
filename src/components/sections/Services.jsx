import {
  Building2,
  Sofa,
  Home,
  Briefcase,
  Factory,
  ClipboardList,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

// Section 3: Six service cards
export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Architectural Design",
      desc: "Modern & functional structures that blend form and function.",
    },
    {
      icon: Sofa,
      title: "Interior Design",
      desc: "Interiors that express your style and enhance daily living.",
    },
    {
      icon: Home,
      title: "Residential Projects",
      desc: "Custom homes crafted around your lifestyle and aspirations.",
    },
    {
      icon: Briefcase,
      title: "Commercial Projects",
      desc: "Innovative spaces that elevate your business environment.",
    },
    {
      icon: Factory,
      title: "Industrial Projects",
      desc: "Robust industrial facilities designed for performance.",
    },
    {
      icon: ClipboardList,
      title: "Planning & Consultation",
      desc: "From concept to approval, expert guidance for better decisions.",
    },
  ];

  return (
    <section id="services" className="bg-dark px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top row: Title left, cards start right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left title block */}
          <div className="lg:col-span-3">
            <SectionTitle>Our Services</SectionTitle>
            <h2 className="text-2xl md:text-3xl font-serif leading-snug">
              Complete design solutions for every space.
            </h2>
          </div>

          {/* Right 6 cards grid */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-card border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-gold/40 transition"
              >
                <div>
                  <s.icon size={22} className="text-gold mb-4" />
                  <h3 className="text-sm font-semibold mb-2 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <div className="mt-4 w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-xs text-gray-300">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
