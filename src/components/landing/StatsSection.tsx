import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: 10,  suffix: "s",  label: "Time to first answer",  sub: "from repo connect to chat-ready" },
  { value: 4,   suffix: "M+", label: "Lines indexed per run",  sub: "across any language or framework" },
  { value: 98,  suffix: "%",  label: "Answer accuracy",        sub: "grounded in actual file content"  },
  { value: 60,  suffix: "%",  label: "Faster onboarding",      sub: "for new devs joining a codebase"  },
]

const QUOTES = [
  {
    text: "I onboarded to a 300k-line Spring Boot monolith in a single afternoon. Normally that takes two weeks.",
    author: "Arjun Mehta",
    role: "Senior Backend Engineer",
    initials: "AM",
  },
  {
    text: "The dependency graph alone saved us three hours during a critical production incident.",
    author: "Lena Fischer",
    role: "Staff Engineer",
    initials: "LF",
  },
  {
    text: "PR summaries are so good our whole team uses it before every code review.",
    author: "Carlos Ruiz",
    role: "Tech Lead",
    initials: "CR",
  },
]

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({
  stat,
  refCallback,
  registerForceUpdate,
}: {
  stat: typeof STATS[number]
  refCallback: (el: HTMLDivElement | null) => void
  registerForceUpdate: (fn: () => void) => void
}) {
  const numRef  = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    registerForceUpdate(() => {
      if (started.current || !numRef.current) return
      started.current = true
      const obj = { val: 0 }
      gsap.to(obj, {
        val: stat.value,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
          if (numRef.current) numRef.current.textContent = Math.round(obj.val).toString()
        },
      })
    })
  }, [registerForceUpdate, stat.value])

  return (
    <div
      ref={refCallback}
      className="bg-brand-black px-8 py-10 flex flex-col gap-3"
      style={{ opacity: 0 }}
    >
      <div
        className="text-6xl lg:text-7xl font-black text-white leading-none"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        <span ref={numRef}>0</span>
        <span className="text-brand-red">{stat.suffix}</span>
      </div>
      <p className="text-sm font-semibold text-white/80 uppercase tracking-wide leading-tight">
        {stat.label}
      </p>
      <p className="text-xs text-white/30 leading-relaxed">
        {stat.sub}
      </p>
      <div className="mt-2 w-8 h-0.5 bg-brand-red" />
    </div>
  )
}

// ─── Main section ─────────────────────────────────────────────────────────────

export const StatsSection = () => {
  const sectionRef  = useRef<HTMLElement>(null)
  const statRefs    = useRef<(HTMLDivElement | null)[]>([])
  const quoteRefs   = useRef<(HTMLDivElement | null)[]>([])
  const forceUpdate = useRef<(() => void)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Stat cards slide up + trigger counters
      statRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.65,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none reverse",
              onEnter: () => forceUpdate.current[i]?.(),
            },
          }
        )
      })

      // Quotes fade up
      quoteRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-black border-t border-[#161616] py-32 px-6"
    >
      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.016]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-brand-red" />
          <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest">
            By the numbers
          </span>
        </div>

        {/* Headline */}
        <h2
          className="text-5xl lg:text-6xl font-black uppercase text-white leading-none mb-16"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          Built for speed.<br />
          <span className="text-white/25">Measured in results.</span>
        </h2>

        {/* Stats — 1px gap grid for clean separator lines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#161616]">
          {STATS.map((stat, i) => (
            <StatCard
              key={i}
              stat={stat}
              refCallback={(el) => { statRefs.current[i] = el }}
              registerForceUpdate={(fn) => { forceUpdate.current[i] = fn }}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="relative my-20 flex items-center gap-6">
          <div className="flex-1 h-px bg-[#1a1a1a]" />
          <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest shrink-0">
            What developers say
          </span>
          <div className="flex-1 h-px bg-[#1a1a1a]" />
        </div>

        {/* Quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {QUOTES.map((q, i) => (
            <div
              key={i}
              ref={(el) => { quoteRefs.current[i] = el }}
              className="border border-[#1a1a1a] bg-[#0e0e0e] p-6 flex flex-col gap-5"
              style={{ opacity: 0 }}
            >
              <div
                className="text-5xl text-brand-red font-black select-none leading-none"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                aria-hidden="true"
              >"</div>

              <p className="text-sm text-white/55 leading-relaxed flex-1">{q.text}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-[#1a1a1a]">
                <div className="w-8 h-8 bg-brand-red flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-white">{q.initials}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/80">{q.author}</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-wider">{q.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
