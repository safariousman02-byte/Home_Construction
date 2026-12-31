import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex flex-col justify-between overflow-hidden"
    >
      {/* Background Image + Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Giant Background Text */}
      <h1 className="absolute top-24 left-0 w-full text-center text-[18vw] font-sans font-bold text-white/20 leading-none select-none pointer-events-none">
        HOME
      </h1>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-end h-full px-8 pb-16">
        {/* Subtitle */}
        <p className="text-sm tracking-[0.3em] text-gray-200 mb-6">
          INTERIORS & CONSTRUCTION
        </p>

        <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
          {/* Left Headline */}
          <div className="max-w-md">
            <h2 className="text-3xl md:text-4xl font-serif leading-snug mb-4">
              Designing spaces. <br /> Elevating lives.
            </h2>
            <p className="text-sm text-gray-300">
              Architecture that inspires. Interiors that reflect you.
            </p>
          </div>

          {/* Center CTA */}
          <Button text="View Projects" variant="light" />

          {/* Right Stats Cards */}
          <div className="flex flex-col gap-3">
            {[
              { num: "25+", label: "Years of Design Experience" },
              { num: "250+", label: "Projects Completed" },
              { text: "Cameroon", label: "Proudly based and serving locally" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 w-56"
              >
                <p className="text-xl font-bold">{item.num || item.text}</p>
                <p className="text-[11px] text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom left since */}
        <p className="mt-8 text-xs tracking-widest text-gray-300">SINCE 2000</p>
      </div>
    </section>
  );
}
