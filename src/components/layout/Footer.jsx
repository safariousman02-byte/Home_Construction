// Footer: Brand, copyright, links, social icons (inline SVGs for React 19 compatibility)

export default function Footer() {
  return (
    <footer className="bg-black/60 border-t border-white/5 px-8 py-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-serif font-bold text-gold">HC</span>
          <div className="leading-tight">
            <p className="text-[10px] font-semibold tracking-wider text-white">
              HOME CONSTRUCTION
            </p>
            <p className="text-[8px] tracking-widest">ARCHITECTS & BUILDERS</p>
          </div>
        </div>

        {/* Copyright */}
        <p>© 2024 Home Construction. All Rights Reserved.</p>

        {/* Legal links */}
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms & Conditions
          </a>
        </div>

        {/* Social icons (inline SVGs - no lucide brand icons) */}
        <div className="flex items-center gap-3">
          {/* Instagram */}
          <a
            href="#"
            className="p-2 rounded-full border border-white/10 hover:border-gold hover:text-gold transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          {/* Facebook */}
          <a
            href="#"
            className="p-2 rounded-full border border-white/10 hover:border-gold hover:text-gold transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#"
            className="p-2 rounded-full border border-white/10 hover:border-gold hover:text-gold transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
