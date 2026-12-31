import { MapPin, Home, Maximize } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

// Section 5: Featured Project showcase
export default function Featured() {
  return (
    <section className="bg-dark px-8 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left details */}
        <div className="lg:col-span-4">
          <SectionTitle>Featured Project</SectionTitle>
          <h2 className="text-3xl md:text-4xl font-serif leading-snug mb-6">
            Modern living. <br /> Timeless elegance.
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8">
            This residence is a perfect example of modern architecture and warm
            interiors, designed to offer comfort, openness, and sophistication.
          </p>

          {/* Meta info */}
          <div className="space-y-3 text-xs text-gray-300 mb-8">
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-gold" />
              <span>Location: Douala, Cameroon</span>
            </div>
            <div className="flex items-center gap-3">
              <Home size={16} className="text-gold" />
              <span>Project Type: Residential</span>
            </div>
            <div className="flex items-center gap-3">
              <Maximize size={16} className="text-gold" />
              <span>Area: 7,500 sq. ft</span>
            </div>
          </div>

          <Button text="View Project" variant="dark" />
        </div>

        {/* Right wide image */}
        <div className="lg:col-span-8 rounded-3xl overflow-hidden h-[420px] border border-white/5">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400"
            alt="Featured modern house"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
