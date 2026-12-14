import React, { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ImagePlus } from 'lucide-react'

import { Nav } from '../shared/elarvon/Nav'
import { Footer } from '../shared/elarvon/Footer'
import { IMAGES, Target } from '../shared/elarvon/site'

type Props = Partial<typeof args> & { onNavigate?: (t: Target) => void }

const EASE = [0.23, 1, 0.32, 1] as const

export default function AboutUs(props: Props) {
  const { heroImage, showPartners, onNavigate } = { ...args, ...props }
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ container: scrollRef })
  const imgY = useTransform(scrollYProgress, [0, 0.3], reduce ? ['0%', '0%'] : ['0%', '-12%'])
  const go = (t: Target) => onNavigate?.(t)

  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, root: scrollRef, amount: 0.25 },
    transition: { duration: 0.6, ease: EASE },
  } as const

  return (
    <div className="relative h-screen overflow-hidden bg-white font-sans text-ink">
      <Nav active="about" onNavigate={go} scrolled={scrolled} />
      <div ref={scrollRef} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)} className="h-full overflow-y-auto overflow-x-hidden">
        {/* hero */}
        <section className="bg-cream pb-20 pt-32 sm:pt-36">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-display text-lg italic text-sky">
                About Elarvon
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-3 font-display text-5xl leading-[1.02] text-sea sm:text-6xl lg:text-7xl"
              >
                We built Elarvon after a missed <span className="italic text-sky">renewal date.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-7 max-w-lg text-lg leading-relaxed text-ink"
              >
                In 2024, our founder watched a supplier contract renew for three more years, because the notice
                date lived in one person’s inbox. Elarvon exists so that never happens to your team.
              </motion.p>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-mist">
                {heroImage ? (
                  <motion.img src={heroImage} alt="The Elarvon offices in the United States and Sri Lanka" style={{ y: imgY }} className="h-[115%] w-full object-cover" />
                ) : (
                  <ImageSlot label="Team or office photo" />
                )}
              </div>
              <div className="absolute -bottom-8 left-4 rounded-2xl bg-sea px-6 py-4 text-white shadow-[0_20px_40px_-20px_rgba(9,146,194,0.9)] sm:-left-8">
                <p className="font-display text-3xl">Since 2024</p>
                <p className="text-sm text-white/90">United States · Sri Lanka</p>
              </div>
            </div>
          </div>
        </section>

        {/* numbers strip */}
        <section className="bg-white py-16">
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-y-8 px-5 sm:px-8">
            {[
              ['140+', 'companies use Elarvon'],
              ['62,000', 'contracts tracked'],
              ['18', 'people on the team'],
              ['2', 'offices, 2 regions'],
            ].map(([n, l]) => (
              <motion.div key={l} {...reveal} className="w-1/2 md:w-auto">
                <p className="font-display text-5xl text-sea">{n}</p>
                <p className="mt-1 text-sm text-ink">{l}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* vision */}
        <section className="bg-sea py-24 sm:py-32">
          <motion.div {...reveal} className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <p className="font-display text-lg italic text-cream">Our vision</p>
            <p className="mt-5 font-display text-4xl leading-[1.15] text-white sm:text-6xl">
              A world where every promise in a contract is kept, because someone can always see it.
            </p>
          </motion.div>
        </section>

        {/* mission */}
        <section className="bg-sand py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div {...reveal}>
              <p className="font-display text-lg italic text-sky">Our mission</p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">
                Make contract work clear, shared and on time.
              </h2>
            </motion.div>
            <ol className="space-y-0 border-t border-sea/20">
              {MISSION.map(([t, d], i) => (
                <motion.li key={t} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="flex gap-6 border-b border-sea/20 py-6">
                  <span className="font-display text-3xl italic text-sky">{['i', 'ii', 'iii'][i]}.</span>
                  <div>
                    <p className="font-display text-2xl text-sea">{t}</p>
                    <p className="mt-1.5 text-base leading-relaxed text-ink">{d}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* team */}
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <motion.div {...reveal} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl font-display text-4xl leading-tight text-sea sm:text-5xl">The people behind Elarvon.</h2>
              <p className="max-w-sm text-base text-ink">Lawyers, engineers and operators who have all lost sleep over a contract.</p>
            </motion.div>
            <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((m, i) => (
                <motion.article key={m.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className={i % 2 === 1 ? 'lg:mt-16' : ''}>
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-[28px] bg-cream">
                    <img src={m.img} alt={`${m.name}, ${m.role}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-5 font-display text-2xl text-sea">{m.name}</p>
                  <p className="text-sm font-semibold text-sky">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{m.bio}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* milestones */}
        <section className="overflow-hidden bg-mist py-24 sm:py-32">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <motion.h2 {...reveal} className="font-display text-4xl text-sea sm:text-5xl">Milestones so far</motion.h2>
            <div className="relative mt-14">
              <div className="absolute left-0 right-0 top-[11px] hidden h-0.5 bg-sea/20 md:block" />
              <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
                {MILESTONES.map(([y, t, d], i) => (
                  <motion.li key={y + t} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="relative border-l-2 border-sea/20 pl-5 md:border-l-0 md:pl-0">
                    <span className={`absolute -left-[7px] top-1 h-3 w-3 rounded-full md:static md:block md:h-6 md:w-6 md:border-4 md:border-mist ${i === MILESTONES.length - 1 ? 'bg-sky' : 'bg-sea'}`} />
                    <p className="font-display text-3xl text-sea md:mt-5">{y}</p>
                    <p className="mt-1 font-semibold text-sea">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{d}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* partnerships */}
        {showPartners && (
          <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
              <motion.div {...reveal}>
                <p className="font-display text-lg italic text-sky">Partnerships</p>
                <h2 className="mt-3 font-display text-4xl leading-tight text-sea sm:text-5xl">We work with people who share our standards.</h2>
                <button
                  onClick={() => go('contact')}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-sea px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-sky"
                >
                  Become a partner <ArrowRight size={16} />
                </button>
              </motion.div>
              <ul className="divide-y divide-sea/15 border-y border-sea/15">
                {PARTNERS.map((p, i) => (
                  <motion.li key={p.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }} className="flex items-center gap-5 py-6">
                    <span className="grid h-16 w-24 shrink-0 place-items-center rounded-xl border-2 border-dashed border-sea/25 text-[11px] font-semibold text-sea/70">
                      Logo
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xl text-sea">{p.name}</p>
                      <p className="text-xs font-bold text-sky">{p.type}</p>
                      <p className="mt-1 text-sm text-ink">{p.body}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* join */}
        <section className="bg-cream py-20">
          <motion.div {...reveal} className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl font-display text-3xl leading-tight text-sea sm:text-4xl">
              Want to meet the team? We run a live demo every Thursday.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => go('contact')} className="rounded-full bg-sea px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-sky">
                Book a seat
              </button>
              <button onClick={() => go('contact')} className="rounded-full border-2 border-sea px-6 py-3 text-sm font-bold text-sea transition-colors duration-150 hover:bg-white">
                Contact us
              </button>
            </div>
          </motion.div>
        </section>

        <Footer onNavigate={go} />
      </div>
    </div>
  )
}

export const args = {
  heroImage: 'https://cdn.magicpatterns.com/patterns/generated-images/83cb7855-96a0-4c8f-b3a6-9895edb7a75e.jpg',
  showPartners: true,
}

export const argTypes = {
  heroImage: { control: 'text' },
  showPartners: { control: 'boolean' },
}

function ImageSlot({ label }: { label: string }) {
  return (
    <div className="grid h-full w-full place-items-center border-2 border-dashed border-sea/30 text-sea">
      <span className="flex flex-col items-center gap-2 text-sm font-semibold">
        <ImagePlus /> {label}
      </span>
    </div>
  )
}

const MISSION: [string, string][] = [
  ['Clear', 'Every contract has one record, one current version and one visible status.'],
  ['Shared', 'Legal, finance, procurement and HR work from the same facts.'],
  ['On time', 'Dates and obligations reach the right person before they are due.'],
]

const TEAM = [
  {
    name: 'Yaalini Mahendran',
    role: 'Founder & CEO',
    bio: 'Former in-house counsel at two FTSE 250 companies. Spent 12 years running contract teams.',
    img: IMAGES.ceo,
  },
  {
    name: 'Kavindu Perera',
    role: 'Co-founder & CTO',
    bio: 'Built document and workflow systems for banks. Leads product and engineering.',
    img: IMAGES.cto,
  },
  {
    name: 'Sanduni Jayasekara',
    role: 'Head of Legal Operations',
    bio: 'Designs the review templates customers start with. Qualified solicitor in England & Wales.',
    img: IMAGES.legal,
  },
  {
    name: 'Kenji Watanabe',
    role: 'Head of Customer Success',
    bio: 'Runs onboarding from Sri Lanka. Gets every new team tracking renewals on day one.',
    img: IMAGES.customer,
  },
]

const MILESTONES: [string, string, string][] = [
  ['2024', 'Founded in Sri Lanka', 'Yaalini started Elarvon to tackle contracts lost in spreadsheets.'],
  ['2024', 'First 25 customers', 'Approval workflows and obligation tracking go live.'],
  ['2025', 'USA office', 'Opened a Los Angeles office to support USA customers.'],
  ['2025', '100 companies', 'Reporting and department workspaces launch.'],
  ['2026', 'Elarvon 2.0', 'Renewal calendar, SSO and a dedicated instance option.'],
]

const PARTNERS = [
  { name: 'Northgate Legal Collective', type: 'Legal operations partner', body: 'Helps customers design review processes that fit their risk policy.' },
  { name: 'Application', type: 'Core technology', body: 'A Laravel and SQL foundation for contract records plus obligations.' },
  { name: 'Ledgerline Audit', type: 'Security partner', body: 'Runs our yearly penetration tests and security reviews.' },
  { name: 'Copperfield Law Network', type: 'Referral partner', body: 'Introduces Elarvon to firms managing contracts for their clients.' },
]
