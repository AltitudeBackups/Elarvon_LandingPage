import React from 'react'

export function Logo({
  tone: _tone,
  className = '',
}: {
  tone?: 'sea' | 'light'
  className?: string
}) {
  return (
    <img
      src="/Logo.png"
      alt="Elarvon"
      className={`block h-20 w-auto ${className}`}
    />
  )
}
