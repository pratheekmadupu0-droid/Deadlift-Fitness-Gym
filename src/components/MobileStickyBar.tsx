import React from 'react'
import { MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'

interface MobileStickyBarProps {
  onJoinClick: () => void
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onJoinClick,
}) => {
  if (!studioConfig.visibility.showStickyMobileBar) return null

  return (
    <nav
      aria-label="Quick studio contact actions"
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden bg-[#080808]/95 backdrop-blur-md border-t border-[#272727]"
    >
      <div className="grid grid-cols-4 divide-x divide-[#272727]">
        <a
          href={studioConfig.contact.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-3 px-1 text-[#F5F5F0] hover:text-[#D4FF00] active:bg-[#101010] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#D4FF00]" />
          <span className="font-subheading text-[10px] uppercase tracking-[0.14em]">
            Call
          </span>
        </a>

        {studioConfig.demoMode ? (
          <button
            type="button"
            onClick={onJoinClick}
            className="flex flex-col items-center justify-center gap-1 py-3 px-1 text-[#F5F5F0] hover:text-[#D4FF00] active:bg-[#101010] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#D4FF00]" />
            <span className="font-subheading text-[10px] uppercase tracking-[0.14em]">
              WhatsApp
            </span>
          </button>
        ) : (
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-3 px-1 text-[#F5F5F0] hover:text-[#D4FF00] active:bg-[#101010] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#D4FF00]" />
            <span className="font-subheading text-[10px] uppercase tracking-[0.14em]">
              WhatsApp
            </span>
          </a>
        )}

        <a
          href={studioConfig.contact.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 px-1 text-[#F5F5F0] hover:text-[#D4FF00] active:bg-[#101010] transition-colors"
        >
          <MapPin className="w-4 h-4 text-[#D4FF00]" />
          <span className="font-subheading text-[10px] uppercase tracking-[0.14em]">
            Directions
          </span>
        </a>

        <button
          type="button"
          onClick={onJoinClick}
          className="flex flex-col items-center justify-center gap-1 py-3 px-1 bg-[#D4FF00] text-[#080808] font-bold active:bg-[#c3eb00] transition-colors"
        >
          <ArrowUpRight className="w-4 h-4" />
          <span className="font-subheading text-[10px] uppercase tracking-[0.14em]">
            Join Now
          </span>
        </button>
      </div>
    </nav>
  )
}
