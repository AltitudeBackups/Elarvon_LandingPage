import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'
import { COMPANY, SOCIALS, Target } from './site'

export function Footer({ onNavigate }: { onNavigate: (t: Target) => void }) {
  return (
    <footer className="relative overflow-hidden bg-sea text-white">
      {/* signature band */}
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 border-b border-white/20 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-sm italic text-cream">Final clause</p>
          <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            Your next renewal date is already written down. Let Elarvon remember it.
          </p>
        </div>
        <div className="w-full md:w-[360px]">
          <button
            onClick={() => onNavigate('contact')}
            className="group flex w-full items-end justify-between border-b-2 border-cream pb-3 text-left"
          >
            <span className="font-display text-2xl italic text-cream">Talk to our team</span>
            <ArrowUpRight className="text-cream transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <p className="mt-2 text-xs text-white/80">We’ll reply within one working day.</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_2fr]">
        {/* brand and contact details */}
        <div>
          <Logo tone="light" className="h-10" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/90">
            Contract lifecycle and obligation management for teams who sign a lot of agreements.
          </p>
          <dl className="mt-8 space-y-3 rounded-2xl bg-white/10 p-5 text-sm">
            <Row k="Email" v={COMPANY.email} />
            <Row k="USA Office" v="633 West Fifth Street, Los Angeles, CA 90071, USA" />
            <Row k="USA Phone" v="15878826944" />
            <Row k="Sri Lanka Office" v="62, Bauddhaloka Mawatha, Galle, Southern Province, Sri Lanka" />
            <Row k="SL Phone" v="94701570811" />
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-sea transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-cream"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
          </div>
        </div>

        {/* schedules */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          <Schedule
            title="Schedule A · Product"
            links={[
              ['Overview', 'product'],
              ['Capabilities', 'capabilities'],
              ['Dashboard', 'dashboard'],
              ['Pricing', 'pricing'],
            ]}
            onNavigate={onNavigate}
          />
          <Schedule
            title="Schedule B · Solutions"
            links={[
              ['Legal teams', 'solutions'],
              ['Procurement', 'solutions'],
              ['Use cases', 'solutions'],
              ['Customer stories', 'testimonials'],
            ]}
            onNavigate={onNavigate}
          />
          <Schedule
            title="Schedule C · Resources"
            links={[
              ['How it works', 'how'],
              ['Architecture', 'architecture'],
              ['Security & trust', 'trust'],
              ['FAQ', 'faq'],
            ]}
            onNavigate={onNavigate}
          />
          <Schedule
            title="Schedule D · Company"
            links={[
              ['About us', 'about'],
              ['Contact', 'contact'],
              ['Terms & Conditions', 'terms'],
              ['Privacy Policy', 'privacy'],
            ]}
            onNavigate={onNavigate}
          />
          <div className="col-span-2 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-6 text-sm text-white/90 sm:col-span-4">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cream" /> All systems normal
            </span>
            <span>Support: {COMPANY.support}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 text-xs text-white/80 sm:flex-row sm:justify-between sm:px-8">
        <span>United States, Sri Lanka</span>
        <span>Version 2026.1 · elarvon.net</span>
      </div>
    </footer>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="w-32 shrink-0 text-cream">{k}</dt>
      <dd className="text-white">{v}</dd>
    </div>
  )
}

function Schedule({
  title,
  links,
  onNavigate,
}: {
  title: string
  links: [string, Target][]
  onNavigate: (t: Target) => void
}) {
  return (
    <div>
      <p className="font-display text-sm italic text-cream">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, t]) => (
          <li key={label}>
            <button
              onClick={() => onNavigate(t)}
              className="text-left text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
