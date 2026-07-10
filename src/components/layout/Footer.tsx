const LINKS = {
  Product: [
    { label: "Features",     href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Changelog",    href: "#" },
    { label: "Roadmap",      href: "#" },
  ],
  Developers: [
    { label: "Documentation", href: "#" },
    { label: "API Reference",  href: "#" },
    { label: "GitHub",         href: "#" },
    { label: "Status",         href: "#" },
  ],
  Company: [
    { label: "About",   href: "#" },
    { label: "Blog",    href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
}

const SOCIALS = [
  {
    label: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path fillRule="evenodd" clipRule="evenodd" d="M10 1C5.029 1 1 5.029 1 10c0 3.986 2.579 7.363 6.156 8.548.45.083.615-.195.615-.433v-1.52c-2.503.543-3.031-1.204-3.031-1.204-.409-1.039-.999-1.315-.999-1.315-.816-.558.062-.547.062-.547.902.063 1.377.926 1.377.926.801 1.373 2.101.976 2.613.747.082-.581.314-.977.571-1.201-1.994-.227-4.09-1-4.09-4.45 0-.983.351-1.786.926-2.416-.093-.228-.402-1.143.088-2.383 0 0 .754-.241 2.47.92A8.593 8.593 0 0110 5.678c.764.004 1.533.104 2.252.303 1.715-1.161 2.468-.92 2.468-.92.491 1.24.182 2.155.09 2.383.576.63.924 1.433.924 2.416 0 3.458-2.099 4.22-4.1 4.443.323.278.61.826.61 1.664v2.468c0 .24.163.52.619.432C16.424 17.36 19 13.985 19 10c0-4.971-4.029-9-9-9z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path d="M15.751 2H18.5l-5.769 6.593L19.5 18h-5.312l-4.158-5.437L5.23 18H2.479l6.17-7.052L1.5 2h5.45l3.762 4.975L15.751 2zm-.95 14.4h1.512L5.258 3.557H3.637l11.164 12.843z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path d="M4.98 3.5a1.48 1.48 0 11-2.96 0 1.48 1.48 0 012.96 0zM2 7h2.96v10H2V7zm4.5 0H9.4v1.367h.04C9.836 7.637 10.816 7 12.258 7 15.245 7 16 8.987 16 11.566V17h-2.95v-4.88c0-1.165-.022-2.663-1.625-2.663-1.626 0-1.875 1.27-1.875 2.581V17H6.5V7z" />
      </svg>
    ),
  },
]

export const Footer = () => {
  return (
    <footer className="relative bg-[#080808] border-t border-[#161616]">

      {/* Top CTA bar */}
      <div className="border-b border-[#161616] px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2
              className="text-3xl lg:text-4xl font-black uppercase text-white leading-none mb-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Start understanding your codebase.
            </h2>
            <p className="text-sm text-white/30">Free to start. No credit card required.</p>
          </div>
          <a
            href="#"
            className="group shrink-0 inline-flex items-center gap-2 bg-brand-red hover:bg-[#cc0025] transition-colors duration-150 px-7 py-3 text-sm font-bold text-white uppercase tracking-widest"
          >
            Get started free
            <svg className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12">

          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <a href="/" className="flex items-center gap-2.5 select-none w-fit">
              <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 4h10M3 8h7M3 12h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <span
                className="text-white font-bold text-xl tracking-wide uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                CodeLens<span className="text-brand-red"> AI</span>
              </span>
            </a>

            <p className="text-sm text-white/35 leading-relaxed max-w-xs">
              AI-powered codebase assistant. Ask questions, find anything, ship faster.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 border border-[#222] flex items-center justify-center text-white/30 hover:text-white hover:border-[#333] transition-colors duration-150"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-4">
              <p className="text-[10px] font-bold text-white/25 uppercase tracking-widest">
                {group}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/45 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#161616] px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/20">
            © 2026 CodeLens AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy policy", "Terms of service", "Cookie settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-white/20 hover:text-white/50 transition-colors duration-150"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
