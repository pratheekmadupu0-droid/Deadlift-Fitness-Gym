import React from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'motion/react'
import { studioConfig } from '../config/studioConfig'

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  if (!studioConfig.visibility.showMembership) return null

  return (
    <section
      id="membership"
      className="py-16 sm:py-28 lg:py-36 bg-[#101010] border-b border-[#272727] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-20">
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D4FF00] mb-2.5">
              04 // Memberships
            </p>
            <h2
              className="font-display uppercase tracking-[0.015em] leading-[0.88] text-[#F5F5F0]"
              style={{ fontSize: 'clamp(2.6rem, 6.4vw, 6rem)' }}
            >
              <span className="block">{studioConfig.membership.headingLine1}</span>
              <span className="block text-[#D4FF00]">{studioConfig.membership.headingLine2}</span>
            </h2>
          </div>

          <p className="text-sm text-[#A3A3A3] max-w-md border-l border-[#272727] pl-4 leading-relaxed">
            {studioConfig.membership.subcopy}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {studioConfig.membership.plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`group flex flex-col justify-between transition-colors ${
                plan.featured
                  ? 'lg:col-span-4 bg-[#181818] border border-[#D4FF00] lg:-my-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                  : 'lg:col-span-4 bg-[#080808] border border-[#272727] hover:border-[#A3A3A3]/50'
              }`}
            >
              <div>
                <div
                  className={`px-5 sm:px-7 lg:px-9 py-3.5 sm:py-4 flex items-center justify-between gap-2 border-b ${
                    plan.featured
                      ? 'bg-[#D4FF00] text-[#080808] border-[#D4FF00]'
                      : 'border-[#272727] text-[#A3A3A3]'
                  }`}
                >
                  <span className="font-condensed text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
                    0{idx + 1} // {plan.durationLabel}
                  </span>
                  {plan.featured && (
                    <span className="font-condensed text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] shrink-0">
                      FEATURED
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-7 lg:p-9 border-b border-[#272727]">
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-[#F5F5F0] leading-none">
                    {plan.name}
                  </h3>
                  <p
                    className={`font-condensed text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.06em] mt-3 sm:mt-4 ${
                      plan.featured ? 'text-[#D4FF00]' : 'text-[#F5F5F0]'
                    }`}
                  >
                    {plan.priceDisplay}
                  </p>
                  <p className="text-sm text-[#A3A3A3] mt-2.5 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <ul className="px-5 sm:px-7 lg:px-9 py-5 sm:py-7 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F5F5F0]/90">
                      <Check className="w-4 h-4 text-[#D4FF00] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 sm:p-7 lg:p-9 pt-0">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 font-bold text-xs uppercase tracking-[0.18em] min-h-[54px] transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808]'
                      : 'border border-[#272727] hover:border-[#D4FF00] hover:bg-[#D4FF00] hover:text-[#080808] text-[#F5F5F0] bg-[#101010]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
