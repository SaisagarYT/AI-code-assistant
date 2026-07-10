import { useState } from "react"

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
]

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#222] bg-[#0a0a0a]/90 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 select-none">
          <div className="w-8 h-8 bg-[#e5002a] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M3 8h7M3 12h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-white font-bold text-xl tracking-wide uppercase">
            CodeLens<span className="text-[#e5002a]"> AI</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/50 hover:text-white transition-colors duration-150 uppercase tracking-wider"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-medium text-white/50 hover:text-white transition-colors duration-150 px-3 py-1.5 uppercase tracking-wider"
          >
            Sign in
          </a>
          <a
            href="#"
            className="text-sm font-semibold text-white bg-[#e5002a] hover:bg-[#cc0025] transition-colors duration-150 px-5 py-2 uppercase tracking-wider"
          >
            Get started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/60 hover:text-white transition-colors p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen ? (
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#222] bg-[#0a0a0a] px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-wider"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-3 border-t border-[#222]">
            <a href="#" className="text-sm font-medium text-white/50 hover:text-white transition-colors uppercase tracking-wider">
              Sign in
            </a>
            <a href="#" className="text-sm font-semibold text-white bg-[#e5002a] hover:bg-[#cc0025] transition-colors px-4 py-2.5 uppercase tracking-wider text-center">
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
