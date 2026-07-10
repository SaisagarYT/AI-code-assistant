export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 overflow-hidden bg-[#0a0a0a]">

      {/* Subtle noise texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Badge */}
      <div className="relative mb-8 inline-flex items-center gap-2 border border-[#e5002a]/40 bg-[#e5002a]/8 px-4 py-1.5 text-xs font-semibold text-[#e5002a] uppercase tracking-widest">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e5002a] opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e5002a]" />
        </span>
        Powered by Claude &amp; Spring Boot
      </div>

      {/* Headline */}
      <h1
        className="relative max-w-5xl uppercase leading-none text-white"
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 900,
          fontSize: "clamp(3.5rem, 10vw, 8rem)",
          letterSpacing: "-0.01em",
        }}
      >
        Understand any codebase{" "}
        <span className="text-[#e5002a]">in seconds</span>
      </h1>

      {/* Subheadline */}
      <p className="relative mt-7 max-w-xl text-base text-white/45 leading-relaxed">
        Ask questions, navigate complex code, and get instant explanations — without reading thousands of lines yourself. Just point it at your repo.
      </p>

      {/* CTAs */}
      <div className="relative mt-10 flex flex-col sm:flex-row items-center gap-4">
        <a
          href="#"
          className="group inline-flex items-center gap-2 bg-[#e5002a] hover:bg-[#cc0025] transition-colors duration-150 px-8 py-3.5 text-sm font-semibold text-white uppercase tracking-widest"
        >
          Start for free
          <svg
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-2 border border-[#333] bg-transparent hover:border-white/40 hover:text-white transition-colors duration-150 px-8 py-3.5 text-sm font-semibold text-white/50 uppercase tracking-widest"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
            <path d="M8 1C4.134 1 1 4.134 1 8c0 3.09 2.003 5.715 4.781 6.637.35.064.477-.152.477-.337v-1.18c-1.944.423-2.352-.937-2.352-.937-.318-.808-.776-1.023-.776-1.023-.635-.434.048-.425.048-.425.701.049 1.07.719 1.07.719.623 1.067 1.634.759 2.033.58.063-.45.244-.759.443-.934-1.551-.176-3.182-.775-3.182-3.45 0-.762.272-1.385.719-1.874-.072-.177-.312-.886.068-1.848 0 0 .586-.188 1.92.716A6.685 6.685 0 018 4.718c.594.003 1.192.08 1.75.235 1.332-.904 1.917-.716 1.917-.716.381.962.141 1.671.069 1.848.448.489.718 1.112.718 1.874 0 2.683-1.634 3.272-3.19 3.445.251.216.474.643.474 1.296v1.922c0 .187.126.405.48.336A7.002 7.002 0 0015 8c0-3.866-3.134-7-7-7z" fill="currentColor" />
          </svg>
          View on GitHub
        </a>
      </div>

      {/* Social proof */}
      <p className="relative mt-8 text-xs text-white/25 uppercase tracking-widest">
        No credit card required &nbsp;·&nbsp; Free tier available &nbsp;·&nbsp; Open source
      </p>

      {/* Browser mockup */}
      <div className="relative mt-20 w-full max-w-4xl pb-8">
        <div className="border border-[#222] bg-[#111] overflow-hidden">

          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#222] bg-[#0e0e0e]">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#e5002a]/70" />
              <span className="w-3 h-3 rounded-full bg-white/20" />
              <span className="w-3 h-3 rounded-full bg-white/20" />
            </div>
            <div className="flex-1 mx-4">
              <div className="mx-auto w-48 h-5 bg-[#1a1a1a] border border-[#2a2a2a] text-[10px] text-white/25 flex items-center justify-center uppercase tracking-wider">
                codelens.ai/chat
              </div>
            </div>
          </div>

          {/* Mock chat content */}
          <div className="p-6 space-y-5 text-left">

            {/* User message */}
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 bg-white/10 border border-[#333] flex items-center justify-center shrink-0">
                <span className="text-[10px] text-white/60 font-semibold">U</span>
              </div>
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-2.5 text-sm text-white/75 max-w-md">
                What does the{" "}
                <code className="text-[#e5002a] text-xs bg-[#e5002a]/10 px-1.5 py-0.5">AuthService</code>
                {" "}class do and how does it connect to the JWT layer?
              </div>
            </div>

            {/* AI message */}
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 bg-[#e5002a] flex items-center justify-center shrink-0">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="M3 4h10M3 8h7M3 12h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="bg-[#1a1a1a] border border-[#e5002a]/20 px-4 py-2.5 text-sm text-white/65 max-w-lg leading-relaxed">
                <span className="text-white/90">
                  <code className="text-[#e5002a] text-xs bg-[#e5002a]/10 px-1.5 py-0.5">AuthService</code>{" "}
                  handles user authentication via username/password and issues signed JWTs.
                </span>
                <br /><br />
                It delegates token generation to{" "}
                <code className="text-white/70 text-xs bg-white/8 px-1.5 py-0.5">JwtProvider</code>
                , which signs using HS256 with a 24h expiry. On login, the service validates credentials via{" "}
                <code className="text-white/70 text-xs bg-white/8 px-1.5 py-0.5">UserRepository</code>
                , then calls{" "}
                <code className="text-white/70 text-xs bg-white/8 px-1.5 py-0.5">jwtProvider.generate(userId)</code>
                ...
              </div>
            </div>

            {/* Typing indicator */}
            <div className="flex gap-3 items-center">
              <div className="w-7 h-7 bg-[#e5002a] flex items-center justify-center shrink-0">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="M3 4h10M3 8h7M3 12h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex gap-1.5 px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a]">
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
