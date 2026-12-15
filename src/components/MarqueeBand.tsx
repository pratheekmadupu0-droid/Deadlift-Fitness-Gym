import React from 'react'
import { studioConfig } from '../config/studioConfig'

export const MarqueeBand: React.FC = () => {
  if (!studioConfig.visibility.showMarquee) return null

  const phrase = studioConfig.marqueeItems.join('  •  ') + '  •  '

  return (
    <div
      role="region"
      aria-label="Studio training values"
      className="marquee-wrapper bg-[#D4FF00] text-[#080808] border-y border-[#080808] overflow-hidden py-2.5 sm:py-3.5 select-none"
    >
      <div className="animate-marquee">
        <span className="font-display text-xl sm:text-3xl tracking-[0.08em] uppercase whitespace-nowrap pr-6">
          {phrase}
          {phrase}
        </span>
        <span
          aria-hidden="true"
          className="font-display text-xl sm:text-3xl tracking-[0.08em] uppercase whitespace-nowrap pr-6"
        >
          {phrase}
          {phrase}
        </span>
      </div>
    </div>
  )
}
