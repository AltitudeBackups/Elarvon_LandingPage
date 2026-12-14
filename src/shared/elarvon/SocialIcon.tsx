import React from 'react'

/** Simple drawn marks for each network, all on one 20px grid so they sit together. */
export function SocialIcon({ id, size = 20 }: { id: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 20 20', 'aria-hidden': true } as const
  switch (id) {
    case 'linkedin':
      return (
        <svg {...common}>
          <rect x="3" y="7.5" width="2.6" height="9" fill="currentColor" />
          <circle cx="4.3" cy="4.4" r="1.6" fill="currentColor" />
          <path d="M8 7.5h2.5v1.3c.5-.9 1.6-1.5 2.9-1.5 2.2 0 3.1 1.4 3.1 3.7v5.5h-2.6v-5c0-1.2-.4-2-1.5-2s-1.8.8-1.8 2v5H8z" fill="currentColor" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="1.5" y="4.5" width="17" height="11" rx="3.2" fill="currentColor" />
          <path d="M8.3 7.4v5.2l4.6-2.6z" fill="#fff" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M11.2 18v-6.6h2.3l.4-2.7h-2.7V7c0-.8.3-1.3 1.4-1.3H14V3.3c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2H6.4v2.7h2.2V18z" fill="currentColor" />
        </svg>
      )
    case 'medium':
      return (
        <svg {...common}>
          <ellipse cx="6" cy="10" rx="4.6" ry="4.8" fill="currentColor" />
          <ellipse cx="13.4" cy="10" rx="2.3" ry="4.5" fill="currentColor" />
          <ellipse cx="17.4" cy="10" rx="0.9" ry="4" fill="currentColor" />
        </svg>
      )
    case 'f6s':
      return (
        <svg {...common}>
          <text x="10" y="13.6" textAnchor="middle" fontSize="8.6" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" fill="currentColor">
            F6S
          </text>
        </svg>
      )
    case 'crunchbase':
      return (
        <svg {...common}>
          <rect x="1.8" y="1.8" width="16.4" height="16.4" rx="3" fill="currentColor" />
          <text x="10" y="13.8" textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" fill="#fff">
            cb
          </text>
        </svg>
      )
    case 'pinterest':
      return (
        <svg {...common}>
          <path
            d="M10 1.5a8.5 8.5 0 0 0-3.1 16.4c0-.7 0-1.6.2-2.4l1.1-4.7s-.3-.6-.3-1.4c0-1.3.8-2.3 1.8-2.3.8 0 1.2.6 1.2 1.4 0 .9-.6 2.2-.9 3.4-.3 1 .5 1.8 1.5 1.8 1.8 0 3.1-2.3 3.1-5 0-2.1-1.4-3.7-4-3.7-2.9 0-4.7 2.2-4.7 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.3-.5-1.9-1.9-1.9-3.5 0-2.6 2.2-5.8 6.7-5.8 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.4-5.2 6.4-1 0-2-.6-2.3-1.2l-.7 2.7c-.2.8-.7 1.6-1.1 2.2A8.5 8.5 0 1 0 10 1.5Z"
            fill="currentColor"
          />
        </svg>
      )
    default:
      return null
  }
}
