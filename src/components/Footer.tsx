import React from 'react'
import { ArrowUp, ExternalLink, Instagram, Phone } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

interface FooterProps {
  onOpenPrivacy: () => void
  onSelectMembership: (planName: string) => void
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onSelectMembership,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#080808] border-t border-[#272727] text-[#F5F5F0] pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 border-b border-[#272727] pb-12">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="inline-flex flex-col leading-none">
              <span className="font-display text-4xl sm:text-5xl tracking-[0.06em] text-[#F5F5F0]">
                {studioConfig.brandMark}
              </span>
              <span className="font-subheading text-xs uppercase tracking-[0.28em] text-[#D4FF00] mt-1">
                {studioConfig.brandSubLabel}
              </span>
            </div>

            <p className="mt-5 max-w-md text-sm text-[#A3A3A3] leading-relaxed">
              Structured strength, functional fitness, and purposeful conditioning for
              Safilguda, Malkajgiri, and greater Hyderabad.
            </p>

            {studioConfig.demoMode && (
              <div className="mt-6 inline-block bg-[#101010] border border-[#272727] px-4 py-2.5 text-xs text-[#A3A3A3] leading-relaxed">
                <span className="font-subheading uppercase tracking-[0.18em] text-[#D4FF00] mr-1.5">
                  Concept Notice:
                </span>
                Independent website demonstration pending business owner review and
                content approval.
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-subheading text-xs uppercase tracking-[0.22em] text-[#D4FF00] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A3A3A3] hover:text-[#F5F5F0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Membership Links */}
          <div className="lg:col-span-2">
            <h3 className="font-subheading text-xs uppercase tracking-[0.22em] text-[#D4FF00] mb-4">
              Memberships
            </h3>
            <ul className="space-y-2.5">
              {studioConfig.membership.plans.map((plan) => (
                <li key={plan.id}>
                  <button
                    type="button"
                    onClick={() => onSelectMembership(plan.name)}
                    className="text-sm text-[#A3A3A3] hover:text-[#F5F5F0] transition-colors text-left"
                  >
                    {plan.name} Plan
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-subheading text-xs uppercase tracking-[0.22em] text-[#D4FF00] mb-4">
              Location &amp; Desk
            </h3>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              {studioConfig.contact.landmark}, {studioConfig.contact.addressLine}
              <br />
              {studioConfig.contact.cityStateCountry}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={studioConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-[#F5F5F0] hover:text-[#D4FF00] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4FF00]" />
                <span>{studioConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={studioConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-subheading uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#D4FF00] transition-colors"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {studioConfig.social.instagram && (
                <a
                  href={studioConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-subheading uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#D4FF00] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#D4FF00]" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A3A3A3]">
            <span>
              &copy; {new Date().getFullYear()} {studioConfig.businessName}. Provisional
              demo presentation.
            </span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#F5F5F0] hover:text-[#D4FF00] underline underline-offset-4 transition-colors"
            >
              Privacy Policy &amp; Notice
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 border border-[#272727] hover:border-[#D4FF00] bg-[#101010] px-4 py-2 text-xs font-subheading uppercase tracking-[0.18em] text-[#F5F5F0] hover:text-[#D4FF00] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
