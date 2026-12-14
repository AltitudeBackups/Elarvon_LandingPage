import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { Logo } from './Logo'
import { NAV_ITEMS, Target } from './site'

type Props = {
  /** The section or page currently in view. */
  active: Target
  onNavigate: (t: Target) => void
  /** True once the visitor has scrolled away from the top. */
  scrolled?: boolean
}

/**
 * Three floating capsules instead of a bar: the mark, the route pill with a sliding
 * marker, and the animated Elarvon button. Collapses to a mark and a menu button below lg.
 */
export function Nav({ active, onNavigate, scrolled = false }: Props) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const current = NAV_ITEMS.find((n) => n.covers.includes(active))?.id

  const go = (t: Target) => {
    setOpen(false)
    onNavigate(t)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
          <button
            onClick={() => go('home')}
            className="pointer-events-auto block"
            aria-label="Elarvon home"
          >
            <Logo />
          </button>

          <nav
            aria-label="Main"
            className="pointer-events-auto hidden items-center gap-1 rounded-full border border-sea/15 bg-white/85 p-1.5 shadow-[0_10px_30px_-18px_rgba(9,146,194,0.6)] backdrop-blur lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const on = current === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  aria-current={on ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-colors duration-150 ${
                    on ? 'text-white' : 'text-sea hover:bg-mist'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-marker"
                      className="absolute inset-0 rounded-full bg-sea"
                      transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            <motion.button
              onClick={() => go('productPage')}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      boxShadow: [
                        '0 10px 24px -12px rgba(10,196,224,0.65)',
                        '0 12px 30px -8px rgba(10,196,224,0.95)',
                        '0 10px 24px -12px rgba(10,196,224,0.65)',
                      ],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-[14px_26px_10px_26px] bg-sky px-5 py-3 text-[0.84rem] font-bold text-white transition-[transform,background-color] duration-150 hover:bg-sea active:scale-[0.97] sm:inline-flex"
            >
              Elarvon <ArrowUpRight size={16} />
            </motion.button>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-sea text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-cream px-6 pb-8 pt-5 lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-sea text-white"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => go(item.id)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.04, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className={`flex items-center justify-between border-b border-sea/15 py-3 text-left font-display text-3xl ${
                    current === item.id ? 'text-sky' : 'text-sea'
                  }`}
                >
                  {item.label}
                  {current === item.id && <span className="h-2.5 w-2.5 rounded-full bg-sky" />}
                </motion.button>
              ))}
            </nav>
            <motion.button
              onClick={() => go('productPage')}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      boxShadow: [
                        '0 10px 24px -12px rgba(10,196,224,0.45)',
                        '0 12px 30px -8px rgba(10,196,224,0.85)',
                        '0 10px 24px -12px rgba(10,196,224,0.45)',
                      ],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-auto rounded-[14px_26px_10px_26px] bg-sea py-4 text-base font-bold text-white"
            >
              Elarvon
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
