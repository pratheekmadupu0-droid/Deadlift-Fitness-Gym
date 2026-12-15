import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X, Phone, MessageCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { studioConfig } from '../config/studioConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'

interface NavbarProps {
  onJoinClick: () => void
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'membership', label: 'Membership' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28)

      const scrollPos = window.scrollY + 130
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id)
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY
          if (top <= scrollPos) {
            setActiveSection(NAV_LINKS[i].id)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#272727]'
          : 'bg-gradient-to-b from-[#080808]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('home')
          }}
          className="group flex flex-col leading-none shrink-0 py-1"
          aria-label={`${studioConfig.businessName} — Back to top`}
        >
          <span className="font-display text-2xl sm:text-[1.75rem] tracking-[0.06em] text-[#F5F5F0] group-hover:text-[#D4FF00] transition-colors">
            {studioConfig.brandMark}
          </span>
          <span className="font-condensed text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] text-[#D4FF00] mt-0.5">
            {studioConfig.brandSubLabel}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.id)
                }}
                className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-[#D4FF00]' : 'text-[#A3A3A3] hover:text-[#F5F5F0]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] bg-[#D4FF00]" />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer group min-h-[44px]"
          >
            <span>JOIN NOW</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#272727] bg-[#101010] text-[#F5F5F0] hover:border-[#D4FF00] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-[#080808] border-t border-[#272727] z-50 overflow-y-auto px-4 sm:px-6 py-5 flex flex-col justify-between gap-6"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[#272727]">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.id)
                  }}
                  className="py-3.5 min-h-[52px] flex items-center justify-between group"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-condensed text-xs text-[#D4FF00] tracking-widest">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl tracking-wide uppercase ${
                        activeSection === link.id ? 'text-[#D4FF00]' : 'text-[#F5F5F0]'
                      }`}
                    >
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#D4FF00]" />
                </a>
              ))}
            </nav>

            <div className="pt-2 pb-6 space-y-3 border-t border-[#272727]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onJoinClick()
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-5 bg-[#D4FF00] text-[#080808] font-bold text-xs uppercase tracking-[0.16em] min-h-[50px] cursor-pointer"
              >
                <span>JOIN NOW — ENQUIRE</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={studioConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 border border-[#272727] bg-[#101010] text-[#F5F5F0] text-xs font-semibold uppercase tracking-wider min-h-[46px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4FF00]" />
                  <span>Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 border border-[#272727] bg-[#101010] text-[#F5F5F0] text-xs font-semibold uppercase tracking-wider min-h-[46px]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D4FF00]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="text-[11px] text-[#A3A3A3] text-center">
                {studioConfig.contact.landmark}, {studioConfig.contact.addressLine}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
