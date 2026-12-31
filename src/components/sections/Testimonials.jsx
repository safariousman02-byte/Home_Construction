import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

// Section 6: Client testimonial card
export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-dark px-8 py-16">
      <div className="max-w-7xl mx-auto bg-card border border-white/5 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left title */}
        <div className="lg:col-span-4">
          <SectionTitle>Clients Love Our Work</SectionTitle>
          <h2 className="text-2xl md:text-3xl font-serif leading-snug">
            Trusted by homeowners and businesses alike.
          </h2>
        </div>

        {/* Right testimonial box */}
        <div className="lg:col-span-8 flex items-center gap-6">
          {/* Left arrow */}
          <button className="hidden sm:flex w-9 h-9 rounded-full border border-white/10 items-center justify-center text-gray-400 hover:text-white">
            <ChevronLeft size={16} />
          </button>

          {/* Quote card */}
          <div className="flex-1 bg-black/40 border border-white/10 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <span className="text-4xl font-serif text-gold leading-none">
                “
              </span>
              <p className="text-sm text-gray-200 leading-relaxed mb-4 -mt-2">
                Home Construction transformed our vision into a stunning
                reality. Their attention to detail, creativity and
                professionalism made the entire journey seamless and enjoyable.
              </p>
              <div className="flex items-center gap-2 text-gold text-xs">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
                <span className="text-gray-400 ml-2">4.6 Rating on Google</span>
              </div>
            </div>

            {/* Client avatar + name */}
            <div className="md:col-span-4 flex md:flex-col items-center gap-3 md:border-l md:border-white/10 md:pl-6">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200"
                alt="Clients"
                className="w-14 h-14 rounded-full object-cover border-2 border-gold/50"
              />
              <div className="text-center md:text-left">
                <p className="text-xs font-semibold">Rita & Alain M.</p>
                <p className="text-[10px] text-gray-400">Douala, Cameroon</p>
              </div>
            </div>
          </div>

          {/* Right arrow */}
          <button className="hidden sm:flex w-9 h-9 rounded-full border border-white/10 items-center justify-center text-gray-400 hover:text-white">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
