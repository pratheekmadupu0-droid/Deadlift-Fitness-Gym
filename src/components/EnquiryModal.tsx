import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { EnquiryFormCard } from './EnquiryFormCard'

interface EnquiryModalProps {
  open: boolean
  onClose: () => void
  preselectedMembership?: string
  preselectedGoal?: string
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  open,
  onClose,
  preselectedMembership,
  preselectedGoal,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Membership Enquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-[#101010] border border-[#272727] my-auto max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#080808] border-b border-[#272727] px-6 py-4">
          <div>
            <span className="font-subheading text-[10px] uppercase tracking-[0.24em] text-[#D4FF00] block">
              Deadlift Fitness Studio // Safilguda
            </span>
            <h2
              id="enquiry-modal-heading"
              className="font-display text-2xl sm:text-3xl text-[#F5F5F0] leading-none mt-1"
            >
              STUDIO ENQUIRY DESK
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close membership enquiry modal"
            className="w-10 h-10 bg-[#101010] border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <EnquiryFormCard
          preselectedMembership={preselectedMembership}
          preselectedGoal={preselectedGoal}
        />
      </div>
    </div>
  )
}
