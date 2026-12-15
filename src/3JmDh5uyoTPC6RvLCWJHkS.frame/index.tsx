import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  AlarmClock,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Hand,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'

import { Nav } from '../shared/elarvon/Nav'
import { Footer } from '../shared/elarvon/Footer'
import { COMPANY, IMAGES, SECTIONS, Target, isSection } from '../shared/elarvon/site'

type Props = Partial<typeof args> & {
  /** Changes whenever the prototype asks to scroll again to the same section. */
  nonce?: number
  onNavigate?: (t: Target) => void
}

const ScrollCtx = createContext<React.RefObject<HTMLDivElement>>({ current: null })
const EASE = [0.23, 1, 0.32, 1] as const
const TURNSTILE_SITE_KEY = '0x4AAAAAAGqZGHvRpOD2wpCs'

type TurnstileRenderOptions = {
  sitekey: string
  action: string
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileRenderOptions) => string
      remove: (widgetId: string) => void
    }
  }
}

export default function LandingPage(props: Props) {
  const { section, nonce, onNavigate } = { ...args, ...props }
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<Target>('home')
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll({ container: scrollRef })
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  const scrollTo = (t: Target, smooth = true) => {
    const root = scrollRef.current
    const el = root?.querySelector<HTMLElement>(`[data-section="${t}"]`)
    if (!root || !el) return
    const top = el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop
    root.scrollTo({ top: t === 'home' ? 0 : top, behavior: smooth && !reduce ? 'smooth' : 'auto' })
  }

  const go = (t: Target) => (isSection(t) ? scrollTo(t) : onNavigate?.(t))

  useEffect(() => {
    const id = window.setTimeout(() => scrollTo(section as Target, false), 30)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, nonce])

  useEffect(() => {
    const root = scrollRef.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.section as Target)
        }),
      { root, rootMargin: '-45% 0px -50% 0px' }
    )
    root.querySelectorAll('[data-section]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <ScrollCtx.Provider value={scrollRef}>
      <div className="relative h-screen overflow-hidden bg-white font-sans text-ink">
        <Nav active={active} onNavigate={go} scrolled={scrolled} />
        <motion.div
          className="absolute inset-x-0 top-0 z-[55] h-[3px] origin-left bg-sky"
          style={{ scaleX: scrollYProgress }}
        />
        <ScrollThread progress={scrollYProgress} />
        <SectionRail active={active} onNavigate={go} />

        <div ref={scrollRef} className="relative h-full overflow-y-auto overflow-x-hidden">
          <Hero onNavigate={go} />
          <Problems />
          <ProductOverview onNavigate={go} />
          <Capabilities />
          <HowItWorks />
          <Architecture />
          <Solutions onNavigate={go} />
          <DashboardPreview />
          <Trust />
          <Pricing onNavigate={go} />
          <Testimonials />
          <Faq onNavigate={go} />
          <Contact />
          <FinalCta onNavigate={go} />
          <Footer onNavigate={go} />
        </div>
      </div>
    </ScrollCtx.Provider>
  )
}

export const args = {
  section: 'home',
}

export const argTypes = {
  section: {
    control: 'select',
    options: SECTIONS.map((s) => s.id),
  },
}

/* ───────────────────────── shared bits ───────────────────────── */

function useScrollRoot() {
  return useContext(ScrollCtx)
}

/** Fades and lifts content in once as it enters the scroll container. */
function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const root = useScrollRoot()
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, root, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** A wavy thread down the left margin that draws itself as the page is read. */
function ScrollThread({ progress }: { progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const length = useSpring(progress, { stiffness: 120, damping: 30 })
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-3 top-0 z-40 hidden h-full w-6 xl:block"
      viewBox="0 0 24 1000"
      preserveAspectRatio="none"
    >
      <path
        d="M12 0 C 22 60, 2 120, 12 180 S 22 300, 12 360 S 2 480, 12 540 S 22 660, 12 720 S 2 840, 12 900 S 22 980, 12 1000"
        fill="none"
        stroke="#0992C2"
        strokeOpacity="0.12"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <motion.path
        d="M12 0 C 22 60, 2 120, 12 180 S 22 300, 12 360 S 2 480, 12 540 S 22 660, 12 720 S 2 840, 12 900 S 22 980, 12 1000"
        fill="none"
        stroke="#0AC4E0"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: length }}
      />
    </svg>
  )
}

/** Dots on the right edge, one per section, that jump straight to it. */
function SectionRail({ active, onNavigate }: { active: Target; onNavigate: (t: Target) => void }) {
  return (
    <nav
      aria-label="Sections"
      className="absolute right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {SECTIONS.map((s) => {
        const on = s.id === active
        return (
          <button
            key={s.id}
            onClick={() => onNavigate(s.id)}
            className="group flex items-center gap-2"
            aria-label={s.label}
            aria-current={on ? 'true' : undefined}
          >
            <span
              className={`whitespace-nowrap rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-sea opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-[height,background-color] duration-200 ${
                on ? 'h-6 w-1.5 bg-sky' : 'h-1.5 w-1.5 bg-sea/40 group-hover:bg-sea'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}

/* ───────────────────────── 2 · Hero ───────────────────────── */

function Hero({ onNavigate }: { onNavigate: (t: Target) => void }) {
  return (
    <section data-section="home" className="relative overflow-hidden bg-white">
      <FlowField />
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1240px] items-center gap-10 px-5 pb-28 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-24">
        <div className="max-w-[620px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sea"
          >
            <span className="h-px w-8 bg-sky" /> Contract lifecycle & obligation management
          </motion.p>
          <h1 className="mt-6 font-display text-[2.9rem] font-medium leading-[0.98] tracking-tight text-sea sm:text-6xl lg:text-[5.2rem]">
            {['Every contract.', 'Every deadline.'].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 + i * 0.08, ease: EASE }}
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              className="block italic text-sky"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            >
              Always in view.
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-7 max-w-[480px] text-lg leading-relaxed text-ink"
          >
            Elarvon keeps your agreements, approvals and obligations in one place, from the first draft
            to the renewal date.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => onNavigate('productPage')}
              className="inline-flex items-center gap-2 rounded-full bg-sea px-7 py-4 text-[0.95rem] font-bold text-white transition-[transform,background-color] duration-150 hover:bg-sky active:scale-[0.97]"
            >
              Explore Elarvon core <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('how')}
              className="inline-flex items-center gap-2 rounded-full border-2 border-sea/25 bg-white/80 px-6 py-[14px] text-[0.95rem] font-bold text-sea backdrop-blur transition-colors duration-150 hover:border-sea"
            >
              See how it works
            </button>
          </motion.div>
          <p className="mt-5 text-sm text-ink/80">No credit card required · Set up in one afternoon</p>
        </div>

        <motion.img
          src="/Hero.png"
          alt="Elarvon contract lifecycle management"
          className="mx-auto block h-auto w-full max-w-[620px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
        />
      </div>

      <LifecycleTicker />
    </section>
  )
}

/** A WebGL field of flowing contour lines behind the hero, nudged by the pointer. */
function FlowField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl', { antialias: true, premultipliedAlpha: false })
    if (!canvas || !gl) return
    const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`
    const fs = `precision mediump float;
      uniform vec2 r; uniform float t; uniform vec2 m;
      void main(){
        vec2 uv = gl_FragCoord.xy / r;
        vec2 p = uv; p.x *= r.x / r.y;
        float v = p.y * 7.0
          + sin(p.x * 2.1 + t * 0.32) * 0.9
          + sin(p.x * 4.3 - t * 0.21 + p.y * 1.6) * 0.32
          + (m.x - 0.5) * 0.9 * sin(p.x * 2.6 + m.y * 3.0);
        float d = abs(fract(v) - 0.5);
        float line = smoothstep(0.43, 0.5, d);
        float fade = smoothstep(0.32, 0.85, uv.x) * (0.55 + 0.45 * uv.y);
        vec3 sea = vec3(0.035, 0.573, 0.761);
        vec3 sky = vec3(0.039, 0.769, 0.878);
        vec3 col = mix(sea, sky, uv.y);
        gl_FragColor = vec4(col, line * fade * 0.55);
      }`
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')
    const uM = gl.getUniformLocation(prog, 'm')
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      mouse.tx = (e.clientX - b.left) / b.width
      mouse.ty = 1 - (e.clientY - b.top) / b.height
    }
    window.addEventListener('pointermove', onMove)
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    let raf = 0
    const start = performance.now()
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uR, canvas.width, canvas.height)
      gl.uniform1f(uT, reduce ? 0 : (performance.now() - start) / 1000)
      gl.uniform2f(uM, mouse.x, mouse.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}

/** Three contract records stacked in 3D that tilt toward the pointer. */
/** The seven lifecycle stages, scrolling past as a band at the foot of the hero. */
function LifecycleTicker() {
  const stages = ['Draft', 'Internal review', 'Approval', 'Execution', 'Active', 'Renewal', 'Archive']
  const row = [...stages, ...stages]
  return (
    <div className="relative -rotate-1 bg-sea py-4 text-cream">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center" aria-hidden={k === 1}>
            {row.map((s, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-6 px-6 font-display text-2xl italic">
                {s}
                <ArrowRight size={18} className="text-sky" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── 3 · Problems ───────────────────────── */

function Problems() {
  const deskRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const root = useScrollRoot()
  const { scrollYProgress } = useScroll({ target: sectionRef, container: root, offset: ['start end', 'end start'], layoutEffect: false })
  const lineX = useTransform(scrollYProgress, [0, 1], ['-20%', '10%'])
  return (
    <section
      ref={sectionRef}
      data-section="problems"
      className="relative overflow-hidden bg-cream py-24 sm:py-32"
    >
      {/* scroll-driven ruled lines, like ledger paper sliding past */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/4 w-[150%]" style={{ x: lineX }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="absolute h-px w-full bg-sea/15" style={{ top: `${8 + i * 11}%` }} />
        ))}
      </motion.div>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="font-display text-lg italic text-sky">The problem</p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] text-sea sm:text-5xl lg:text-6xl">
              Contracts get signed. <br className="hidden sm:block" />
              Then they get lost.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink">
              Most teams keep agreements in email threads, shared drives and spreadsheets. Nobody sees
              the full picture, until a deadline is missed.
            </p>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-sea">
              <Hand size={16} /> Try it: drag the mess around
            </p>
          </Reveal>

          <div ref={deskRef} className="relative h-[420px] overflow-hidden rounded-[28px] border-2 border-dashed border-sea/30 bg-sand sm:h-[460px]">
            {MESS.map((m, i) => (
              <motion.div
                key={m.label}
                drag
                dragConstraints={deskRef}
                dragElastic={0.18}
                dragTransition={{ power: 0.25, timeConstant: 220 }}
                whileDrag={{ scale: 1.05, rotate: 0, zIndex: 20, cursor: 'grabbing' }}
                initial={{ opacity: 0, y: -40, rotate: m.r }}
                whileInView={{ opacity: 1, y: 0, rotate: m.r }}
                viewport={{ once: true, root, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: i * 0.05 }}
                className={`absolute cursor-grab touch-none select-none rounded-xl px-4 py-3 text-sm font-semibold shadow-[0_12px_24px_-14px_rgba(9,146,194,0.6)] ${m.cls}`}
                style={{ left: m.x, top: m.y }}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  {m.icon}
                  {m.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <ul className="mt-20 divide-y divide-sea/20 border-y border-sea/20">
          {PAINS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.05} className="grid gap-2 py-7 sm:grid-cols-[minmax(0,260px)_1fr_auto] sm:items-baseline sm:gap-10">
                <h3 className="font-display text-2xl text-sea sm:text-3xl">{p.title}</h3>
                <p className="max-w-xl text-base leading-relaxed text-ink">{p.body}</p>
                <span className="text-sm font-bold text-sky">{p.fix}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const MESS = [
  { label: 'MSA_final_v7_REALLY_final.docx', x: '6%', y: '8%', r: -6, cls: 'bg-white text-sea', icon: <FileText size={16} /> },
  { label: 'Re: Fwd: Re: who approved this?', x: '30%', y: '26%', r: 4, cls: 'bg-sea text-white', icon: <Mail size={16} /> },
  { label: 'Renewals_2026.xlsx', x: '8%', y: '46%', r: 3, cls: 'bg-white text-sea', icon: <FileText size={16} /> },
  { label: 'Give 60 days notice to vendor!!', x: '46%', y: '56%', r: -8, cls: 'bg-cream text-sea border border-sea/20', icon: <AlarmClock size={16} /> },
  { label: 'Who owns the SLA report?', x: '14%', y: '72%', r: -3, cls: 'bg-sky text-white', icon: <Users size={16} /> },
  { label: 'Signed copy… somewhere?', x: '52%', y: '10%', r: 7, cls: 'bg-white text-sea', icon: <Search size={16} /> },
]

const PAINS = [
  { title: 'Scattered files', body: 'Versions live in inboxes and drives. Finding the signed copy takes longer than it should.', fix: 'Solved by one repository' },
  { title: 'Slow approvals', body: 'Reviews wait in someone’s inbox. Nobody knows who has the contract right now.', fix: 'Solved by tracked workflows' },
  { title: 'Missed renewals', body: 'Notice periods pass quietly. Contracts renew on terms nobody wanted.', fix: 'Solved by date reminders' },
  { title: 'Unclear ownership', body: 'Obligations are written down, but nobody is assigned to deliver them.', fix: 'Solved by obligation owners' },
]

/* ───────────────────────── 4 · Product overview ───────────────────────── */

/** A photograph held still behind the section while three glass panels scroll over it. */
function PinnedBackdrop({ tint = 'bg-cream/30' }: { tint?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const root = useScrollRoot()
  const { scrollYProgress } = useScroll({ target: ref, container: root, offset: ['start end', 'end start'], layoutEffect: false })
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1])
  return (
    <div ref={ref} className="sticky top-0 h-screen overflow-hidden">
      {/* Image placeholder: swap IMAGES.workspace for a real office or product photo */}
      <motion.img src={IMAGES.workspace} alt="" className="h-full w-full object-cover" style={{ scale }} />
      <div className={`absolute inset-0 ${tint}`} />
    </div>
  )
}

function ProductOverview({ onNavigate }: { onNavigate: (t: Target) => void }) {
  return (
    <section data-section="product" className="relative">
      <PinnedBackdrop />
      <div className="relative z-10 -mt-[100vh]">
        <div className="flex min-h-screen items-center px-5 py-24 sm:px-8">
          <Reveal className="mx-auto w-full max-w-[1240px]">
            <div className="max-w-xl rounded-[28px] bg-white/85 p-8 backdrop-blur-md sm:p-12">
              <p className="font-display text-lg italic text-sky">What is Elarvon?</p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">
                One shared home for every agreement you sign.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                Elarvon is a contract lifecycle platform. You store contracts, send them for review,
                record approvals and track what each side promised, all in one workspace.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="flex min-h-screen items-center px-5 py-24 sm:px-8">
          <Reveal className="mx-auto flex w-full max-w-[1240px] justify-end">
            <div className="max-w-lg rounded-[28px] bg-sea/90 p-8 text-white backdrop-blur-md sm:p-12">
              <p className="font-display text-lg italic text-cream">Why Elarvon?</p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Because dates don’t wait.</h2>
              <ul className="mt-7 space-y-4">
                {[
                  'See the stage of every contract at a glance',
                  'Know exactly who owns each obligation',
                  'Get reminded before notice periods close',
                  'Keep a full history of every change and decision',
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-snug">
                    <Check size={20} className="mt-0.5 shrink-0 text-cream" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="flex min-h-screen items-center px-5 py-24 sm:px-8">
          <Reveal className="mx-auto w-full max-w-[1000px]">
            <div className="rounded-[28px] bg-cream/95 p-8 backdrop-blur-md sm:p-12">
              <p className="text-center font-display text-lg italic text-sky">What does it do?</p>
              <div className="mt-8 flex flex-col divide-y divide-sea/20 md:flex-row md:divide-x md:divide-y-0">
                {[
                  ['Store.', 'Upload, tag and find any contract in seconds.'],
                  ['Approve.', 'Route reviews to the right people, in order.'],
                  ['Track.', 'Assign obligations and watch every key date.'],
                ].map(([w, d]) => (
                  <div key={w} className="flex-1 py-6 md:px-8 md:py-0">
                    <p className="font-display text-5xl text-sea">{w}</p>
                    <p className="mt-3 text-base leading-relaxed text-ink">{d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => onNavigate('capabilities')}
                  className="inline-flex items-center gap-2 rounded-full bg-sea px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-sky"
                >
                  Explore the capabilities <ChevronDown size={18} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 5 · Core capabilities ───────────────────────── */

function Capabilities() {
  const [i, setI] = useState(0)
  const cap = CAPS[i]
  return (
    <section data-section="capabilities" className="relative z-10 -mt-10 rounded-t-[40px] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl leading-tight text-sea sm:text-5xl">
            Six things Elarvon does well, every day.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-ink">
            Pick one to see how it looks inside the app.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div role="tablist" aria-label="Capabilities" className="flex flex-col">
            {CAPS.map((c, k) => {
              const on = k === i
              return (
                <button
                  key={c.title}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setI(k)}
                  className={`group relative border-b border-sea/15 py-5 text-left transition-colors duration-150 ${on ? '' : 'hover:bg-mist/60'}`}
                >
                  {on && (
                    <motion.span layoutId="cap-bar" className="absolute -left-4 top-4 bottom-4 w-1 rounded-full bg-sky" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />
                  )}
                  <span className={`block font-display text-2xl transition-colors duration-150 sm:text-[1.7rem] ${on ? 'text-sea' : 'text-sea/55'}`}>
                    {c.title}
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        className="block overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                      >
                        <span className="block pt-2 text-base leading-relaxed text-ink">{c.body}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )
            })}
          </div>

          <div className="relative lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[32px] bg-mist p-4 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="rounded-2xl bg-white p-5 shadow-[0_30px_60px_-40px_rgba(9,146,194,0.7)] sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-sea/10 pb-4">
                    <p className="font-semibold text-sea">{cap.preview.title}</p>
                    <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-sea">{cap.preview.badge}</span>
                  </div>
                  <ul className="divide-y divide-sea/10">
                    {cap.preview.rows.map(([name, meta, status]) => (
                      <li key={name} className="flex items-center justify-between gap-3 py-3.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-sea">{name}</p>
                          <p className="truncate text-xs text-ink/75">{meta}</p>
                        </div>
                        <StatusChip status={status} />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <p className="mt-5 px-1 text-sm text-ink">{cap.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatusChip({ status }: { status: string }) {
  const tone: Record<string, string> = {
    Overdue: 'bg-sea text-white',
    Due: 'bg-sky text-white',
    Pending: 'bg-cream text-sea',
    Done: 'bg-mist text-sea',
  }
  const key = Object.keys(tone).find((k) => status.startsWith(k)) ?? 'Done'
  return <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${tone[key]}`}>{status}</span>
}

const CAPS = [
  {
    title: 'Contract repository',
    body: 'Upload or create contracts, tag them by type, party and department, and find any one in seconds.',
    note: 'Every record keeps its parties, dates, department and linked documents together.',
    preview: {
      title: 'Repository · 248 contracts',
      badge: 'Search: “supplier”',
      rows: [
        ['Supplier Agreement, Bluefin Foods', 'Procurement · expires 31 Mar 2027', 'Done · Active'],
        ['Supplier NDA, Orchard Packaging', 'Legal · 2 versions', 'Pending · Review'],
        ['Supplier SLA, Kestrel IT', 'Operations · renewal in 45 days', 'Due · Renewal'],
      ],
    },
  },
  {
    title: 'Version history',
    body: 'Every draft and amendment is kept. Compare versions and always know which one was signed.',
    note: 'Nothing is overwritten. Older versions stay one click away.',
    preview: {
      title: 'MSA, Northwind Logistics',
      badge: '4 versions',
      rows: [
        ['v4 · Signed copy', 'Uploaded by Priya N. · 2 Jul', 'Done · Current'],
        ['v3 · Finance comments', 'Tomás K. · 28 Jun', 'Done · Superseded'],
        ['Amendment 1 · Pricing schedule', 'Linked to v4 · 9 Jul', 'Pending · Review'],
      ],
    },
  },
  {
    title: 'Approval workflows',
    body: 'Set review stages once. Elarvon routes each contract to the right people, in the right order.',
    note: 'Each decision is recorded with the reviewer, the date and their comments.',
    preview: {
      title: 'Approval route · MSA-2026-014',
      badge: 'Stage 3 of 4',
      rows: [
        ['Legal review', 'Priya N. · approved 1 Jul', 'Done · Approved'],
        ['Finance review', 'Tomás K. · approved today', 'Done · Approved'],
        ['Department head', 'Aisha M. · waiting 2 days', 'Pending · Waiting'],
      ],
    },
  },
  {
    title: 'Obligation tracking',
    body: 'Turn promises in a contract into tasks with an owner and a due date. Mark them done as you deliver.',
    note: 'Overdue obligations rise to the top of everyone’s list.',
    preview: {
      title: 'Obligations · this month',
      badge: '3 owners',
      rows: [
        ['Send quarterly SLA report', 'Kestrel IT · owner: Daniel O.', 'Overdue · 2 days'],
        ['Pay milestone 2 (£18,400)', 'Northwind · owner: Finance', 'Due · 14 Aug'],
        ['Renew insurance certificate', 'Office lease · owner: Ops', 'Done · Sent'],
      ],
    },
  },
  {
    title: 'Renewal monitoring',
    body: 'Notice periods, renewal windows and expiry dates sit on one calendar, with reminders before they close.',
    note: 'Choose when reminders go out: 90, 60 or 30 days before.',
    preview: {
      title: 'Upcoming dates',
      badge: 'Next 60 days',
      rows: [
        ['Notice deadline, Office lease', '12 Aug · auto-renews if missed', 'Due · 12 days'],
        ['Expiry, Bluefin Foods NDA', '3 Sep · decide: renew or end', 'Pending · 34 days'],
        ['Renewal window opens, Kestrel IT', '20 Sep · 60-day window', 'Pending · 51 days'],
      ],
    },
  },
  {
    title: 'Insights & reporting',
    body: 'Clear reports on active contracts, pending approvals, renewals and overdue work, ready for management.',
    note: 'Export any report, or schedule it to arrive every Monday.',
    preview: {
      title: 'Monthly contract report',
      badge: 'July 2026',
      rows: [
        ['Active contracts', '248 · up 12 from June', 'Done · Live'],
        ['Pending approvals', '12 · average wait 2.4 days', 'Pending · Review'],
        ['Overdue obligations', '3 · down from 9', 'Overdue · 3'],
      ],
    },
  },
]

/* ───────────────────────── 6 · How it works (horizontal) ───────────────────────── */

function HowItWorks() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const root = useScrollRoot()
  const [dist, setDist] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, container: root, offset: ['start start', 'end end'], layoutEffect: false })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0.08, 1])

  // How far the row of steps must travel: its full width minus the visible width.
  useEffect(() => {
    const list = listRef.current
    const view = root.current
    if (!list || !view) return
    const measure = () => setDist(Math.max(0, list.scrollWidth - view.clientWidth))
    const ro = new ResizeObserver(measure)
    ro.observe(list)
    ro.observe(view)
    measure()
    return () => ro.disconnect()
  }, [root])

  return (
    <section ref={ref} data-section="how" className="relative bg-sea" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            How it works, <span className="italic text-cream">start to finish.</span>
          </h2>
          <p className="max-w-xs text-sm text-white/90">Keep scrolling. The steps move sideways.</p>
        </div>

        <div className="mt-10">
          <motion.ol ref={listRef} className="flex w-max gap-5 pl-5 pr-[10vw] sm:pl-8 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]" style={{ x }}>
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex h-[min(56vh,440px)] w-[82vw] max-w-[440px] flex-col rounded-[28px] border border-white/25 bg-white/10 p-7 text-white sm:w-[420px] sm:p-9"
              >
                <span className="font-display text-6xl font-light text-cream sm:text-7xl">{i + 1}</span>
                <h3 className="mt-auto font-display text-3xl">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/90">{s.body}</p>
                <p className="mt-5 border-t border-white/25 pt-4 text-sm font-semibold text-cream">{s.result}</p>
              </li>
            ))}
          </motion.ol>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[1240px] px-5 sm:px-8">
          <div className="h-1 rounded-full bg-white/20">
            <motion.div className="h-full origin-left rounded-full bg-cream" style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  { title: 'Upload or create', body: 'Drop in a signed PDF or start a new draft from your own template.', result: 'You get: a contract record with its file' },
  { title: 'Check the details', body: 'Elarvon suggests parties and dates. A person confirms them before they count.', result: 'You get: verified, trusted data' },
  { title: 'Send for approval', body: 'The contract moves through your review stages. Everyone sees whose turn it is.', result: 'You get: a recorded decision trail' },
  { title: 'Assign obligations', body: 'Each promise becomes a task with an owner and a due date.', result: 'You get: clear responsibility' },
  { title: 'Monitor & renew', body: 'Reminders arrive before notice periods close. Decide to renew, renegotiate or end.', result: 'You get: no surprise renewals' },
  { title: 'Archive', body: 'Finished contracts are archived with their full history, still easy to find.', result: 'You get: a complete audit record' },
]

/* ───────────────────────── 7 · Architecture & data lineage ───────────────────────── */

function Architecture() {
  const ref = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const root = useScrollRoot()
  const { scrollYProgress } = useScroll({ target: ref, container: root, offset: ['start 70%', 'end 60%'], layoutEffect: false })
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  // The layer scene is pinned while you scroll through it: layers split apart, then each is lit in turn.
  const { scrollYProgress: stackP } = useScroll({ target: stackRef, container: root, offset: ['start start', 'end end'], layoutEffect: false })
  const gap = useTransform(stackP, [0, 1], [12, 88])
  const [lit, setLit] = useState(2)
  useMotionValueEvent(stackP, 'change', (v) => setLit(v < 0.34 ? 2 : v < 0.67 ? 1 : 0))

  return (
    <section data-section="architecture" className="relative overflow-clip bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-display text-lg italic text-sky">Architecture & data lineage</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">
            See how a contract moves through Elarvon, and where every detail is kept.
          </h2>
        </Reveal>

      </div>

      {/* pinned layer scene */}
      <div ref={stackRef} className="relative h-[260vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="relative mx-auto h-[300px] w-full max-w-[460px] [perspective:1600px] sm:h-[380px]">
              <div className="absolute inset-x-0 top-[130px] mx-auto h-[140px] w-[240px] [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)] sm:top-[170px] sm:h-[160px] sm:w-[300px]">
                {LAYERS.map((l, i) => (
                  <Slab key={l.name} gap={gap} index={i} tone={l.tone} label={l.name} lit={lit === i} />
                ))}
              </div>
            </div>
            <ul className="space-y-3">
              {[2, 1, 0].map((i) => {
                const l = LAYERS[i]
                const on = lit === i
                return (
                  <li
                    key={l.name}
                    className={`flex gap-4 rounded-2xl p-4 transition-[background-color,opacity] duration-200 sm:p-5 ${on ? 'bg-white opacity-100' : 'opacity-50'}`}
                  >
                    <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-sm ${l.tone}`} />
                    <div>
                      <p className="font-display text-xl text-sea sm:text-2xl">{l.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">{l.body}</p>
                    </div>
                  </li>
                )
              })}
              <li className="px-4 pt-2 text-xs font-semibold text-sea/80">Keep scrolling to move through each layer.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mx-auto mt-10 max-w-3xl">
          {/* lineage */}
          <div ref={ref} className="relative">
            <p className="mb-8 text-sm font-semibold text-sea">The life of one record</p>
            <div className="absolute bottom-6 left-[15px] top-16 w-0.5 bg-sea/15" />
            <motion.div className="absolute bottom-6 left-[15px] top-16 w-0.5 origin-top bg-sky" style={{ scaleY: line }} />
            <ol className="space-y-7">
              {LINEAGE.map((n, i) => (
                <Reveal key={n.event} delay={i * 0.04} className="relative flex gap-5">
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-sky bg-white text-xs font-bold text-sea">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-sea">{n.event}</p>
                      <code className="rounded-md bg-mist px-2 py-0.5 text-[11px] font-semibold text-sea">{n.table}</code>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{n.detail}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {/* integrations / deployment / stack */}
        <div className="mt-24 grid gap-10 border-t border-sea/20 pt-12 md:grid-cols-3">
          {ARCH_FACTS.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <h3 className="font-display text-2xl text-sea">{f.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {f.items.map(([name, tag]) => (
                  <li key={name} className="flex items-center justify-between gap-3 border-b border-sea/10 pb-2.5 text-sm">
                    <span className="text-ink">{name}</span>
                    <span className="shrink-0 text-xs font-bold text-sky">{tag}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* technology outlook */}
        <Reveal className="mt-20 rounded-[32px] bg-sea p-8 text-white sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-display text-lg italic text-cream">Technology outlook</p>
              <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Where document intelligence is heading.</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                We follow enterprise AI closely. This shows the direction we watch. It is not part of
                the current Elarvon release, and no contract data is processed by these technologies.
              </p>
            </div>
            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {OUTLOOK.map(([t, d]) => (
                <div key={t} className="border-l-2 border-cream/60 pl-4">
                  <dt className="font-semibold text-cream">{t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/90">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Slab({ gap, index, tone, label, lit }: { gap: MotionValue<number>; index: number; tone: string; label: string; lit: boolean }) {
  const z = useTransform(gap, (g) => index * g)
  return (
    <motion.div
      className={`absolute inset-0 flex items-end rounded-2xl border border-white/60 p-4 shadow-[0_30px_40px_-30px_rgba(9,146,194,0.8)] ${tone}`}
      style={{ z }}
      animate={{ opacity: lit ? 1 : 0.55, x: lit ? -14 : 0, y: lit ? -14 : 0 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      <span className={`text-sm font-bold ${index === 1 ? 'text-sea' : 'text-white'}`}>{label}</span>
    </motion.div>
  )
}

const LAYERS = [
  { name: 'Data layer', body: 'SQL database for contracts, versions, approvals and obligations. Files kept in secure object storage.', tone: 'bg-sea' },
  { name: 'Application layer', body: 'Laravel services for workflows, permissions, reminders and reports.', tone: 'bg-cream' },
  { name: 'Presentation layer', body: 'A responsive web app for legal, procurement, HR and management.', tone: 'bg-sky' },
]

const LINEAGE = [
  { event: 'Contract uploaded', table: 'documents', detail: 'The file is stored and linked to a new contract record.' },
  { event: 'Details confirmed by a person', table: 'contracts', detail: 'Parties, dates and department are checked before they are trusted.' },
  { event: 'Version saved', table: 'document_versions', detail: 'Each draft or amendment is kept, never overwritten.' },
  { event: 'Approval decision recorded', table: 'approvals', detail: 'Who decided, when, and what they said.' },
  { event: 'Obligations assigned', table: 'obligations', detail: 'Each promise gets an owner, a due date and a status.' },
  { event: 'Reminder sent', table: 'reminders', detail: 'Renewal and notice dates trigger alerts to the right people.' },
  { event: 'Change logged', table: 'activity_log', detail: 'Every step above is written to a history you can audit.' },
]

const ARCH_FACTS: { title: string; items: [string, string][] }[] = [
  { title: 'Integrations', items: [['Bulk import from CSV & Excel', 'Available'], ['Email reminders & digests', 'Available'], ['Calendar export (.ics)', 'Available'], ['Single sign-on (SAML)', 'Enterprise']] },
  { title: 'Deployment', items: [['Managed cloud', 'All plans'], ['Dedicated instance', 'Enterprise'], ['Daily encrypted backups', 'All plans'], ['99.9% uptime target', 'Business+']] },
  { title: 'Built on', items: [['Laravel (PHP) application', 'Core'], ['Relational SQL database', 'Core'], ['Encrypted object storage', 'Files'], ['Role-based access control', 'Security']] },
]

const OUTLOOK: [string, string][] = [
  ['Retrieval', 'Finding the right clause across thousands of agreements in a moment.'],
  ['Language understanding', 'Summarising long contracts into plain, short notes.'],
  ['Inference serving', 'Running models predictably inside a company’s own environment.'],
  ['Guardrails', 'Setting clear rules on what a chat assistant may say or do.'],
]

/* ───────────────────────── 8 · Solutions (stacking cards) ───────────────────────── */

function Solutions({ onNavigate }: { onNavigate: (t: Target) => void }) {
  return (
    <section data-section="solutions" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="font-display text-4xl leading-tight text-sea sm:text-5xl">
            Built for every team that <span className="italic text-sky">signs</span> something.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-ink md:justify-self-end">
            Legal sets the rules. Everyone else follows them without chasing email. Here is what that
            looks like team by team.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {TEAMS.map((t, i) => (
            <div key={t.team} className="sticky pb-8" style={{ top: 96 + i * 22 }}>
              <article
                className={`grid min-h-[420px] gap-8 rounded-[32px] p-7 shadow-[0_-20px_50px_-40px_rgba(9,146,194,0.7)] sm:p-10 md:grid-cols-[1fr_1.1fr] md:gap-12 ${t.tone}`}
              >
                <div className="flex flex-col">
                  <p className={`text-sm font-bold ${t.dark ? 'text-cream' : 'text-sky'}`}>For {t.who}</p>
                  <h3 className={`mt-2 font-display text-4xl sm:text-5xl ${t.dark ? 'text-white' : 'text-sea'}`}>{t.team}</h3>
                  <p className={`mt-5 max-w-sm text-lg leading-relaxed ${t.dark ? 'text-white/90' : 'text-ink'}`}>{t.pain}</p>
                  <button
                    onClick={() => onNavigate('contact')}
                    className={`mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-bold underline-offset-4 hover:underline ${t.dark ? 'text-cream' : 'text-sea'}`}
                  >
                    Contact us about your {t.team.toLowerCase()} team <ArrowRight size={16} />
                  </button>
                </div>
                <div>
                  <p className={`text-sm font-semibold ${t.dark ? 'text-cream' : 'text-sea'}`}>Typical use cases</p>
                  <ul className={`mt-3 divide-y ${t.dark ? 'divide-white/20' : 'divide-sea/15'}`}>
                    {t.cases.map((c) => (
                      <li key={c} className={`flex gap-3 py-3.5 text-base ${t.dark ? 'text-white' : 'text-ink'}`}>
                        <Check size={18} className={`mt-1 shrink-0 ${t.dark ? 'text-cream' : 'text-sky'}`} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const TEAMS = [
  {
    team: 'Legal',
    who: 'legal counsel & contract managers',
    pain: 'Stop answering “where is the latest version?”. Set review rules once and see every contract’s status.',
    cases: ['Standard review stages for every contract type', 'Clause notes and version comparisons', 'A full decision history for audits'],
    tone: 'bg-mist',
    dark: false,
  },
  {
    team: 'Procurement',
    who: 'buyers & vendor managers',
    pain: 'Know every supplier agreement, its value and its renewal date before the vendor reminds you.',
    cases: ['Supplier contract register by category', 'Renewal and notice-period reminders', 'SLA and delivery obligations with owners'],
    tone: 'bg-cream',
    dark: false,
  },
  {
    team: 'HR',
    who: 'people teams',
    pain: 'Keep employment contracts, policies and amendments organised, and visible only to the right people.',
    cases: ['Restricted access to employee agreements', 'Probation and contract-end date tracking', 'Policy acknowledgement records'],
    tone: 'bg-sea',
    dark: true,
  },
  {
    team: 'Commercial',
    who: 'sales & operations managers',
    pain: 'Move customer agreements through approval faster, and deliver what was promised after signing.',
    cases: ['Fast-track approvals for standard deals', 'Customer obligations handed to delivery teams', 'Payment milestone tracking'],
    tone: 'bg-sand',
    dark: false,
  },
  {
    team: 'Leadership',
    who: 'owners & department heads',
    pain: 'See contract risk in one page: what is pending, what is due and what is overdue.',
    cases: ['Monthly contract health reports', 'Department-level views', 'Upcoming commitments by value'],
    tone: 'bg-white border-2 border-sea/15',
    dark: false,
  },
]

/* ───────────────────────── 9 · Dashboard preview ───────────────────────── */

function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const root = useScrollRoot()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, container: root, offset: ['start end', 'center center'], layoutEffect: false })
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [34, 0])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0])

  return (
    <section data-section="dashboard" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-lg italic text-sky">Product dashboard</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">Open it on Monday. Know what needs you.</h2>
          <p className="mt-4 text-base leading-relaxed text-ink">
            The dashboard puts overdue work first, then approvals waiting on you, then the dates coming up.
          </p>
        </Reveal>

        <div ref={ref} className="mt-14 [perspective:1800px]">
          <motion.div
            style={{ rotateX, scale, y }}
            className="origin-bottom overflow-hidden rounded-[24px] border border-sea/15 bg-white shadow-[0_60px_120px_-60px_rgba(9,146,194,0.8)]"
          >
            <div className="flex items-center gap-2 border-b border-sea/10 bg-paper px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-sea/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-sea/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-sea/30" />
              <span className="ml-3 truncate rounded-full bg-mist px-3 py-1 text-xs text-sea">app.elarvon.net/overview</span>
            </div>
            <div className="flex">
              <aside className="hidden w-52 shrink-0 border-r border-sea/10 bg-paper p-4 md:block">
                {['Overview', 'Contracts', 'Approvals', 'Obligations', 'Calendar', 'Reports', 'Settings'].map((m, i) => (
                  <p key={m} className={`rounded-lg px-3 py-2 text-sm font-semibold ${i === 0 ? 'bg-sea text-white' : 'text-sea'}`}>
                    {m}
                  </p>
                ))}
              </aside>
              <div className="min-w-0 flex-1 p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-2xl text-sea">Good morning, Priya</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1.5 text-xs font-bold text-white">
                    <Plus size={14} /> New contract
                  </span>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
                  {/* primary: needs attention */}
                  <div className="rounded-2xl bg-sea p-5 text-white">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-semibold">Needs your attention</p>
                      <p className="font-display text-4xl">5</p>
                    </div>
                    <ul className="mt-3 divide-y divide-white/20">
                      {[
                        ['SLA report, Kestrel IT', 'Overdue 2 days'],
                        ['Approve: MSA Northwind', 'Waiting on you'],
                        ['Notice deadline, Office lease', 'In 12 days'],
                        ['Insurance certificate, Lease', 'In 18 days'],
                      ].map(([a, b]) => (
                        <li key={a} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                          <span className="truncate">{a}</span>
                          <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-sea">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* secondary numbers */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      ['248', 'Active contracts'],
                      ['12', 'Pending approvals'],
                      ['9', 'Renewals in 60 days'],
                      ['3', 'Overdue obligations'],
                    ].map(([n, l]) => (
                      <div key={l} className="rounded-2xl bg-mist p-4">
                        <p className="font-display text-3xl text-sea">{n}</p>
                        <p className="mt-1 text-xs font-semibold text-ink">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-sea/10 p-5">
                  <p className="text-sm font-semibold text-sea">Contracts by stage</p>
                  <div className="mt-3 flex h-4 overflow-hidden rounded-full">
                    {PIPE.map((p) => (
                      <div key={p.s} className={p.c} style={{ width: `${p.w}%` }} title={`${p.s}: ${p.n}`} />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                    {PIPE.map((p) => (
                      <span key={p.s} className="inline-flex items-center gap-1.5 text-xs text-ink">
                        <span className={`h-2 w-2 rounded-full ${p.c}`} /> {p.s} <b className="text-sea">{p.n}</b>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const PIPE = [
  { s: 'Draft', n: 18, w: 7, c: 'bg-cream' },
  { s: 'Review', n: 21, w: 8, c: 'bg-sky/60' },
  { s: 'Approval', n: 12, w: 5, c: 'bg-sky' },
  { s: 'Active', n: 248, w: 62, c: 'bg-sea' },
  { s: 'Renewal', n: 9, w: 5, c: 'bg-ink' },
  { s: 'Archived', n: 54, w: 13, c: 'bg-sea/20' },
]

/* ───────────────────────── 10 · Trust (the pinned photo returns) ───────────────────────── */

function Trust() {
  return (
    <section data-section="trust" className="relative">
      <PinnedBackdrop tint="bg-sea/55" />
      <div className="relative z-10 -mt-[100vh] px-5 py-28 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="max-w-2xl">
            <p className="font-display text-lg italic text-cream">Trust & enterprise readiness</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-white sm:text-6xl">
              Your contracts are sensitive. We treat them that way.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Reveal className="rounded-[28px] bg-white/95 p-7 backdrop-blur sm:p-10">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-sky" />
                <p className="font-semibold text-sea">How we protect your data</p>
              </div>
              <dl className="mt-6 divide-y divide-sea/10">
                {SECURITY.map(([t, d]) => (
                  <div key={t} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                    <dt className="font-semibold text-sea">{t}</dt>
                    <dd className="text-sm leading-relaxed text-ink">{d}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.08} className="rounded-[28px] bg-cream p-7 sm:p-9">
                <p className="font-semibold text-sea">What Elarvon does not do</p>
                <p className="mt-2 text-sm leading-relaxed text-ink">Being clear about limits builds trust too.</p>
                <ul className="mt-4 space-y-2.5 text-sm text-sea">
                  {['No legal advice or legal decisions', 'No automatic contract negotiation', 'No electronic signatures (use your own provider)', 'No unverified data treated as final'].map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sea" /> {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.14} className="flex flex-wrap gap-2">
                {['GDPR-aligned processing', 'ISO 27001 (in progress)', 'Annual penetration test'].map((b) => (
                  <span key={b} className="rounded-full border border-white/60 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                    {b}
                  </span>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SECURITY: [string, string][] = [
  ['Role-based access', 'Admins, legal reviewers, owners and managers each see only what their role allows.'],
  ['Full activity history', 'Every change, decision and upload is logged with who did it and when.'],
  ['Human-verified records', 'Details pulled from documents stay “unverified” until a person confirms them.'],
  ['Encryption', 'Data is encrypted in transit and at rest, with daily encrypted backups.'],
  ['Single sign-on', 'Connect your identity provider on the Enterprise plan.'],
]

/* ───────────────────────── 11 · Pricing ───────────────────────── */

function Pricing({ onNavigate }: { onNavigate: (t: Target) => void }) {
  const [annual, setAnnual] = useState(true)
  const [compare, setCompare] = useState(false)
  return (
    <section data-section="pricing" className="relative z-10 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <p className="font-display text-lg italic text-sky">Pricing</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">Three plans. Pick the one that fits your team today.</h2>
          </Reveal>
          <div className="inline-flex w-fit items-center rounded-full bg-mist p-1.5" role="group" aria-label="Billing period">
            {[
              ['Monthly', false],
              ['Yearly · save 20%', true],
            ].map(([label, val]) => {
              const on = annual === val
              return (
                <button
                  key={label as string}
                  onClick={() => setAnnual(val as boolean)}
                  aria-pressed={on}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-150 ${on ? 'text-white' : 'text-sea'}`}
                >
                  {on && <motion.span layoutId="bill" className="absolute inset-0 rounded-full bg-sea" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                  <span className="relative">{label as string}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr_auto] md:gap-x-5 md:gap-y-0">
          {PLANS.map((p, i) => {
            const hi = p.highlight
            return (
              <Reveal
                key={p.name}
                delay={i * 0.06}
                className={`flex flex-col gap-5 rounded-[28px] p-7 sm:p-8 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-5 ${
                  hi ? 'bg-sea text-white md:-my-4 md:py-12' : i === 0 ? 'bg-cream' : 'border-2 border-sea/15 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-display text-3xl ${hi ? 'text-white' : 'text-sea'}`}>{p.name}</h3>
                  {hi && <span className="whitespace-nowrap rounded-full bg-cream px-3 py-1 text-xs font-bold text-sea">Most teams choose this</span>}
                </div>
                <p className={`text-sm leading-relaxed ${hi ? 'text-white/90' : 'text-ink'}`}>{p.for}</p>
                <div>
                  {p.monthly ? (
                    <p className="flex items-baseline gap-1.5">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={annual ? 'a' : 'm'}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.18, ease: EASE }}
                          className={`font-display text-5xl ${hi ? 'text-white' : 'text-sea'}`}
                        >
                          £{annual ? p.annual : p.monthly}
                        </motion.span>
                      </AnimatePresence>
                      <span className={`text-sm ${hi ? 'text-white/85' : 'text-ink'}`}>per user / month</span>
                    </p>
                  ) : (
                    <p className={`font-display text-5xl ${hi ? 'text-white' : 'text-sea'}`}>Let’s talk</p>
                  )}
                  <p className={`mt-1 text-xs ${hi ? 'text-cream' : 'text-ink/80'}`}>{p.monthly ? (annual ? 'Billed yearly' : 'Billed monthly') : 'Volume pricing, yearly contract'}</p>
                </div>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className={`flex gap-2.5 text-sm ${hi ? 'text-white' : 'text-ink'}`}>
                      <Check size={18} className={`shrink-0 ${hi ? 'text-cream' : 'text-sky'}`} /> {f}
                    </li>
                  ))}
                </ul>
                {p.checkoutLinks ? (
                  <a
                    href={p.checkoutLinks[annual ? 'yearly' : 'monthly']}
                    className={`mt-2 w-full rounded-full py-3.5 text-center text-sm font-bold transition-[background-color,transform] duration-150 active:scale-[0.98] ${
                      hi ? 'bg-white text-sea hover:bg-cream' : 'bg-sea text-white hover:bg-sky'
                    }`}
                  >
                    {p.cta}
                  </a>
                ) : (
                  <button
                    onClick={() => onNavigate('contact')}
                    className={`mt-2 w-full rounded-full py-3.5 text-sm font-bold transition-[background-color,transform] duration-150 active:scale-[0.98] ${
                      hi ? 'bg-white text-sea hover:bg-cream' : 'bg-sea text-white hover:bg-sky'
                    }`}
                  >
                    {p.cta}
                  </button>
                )}
              </Reveal>
            )
          })}
        </div>

        <div className="mt-14">
          <button
            onClick={() => setCompare((c) => !c)}
            aria-expanded={compare}
            className="mx-auto flex items-center gap-2 rounded-full border-2 border-sea/20 px-5 py-2.5 text-sm font-bold text-sea transition-colors duration-150 hover:border-sea"
          >
            {compare ? 'Hide' : 'Compare'} all features
            <ChevronDown size={16} className={`transition-transform duration-200 ${compare ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {compare && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead>
                      <tr className="border-b-2 border-sea/20">
                        <th className="py-3 font-semibold text-sea">Feature</th>
                        {PLANS.map((p) => (
                          <th key={p.name} className="py-3 font-display text-lg font-normal text-sea">{p.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARE.map(([f, ...v]) => (
                        <tr key={f} className="border-b border-sea/10">
                          <td className="py-3 text-ink">{f}</td>
                          {v.map((x, k) => (
                            <td key={k} className="py-3 font-semibold text-sea">{x}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Team',
    for: 'For small legal or ops teams getting contracts out of shared drives.',
    monthly: 24,
    annual: 19,
    checkoutLinks: {
      monthly: 'https://buy.stripe.com/test_8x23cucFb5WBa1bc9UcEw00',
      yearly: 'https://buy.stripe.com/test_7sYcN4bB798Nddn8XIcEw02',
    },
    features: ['Up to 10 users', '500 contracts', 'Two-stage approvals', 'Obligation & renewal tracking', 'Email reminders'],
    cta: 'Checkout',
    highlight: false,
  },
  {
    name: 'Business',
    for: 'For growing companies where several departments sign agreements.',
    monthly: 49,
    annual: 39,
    checkoutLinks: {
      monthly: 'https://buy.stripe.com/test_28E6oGgVr70F4GR6PAcEw01',
      yearly: 'https://buy.stripe.com/test_3cIbJ0gVr1Glc9jddYcEw03',
    },
    features: ['Up to 100 users', 'Unlimited contracts', 'Custom multi-stage approvals', 'Department workspaces', 'Reports & scheduled exports'],
    cta: 'Checkout',
    highlight: true,
  },
  {
    name: 'Enterprise',
    for: 'For organisations with strict governance and compliance needs.',
    monthly: 0,
    annual: 0,
    checkoutLinks: null,
    features: ['Unlimited users', 'Single sign-on (SAML)', 'Dedicated instance option', 'Compliance & advanced analytics', 'Named success manager'],
    cta: 'Talk to sales',
    highlight: false,
  },
]

const COMPARE: string[][] = [
  ['Users', '10', '100', 'Unlimited'],
  ['Contracts stored', '500', 'Unlimited', 'Unlimited'],
  ['Document storage', '50 GB', '500 GB', 'Custom'],
  ['Approval stages', '2', 'Unlimited', 'Unlimited'],
  ['Workspaces', '1', '10', 'Unlimited'],
  ['Activity history', '1 year', 'Full', 'Full + export'],
  ['Reports', 'Standard', 'Custom + scheduled', 'Advanced analytics'],
  ['Support', 'Email', 'Priority email & chat', 'Named manager'],
]

/* ───────────────────────── 12 · Testimonials (drag carousel) ───────────────────────── */

function Testimonials() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [limit, setLimit] = useState(0)
  useEffect(() => {
    const measure = () => {
      if (wrapRef.current && trackRef.current) setLimit(Math.max(0, trackRef.current.scrollWidth - wrapRef.current.clientWidth))
    }
    const ro = new ResizeObserver(measure)
    if (wrapRef.current) ro.observe(wrapRef.current)
    measure()
    return () => ro.disconnect()
  }, [])

  return (
    <section data-section="testimonials" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <Reveal>
            <p className="font-display text-[2rem] leading-[1.15] text-sea sm:text-[2.8rem]">
              “We used to find renewal dates after they passed. Now Elarvon reminds us two months early, and we
              renegotiated <span className="italic text-sky">three supplier contracts</span> in our first quarter.”
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-sea font-display text-xl text-white">HC</span>
              <div>
                <p className="font-semibold text-sea">Hannah Clarke</p>
                <p className="text-sm text-ink">Head of Procurement, Meridian Retail Group</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] bg-white p-7">
            <p className="text-sm font-semibold text-sea">Customer story · Meridian Retail</p>
            <dl className="mt-4 space-y-4">
              <div className="flex items-baseline justify-between gap-4 border-b border-sea/10 pb-3">
                <dt className="text-sm text-ink">Contracts moved in</dt>
                <dd className="font-display text-3xl text-sea">1,140</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-sea/10 pb-3">
                <dt className="text-sm text-ink">Time to first approval</dt>
                <dd className="font-display text-3xl text-sea">3 days</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm text-ink">Missed notice periods since</dt>
                <dd className="font-display text-3xl text-sea">0</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 flex items-center justify-between">
          <p className="text-sm font-semibold text-sea">More from our customers</p>
          <p className="inline-flex items-center gap-2 text-sm text-ink">
            <Hand size={16} /> Drag to browse
          </p>
        </div>
        <div ref={wrapRef} className="mt-5 overflow-hidden">
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: -limit, right: 0 }}
            dragElastic={0.12}
            dragTransition={{ power: 0.3, timeConstant: 260 }}
            className="flex w-max cursor-grab gap-4 active:cursor-grabbing"
          >
            {QUOTES.map((q) => (
              <figure key={q.name} className="flex w-[300px] shrink-0 select-none flex-col rounded-[24px] bg-white p-6 sm:w-[360px]">
                <blockquote className="text-base leading-relaxed text-ink">“{q.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  {q.image ? (
                    <img src={q.image} alt={q.name} className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-sm font-bold text-sea">{q.initials}</span>
                  )}
                  <span>
                    <span className="block text-sm font-semibold text-sea">{q.name}</span>
                    <span className="block text-xs text-ink">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-sea/20 pt-8">
          <span className="text-sm text-ink">Trusted by teams at</span>
          {['Meridian Retail', 'Bluefin Foods', 'Kestrel IT', 'Harbourline Health', 'Northwind Logistics'].map((n) => (
            <span key={n} className="font-display text-xl italic text-sea">{n}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

const QUOTES = [
  { text: 'Approvals that took two weeks over email now take three days. Everyone can see whose turn it is.', name: 'Daniel Osei', role: 'Legal Counsel, Kestrel IT', initials: 'DO', image: '/7.png' },
  { text: 'The obligation owners feature alone was worth it. Nothing falls between teams anymore.', name: 'Sofia Lindqvist', role: 'Operations Director, Bluefin Foods', initials: 'SL', image: '/6.png' },
  { text: 'Our board report used to take a day. Now I export it from the dashboard in a minute.', name: 'Marcus Reid', role: 'CFO, Harbourline Health', initials: 'MR', image: '/8.png' },
  { text: 'HR contracts finally live somewhere with proper access controls. Our auditors noticed.', name: 'Amara Nwosu', role: 'People Lead, Northwind Logistics', initials: 'AN', image: '/5.png' },
  { text: 'Set-up was one afternoon. We imported our spreadsheet and were tracking renewals the same day.', name: 'Jonas Becker', role: 'Contract Manager, Alder & Finch', initials: 'JB', image: '/9.png' },
]

/* ───────────────────────── 13 · FAQ ───────────────────────── */

function Faq({ onNavigate }: { onNavigate: (t: Target) => void }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section data-section="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight text-sea sm:text-5xl">Questions, answered plainly.</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink">Can’t find yours? Our team replies within one working day.</p>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-sky px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-sea"
            >
              Ask us directly <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
        <div className="border-t border-sea/20">
          {FAQS.map(([q, a], i) => {
            const on = open === i
            return (
              <div key={q} className="border-b border-sea/20">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl text-sea sm:text-2xl">{q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-200 ${on ? 'rotate-45 bg-sea text-white' : 'bg-mist text-sea'}`}>
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-base leading-relaxed text-ink">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const FAQS: [string, string][] = [
  ['What is Elarvon?', 'Elarvon is a contract lifecycle and obligation management platform. It stores your contracts, runs your approval process, and tracks the obligations and dates inside each agreement.'],
  ['Does Elarvon give legal advice?', 'No. Elarvon organises and tracks your contracts. Legal decisions stay with your legal team or advisers.'],
  ['Can we import our existing contracts?', 'Yes. Upload files in bulk and import contract details from a CSV or Excel sheet. Most teams are set up in an afternoon.'],
  ['Does it support electronic signatures?', 'Not in the current release. Sign with your existing provider, then upload the signed copy. Elarvon tracks everything after signing.'],
  ['Are details read from documents automatically trusted?', 'No. Any suggested details are marked unverified until a person on your team confirms them.'],
  ['Where is our data stored?', 'In UK and EU data centres, encrypted in transit and at rest. Enterprise customers can choose a dedicated instance.'],
  ['Do I need a credit card for the trial?', 'No. The 14-day trial is free and needs no card. You choose a plan only if you want to continue.'],
]

/* ───────────────────────── 14 · Contact ───────────────────────── */

function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileError, setTurnstileError] = useState('')
  const turnstileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let widgetId: string | undefined
    let disposed = false
    let script = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    )

    const renderWidget = () => {
      if (disposed || !window.turnstile || !turnstileRef.current) return
      widgetId = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        action: 'contact',
        callback: (token) => {
          setTurnstileToken(token)
          setTurnstileError('')
        },
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => {
          setTurnstileToken('')
          setTurnstileError('Verification could not load. Please refresh and try again.')
        },
      })
    }

    const handleScriptError = () => {
      setTurnstileError('Verification could not load. Please refresh and try again.')
    }

    if (window.turnstile) {
      renderWidget()
    } else {
      if (!script) {
        script = document.createElement('script')
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.async = true
        script.defer = true
        document.head.appendChild(script)
      }
      script.addEventListener('load', renderWidget)
      script.addEventListener('error', handleScriptError)
    }

    return () => {
      disposed = true
      script?.removeEventListener('load', renderWidget)
      script?.removeEventListener('error', handleScriptError)
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [])

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const next: Record<string, string> = {}
    if (!String(f.get('name') || '').trim()) next.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') || ''))) next.email = 'Please use a valid work email.'
    if (!String(f.get('message') || '').trim()) next.message = 'Tell us a little about what you need.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    if (!turnstileToken) {
      setTurnstileError('Please complete the verification challenge.')
      return
    }

    f.set('cf-turnstile-response', turnstileToken)
    setSubmitting(true)
    setSubmitError('')
    try {
      const response = await fetch('https://formspree.io/f/moewevon', {
        method: 'POST',
        body: f,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) {
        setSubmitError('We could not send your message. Please try again or email hello@elarvon.net.')
        return
      }
      setSent(true)
    } catch {
      setSubmitError('We could not send your message. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section data-section="contact" className="relative bg-sea py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="font-display text-lg italic text-cream">Contact us</p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-white sm:text-5xl">Talk to a person, not a bot.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">Send us a message and we’ll reply within one working day.</p>
            </Reveal>

            <div className="mt-10 rounded-[28px] bg-white p-6 sm:p-9">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="py-10 text-center"
                  >
                    <CheckCircle2 size={48} className="mx-auto text-sky" />
                    <p className="mt-4 font-display text-3xl text-sea">Message received.</p>
                    <p className="mt-2 text-ink">We’ll reply to you within one working day.</p>
                    <button onClick={() => setSent(false)} className="mt-6 text-sm font-bold text-sea underline underline-offset-4">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    action="https://formspree.io/f/moewevon"
                    method="POST"
                    onSubmit={submit}
                    noValidate
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field name="name" label="Full name" placeholder="Your name" error={errors.name} />
                      <Field name="email" label="Work email" placeholder="name@company.com" type="email" error={errors.email} />
                      <Field name="company" label="Company" placeholder="Your company" />
                    </div>
                    <label className="block">
                      <span className="text-sm font-semibold text-sea">How can we help?</span>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us how we can help."
                        className={`mt-1.5 w-full resize-none rounded-xl border-2 bg-white px-4 py-3 text-sea outline-none placeholder:text-ink/45 focus:border-sky ${errors.message ? 'border-sea' : 'border-sea/15'}`}
                      />
                      {errors.message && <span className="mt-1 block text-sm font-semibold text-sea">{errors.message}</span>}
                    </label>
                    <div>
                      <div ref={turnstileRef} />
                      {turnstileError && <p role="alert" className="mt-2 text-sm font-semibold text-sea">{turnstileError}</p>}
                    </div>
                    {submitError && <p role="alert" className="text-sm font-semibold text-sea">{submitError}</p>}
                    <button type="submit" disabled={submitting} className="w-full rounded-full bg-sky py-4 text-base font-bold text-white transition-[background-color,transform] duration-150 hover:bg-sea active:scale-[0.98] disabled:cursor-wait disabled:opacity-70">
                      {submitting ? 'Sending…' : 'Send message'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:pt-24">
            {COMPANY.offices.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.08} className="overflow-hidden rounded-[28px] bg-white">
                <OfficeMap city={o.city} src={o.mapEmbedUrl} />
                <div className="p-6">
                  <p className="text-xs font-bold text-sky">{o.label}</p>
                  <p className="mt-1 font-display text-2xl text-sea">{o.entity}</p>
                  <p className="mt-3 flex gap-2 text-sm text-ink">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-sky" /> {o.address.join(', ')}
                  </p>
                  <p className="mt-2 flex gap-2 text-sm text-ink">
                    <Phone size={16} className="mt-0.5 shrink-0 text-sky" />
                    <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="font-semibold text-sea hover:underline">{o.phone}</a>
                    <span className="text-ink/70">· {o.hours}</span>
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address.join(', '))}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sea underline-offset-4 hover:underline"
                  >
                    Open in Maps <ArrowUpRight size={15} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ name, label, placeholder, type = 'text', error }: { name: string; label: string; placeholder: string; type?: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-sea">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-xl border-2 bg-white px-4 py-3 text-sea outline-none placeholder:text-ink/45 focus:border-sky ${error ? 'border-sea' : 'border-sea/15'}`}
      />
      {error && <span className="mt-1 block text-sm font-semibold text-sea">{error}</span>}
    </label>
  )
}

function OfficeMap({ city, src }: { city: string; src: string }) {
  return (
    <div className="h-32 w-full bg-mist sm:h-36">
      <iframe
        src={src}
        title={`${city} office map`}
        width="400"
        height="300"
        className="h-full w-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  )
}

/* ───────────────────────── 15 · Final CTA (particles) ───────────────────────── */

function FinalCta({ onNavigate }: { onNavigate: (t: Target) => void }) {
  return (
    <section data-section="cta" className="relative overflow-hidden bg-cream">
      <Particles />
      <div className="pointer-events-none relative mx-auto flex min-h-[80vh] max-w-[1240px] flex-col justify-center px-5 py-28 sm:px-8">
        <Reveal>
          <h2 className="max-w-4xl font-display text-5xl leading-[1.02] text-sea sm:text-7xl">
            Stop chasing contracts.
            <span className="block italic text-sky">Start tracking them.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink">Free for 14 days. No credit card. Your first contracts in today.</p>
          <div className="pointer-events-auto mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full bg-sea px-8 py-4 text-base font-bold text-white transition-[background-color,transform] duration-150 hover:bg-sky active:scale-[0.97]"
            >
              Contact our team <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="rounded-full border-2 border-sea px-8 py-[14px] text-base font-bold text-sea transition-colors duration-150 hover:bg-white"
            >
              Book a demo
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** A particle field: points drift, link up when close, and are pushed away by the pointer. */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pts: { x: number; y: number; vx: number; vy: number }[] = []
    const mouse = { x: -999, y: -999 }
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round((w * h) / 9000)
      pts.length = 0
      for (let i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 })
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      mouse.x = e.clientX - b.left
      mouse.y = e.clientY - b.top
    }
    window.addEventListener('pointermove', onMove)
    let raf = 0
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 14000) {
          const f = (14000 - d2) / 14000
          p.vx += (dx / Math.sqrt(d2 + 1)) * f * 0.6
          p.vy += (dy / Math.sqrt(d2 + 1)) * f * 0.6
        }
        p.vx *= 0.96
        p.vy *= 0.96
        p.vx += (Math.random() - 0.5) * 0.03
        p.vy += (Math.random() - 0.5) * 0.03
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i]
          const b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 110) {
            ctx.strokeStyle = `rgba(9,146,194,${0.22 * (1 - d / 110)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = '#0AC4E0'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}
