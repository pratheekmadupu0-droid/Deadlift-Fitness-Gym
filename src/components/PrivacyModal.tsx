import React, { useEffect, useRef } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

interface PrivacyModalProps {
  open: boolean
  onClose: () => void
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  open,
  onClose,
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
      aria-label="Privacy Policy"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-[#101010] border border-[#272727] my-auto max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#080808] border-b border-[#272727] px-6 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#D4FF00]" />
            <div>
              <span className="font-subheading text-[10px] uppercase tracking-[0.22em] text-[#D4FF00] block">
                Privacy &amp; Concept Notice
              </span>
              <h2
                id="privacy-modal-title"
                className="font-display text-2xl text-[#F5F5F0] leading-none mt-0.5"
              >
                DATA &amp; PRIVACY POLICY
              </h2>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-10 h-10 bg-[#101010] border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-sm text-[#A3A3A3] leading-relaxed">
          <div>
            <h3 className="font-subheading text-xs uppercase tracking-[0.2em] text-[#F5F5F0] mb-2">
              1. Static Architecture &amp; Zero Database Storage
            </h3>
            <p>
              This website for {studioConfig.businessName} runs statically in your
              browser. It does not store form submissions, personal contact details,
              or BMI screening entries in cookies, localStorage, or a remote database.
            </p>
          </div>

          <div>
            <h3 className="font-subheading text-xs uppercase tracking-[0.2em] text-[#F5F5F0] mb-2">
              2. WhatsApp Enquiry Workflow
            </h3>
            <p>
              Enquiry details entered into the membership form are used solely to format
              a prefilled WhatsApp message locally in your browser. In Demo Test Mode,
              outbound links remain optional and previewed on-screen so no accidental
              enquiries are sent prior to owner launch approval.
            </p>
          </div>

          <div>
            <h3 className="font-subheading text-xs uppercase tracking-[0.2em] text-[#F5F5F0] mb-2">
              3. BMI Screening Notice
            </h3>
            <p>
              The adult BMI calculator computes values strictly client-side and discards
              inputs on reset or page reload. It is provided for general informational
              reference and is not medical advice.
            </p>
          </div>

          <div>
            <h3 className="font-subheading text-xs uppercase tracking-[0.2em] text-[#F5F5F0] mb-2">
              4. Unofficial Demonstration Status
            </h3>
            <p>
              {studioConfig.demoBannerText} Licensed concept photography is displayed
              until studio-owned media is approved and supplied.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
