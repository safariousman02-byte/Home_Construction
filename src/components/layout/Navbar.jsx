import Button from "../ui/Button";

export default function Navbar() {
  // Navigation links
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
    <header className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-2xl font-serif font-bold text-gold">HC</span>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-wider">
            HOME CONSTRUCTION
          </p>
          <p className="text-[10px] text-gray-400">ARCHITECTS & BUILDERS</p>
        </div>
      </div>

      {/* Center Nav Links (hidden on mobile) */}
      <nav className="hidden lg:flex items-center gap-6 text-xs text-gray-300">
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className={`${i === 0 ? "bg-white text-black px-4 py-1.5 rounded-full" : "hover:text-white"}`}
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Right CTA */}
      <Button text="Consultation" variant="light" />
    </header>
  );
}
