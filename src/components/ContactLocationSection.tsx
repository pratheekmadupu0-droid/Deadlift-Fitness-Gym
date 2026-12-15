import React from 'react'
import { motion } from 'motion/react'
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { studioConfig } from '../config/studioConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { EnquiryFormCard } from './EnquiryFormCard'

interface ContactLocationSectionProps {
  preselectedMembership?: string
  preselectedGoal?: string
}

export const ContactLocationSection: React.FC<ContactLocationSectionProps> = ({
  preselectedMembership,
  preselectedGoal,
}) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#080808] py-20 sm:py-24 lg:py-32 border-t border-[#272727] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
              09 // Location &amp; Enquiries
            </span>
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.8rem,7vw,5.75rem)] leading-[0.88] text-[#F5F5F0]"
            >
              VISIT OR
              <span className="text-[#D4FF00]"> CONNECT.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Locate the studio in {studioConfig.contact.addressLine} ({studioConfig.contact.landmark})
              or prepare an instant membership enquiry below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Studio details & Maps preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#101010] border border-[#272727] p-6 sm:p-8 space-y-6">
              <div>
                <span className="font-subheading text-[11px] uppercase tracking-[0.22em] text-[#D4FF00]">
                  Studio Address
                </span>
                <p className="font-display text-2xl sm:text-3xl text-[#F5F5F0] mt-2 leading-tight">
                  {studioConfig.businessName}
                </p>
                <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                  {studioConfig.contact.landmark}, {studioConfig.contact.addressLine}
                  <br />
                  {studioConfig.contact.cityStateCountry}
                </p>
              </div>

              <div className="border-t border-[#272727] pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="font-subheading text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] block mb-1.5">
                    Phone Line
                  </span>
                  <a
                    href={studioConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F0] hover:text-[#D4FF00] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D4FF00]" />
                    <span>{studioConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <span className="font-subheading text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] block mb-1.5">
                    Operating Hours
                  </span>
                  <div className="flex items-start gap-2 text-xs text-[#A3A3A3] leading-relaxed">
                    <Clock className="w-4 h-4 text-[#D4FF00] shrink-0 mt-0.5" />
                    <span>{studioConfig.contact.operatingHoursNote}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#272727] pt-5 flex flex-wrap gap-3">
                <a
                  href={studioConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#181818] hover:bg-[#222] border border-[#272727] hover:border-[#D4FF00] px-4 py-3 text-xs font-subheading uppercase tracking-[0.18em] text-[#F5F5F0] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4FF00]" />
                  <span>CALL NOW</span>
                </a>

                {studioConfig.demoMode ? (
                  <a
                    href="#enquiry-form"
                    className="inline-flex items-center gap-2 bg-[#D4FF00] hover:bg-[#c3eb00] px-4 py-3 text-xs font-subheading font-bold uppercase tracking-[0.18em] text-[#080808] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WHATSAPP TEST</span>
                  </a>
                ) : (
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#D4FF00] hover:bg-[#c3eb00] px-4 py-3 text-xs font-subheading font-bold uppercase tracking-[0.18em] text-[#080808] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WHATSAPP</span>
                  </a>
                )}

                {studioConfig.social.instagram && (
                  <a
                    href={studioConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#272727] hover:border-[#D4FF00] px-4 py-3 text-xs font-subheading uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#F5F5F0] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#D4FF00]" />
                    <span>INSTAGRAM</span>
                  </a>
                )}
              </div>
            </div>

            {/* Lightweight Architectural Map Card */}
            <div className="bg-[#101010] border border-[#272727] p-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none"
              />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="font-subheading text-[11px] uppercase tracking-[0.22em] text-[#D4FF00] block">
                    Directions // Google Maps
                  </span>
                  <h3 className="font-display text-2xl text-[#F5F5F0] mt-1">
                    SAFILGUDA, MALKAJGIRI
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-1">
                    Landmark: {studioConfig.contact.landmark}
                  </p>
                </div>
                <MapPin className="w-6 h-6 text-[#D4FF00] shrink-0" />
              </div>

              <a
                href={studioConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-6 w-full inline-flex items-center justify-between gap-2 bg-[#080808] hover:bg-[#181818] border border-[#272727] hover:border-[#D4FF00] px-4 py-3.5 text-xs font-subheading uppercase tracking-[0.18em] text-[#F5F5F0] transition-colors"
              >
                <span>OPEN GOOGLE MAPS DIRECTIONS</span>
                <ExternalLink className="w-4 h-4 text-[#D4FF00]" />
              </a>
            </div>
          </motion.div>

          {/* Right: Enquiry Form */}
          <motion.div
            id="enquiry-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <EnquiryFormCard
              preselectedMembership={preselectedMembership}
              preselectedGoal={preselectedGoal}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
