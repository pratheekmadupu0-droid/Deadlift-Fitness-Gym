import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { studioConfig } from '../config/studioConfig'

interface AboutSectionProps {
  onExploreStudio: () => void
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreStudio }) => {
  if (!studioConfig.visibility.showAbout) return null

  return (
    <section
      id="about"
      className="py-16 sm:py-28 lg:py-36 bg-[#080808] border-b border-[#272727] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4 items-end"
          >
            <div className="col-span-12 sm:col-span-8 border border-[#272727] bg-[#101010] overflow-hidden">
              <img
                src={studioConfig.about.image}
                alt={studioConfig.about.imageAlt}
                width={960}
                height={640}
                loading="lazy"
                className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover contrast-[1.06]"
              />
              <div className="sm:hidden px-4 py-3 border-t border-[#272727] flex items-center justify-between gap-2">
                <span className="font-condensed text-[11px] uppercase tracking-[0.2em] text-[#D4FF00]">
                  SAFILGUDA · MALKAJGIRI
                </span>
                <span className="text-[11px] text-[#A3A3A3]">Concept Visual</span>
              </div>
            </div>

            <div className="hidden sm:block col-span-4 space-y-4">
              <div className="border border-[#272727] bg-[#101010] overflow-hidden">
                <img
                  src="/images/strength-plates.jpg"
                  alt="Cast-iron weight plates and barbell collar (concept photography)"
                  loading="lazy"
                  className="w-full aspect-square object-cover contrast-[1.08]"
                />
              </div>
              <div className="border-t-2 border-[#D4FF00] pt-3">
                <p className="font-condensed text-xs uppercase tracking-[0.24em] text-[#D4FF00]">
                  SAFILGUDA · MALKAJGIRI
                </p>
                <p className="text-xs text-[#A3A3A3] mt-1 leading-relaxed">
                  Licensed concept imagery shown until actual studio photos are provided.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            <div>
              <p className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D4FF00] mb-2.5">
                01 // Studio Identity
              </p>
              <h2
                className="font-display uppercase tracking-[0.015em] leading-[0.88] text-[#F5F5F0]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5.75rem)' }}
              >
                <span className="block">{studioConfig.about.headingLine1}</span>
                <span className="block text-[#D4FF00]">{studioConfig.about.headingLine2}</span>
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-xl">
              <p>{studioConfig.about.description}</p>
              <p className="text-[#F5F5F0]/85">{studioConfig.about.secondaryNote}</p>
            </div>

            <div className="divide-y divide-[#272727] border-y border-[#272727]">
              {studioConfig.about.highlights.map((item, idx) => (
                <div key={item.label} className="py-4 sm:py-5 grid grid-cols-12 gap-3 sm:gap-4 items-baseline">
                  <span className="col-span-2 font-condensed text-sm sm:text-base font-bold tracking-[0.18em] text-[#D4FF00]">
                    0{idx + 1}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-condensed text-base sm:text-lg font-bold uppercase tracking-[0.08em] text-[#F5F5F0]">
                      {item.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={onExploreStudio}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#D4FF00] bg-transparent hover:bg-[#D4FF00] text-[#D4FF00] hover:text-[#080808] font-bold text-xs sm:text-sm uppercase tracking-[0.16em] min-h-[52px] transition-colors cursor-pointer"
              >
                <span>EXPLORE OUR STUDIO</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
