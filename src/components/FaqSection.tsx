import React, { useState } from 'react'
import { motion } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(
    studioConfig.faqs[0]?.id ?? null,
  )

  if (!studioConfig.visibility.showFaq) return null

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#101010] py-20 sm:py-24 lg:py-32 border-t border-[#272727]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
              08 // Essential Answers
            </span>
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.88] text-[#F5F5F0]"
            >
              FREQUENTLY
              <br />
              <span className="text-[#D4FF00]">ASKED.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-md">
              Verified studio facts are shown directly. Where owner confirmation is still
              pending (such as current fee structures or exact session hours), questions
              direct you to contact the studio desk.
            </p>
          </motion.div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 border-t border-[#272727]">
            {studioConfig.faqs.map((item, idx) => {
              const isOpen = openId === item.id
              const panelId = `faq-panel-${item.id}`
              const buttonId = `faq-button-${item.id}`

              return (
                <div key={item.id} className="border-b border-[#272727]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-start justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-subheading text-xs uppercase tracking-[0.2em] text-[#D4FF00] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-subheading text-lg sm:text-xl font-semibold text-[#F5F5F0] group-hover:text-[#D4FF00] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <span className="w-9 h-9 border border-[#272727] group-hover:border-[#D4FF00] bg-[#080808] flex items-center justify-center text-[#F5F5F0] group-hover:text-[#D4FF00] shrink-0 transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pl-9 sm:pl-10 pr-2 text-sm sm:text-base text-[#A3A3A3] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
