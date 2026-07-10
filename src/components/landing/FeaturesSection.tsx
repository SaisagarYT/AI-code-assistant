import { useEffect, useRef } from "react"
import type { ReactElement } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ─── Preview components ───────────────────────────────────────────────────────

function ChatPreview() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const lines = ref.current.querySelectorAll<HTMLElement>(".cl")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 })
    tl.fromTo(lines, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.22, duration: 0.45, ease: "power2.out" })
    return () => { tl.kill() }
  }, [])

  const msgs = [
    { role: "user", text: "What does AuthService do?" },
    { role: "ai",   text: "Validates credentials and issues signed JWTs via JwtProvider using HS256 with 24h expiry." },
    { role: "user", text: "Where are tokens refreshed?" },
    { role: "ai",   text: "TokenController.java line 84 — /auth/refresh endpoint." },
  ]

  return (
    <div ref={ref} className="flex flex-col gap-2.5">
      {msgs.map((m, i) => (
        <div key={i} className={`cl opacity-0 flex gap-2 items-end ${m.role === "user" ? "flex-row-reverse" : ""}`}>
          <div className={`shrink-0 w-5 h-5 flex items-center justify-center text-[8px] font-bold text-white ${m.role === "ai" ? "bg-brand-red" : "bg-[#252525]"}`}>
            {m.role === "ai" ? "AI" : "U"}
          </div>
          <div className={`text-[11px] leading-relaxed px-3 py-2 max-w-[88%] border ${m.role === "ai" ? "border-brand-red/20 bg-[#160808] text-white/65" : "border-[#2a2a2a] bg-[#1a1a1a] text-white/50"}`}>
            {m.text}
          </div>
        </div>
      ))}
    </div>
  )
}

function SearchPreview() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const cursor = ref.current.querySelector<HTMLElement>(".sc")
    const rows   = ref.current.querySelectorAll<HTMLElement>(".sr")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 })
    if (cursor) gsap.fromTo(cursor, { opacity: 1 }, { opacity: 0, duration: 0.55, repeat: -1, yoyo: true, ease: "none" })
    tl.fromTo(rows, { opacity: 0, x: -14 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.38, ease: "power2.out" })
    return () => { tl.kill() }
  }, [])

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex items-center gap-2 border border-[#2e2e2e] bg-surface px-3 py-2 mb-1">
        <svg className="w-3 h-3 text-white/25 shrink-0" viewBox="0 0 16 16" fill="none">
          <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <span className="text-[11px] text-white/50">where is auth handled</span>
        <span className="sc w-px h-3.5 bg-brand-red ml-0.5 shrink-0" />
      </div>
      {[
        { file: "AuthService.java",     line: "32", fn: "validateCredentials()" },
        { file: "JwtFilter.java",       line: "18", fn: "doFilterInternal()" },
        { file: "SecurityConfig.java",  line: "55", fn: "httpSecurity.cors()" },
        { file: "TokenController.java", line: "84", fn: "refreshToken()" },
      ].map((r, i) => (
        <div key={i} className="sr opacity-0 flex items-center gap-3 border border-[#1e1e1e] bg-[#111] px-3 py-2">
          <span className="text-brand-red text-[9px] font-mono font-bold w-4 shrink-0">{r.line}</span>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] text-white/30 truncate mb-0.5">{r.file}</p>
            <p className="text-[11px] text-white/70 font-mono">{r.fn}</p>
          </div>
          <div className="w-1 h-1 rounded-full bg-brand-red/50 shrink-0" />
        </div>
      ))}
    </div>
  )
}

function GraphPreview() {
  const svgRef = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!svgRef.current) return
    const edges  = svgRef.current.querySelectorAll<SVGLineElement>(".edge")
    const nodes  = svgRef.current.querySelectorAll<SVGCircleElement>(".node")
    const labels = svgRef.current.querySelectorAll<SVGTextElement>(".nlabel")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })
    tl.fromTo(edges,  { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.1, ease: "power2.inOut" })
      .fromTo(nodes,  { scale: 0, opacity: 0, transformOrigin: "center center" }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.08, ease: "back.out(2)" }, "-=0.3")
      .fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.08 }, "-=0.5")
    return () => { tl.kill() }
  }, [])

  const N = [
    { x: 130, y: 30,  label: "AuthController", red: true  },
    { x: 50,  y: 105, label: "AuthService",    red: false },
    { x: 210, y: 105, label: "JwtProvider",    red: false },
    { x: 50,  y: 185, label: "UserRepo",       red: false },
    { x: 210, y: 185, label: "TokenStore",     red: false },
    { x: 130, y: 245, label: "SecurityCfg",    red: false },
  ]
  const E = [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]]

  return (
    <div className="flex items-center justify-center h-full">
      <svg ref={svgRef} viewBox="0 0 260 275" className="w-full max-h-60">
        <defs>
          <marker id="arr" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L5,2.5 L0,5 Z" fill="#2e2e2e"/>
          </marker>
        </defs>
        {E.map(([a,b], i) => (
          <line key={i} className="edge"
            x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y}
            stroke="#2e2e2e" strokeWidth="1.5"
            strokeDasharray="120" strokeDashoffset="120"
            markerEnd="url(#arr)"
          />
        ))}
        {N.map((n, i) => (
          <g key={i}>
            <circle className="node" cx={n.x} cy={n.y} r="20"
              fill={n.red ? "#e5002a" : "#161616"}
              stroke={n.red ? "#e5002a" : "#2a2a2a"}
              strokeWidth="1.5"
            />
            <text className="nlabel" x={n.x} y={n.y + 4} textAnchor="middle"
              fill={n.red ? "white" : "rgba(255,255,255,0.45)"}
              style={{ fontSize: 7, fontWeight: 700 }}>
              {n.red ? "ROOT" : n.label.slice(0, 7)}
            </text>
            <text x={n.x} y={n.y + 32} textAnchor="middle"
              fill="rgba(255,255,255,0.2)" style={{ fontSize: 6.5 }}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function PRPreview() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const items = ref.current.querySelectorAll<HTMLElement>(".pri")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 })
    tl.fromTo(items, { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.13, duration: 0.4, ease: "power2.out" })
    return () => { tl.kill() }
  }, [])

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <p className="pri opacity-0 text-[9px] font-bold text-brand-red uppercase tracking-widest mb-1">Summary</p>
      {["Refactored JWT token refresh flow", "Added rate limiting to /auth endpoints", "Removed deprecated BasicAuth config"].map((t, i) => (
        <div key={i} className="pri opacity-0 flex items-start gap-2.5 border border-[#1e1e1e] bg-[#111] px-3 py-2">
          <div className="w-1 h-1 rounded-full bg-brand-red mt-1.5 shrink-0" />
          <p className="text-[11px] text-white/60">{t}</p>
        </div>
      ))}
      <p className="pri opacity-0 text-[9px] font-bold text-brand-red uppercase tracking-widest mt-2 mb-1">Impact</p>
      {["4 files changed · 3 endpoints affected", "Risk: Low · No schema changes"].map((t, i) => (
        <div key={i} className="pri opacity-0 flex items-start gap-2.5 border border-[#1e1e1e] bg-[#111] px-3 py-2">
          <div className="w-1 h-1 rounded-full bg-white/15 mt-1.5 shrink-0" />
          <p className="text-[11px] text-white/35">{t}</p>
        </div>
      ))}
    </div>
  )
}

// ─── Types & data ─────────────────────────────────────────────────────────────

type Feature = {
  id: string
  tag: string
  title: string
  desc: string
  Preview: () => ReactElement
}

const FEATURES: Feature[] = [
  {
    id: "chat",
    tag: "01 — Chat",
    title: "Ask anything about your code",
    desc: "Point it at any repo and ask plain-English questions. Get answers grounded in actual file content — no hallucinations.",
    Preview: ChatPreview,
  },
  {
    id: "search",
    tag: "02 — Search",
    title: "Search by meaning, not keyword",
    desc: "Find where auth is handled, where errors are thrown, or where a config value is consumed — semantically.",
    Preview: SearchPreview,
  },
  {
    id: "graph",
    tag: "03 — Graph",
    title: "See how your codebase connects",
    desc: "Visualize dependency chains between files, classes, and modules. Know instantly what breaks when you change something.",
    Preview: GraphPreview,
  },
  {
    id: "pr",
    tag: "04 — PR Summary",
    title: "Ship PRs that explain themselves",
    desc: "Paste a diff, get a structured PR description with context, impact, and test plan — in one click.",
    Preview: PRPreview,
  },
]

// ─── Reusable sub-pieces ──────────────────────────────────────────────────────

function TextBlock({ f }: { f: Feature }) {
  return (
    <div className="px-2 lg:px-8">
      <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest mb-4 block">
        {f.tag}
      </span>
      <h3
        className="text-4xl lg:text-5xl font-black uppercase leading-none text-white mb-5"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        {f.title}
      </h3>
      <p className="text-sm text-white/40 leading-relaxed max-w-xs">
        {f.desc}
      </p>
    </div>
  )
}

function PreviewCard({ f }: { f: Feature }) {
  return (
    <div className="border border-[#1e1e1e] bg-[#0e0e0e] p-4 overflow-hidden" style={{ minHeight: 280 }}>
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e1e1e]">
        <div className="w-1.5 h-1.5 bg-brand-red" />
        <span className="text-[9px] text-white/20 uppercase tracking-widest font-semibold">
          {f.tag}
        </span>
        <div className="ml-auto flex gap-1">
          <span className="w-2 h-2 rounded-full bg-[#1e1e1e]" />
          <span className="w-2 h-2 rounded-full bg-[#1e1e1e]" />
          <span className="w-2 h-2 rounded-full bg-brand-red/40" />
        </div>
      </div>
      <f.Preview />
    </div>
  )
}

// ─── Main section ─────────────────────────────────────────────────────────────

export const FeaturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const areaRef    = useRef<HTMLDivElement>(null)
  const fillRef    = useRef<HTMLDivElement>(null)
  const leftRefs   = useRef<(HTMLDivElement | null)[]>([])
  const rightRefs  = useRef<(HTMLDivElement | null)[]>([])
  const dotRefs    = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Scrub fill bar
      gsap.fromTo(fillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: areaRef.current,
            start: "top 55%",
            end: "bottom 50%",
            scrub: 0.5,
          },
        }
      )

      FEATURES.forEach((_, i) => {
        const left  = leftRefs.current[i]
        const right = rightRefs.current[i]
        const dot   = dotRefs.current[i]
        if (!left || !right) return

        // Left slides in from left
        gsap.fromTo(left,
          { opacity: 0, x: -70 },
          {
            opacity: 1, x: 0, duration: 0.75, ease: "power3.out",
            scrollTrigger: {
              trigger: left,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        )

        // Right slides in from right
        gsap.fromTo(right,
          { opacity: 0, x: 70 },
          {
            opacity: 1, x: 0, duration: 0.75, ease: "power3.out",
            scrollTrigger: {
              trigger: left,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        )

        // Dot pulses red when feature is in view
        ScrollTrigger.create({
          trigger: left,
          start: "top 58%",
          end: "bottom 42%",
          onEnter:     () => gsap.to(dot, { backgroundColor: "#e5002a", scale: 1.6, duration: 0.3, ease: "back.out(2)" }),
          onLeave:     () => gsap.to(dot, { backgroundColor: "#1e1e1e", scale: 1,   duration: 0.25 }),
          onEnterBack: () => gsap.to(dot, { backgroundColor: "#e5002a", scale: 1.6, duration: 0.3, ease: "back.out(2)" }),
          onLeaveBack: () => gsap.to(dot, { backgroundColor: "#1e1e1e", scale: 1,   duration: 0.25 }),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative bg-brand-black border-t border-[#161616] py-32 px-6"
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
        <div className="flex items-center gap-3 mb-24">
          <div className="w-8 h-px bg-brand-red" />
          <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest">
            What it does
          </span>
        </div>

        {/* Features area with center bar */}
        <div ref={areaRef} className="relative">

          {/* Continuous center progress bar */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-px w-px bg-[#1a1a1a] pointer-events-none">
            <div
              ref={fillRef}
              className="absolute top-0 left-0 w-full bg-brand-red origin-top"
              style={{ height: "100%", transform: "scaleY(0)" }}
            />
          </div>

          {/* Feature rows — alternating text/preview left↔right */}
          <div className="flex flex-col gap-24 lg:gap-32">
            {FEATURES.map((f, i) => {
              const isEven = i % 2 === 0
              return (
                <div
                  key={f.id}
                  className="grid grid-cols-1 lg:grid-cols-[1fr_72px_1fr] items-center gap-8 lg:gap-0"
                >
                  {/* LEFT — text on even rows, preview on odd */}
                  <div ref={(el) => { leftRefs.current[i] = el }} style={{ opacity: 0 }}>
                    {isEven ? <TextBlock f={f} /> : <PreviewCard f={f} />}
                  </div>

                  {/* CENTER — progress dot */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div
                      ref={(el) => { dotRefs.current[i] = el }}
                      className="w-3 h-3 rounded-full border-2 border-brand-black z-10 relative"
                      style={{ backgroundColor: "#1e1e1e" }}
                    />
                  </div>

                  {/* RIGHT — preview on even rows, text on odd */}
                  <div ref={(el) => { rightRefs.current[i] = el }} style={{ opacity: 0 }}>
                    {isEven ? <PreviewCard f={f} /> : <TextBlock f={f} />}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
