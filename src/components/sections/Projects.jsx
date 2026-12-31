import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

// Section 4: Selected Projects 4-image gallery
export default function Projects() {
  const projects = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=800",
  ];

  return (
    <section id="projects" className="bg-dark px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <SectionTitle>Selected Projects</SectionTitle>
            <h2 className="text-2xl md:text-3xl font-serif leading-snug">
              Spaces that speak <br /> our design language.
            </h2>
          </div>
          <Button text="Explore All Projects" variant="dark" />
        </div>

        {/* 4 image cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((img, i) => (
            <div
              key={i}
              className="relative h-64 rounded-2xl overflow-hidden group border border-white/5"
            >
              <img
                src={img}
                alt={`Project ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
