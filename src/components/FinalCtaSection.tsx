import React from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

interface FinalCtaSectionProps {
  onEnquireMembership: () => void
  onVisitStudio: () => void
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onEnquireMembership,
  onVisitStudio,
}) => {
  if (!studioConfig.visibility.showFinalCta) return null

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative min-h-[540px] sm:min-h-[620px] flex items-center bg-[#080808] border-t border-[#272727] overflow-hidden"
    >
      <img
        src="/images/muscle-rack.jpg"
        alt="Strength training equipment inside Deadlift Fitness Studio concept gallery"
        width={1920}
        height={1080}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.1] brightness-[0.42]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
            07 // Begin Today
          </span>

          <h2
            id="final-cta-heading"
            className="font-display text-[clamp(3.2rem,8vw,6.75rem)] leading-[0.86] text-[#F5F5F0]"
          >
            YOUR <span className="text-[#D4FF00]">NEXT LEVEL</span>
            <br />
            STARTS HERE.
          </h2>

          <p className="mt-6 max-w-xl text-sm sm:text-base lg:text-lg text-[#A3A3A3] leading-relaxed">
            Take the first step toward your fitness goals. Discover the right training
            environment for your journey in {studioConfig.contact.addressLine}.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={onEnquireMembership}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#D4FF00] hover:bg-[#c3eb00] text-[#080808] font-subheading font-bold text-xs sm:text-sm uppercase tracking-[0.18em] px-7 py-4 transition-colors"
            >
              <span>ENQUIRE ABOUT MEMBERSHIP</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onVisitStudio}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#272727] hover:border-[#F5F5F0] bg-[#101010]/85 hover:bg-[#181818] text-[#F5F5F0] font-subheading text-xs sm:text-sm uppercase tracking-[0.18em] px-7 py-4 transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#D4FF00]" />
              <span>VISIT THE STUDIO</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
