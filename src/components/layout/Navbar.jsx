import Button from "../ui/Button";

// Top navigation bar
export default function Navbar() {
  const links = [
    "Home",
    "About Us",
    "Services",
    "Projects",
    "Process",
    "Testimonials",
    "Contact",
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-8 py-5 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <span className="text-2xl font-serif font-bold text-gold">HC</span>
        <div className="leading-tight">
          <p className="text-xs font-semibold tracking-wider">
            HOME CONSTRUCTION
          </p>
          <p className="text-[9px] text-gray-400 tracking-widest">
            ARCHITECTS & BUILDERS
          </p>
        </div>
      </div>

      {/* Center links */}
      <nav className="hidden lg:flex items-center gap-6 text-xs text-gray-300">
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className={
              i === 0
                ? "bg-white text-black px-4 py-1.5 rounded-full font-medium"
                : "hover:text-white transition"
            }
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Right button */}
      <Button text="Consultation" />
    </header>
  );
}
