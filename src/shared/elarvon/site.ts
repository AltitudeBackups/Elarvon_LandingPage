/** Every place a link on the Elarvon site can go. Section ids live on the landing page. */
export type Target =
  | 'home'
  | 'problems'
  | 'product'
  | 'capabilities'
  | 'how'
  | 'architecture'
  | 'solutions'
  | 'dashboard'
  | 'trust'
  | 'pricing'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'cta'
  | 'about'
  | 'terms'
  | 'privacy'
  | 'signup'
  | 'productPage'

export const PAGE_TARGETS: Target[] = ['about', 'terms', 'privacy', 'signup', 'productPage']

export const isSection = (t: Target) => !PAGE_TARGETS.includes(t)

/** Landing-page sections, in scroll order, with the short label the side rail shows. */
export const SECTIONS: { id: Target; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'problems', label: 'The problem' },
  { id: 'product', label: 'Product' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'how', label: 'How it works' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'trust', label: 'Trust' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Customers' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
  { id: 'cta', label: 'Get started' },
]

/** Top navigation. `covers` lists the sections that light the item up while scrolling. */
export const NAV_ITEMS: { id: Target; label: string; covers: Target[] }[] = [
  { id: 'home', label: 'Home', covers: ['home', 'problems'] },
  { id: 'product', label: 'Product', covers: ['product', 'capabilities'] },
  { id: 'how', label: 'How it works', covers: ['how', 'architecture'] },
  { id: 'solutions', label: 'Solutions', covers: ['solutions', 'dashboard', 'trust'] },
  { id: 'pricing', label: 'Pricing', covers: ['pricing', 'testimonials', 'faq'] },
  { id: 'about', label: 'About', covers: ['about'] },
  { id: 'contact', label: 'Contact', covers: ['contact', 'cta'] },
]

export const IMAGES = {
  workspace:
    'https://cdn.magicpatterns.com/patterns/generated-images/83cb7855-96a0-4c8f-b3a6-9895edb7a75e.jpg',
  ceo: 'https://cdn.magicpatterns.com/patterns/generated-images/88893f7b-ed68-43d8-a35f-83b5681e78cc.jpg',
  cto: 'https://cdn.magicpatterns.com/patterns/generated-images/f8576230-9223-4521-b009-4483d9f620be.jpg',
  legal:
    'https://cdn.magicpatterns.com/patterns/generated-images/85e2cd89-d1ba-427f-8082-be83cf326692.jpg',
  customer:
    'https://cdn.magicpatterns.com/patterns/generated-images/2e7a9bec-b1ea-4ca3-b65e-111bc6e9acbd.jpg',
}

export const COMPANY = {
  legalName: 'Elarvon Technologies Ltd.',
  regNo: 'Company No. 15284790',
  vat: 'VAT GB 402 7781 16',
  email: 'hello@elarvon.net',
  support: 'support@elarvon.net',
  privacy: 'privacy@elarvon.net',
  offices: [
    {
      city: 'Los Angeles',
      label: 'USA office',
      entity: 'Elarvon Technologies',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.717755075183!2d-118.25704392511761!3d34.0511104731575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b36b7a68d1%3A0x78ca3d368e5f2973!2s633%20W%205th%20St%2C%20Los%20Angeles%2C%20CA%2090071%2C%20USA!5e0!3m2!1sen!2slk!4v1796973828851!5m2!1sen!2slk',
      address: ['633 West Fifth Street', 'Los Angeles, CA 90071', 'USA'],
      phone: '15878826944',
      hours: 'Mon–Fri, 9:00–18:00 PST',
    },
    {
      city: 'Galle',
      label: 'Sri Lanka office',
      entity: 'Elarvon Technologies',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63480.84757331149!2d80.17079694474539!3d6.055889995967298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6932fce3%3A0x4a35b903f9c64c03!2sGalle!5e0!3m2!1sen!2slk!4v1796973899436!5m2!1sen!2slk',
      address: ['62, Bauddhaloka Mawatha', 'Galle, Southern Province', 'Sri Lanka'],
      phone: '94701570811',
      hours: 'Mon–Fri, 9:00–18:00 IST',
    },
  ],
}

export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/elarvon' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@elarvon' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/elarvon' },
  { id: 'medium', label: 'Medium', href: 'https://medium.com/@elarvon' },
  { id: 'f6s', label: 'F6S', href: 'https://www.f6s.com/elarvon' },
  { id: 'crunchbase', label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/elarvon' },
  { id: 'pinterest', label: 'Pinterest', href: 'https://www.pinterest.com/elarvon/' },
] as const
