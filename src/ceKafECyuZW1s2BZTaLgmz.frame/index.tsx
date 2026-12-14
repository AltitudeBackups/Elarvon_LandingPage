import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Headphones, Lock, MailCheck } from 'lucide-react'

import { Logo } from '../shared/elarvon/Logo'
import { Target } from '../shared/elarvon/site'

type Props = Partial<typeof args> & { onNavigate?: (t: Target) => void }

const EASE = [0.23, 1, 0.32, 1] as const

export default function StartFreeTrial(props: Props) {
  const { state, plan, onNavigate } = { ...args, ...props }
  const [step, setStep] = useState(state)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '', size: '11–50', use: 'Renewals & obligations' })
  useEffect(() => setStep(state), [state])
  const go = (t: Target) => onNavigate?.(t)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value })

  const next = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (step === 'account') {
      if (!form.name.trim()) er.name = 'Please add your name.'
      if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please use a valid work email.'
      if (form.password.length < 8) er.password = 'Use at least 8 characters.'
    } else if (!form.company.trim()) er.company = 'Please add your company name.'
    setErrors(er)
    if (Object.keys(er).length) return
    setStep(step === 'account' ? 'company' : 'success')
  }

  return (
    <div className="h-screen overflow-y-auto bg-white font-sans text-ink">
      <div className="grid min-h-full lg:grid-cols-[1fr_1.05fr]">
        {/* value panel */}
        <aside className="relative bg-sea px-5 pb-12 pt-6 text-white sm:px-10 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:px-14">
          <div className="flex items-center justify-between">
            <button onClick={() => go('home')} aria-label="Elarvon home" className="block">
              <Logo />
            </button>
            <button onClick={() => go('home')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cream hover:underline">
              <ArrowLeft size={16} /> Back to site
            </button>
          </div>

          <h1 className="mt-12 font-display text-4xl leading-[1.05] sm:text-5xl">
            Your contracts, organised <span className="italic text-cream">by tonight.</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">
            Try the full {plan} plan free for 14 days. No credit card required.
          </p>

          <ul className="mt-8 space-y-3">
            {['Unlimited contracts during the trial', 'Approval workflows and obligation tracking', 'Renewal reminders by email', 'Import your spreadsheet in minutes'].map((b) => (
              <li key={b} className="flex gap-3 text-sm">
                <Check size={18} className="shrink-0 text-cream" /> {b}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl bg-white/10 p-5">
            <p className="text-sm font-semibold text-cream">What happens next</p>
            <ol className="mt-4 space-y-4">
              {[
                ['Today', 'Upload contracts or import your spreadsheet.'],
                ['Day 2', 'Invite your team and set approval stages.'],
                ['Day 7', 'Get your first renewal and obligation report.'],
              ].map(([d, t]) => (
                <li key={d} className="flex gap-4 text-sm">
                  <span className="w-14 shrink-0 font-display text-lg italic text-cream">{d}</span>
                  <span className="text-white/95">{t}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
            <p className="flex gap-3">
              <Lock size={18} className="shrink-0 text-cream" />
              <span>Encrypted and secure. Your data stays yours.</span>
            </p>
            <p className="flex gap-3">
              <Headphones size={18} className="shrink-0 text-cream" />
              <span>Real people on chat & email, Mon–Fri, 9–18.</span>
            </p>
          </div>
        </aside>

        {/* form */}
        <main className="flex items-center justify-center px-5 py-14 sm:px-10">
          <div className="w-full max-w-md">
            {step !== 'success' && (
              <div className="mb-10 flex gap-3" aria-label="Sign-up progress">
                {[
                  ['account', 'Your account'],
                  ['company', 'Your company'],
                ].map(([k, l], i) => {
                  const done = step === 'company' && i === 0
                  const on = step === k
                  return (
                    <div key={k} className="flex-1">
                      <div className={`h-1.5 rounded-full transition-colors duration-200 ${on || done ? 'bg-sea' : 'bg-sea/15'}`} />
                      <p className={`mt-2 text-xs font-semibold ${on ? 'text-sea' : 'text-ink/70'}`}>{l}</p>
                    </div>
                  )
                })}
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {step === 'success' ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: EASE }} className="text-center">
                  <MailCheck size={52} className="mx-auto text-sky" />
                  <h2 className="mt-5 font-display text-4xl text-sea">Check your inbox.</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink">
                    We sent a sign-in link to <b className="text-sea">{form.email || 'your work email'}</b>. Your 14-day trial starts when you open it.
                  </p>
                  <div className="mt-8 rounded-2xl bg-mist p-5 text-left text-sm">
                    <p className="flex items-center gap-2 font-semibold text-sea">
                      <CheckCircle2 size={18} className="text-sky" /> Workspace reserved
                    </p>
                    <p className="mt-1 text-ink">{form.company || 'Your company'} · {plan} trial · ends in 14 days</p>
                  </div>
                  <button onClick={() => go('home')} className="mt-8 rounded-full bg-sea px-7 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-sky">
                    Back to the website
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key={step}
                  onSubmit={next}
                  noValidate
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-4xl text-sea">{step === 'account' ? 'Start your free trial' : 'Tell us about your team'}</h2>
                  <p className="text-sm text-ink">{step === 'account' ? 'Takes under a minute. No credit card.' : 'We’ll set up your workspace to match.'}</p>

                  {step === 'account' ? (
                    <>
                      <Input label="Full name" value={form.name} onChange={set('name')} placeholder="Priya Nair" error={errors.name} />
                      <Input label="Work email" type="email" value={form.email} onChange={set('email')} placeholder="priya@company.com" error={errors.email} />
                      <Input label="Password" type="password" value={form.password} onChange={set('password')} placeholder="At least 8 characters" error={errors.password} />
                    </>
                  ) : (
                    <>
                      <Input label="Company name" value={form.company} onChange={set('company')} placeholder="Meridian Retail Group" error={errors.company} />
                      <Select label="Team size" value={form.size} onChange={set('size')} options={['1–10', '11–50', '51–250', '250+']} />
                      <Select label="What do you want to fix first?" value={form.use} onChange={set('use')} options={['Renewals & obligations', 'Approval workflows', 'Finding contracts', 'Reporting to management']} />
                    </>
                  )}

                  <div className="flex gap-3 pt-2">
                    {step === 'company' && (
                      <button type="button" onClick={() => setStep('account')} className="rounded-full border-2 border-sea/20 px-5 py-3.5 text-sm font-bold text-sea hover:border-sea">
                        Back
                      </button>
                    )}
                    <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sea py-4 text-sm font-bold text-white transition-[background-color,transform] duration-150 hover:bg-sky active:scale-[0.98]">
                      {step === 'account' ? 'Continue' : 'Create my workspace'} <ArrowRight size={16} />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-ink/80">
                    By continuing you agree to our{' '}
                    <button type="button" onClick={() => go('terms')} className="font-semibold text-sea underline">Terms</button> and{' '}
                    <button type="button" onClick={() => go('privacy')} className="font-semibold text-sea underline">Privacy Policy</button>.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}

export const args = {
  state: 'account',
  plan: 'Business',
}

export const argTypes = {
  state: { control: 'select', options: ['account', 'company', 'success'] },
  plan: { control: 'radio', options: ['Team', 'Business'] },
}

function Input({ label, error, ...rest }: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-sea">{label}</span>
      <input
        {...rest}
        className={`mt-1.5 w-full rounded-xl border-2 bg-white px-4 py-3 text-sea outline-none placeholder:text-ink/45 focus:border-sky ${error ? 'border-sea' : 'border-sea/15'}`}
      />
      {error && <span className="mt-1 block text-sm font-semibold text-sea">{error}</span>}
    </label>
  )
}

function Select({ label, options, ...rest }: { label: string; options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-sea">{label}</span>
      <select {...rest} className="mt-1.5 w-full rounded-xl border-2 border-sea/15 bg-white px-4 py-3 text-sea outline-none focus:border-sky">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  )
}
