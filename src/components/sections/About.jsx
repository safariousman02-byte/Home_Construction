import { Lightbulb, Compass, Handshake } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

// Section 2: About company, 3 feature points, image, floating badge
export default function About() {
  return (
    <section id="about-us" className="bg-dark px-8 py-20">
      <div className="max-w-7xl mx-auto bg-card border border-white/5 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left column */}
        <div className="flex flex-col justify-between">
          <div>
            <SectionTitle>About Home Construction</SectionTitle>
            <h2 className="text-3xl md:text-4xl font-serif leading-snug mb-4">
              Inspired by purpose. <br /> Driven by detail.
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-8">
              Home Construction is a premier architecture and construction
              studio based in Cameroon. Since 2000, we have delivered spaces
              that balance functionality, craftsmanship, and culture — tailored
              to the way you live, work, and build.
            </p>

            {/* 3 feature items */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {[
                {
                  icon: Lightbulb,
                  title: "Client First",
                  desc: "Your vision is our foundation.",
                },
                {
                  icon: Compass,
                  title: "Timeless Design",
                  desc: "Spaces that age beautifully and function effortlessly.",
                },
                {
                  icon: Handshake,
                  title: "End-to-End Expertise",
                  desc: "From concept to completion, we handle it all.",
                },
              ].map((item, i) => (
                <div key={i}>
                  <item.icon size={22} className="text-gold mb-2" />
                  <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Button text="More About Us" variant="dark" />
          </div>
        </div>

        {/* Right column: Image + floating badge */}
        <div className="relative rounded-2xl overflow-hidden min-h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200"
            alt="Luxury living room"
            className="w-full h-full object-cover"
          />
          {/* Floating badge bottom-left */}
          <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-4">
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              Since
            </p>
            <p className="text-3xl font-serif font-bold text-gold">2000</p>
            <p className="text-[11px] text-gray-300">
              Building Trust. Designing Futures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
