import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Printer } from 'lucide-react'

import { Nav } from '../shared/elarvon/Nav'
import { Footer } from '../shared/elarvon/Footer'
import { COMPANY, Target } from '../shared/elarvon/site'

type Props = Partial<typeof args> & { onNavigate?: (t: Target) => void }

export default function TermsAndConditions(props: Props) {
  const { lastUpdated, effectiveDate, onNavigate } = { ...args, ...props }
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(CLAUSES[0].id)
  const [scrolled, setScrolled] = useState(false)
  const go = (t: Target) => onNavigate?.(t)

  useEffect(() => {
    const root = scrollRef.current
    if (!root) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { root, rootMargin: '-30% 0px -60% 0px' }
    )
    root.querySelectorAll('[data-clause]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const jump = (id: string) => {
    const root = scrollRef.current
    const el = root?.querySelector<HTMLElement>(`#${id}`)
    if (!root || !el) return
    root.scrollTo({ top: el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - 110, behavior: 'smooth' })
  }

  return (
    <div className="relative h-screen overflow-hidden bg-white font-sans text-ink">
      <Nav active="terms" onNavigate={go} scrolled={scrolled} />
      <div ref={scrollRef} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)} className="h-full overflow-y-auto overflow-x-hidden">
        <header className="bg-cream pb-14 pt-32 sm:pt-36">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <p className="font-display text-lg italic text-sky">Legal</p>
            <h1 className="mt-2 font-display text-5xl text-sea sm:text-6xl">Terms & Conditions</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink">
              <span>Last updated: <b className="text-sea">{lastUpdated}</b></span>
              <span>Effective: <b className="text-sea">{effectiveDate}</b></span>
              <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 font-semibold text-sea hover:underline">
                <Printer size={16} /> Print
              </button>
            </div>
            <p className="mt-8 max-w-2xl rounded-2xl bg-white/70 p-5 text-base leading-relaxed text-ink">
              <b className="text-sea">In short:</b> you own your contracts and data. We provide the Elarvon service and keep it secure.
              Elarvon helps you organise contracts. It does not give legal advice.
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-16">
          <nav aria-label="Clauses" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-semibold text-sea">On this page</p>
            <ol className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l-2 lg:border-sea/15 lg:pb-0">
              {CLAUSES.map((c, i) => {
                const on = active === c.id
                return (
                  <li key={c.id} className="relative shrink-0">
                    {on && <motion.span layoutId="toc" className="absolute -left-[2px] top-0 hidden h-full w-[2px] bg-sky lg:block" />}
                    <button
                      onClick={() => jump(c.id)}
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-left text-sm transition-colors duration-150 lg:rounded-none lg:py-2 lg:pl-4 ${
                        on ? 'bg-sea font-semibold text-white lg:bg-transparent lg:text-sea' : 'bg-mist text-ink lg:bg-transparent hover:text-sea'
                      }`}
                    >
                      {i + 1}. {c.title}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          <article className="max-w-3xl">
            {CLAUSES.map((c, i) => (
              <section key={c.id} id={c.id} data-clause className="border-b border-sea/15 py-9 first:pt-0">
                <h2 className="flex gap-4 font-display text-3xl text-sea">
                  <span className="text-sky">{i + 1}.</span> {c.title}
                </h2>
                <div className="mt-4 space-y-3">
                  {c.body.map((p, k) => (
                    <p key={k} className="text-base leading-relaxed text-ink">
                      <span className="mr-2 font-semibold text-sea">{i + 1}.{k + 1}</span>
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
            <div className="mt-10 rounded-2xl bg-mist p-6">
              <p className="font-semibold text-sea">Questions about these terms?</p>
              <p className="mt-1 text-sm text-ink">
                Email {COMPANY.email} or write to {COMPANY.legalName}, {COMPANY.offices[0].address.join(', ')}.
              </p>
              <button onClick={() => go('contact')} className="mt-4 rounded-full bg-sea px-5 py-2.5 text-sm font-bold text-white hover:bg-sky">
                Contact us
              </button>
            </div>
          </article>
        </div>

        <Footer onNavigate={go} />
      </div>
    </div>
  )
}

export const args = {
  lastUpdated: '1 July 2026',
  effectiveDate: '15 July 2026',
}

export const argTypes = {
  lastUpdated: { control: 'text' },
  effectiveDate: { control: 'text' },
}

const CLAUSES = [
  {
    id: 'about',
    title: 'About these terms',
    body: [
      `These terms are an agreement between you (or the organisation you represent) and ${COMPANY.legalName} (“Elarvon”, “we”, “us”).`,
      'They apply when you use the Elarvon website, web application and related services (the “Service”).',
      'If you sign up for your organisation, you confirm that you have authority to accept these terms on its behalf.',
    ],
  },
  {
    id: 'service',
    title: 'The Service',
    body: [
      'Elarvon is a contract lifecycle and obligation management platform. It lets you store contracts, manage approval stages, record obligations and track important dates.',
      'Elarvon does not provide legal advice, legal interpretations, automated negotiation or electronic signatures. You remain responsible for legal decisions about your contracts.',
      'Details suggested from uploaded documents are marked as unverified until a user confirms them.',
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts & access',
    body: [
      'You must give accurate information when you create an account and keep your sign-in details secure.',
      'Workspace administrators control user roles and permissions and are responsible for who can access which contracts.',
      'Tell us straight away at support@elarvon.net if you think your account has been accessed without permission.',
    ],
  },
  {
    id: 'trial',
    title: 'Free trial',
    body: [
      'New workspaces may use the Service free for 14 days. No payment details are needed to start a trial.',
      'At the end of the trial you can choose a paid plan. If you do not, your workspace becomes read-only for 30 days and is then deleted.',
    ],
  },
  {
    id: 'fees',
    title: 'Plans, fees & billing',
    body: [
      'Paid plans are billed per user, monthly or yearly in advance, at the prices shown when you subscribe.',
      'We will give you at least 30 days’ notice before any price change takes effect for your subscription.',
      'Fees are exclusive of VAT and other taxes, which we will add where required.',
    ],
  },
  {
    id: 'data',
    title: 'Your content & data',
    body: [
      'You keep all rights to the contracts, documents and information you upload (“Customer Data”).',
      'You give us permission to host, store and process Customer Data only to provide and support the Service.',
      'We process personal data as described in our Privacy Policy and, for business customers, our Data Processing Addendum.',
    ],
  },
  {
    id: 'use',
    title: 'Acceptable use',
    body: [
      'Do not use the Service to break the law, upload malicious code, or try to access data that is not yours.',
      'Do not resell the Service or use it to build a competing product without our written permission.',
    ],
  },
  {
    id: 'availability',
    title: 'Availability & support',
    body: [
      'We aim for 99.9% monthly uptime on Business and Enterprise plans, excluding planned maintenance announced in advance.',
      'Support is available by email on all plans, with chat and named managers on higher plans.',
    ],
  },
  {
    id: 'liability',
    title: 'Liability',
    body: [
      'Nothing in these terms limits liability that cannot be limited by law.',
      'Otherwise, our total liability in any 12-month period is limited to the fees you paid us in that period.',
      'We are not liable for missed deadlines or contractual losses where the relevant dates or obligations were not recorded or verified in the Service.',
    ],
  },
  {
    id: 'ending',
    title: 'Ending the agreement',
    body: [
      'You may cancel at any time; your plan stays active until the end of the paid period.',
      'You can export your Customer Data for 30 days after cancellation. After that we delete it, except where the law requires us to keep it.',
    ],
  },
  {
    id: 'law',
    title: 'Governing law',
    body: ['These terms are governed by the laws of England and Wales. The courts of England and Wales have exclusive jurisdiction.'],
  },
]
