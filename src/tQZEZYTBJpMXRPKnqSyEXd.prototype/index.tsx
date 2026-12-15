import React, { useEffect, useState } from 'react'

import LandingPage from '../3JmDh5uyoTPC6RvLCWJHkS.frame'
import AboutUs from '../uTrThhUGTEbiUKEGJU5EPK.frame'
import StartFreeTrial from '../ceKafECyuZW1s2BZTaLgmz.frame'
import TermsAndConditions from '../8A6i18QX3fUZCgQ1pa1SDQ.frame'
import PrivacyPolicy from '../iMyLDPYFRwNVcoAGGFFpK8.frame'
import ProductPage from '../product'

import { Target, isSection } from '../shared/elarvon/site'

const LANDING = '3JmDh5uyoTPC6RvLCWJHkS'
const ABOUT = 'uTrThhUGTEbiUKEGJU5EPK'
const SIGNUP = 'ceKafECyuZW1s2BZTaLgmz'
const TERMS = '8A6i18QX3fUZCgQ1pa1SDQ'
const PRIVACY = 'iMyLDPYFRwNVcoAGGFFpK8'
const PRODUCT_PAGE = 'productPage'

const PAGE_FOR: Record<string, string> = {
  about: ABOUT,
  signup: SIGNUP,
  terms: TERMS,
  privacy: PRIVACY,
  productPage: PRODUCT_PAGE,
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

type Props = { start?: string }

export default function Prototype({ start }: Props) {
  const [page, setPage] = useState(() => start ?? (window.location.pathname.replace(/\/$/, '') === '/product' ? PRODUCT_PAGE : LANDING))
  const [section, setSection] = useState<Target>('home')
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    const syncPage = () => setPage(window.location.pathname.replace(/\/$/, '') === '/product' ? PRODUCT_PAGE : LANDING)
    window.addEventListener('popstate', syncPage)
    return () => window.removeEventListener('popstate', syncPage)
  }, [])

  const navigate = (t: Target) => {
    if (isSection(t)) {
      setSection(t)
      setNonce((n) => n + 1)
      setPage(LANDING)
    } else {
      if (t === 'productPage' && window.location.pathname !== '/product') {
        window.history.pushState(null, '', '/product')
      }
      setPage(PAGE_FOR[t])
    }
  }

  if (page === ABOUT) return <AboutUs key={page} onNavigate={navigate} />
  if (page === SIGNUP) return <StartFreeTrial key={page} onNavigate={navigate} />
  if (page === TERMS) return <TermsAndConditions key={page} onNavigate={navigate} />
  if (page === PRIVACY) return <PrivacyPolicy key={page} onNavigate={navigate} />
  if (page === PRODUCT_PAGE) return <ProductPage />
  return <LandingPage section={section} nonce={nonce} onNavigate={navigate} />
}
