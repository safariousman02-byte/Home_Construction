import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-28 pb-10 px-8"
    >
      {/* Background image + overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Giant faded background word */}
      <h1 className="absolute top-20 left-0 w-full text-center text-[16vw] font-bold text-white/20 leading-none select-none pointer-events-none">
        HOME
      </h1>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 justify-between">
        {/* top spacer for navbar */}
        <div />

        {/* Subtitle + bottom content */}
        <div>
          <p className="text-xs tracking-[0.3em] text-gray-200 mb-8">
            INTERIORS & CONSTRUCTION
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left headline */}
            <div className="lg:col-span-4 max-w-md">
              <h2 className="text-3xl md:text-4xl font-serif leading-snug mb-4">
                Designing spaces. <br /> Elevating lives.
              </h2>
              <p className="text-sm text-gray-300">
                Architecture that inspires. Interiors that reflect you.
              </p>
            </div>

            {/* Center CTA */}
            <div className="lg:col-span-4 flex justify-center">
              <Button text="View Projects" />
            </div>

            {/* Right stats */}
            <div className="lg:col-span-4 flex flex-col items-end gap-3">
              {[
                { num: "25+", label: "Years of Design Experience" },
                { num: "250+", label: "Projects Completed" },
                { num: "Cameroon", label: "Proudly based and serving locally" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 w-56"
                >
                  <p className="text-xl font-bold">{item.num}</p>
                  <p className="text-[11px] text-gray-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-10 text-xs tracking-widest text-gray-300">
            SINCE 2000
          </p>
        </div>
      </div>
    </section>
  );
}
