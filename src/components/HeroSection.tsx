import React from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { studioConfig } from '../config/studioConfig'

interface HeroSectionProps {
  onExploreMembership: () => void
  onDiscoverStudio: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreMembership,
  onDiscoverStudio,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#080808] overflow-hidden pt-16 sm:pt-20"
    >
      <motion.div
        initial={{ scale: 1.06, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={studioConfig.hero.image}
          alt={studioConfig.hero.imageAlt}
          width={1280}
          height={853}
          fetchPriority="high"
          className="w-full h-full object-cover object-[56%_18%] sm:object-[68%_24%] contrast-[1.08] brightness-[0.88] sm:brightness-[0.92]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/68 to-[#080808]/40 sm:bg-gradient-to-r sm:from-[#080808] sm:via-[#080808]/80 sm:to-[#080808]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />
        <div className="absolute inset-0 bg-editorial-grid opacity-55" />
      </motion.div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-4 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F5F0]/14 pb-3 sm:pb-4"
        >
          <p className="font-condensed text-[11px] sm:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#D4FF00]">
            {studioConfig.hero.eyebrow}
          </p>
          <p className="hidden sm:flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.24em] text-[#A3A3A3]">
            <MapPin className="w-3.5 h-3.5 text-[#D4FF00]" aria-hidden="true" />
            <span>SAFILGUDA · MALKAJGIRI · HYDERABAD</span>
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 mt-auto mb-4 sm:my-auto py-4 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-9">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-display uppercase tracking-[-0.01em] leading-[0.86] text-[#F5F5F0]"
              style={{ fontSize: 'clamp(2.9rem, 11vw, 10.25rem)' }}
            >
              <span className="block">{studioConfig.hero.headlineLine1}</span>
              <span className="block text-[#D4FF00]">
                {studioConfig.hero.headlineLine2} {studioConfig.hero.headlineHighlight}
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="hidden lg:flex lg:col-span-3 flex-col items-end text-right pb-2 border-r-2 border-[#D4FF00] pr-5"
          >
            <span className="font-condensed text-[11px] uppercase tracking-[0.28em] text-[#A3A3A3]">
              STUDIO // 01
            </span>
            <span className="font-condensed text-base font-semibold uppercase tracking-[0.18em] text-[#F5F5F0] mt-1">
              {studioConfig.contact.landmark}
            </span>
            <span className="text-xs font-medium text-[#D4FF00] mt-1 tracking-wider whitespace-nowrap">
              {studioConfig.contact.phoneDisplay}
            </span>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="border-t border-[#F5F5F0]/15 pt-5 sm:pt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-5 space-y-1.5 sm:space-y-2">
            <p className="font-condensed text-base sm:text-xl font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#F5F5F0]">
              {studioConfig.hero.supportingStatement}
            </p>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-md">
              {studioConfig.hero.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onExploreMembership}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808] font-bold text-xs sm:text-sm uppercase tracking-[0.15em] min-h-[52px] transition-colors cursor-pointer"
            >
              <span>{studioConfig.hero.primaryCta}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onDiscoverStudio}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 border border-[#F5F5F0]/30 hover:border-[#D4FF00] bg-[#080808]/80 hover:bg-[#181818] text-[#F5F5F0] font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] min-h-[52px] transition-colors cursor-pointer"
            >
              <span>{studioConfig.hero.secondaryCta}</span>
            </button>
          </div>

          <div className="hidden lg:flex lg:col-span-2 justify-end">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                onDiscoverStudio()
              }}
              aria-label="Scroll down to discover Deadlift Fitness Studio"
              className="inline-flex items-center gap-3 text-[#A3A3A3] hover:text-[#D4FF00] transition-colors group"
            >
              <span className="font-condensed text-xs uppercase tracking-[0.26em]">SCROLL</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-8 h-8 border border-[#272727] group-hover:border-[#D4FF00] flex items-center justify-center"
              >
                <ArrowDown className="w-3.5 h-3.5 text-[#D4FF00]" aria-hidden="true" />
              </motion.span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
