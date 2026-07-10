import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ─── Step illustrations ───────────────────────────────────────────────────────

function StepOneIllustration() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const cursor = ref.current.querySelector<HTMLElement>(".s1-cursor")
    const line   = ref.current.querySelector<HTMLElement>(".s1-line")
    const bar    = ref.current.querySelector<HTMLElement>(".s1-bar")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
    tl.fromTo(line, { width: "0%" }, { width: "80%", duration: 1.2, ease: "power2.inOut" })
      .fromTo(bar,  { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, "-=0.1")
    if (cursor) gsap.fromTo(cursor, { opacity: 1 }, { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: "none" })
    return () => { tl.kill() }
  }, [])

  return (
    <div ref={ref} className="w-full h-full flex flex-col justify-center gap-4 px-2">
      {/* URL bar */}
      <div className="border border-[#2a2a2a] bg-[#111] px-3 py-2 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-brand-red shrink-0" />
        <div className="flex-1 flex items-center gap-0.5">
          <div className="s1-line h-px bg-white/30" style={{ width: "0%" }} />
          <span className="s1-cursor w-px h-3 bg-brand-red" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="s1-bar flex-1 h-0.5 bg-brand-red origin-left" style={{ transform: "scaleX(0)" }} />
        <span className="text-[9px] text-brand-red uppercase tracking-widest font-bold shrink-0">Connecting</span>
      </div>
      {/* File tree preview */}
      <div className="border border-[#1a1a1a] bg-[#0e0e0e] p-3 flex flex-col gap-1.5">
        {[
          { depth: 0, name: "my-repo/",         red: true  },
          { depth: 1, name: "src/",              red: false },
          { depth: 2, name: "AuthService.java",  red: false },
          { depth: 2, name: "JwtProvider.java",  red: false },
          { depth: 1, name: "pom.xml",           red: false },
        ].map((f, i) => (
          <div key={i} className="flex items-center gap-1.5" style={{ paddingLeft: f.depth * 12 }}>
            <div className={`w-1 h-1 rounded-full shrink-0 ${f.red ? "bg-brand-red" : "bg-white/20"}`} />
            <span className={`text-[10px] font-mono ${f.red ? "text-brand-red" : "text-white/35"}`}>{f.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StepTwoIllustration() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const fills = ref.current.querySelectorAll<HTMLElement>(".s2-fill")
    const dots  = ref.current.querySelectorAll<HTMLElement>(".s2-dot")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
    tl.fromTo(fills, { scaleX: 0 }, { scaleX: 1, stagger: 0.2, duration: 0.55, ease: "power2.inOut" })
      .fromTo(dots,  { scale: 0 }, { scale: 1, stagger: 0.2, duration: 0.25, ease: "back.out(3)" }, "<0.4")
    return () => { tl.kill() }
  }, [])

  const rows = [
    { label: "Parsing files",      pct: "100%" },
    { label: "Building index",     pct: "100%" },
    { label: "Mapping deps",       pct: "100%" },
    { label: "Embedding vectors",  pct: "100%" },
  ]

  return (
    <div ref={ref} className="w-full h-full flex flex-col justify-center gap-3 px-2">
      {rows.map((r, i) => (
        <div key={i} className="flex items-center gap-3">
          <div
            className="s2-dot w-2.5 h-2.5 rounded-full bg-brand-red shrink-0"
            style={{ transform: "scale(0)" }}
          />
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-[9px] text-white/35 uppercase tracking-wider">{r.label}</span>
            <div className="h-px bg-[#1e1e1e] w-full relative overflow-hidden">
              <div
                className="s2-fill absolute top-0 left-0 h-full bg-brand-red origin-left"
                style={{ width: r.pct, transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      ))}
      <div className="mt-2 flex items-center justify-center gap-2 border border-brand-red/20 bg-brand-red/5 py-2">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />
        <span className="text-[9px] text-brand-red uppercase tracking-widest font-bold">Index ready</span>
      </div>
    </div>
  )
}

function StepThreeIllustration() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const msgs = ref.current.querySelectorAll<HTMLElement>(".s3-msg")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
    tl.fromTo(msgs, { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.3, duration: 0.4, ease: "power2.out" })
    return () => { tl.kill() }
  }, [])

  return (
    <div ref={ref} className="w-full h-full flex flex-col gap-2.5 px-2 justify-center">
      <div className="s3-msg opacity-0 flex gap-2 items-end flex-row-reverse">
        <div className="shrink-0 w-5 h-5 bg-[#252525] flex items-center justify-center text-[8px] font-bold text-white/50">U</div>
        <div className="text-[10px] border border-[#2a2a2a] bg-[#1a1a1a] text-white/50 px-3 py-2 max-w-[85%]">
          How does the payment flow work?
        </div>
      </div>
      <div className="s3-msg opacity-0 flex gap-2 items-end">
        <div className="shrink-0 w-5 h-5 bg-brand-red flex items-center justify-center text-[8px] font-bold text-white">AI</div>
        <div className="text-[10px] border border-brand-red/20 bg-[#160808] text-white/65 px-3 py-2 max-w-[88%] leading-relaxed">
          PaymentService calls Stripe via StripeGateway, stores the result in OrderRepository, then emits a PaymentEvent.
        </div>
      </div>
      <div className="s3-msg opacity-0 flex gap-2 items-end flex-row-reverse">
        <div className="shrink-0 w-5 h-5 bg-[#252525] flex items-center justify-center text-[8px] font-bold text-white/50">U</div>
        <div className="text-[10px] border border-[#2a2a2a] bg-[#1a1a1a] text-white/50 px-3 py-2 max-w-[85%]">
          Show me the refund logic.
        </div>
      </div>
      <div className="s3-msg opacity-0 flex gap-2 items-end">
        <div className="shrink-0 w-5 h-5 bg-brand-red flex items-center justify-center text-[8px] font-bold text-white">AI</div>
        <div className="text-[10px] border border-brand-red/20 bg-[#160808] text-white/65 px-3 py-2 max-w-[88%]">
          RefundService.java line 42 — calls <span className="font-mono text-brand-red">stripe.refunds.create()</span> then marks order as REFUNDED.
        </div>
      </div>
    </div>
  )
}

// ─── Step data ────────────────────────────────────────────────────────────────

const STEPS = [
  {
    number: "01",
    title: "Connect your repo",
    desc: "Paste a GitHub URL or upload a ZIP. We accept any Java, TypeScript, Python, or Go codebase — no special setup.",
    Illustration: StepOneIllustration,
  },
  {
    number: "02",
    title: "AI indexes everything",
    desc: "We parse, embed, and map every file, class, and function into a semantic knowledge graph. Takes under 30 seconds.",
    Illustration: StepTwoIllustration,
  },
  {
    number: "03",
    title: "Start asking questions",
    desc: "Ask anything in plain English. Get precise answers with file references, line numbers, and dependency context.",
    Illustration: StepThreeIllustration,
  },
]

// ─── Main section ─────────────────────────────────────────────────────────────

export const HowItWorksSection = () => {
  const sectionRef  = useRef<HTMLElement>(null)
  const lineRef     = useRef<HTMLDivElement>(null)
  const stepRefs    = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Connecting line draws across
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 70%",
            end: "top 30%",
            scrub: 0.6,
          },
        }
      )

      stepRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0,
            duration: 0.7,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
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
      id="how-it-works"
      className="relative bg-[#0c0c0c] border-t border-[#161616] py-32 px-6"
    >
      {/* Subtle grid */}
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
            How it works
          </span>
        </div>

        {/* Headline */}
        <h2
          className="text-5xl lg:text-6xl font-black uppercase text-white leading-none mb-20"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          Three steps.<br />
          <span className="text-white/25">Zero setup.</span>
        </h2>

        {/* Steps grid */}
        <div className="relative">

          {/* Horizontal connecting line — desktop only */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(16.67%)] right-[calc(16.67%)] h-px bg-[#1e1e1e] pointer-events-none overflow-hidden">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 h-full w-full bg-brand-red origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {STEPS.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => { stepRefs.current[i] = el }}
                className="flex flex-col"
                style={{ opacity: 0 }}
              >
                {/* Step number + connector dot */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative shrink-0 w-[52px] h-[52px] border border-[#1e1e1e] bg-[#0a0a0a] flex items-center justify-center">
                    <span
                      className="text-2xl font-black text-brand-red"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {step.number}
                    </span>
                    {/* Active dot on the line */}
                    <div className="hidden lg:block absolute -top-px left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-red border-2 border-[#0c0c0c]" />
                  </div>
                  <div className="flex-1 h-px bg-[#1e1e1e] lg:hidden" />
                </div>

                {/* Text */}
                <h3
                  className="text-2xl lg:text-3xl font-black uppercase text-white leading-none mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed mb-8">
                  {step.desc}
                </p>

                {/* Illustration card */}
                <div className="flex-1 border border-[#1a1a1a] bg-[#0e0e0e] p-4" style={{ minHeight: 220 }}>
                  <step.Illustration />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-20 border border-[#1a1a1a] bg-[#0e0e0e] px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-2xl font-black uppercase text-white leading-none mb-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Ready to try it?
            </p>
            <p className="text-sm text-white/35">Connect your first repo in under 60 seconds.</p>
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
    </section>
  )
}
