import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { studioConfig } from '../config/studioConfig'

export const FacilitiesSection: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0)

  if (!studioConfig.visibility.showFacilities) return null

  const slides = studioConfig.facilities.slides
  const activeSlide = slides[slideIndex]

  const prevSlide = () => setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
  const nextSlide = () => setSlideIndex((i) => (i + 1) % slides.length)

  return (
    <section
      id="facilities"
      className="py-16 sm:py-28 lg:py-36 bg-[#080808] border-b border-[#272727] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-16">
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D4FF00] mb-2.5">
              03 // Studio Architecture
            </p>
            <h2
              className="font-display uppercase tracking-[0.015em] leading-[0.88] text-[#F5F5F0]"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              EQUIPMENT & <span className="text-[#D4FF00]">TRAINING ZONES.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#A3A3A3]/90 max-w-md border-l border-[#272727] pl-4 leading-relaxed">
            Concept visuals and provisional training zones shown for owner review. Actual floor photography added on approval.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#272727] bg-[#101010] mb-12 sm:mb-14">
          <div className="lg:col-span-8 relative overflow-hidden">
            {activeSlide && (
              <>
                <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-[#181818] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      width={1280}
                      height={720}
                      initial={{ opacity: 0.4, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent" />
                </div>

                <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#272727] bg-[#080808]">
                  <div>
                    <p className="font-condensed text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D4FF00]">
                      {activeSlide.zoneLabel}
                    </p>
                    <h3 className="font-display text-2xl sm:text-4xl uppercase text-[#F5F5F0] mt-1">
                      {activeSlide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1">{activeSlide.caption}</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="font-condensed text-sm tracking-[0.2em] text-[#A3A3A3]">
                      0{slideIndex + 1} / 0{slides.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous facility slide"
                        className="w-11 h-11 border border-[#272727] bg-[#101010] hover:border-[#D4FF00] text-[#F5F5F0] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next facility slide"
                        className="w-11 h-11 border border-[#272727] bg-[#101010] hover:border-[#D4FF00] text-[#F5F5F0] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#272727] grid grid-cols-2 lg:flex lg:flex-col gap-px bg-[#272727]">
            {slides.map((slide, idx) => {
              const active = idx === slideIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  className={`lg:flex-1 p-3.5 sm:p-5 lg:p-6 text-left transition-colors cursor-pointer border-l-[3px] min-h-[72px] ${
                    active
                      ? 'bg-[#181818] border-l-[#D4FF00]'
                      : 'bg-[#101010] border-l-transparent hover:bg-[#181818]/45'
                  }`}
                >
                  <p className="font-condensed text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#D4FF00]">
                    {slide.zoneLabel}
                  </p>
                  <p className="font-display text-lg sm:text-2xl uppercase tracking-wide text-[#F5F5F0] mt-1 leading-tight">
                    {slide.title}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start pt-2">
          <div className="lg:col-span-4">
            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#D4FF00]">
              Studio Specifications
            </p>
            <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#F5F5F0] mt-1.5">
              BUILT FOR EVERY REP.
            </h3>
            <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2.5 leading-relaxed">
              Provisional facility breakdown for Safilguda studio review. Exact floor equipment inventory confirmed with studio management.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#272727] border-y border-[#272727]">
            {studioConfig.facilities.features.map((feat, idx) => (
              <button
                key={feat.id}
                type="button"
                onClick={() => setSlideIndex(idx % slides.length)}
                className="w-full text-left py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline group cursor-pointer hover:bg-[#101010] px-2 sm:px-3 transition-colors"
              >
                <span className="sm:col-span-2 font-condensed text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#D4FF00]">
                  {feat.code}
                </span>
                <h4 className="sm:col-span-4 font-display text-xl sm:text-2xl uppercase tracking-wide text-[#F5F5F0] group-hover:text-[#D4FF00] transition-colors">
                  {feat.title}
                </h4>
                <p className="sm:col-span-6 text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                  {feat.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
