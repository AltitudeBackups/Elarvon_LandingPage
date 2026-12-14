import React, { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

import { Nav } from '../shared/elarvon/Nav'
import { Footer } from '../shared/elarvon/Footer'
import { COMPANY, Target } from '../shared/elarvon/site'

type Props = Partial<typeof args> & { onNavigate?: (t: Target) => void }

const EASE = [0.23, 1, 0.32, 1] as const

export default function PrivacyPolicy(props: Props) {
  const { lastUpdated, openSection, onNavigate } = { ...args, ...props }
  const scrollRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<string | null>(openSection)
  const [scrolled, setScrolled] = useState(false)
  const go = (t: Target) => onNavigate?.(t)

  return (
    <div className="relative h-screen overflow-hidden bg-white font-sans text-ink">
      <Nav active="privacy" onNavigate={go} scrolled={scrolled} />
      <div ref={scrollRef} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)} className="h-full overflow-y-auto overflow-x-hidden">
        <header className="bg-white pb-12 pt-32 sm:pt-40">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <h1 className="font-display text-5xl leading-[1.02] text-sea sm:text-7xl">
                Privacy, <span className="italic text-sky">in plain words.</span>
              </h1>
              <p className="mt-5 text-sm text-ink">
                Last updated <b className="text-sea">{lastUpdated}</b> · Controller: {COMPANY.legalName}
              </p>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-ink lg:justify-self-end">
              Your contracts are some of the most sensitive files you own. Here is exactly what we collect, why, and what you
              can ask us to do with it.
            </p>
          </div>
        </header>

        {/* at a glance */}
        <section className="bg-sea py-14">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <p className="font-display text-lg italic text-cream">At a glance</p>
            <ul className="mt-6 flex flex-col divide-y divide-white/20 md:flex-row md:divide-x md:divide-y-0">
              {GLANCE.map(([t, d]) => (
                <li key={t} className="flex-1 py-5 md:px-6 md:py-0 md:first:pl-0">
                  <p className="font-display text-2xl text-white">{t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* sections as an accordion */}
        <section className="bg-sand py-16 sm:py-24">
          <div className="mx-auto max-w-[900px] px-5 sm:px-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-3xl text-sea sm:text-4xl">The full policy</h2>
              <button
                onClick={() => setOpen(open === 'all' ? null : 'all')}
                className="shrink-0 text-sm font-bold text-sea underline-offset-4 hover:underline"
              >
                {open === 'all' ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
            <div className="mt-8 space-y-3">
              {POLICY.map((s) => {
                const on = open === 'all' || open === s.id
                return (
                  <div key={s.id} className={`rounded-2xl transition-colors duration-200 ${on ? 'bg-white' : 'bg-white/60'}`}>
                    <button
                      onClick={() => setOpen(on && open !== 'all' ? null : s.id)}
                      aria-expanded={on}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-xl text-sea sm:text-2xl">{s.title}</span>
                      <ChevronDown size={20} className={`shrink-0 text-sea transition-transform duration-200 ${on ? 'rotate-180' : ''}`} />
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
                          <div className="space-y-3 px-6 pb-6">
                            {s.body.map((p, k) => (
                              <p key={k} className="text-base leading-relaxed text-ink">{p}</p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* rights */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="font-display text-3xl text-sea sm:text-4xl">Your rights</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-sea/20">
                    <th className="py-3 pr-6 font-semibold text-sea">Right</th>
                    <th className="py-3 pr-6 font-semibold text-sea">What it means</th>
                    <th className="py-3 font-semibold text-sea">How to use it</th>
                  </tr>
                </thead>
                <tbody>
                  {RIGHTS.map(([r, m, h]) => (
                    <tr key={r} className="border-b border-sea/10 align-top">
                      <td className="py-4 pr-6 font-semibold text-sea">{r}</td>
                      <td className="py-4 pr-6 text-ink">{m}</td>
                      <td className="py-4 text-ink">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-12 flex flex-col gap-4 rounded-[24px] bg-cream p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="font-display text-2xl text-sea">Data Protection contact</p>
                <p className="mt-1 text-sm text-ink">
                  {COMPANY.privacy} · {COMPANY.offices[0].address.join(', ')}
                </p>
              </div>
              <a href={`mailto:${COMPANY.privacy}`} className="w-fit rounded-full bg-sea px-6 py-3 text-sm font-bold text-white hover:bg-sky">
                Email our privacy team
              </a>
            </div>
          </div>
        </section>

        <Footer onNavigate={go} />
      </div>
    </div>
  )
}

export const args = {
  lastUpdated: '1 July 2026',
  openSection: 'collect',
}

export const argTypes = {
  lastUpdated: { control: 'text' },
  openSection: { control: 'select', options: ['collect', 'use', 'contracts', 'sharing', 'storage', 'retention', 'cookies', 'all'] },
}

const GLANCE: [string, string][] = [
  ['We never sell data', 'Not your contracts, not your contacts, not usage data.'],
  ['You own your contracts', 'We process them only to run Elarvon for you.'],
  ['Encrypted and secure', 'Protected in transit and at rest.'],
  ['Delete anytime', 'Export everything, then remove it for good.'],
]

const POLICY = [
  {
    id: 'collect',
    title: 'What we collect',
    body: [
      'Account details: your name, work email, company, role and password (stored hashed).',
      'Workspace content: contracts, documents, obligations, approval comments and dates that your team adds.',
      'Usage information: pages viewed, features used, device and browser type, and IP address, to keep the Service secure and working well.',
      'Website enquiries: what you send through our contact or trial forms.',
    ],
  },
  {
    id: 'use',
    title: 'How we use it',
    body: [
      'To provide the Service, send reminders you set up, and support your team.',
      'To keep accounts secure, prevent misuse and fix problems.',
      'To send product updates you can unsubscribe from at any time.',
    ],
  },
  {
    id: 'contracts',
    title: 'Your contract data',
    body: [
      'For contracts and documents in your workspace, your organisation is the data controller and Elarvon is the processor.',
      'Our staff can only access workspace content when you ask for support, and every access is logged.',
      'We do not use your contracts to train AI models.',
    ],
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: [
      'Trusted sub-processors who help us run the Service, such as our hosting provider and email delivery service, under written data protection agreements.',
      'Authorities, only where the law requires it.',
      'A list of current sub-processors is available on request.',
    ],
  },
  {
    id: 'storage',
    title: 'Where it is stored & how it is protected',
    body: [
      'Data is hosted in the UK and the European Union.',
      'We use encryption in transit (TLS) and at rest, role-based access, daily encrypted backups and annual penetration testing.',
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: [
      'Workspace content is kept while your subscription is active, and for 30 days after it ends so you can export it.',
      'Billing records are kept for six years for legal and tax reasons.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: [
      'We use essential cookies to keep you signed in, and optional analytics cookies only with your consent.',
      'You can change your cookie choices at any time from the link in the website footer.',
    ],
  },
]

const RIGHTS: [string, string, string][] = [
  ['Access', 'Get a copy of the personal data we hold about you.', `Email ${COMPANY.privacy}`],
  ['Correction', 'Fix personal data that is wrong or incomplete.', 'Update your profile, or email us'],
  ['Deletion', 'Ask us to erase your personal data.', 'Workspace settings, or email us'],
  ['Portability', 'Receive your data in a common, machine-readable format.', 'Use Export in workspace settings'],
  ['Objection', 'Object to certain uses, such as marketing.', 'Unsubscribe link, or email us'],
  ['Complaint', 'Complain to a data protection authority.', 'In the UK: the ICO (ico.org.uk)'],
]
