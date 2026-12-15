import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { studioConfig, type TrainingProgram } from '../config/studioConfig'

interface ProgramsSectionProps {
  onSelectProgramForEnquiry: (programTitle: string) => void
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onSelectProgramForEnquiry,
}) => {
  const [activeId, setActiveId] = useState<string>(studioConfig.programs.items[0]?.id ?? '')
  const [modalProgram, setModalProgram] = useState<TrainingProgram | null>(null)
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!modalProgram) return
    document.body.style.overflow = 'hidden'
    modalCloseBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProgram(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [modalProgram])

  if (!studioConfig.visibility.showPrograms) return null

  const activeProgram =
    studioConfig.programs.items.find((p) => p.id === activeId) ?? studioConfig.programs.items[0]

  return (
    <section
      id="programs"
      className="py-16 sm:py-28 lg:py-36 bg-[#101010] border-b border-[#272727] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-16">
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D4FF00] mb-2.5">
              02 // Training Disciplines
            </p>
            <h2
              className="font-display uppercase tracking-[0.015em] leading-[0.88] text-[#F5F5F0]"
              style={{ fontSize: 'clamp(2.6rem, 6.4vw, 6rem)' }}
            >
              <span className="block">TRAIN WITH</span>
              <span className="block text-[#D4FF00]">PURPOSE.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#A3A3A3]/90 max-w-md border-l border-[#272727] pl-4 leading-relaxed">
            Provisional discipline lineup for studio confirmation. Select any track to inspect details or enquire.
          </p>
        </div>

        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#272727] border-y border-[#272727]">
            {studioConfig.programs.items.map((program) => {
              const isActive = program.id === activeProgram?.id
              return (
                <button
                  key={program.id}
                  type="button"
                  onMouseEnter={() => setActiveId(program.id)}
                  onFocus={() => setActiveId(program.id)}
                  onClick={() => setModalProgram(program)}
                  className={`w-full py-6 px-4 text-left flex items-center justify-between gap-6 transition-all cursor-pointer group ${
                    isActive ? 'bg-[#181818]' : 'hover:bg-[#181818]/45'
                  }`}
                >
                  <div className="flex items-baseline gap-6 min-w-0">
                    <span
                      className={`font-condensed text-xl font-bold tracking-[0.2em] shrink-0 transition-colors ${
                        isActive ? 'text-[#D4FF00]' : 'text-[#A3A3A3]/60'
                      }`}
                    >
                      {program.number}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-4xl xl:text-[2.75rem] uppercase tracking-[0.02em] leading-none transition-transform duration-300 ${
                          isActive
                            ? 'text-[#D4FF00] translate-x-2'
                            : 'text-[#F5F5F0] group-hover:translate-x-1'
                        }`}
                      >
                        {program.title}
                      </h3>
                      <p className="text-xs text-[#A3A3A3] mt-2 tracking-wide">
                        {program.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden xl:flex gap-1.5">
                      {program.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-[#272727] bg-[#080808] text-[10px] font-semibold uppercase tracking-wider text-[#A3A3A3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`w-10 h-10 border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#D4FF00] border-[#D4FF00] text-[#080808]'
                          : 'border-[#272727] text-[#F5F5F0]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {activeProgram && (
            <div className="lg:col-span-5 lg:sticky lg:top-28 border border-[#272727] bg-[#080808] overflow-hidden">
              <div className="relative aspect-[4/4.2] bg-[#181818] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeProgram.id}
                    src={activeProgram.image}
                    alt={activeProgram.imageAlt}
                    initial={{ opacity: 0.3, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#080808]/85 border border-[#272727] font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#D4FF00]">
                    DISCIPLINE // {activeProgram.number}
                  </span>
                </div>
              </div>

              <div className="p-6 xl:p-8 space-y-5 border-t border-[#272727]">
                <div>
                  <h3 className="font-display text-3xl uppercase text-[#F5F5F0]">
                    {activeProgram.title}
                  </h3>
                  <p className="text-sm text-[#A3A3A3] mt-2 leading-relaxed">
                    {activeProgram.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProgramForEnquiry(activeProgram.title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808] font-bold text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>ENQUIRE ABOUT {activeProgram.title}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:hidden">
          <p className="md:hidden font-condensed text-[11px] uppercase tracking-[0.22em] text-[#D4FF00] mb-3">
            SWIPE TO EXPLORE ({studioConfig.programs.items.length} DISCIPLINES) →
          </p>

          <div className="flex md:grid md:grid-cols-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-3.5 md:gap-4 pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
            {studioConfig.programs.items.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => setModalProgram(program)}
                className="group relative w-[82vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start min-h-[320px] sm:min-h-[340px] overflow-hidden border border-[#272727] bg-[#181818] text-left cursor-pointer"
              >
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/20" />
                <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-condensed text-base font-bold tracking-[0.2em] text-[#D4FF00]">
                      {program.number}
                    </span>
                    <span className="w-9 h-9 border border-[#F5F5F0]/25 bg-[#080808]/70 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-[#D4FF00]" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="font-condensed text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                      {program.subtitle}
                    </p>
                    <h3 className="font-display text-3xl uppercase text-[#F5F5F0] mt-1 leading-none">
                      {program.title}
                    </h3>
                    <p className="text-xs text-[#F5F5F0]/85 mt-2 line-clamp-2 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalProgram && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProgram.title} details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080808]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={() => setModalProgram(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#101010] border border-[#272727] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/9] bg-[#181818]">
                <img
                  src={modalProgram.image}
                  alt={modalProgram.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#080808]/50" />
                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  onClick={() => setModalProgram(null)}
                  aria-label="Close program details"
                  className="absolute top-3 right-3 w-11 h-11 bg-[#080808]/90 border border-[#272727] text-[#F5F5F0] hover:border-[#D4FF00] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-8 space-y-4 sm:space-y-5">
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.22em] text-[#D4FF00]">
                    PROGRAM {modalProgram.number} · {modalProgram.subtitle}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#F5F5F0] mt-1">
                    {modalProgram.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                  {modalProgram.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {modalProgram.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#181818] border border-[#272727] text-xs font-semibold uppercase tracking-wider text-[#F5F5F0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#272727] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#A3A3A3]">
                    Provisional service summary awaiting confirmation by Deadlift Fitness Studio.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const title = modalProgram.title
                      setModalProgram(null)
                      onSelectProgramForEnquiry(title)
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808] font-bold text-xs uppercase tracking-[0.16em] min-h-[48px] cursor-pointer shrink-0"
                  >
                    <span>ENQUIRE ABOUT THIS</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
