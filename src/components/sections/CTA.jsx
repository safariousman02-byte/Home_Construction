import { Phone, Mail, MapPin } from "lucide-react";
import Button from "../ui/Button";

// Section 7: Call-To-Action banner (contact info + consultation card)
export default function CTA() {
  return (
    <section className="bg-dark px-8 py-16">
      <div className="max-w-7xl mx-auto bg-card border border-white/5 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Headline + subtitle */}
        <div className="lg:col-span-4">
          <h2 className="text-2xl md:text-3xl font-serif leading-snug mb-3">
            Let’s create something extraordinary together.
          </h2>
          <p className="text-xs text-gray-400">
            Book a consultation with our design experts.
          </p>
        </div>

        {/* Middle: Contact details + physical address */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-300">
          {/* Phone & Email */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <div>
                <p className="text-[10px] text-gray-500 uppercase">Call Us</p>
                <p>+237 6 91 00 00 00</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-gold shrink-0" />
              <div>
                <p className="text-[10px] text-gray-500 uppercase">Email</p>
                <p>hello@homeconstruction.cm</p>
              </div>
            </div>
          </div>

          {/* Office Address */}
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-gold shrink-0 mt-1" />
            <div>
              <p className="text-[10px] text-gray-500 uppercase mb-1">
                Visit Us
              </p>
              <p className="leading-relaxed">
                Head Office: Blvd de la Liberté, <br />
                Akwa, Douala, <br />
                Cameroon
              </p>
            </div>
          </div>
        </div>

        {/* Right: Image-backed consultation card */}
        <div className="lg:col-span-3">
          <div
            className="relative rounded-2xl overflow-hidden p-5 min-h-[140px] flex items-center justify-center bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=600')",
            }}
          >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/55" />
            <div className="relative z-10 w-full flex justify-center">
              <Button text="Book Consultation" variant="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
