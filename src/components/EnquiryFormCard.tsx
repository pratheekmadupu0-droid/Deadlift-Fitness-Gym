import React, { useEffect, useId, useState } from 'react'
import {
  AlertTriangle,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'
import { studioConfig } from '../config/studioConfig'
import {
  buildWhatsAppUrl,
  formatWhatsAppEnquiryMessage,
} from '../utils/whatsapp'

interface EnquiryFormCardProps {
  preselectedMembership?: string
  preselectedGoal?: string
}

interface FormErrors {
  fullName?: string
  phone?: string
  consent?: string
}

export const EnquiryFormCard: React.FC<EnquiryFormCardProps> = ({
  preselectedMembership,
  preselectedGoal,
}) => {
  const uid = useId()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredMembership, setPreferredMembership] = useState(
    preselectedMembership || 'Quarterly',
  )
  const [fitnessGoal, setFitnessGoal] = useState(preselectedGoal || '')
  const [preferredContactTime, setPreferredContactTime] = useState(
    'Evening (5:00 PM - 8:30 PM)',
  )
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null)
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null)

  useEffect(() => {
    if (preselectedMembership) setPreferredMembership(preselectedMembership)
  }, [preselectedMembership])

  useEffect(() => {
    if (preselectedGoal) setFitnessGoal(preselectedGoal)
  }, [preselectedGoal])

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    const trimmedName = fullName.trim()
    const cleanPhone = phone.replace(/[\s\-()]/g, '')
    const digitsOnly = cleanPhone.replace(/[^\d]/g, '')

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }

    const validIndianPhone =
      /^(?:\+?91)?[6-9]\d{9}$/.test(cleanPhone) && !/^(\d)\1+$/.test(digitsOnly)
    if (!validIndianPhone) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number (for example, +91 98765 43210).'
    }

    if (!consent) {
      nextErrors.consent =
        'Please confirm consent to prepare your enquiry details.'
    }

    return nextErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setPreparedMessage(null)
      setPreparedUrl(null)
      return
    }

    const message = formatWhatsAppEnquiryMessage({
      fullName,
      phone,
      preferredMembership,
      fitnessGoal,
      preferredContactTime,
    })

    const url = buildWhatsAppUrl(message)
    setPreparedMessage(message)
    setPreparedUrl(url)

    if (!studioConfig.demoMode) {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleReset = () => {
    setFullName('')
    setPhone('')
    setPreferredMembership(preselectedMembership || 'Quarterly')
    setFitnessGoal('')
    setPreferredContactTime('Evening (5:00 PM - 8:30 PM)')
    setConsent(false)
    setErrors({})
    setPreparedMessage(null)
    setPreparedUrl(null)
  }

  const nameId = `${uid}-name`
  const phoneId = `${uid}-phone`
  const membershipId = `${uid}-membership`
  const timeId = `${uid}-time`
  const goalId = `${uid}-goal`
  const consentId = `${uid}-consent`

  return (
    <div className="bg-[#101010] border border-[#272727] overflow-hidden">
      {/* Top Demo Strip */}
      {studioConfig.demoMode && (
        <div className="bg-[#181818] border-b border-[#272727] px-6 py-3 flex items-center gap-3 text-xs text-[#F5F5F0]">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#D4FF00] shrink-0"
          />
          <span>
            <strong className="font-subheading uppercase tracking-[0.14em] text-[#D4FF00] mr-1.5">
              Demo Test Mode:
            </strong>
            WhatsApp enquiries are previewed below instead of contacting the studio
            number until owner approval.
          </span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#272727] pb-5">
          <div>
            <span className="font-subheading text-[11px] uppercase tracking-[0.22em] text-[#D4FF00] block">
              Direct Studio Enquiry
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-[#F5F5F0] mt-1 leading-none">
              MEMBERSHIP ENQUIRY
            </h3>
          </div>
          <span className="font-subheading text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
            WhatsApp Workflow
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={nameId}
              className="block font-subheading text-xs uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
            >
              Full Name <span className="text-[#D4FF00]">*</span>
            </label>
            <input
              id={nameId}
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value)
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }))
              }}
              aria-invalid={Boolean(errors.fullName)}
              className="w-full bg-[#080808] border border-[#272727] focus:border-[#D4FF00] px-4 py-3.5 text-sm text-[#F5F5F0] placeholder:text-[#A3A3A3]/45 focus:outline-none transition-colors"
            />
            {errors.fullName && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="block font-subheading text-xs uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
            >
              Phone Number <span className="text-[#D4FF00]">*</span>
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }))
              }}
              aria-invalid={Boolean(errors.phone)}
              className="w-full bg-[#080808] border border-[#272727] focus:border-[#D4FF00] px-4 py-3.5 text-sm text-[#F5F5F0] placeholder:text-[#A3A3A3]/45 focus:outline-none transition-colors"
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={membershipId}
              className="block font-subheading text-xs uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
            >
              Preferred Membership
            </label>
            <select
              id={membershipId}
              name="preferredMembership"
              value={preferredMembership}
              onChange={(e) => setPreferredMembership(e.target.value)}
              className="w-full bg-[#080808] border border-[#272727] focus:border-[#D4FF00] px-4 py-3.5 text-sm text-[#F5F5F0] focus:outline-none transition-colors"
            >
              <option value="Monthly">Monthly Membership</option>
              <option value="Quarterly">Quarterly Membership</option>
              <option value="Annual">Annual Membership</option>
              <option value="General Studio Visit">General Studio Visit</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={timeId}
              className="block font-subheading text-xs uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
            >
              Preferred Contact Time
            </label>
            <select
              id={timeId}
              name="preferredContactTime"
              value={preferredContactTime}
              onChange={(e) => setPreferredContactTime(e.target.value)}
              className="w-full bg-[#080808] border border-[#272727] focus:border-[#D4FF00] px-4 py-3.5 text-sm text-[#F5F5F0] focus:outline-none transition-colors"
            >
              <option value="Morning (6:00 AM - 10:30 AM)">
                Morning (6:00 AM - 10:30 AM)
              </option>
              <option value="Afternoon (12:00 PM - 4:00 PM)">
                Afternoon (12:00 PM - 4:00 PM)
              </option>
              <option value="Evening (5:00 PM - 8:30 PM)">
                Evening (5:00 PM - 8:30 PM)
              </option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={goalId}
            className="block font-subheading text-xs uppercase tracking-[0.18em] text-[#A3A3A3] mb-2"
          >
            Fitness Goal <span className="text-[#A3A3A3]/60">(Optional)</span>
          </label>
          <input
            id={goalId}
            name="fitnessGoal"
            type="text"
            placeholder="e.g., Strength training, fat loss, beginner orientation"
            value={fitnessGoal}
            onChange={(e) => setFitnessGoal(e.target.value)}
            className="w-full bg-[#080808] border border-[#272727] focus:border-[#D4FF00] px-4 py-3.5 text-sm text-[#F5F5F0] placeholder:text-[#A3A3A3]/45 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={consentId}
            className="flex items-start gap-3 cursor-pointer select-none"
          >
            <input
              id={consentId}
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked)
                if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }))
              }}
              aria-invalid={Boolean(errors.consent)}
              className="mt-1 h-4 w-4 accent-[#D4FF00] bg-[#080808] border-[#272727] shrink-0"
            />
            <span className="text-xs text-[#A3A3A3] leading-relaxed">
              I understand this form prepares a local WhatsApp enquiry message in my
              browser and does not store personal records on a server or confirm a
              membership slot.
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#D4FF00] hover:bg-[#c3eb00] text-[#080808] font-subheading font-bold text-xs uppercase tracking-[0.18em] px-6 py-4 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>
              {studioConfig.demoMode
                ? 'PREPARE WHATSAPP ENQUIRY (DEMO)'
                : 'CONTINUE ON WHATSAPP'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 border border-[#272727] hover:border-[#F5F5F0] bg-[#080808] text-[#A3A3A3] hover:text-[#F5F5F0] font-subheading text-xs uppercase tracking-[0.18em] px-5 py-4 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>
        </div>

        {/* Preview Drawer after Validation */}
        {preparedMessage && preparedUrl && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 bg-[#080808] border border-[#D4FF00]/60 p-5 space-y-4"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#D4FF00] shrink-0 mt-0.5" />
              <div className="text-xs text-[#F5F5F0] leading-relaxed">
                <strong className="font-subheading uppercase tracking-[0.16em] text-[#D4FF00] block mb-1">
                  {studioConfig.demoMode
                    ? 'Formatted Demo Enquiry Ready (Not Sent)'
                    : 'Opening WhatsApp With Your Message'}
                </strong>
                Your enquiry has been formatted locally below. Review the message and
                open WhatsApp only when ready.
              </div>
            </div>

            <pre className="bg-[#101010] border border-[#272727] p-4 text-xs text-[#A3A3A3] font-sans whitespace-pre-wrap break-words leading-relaxed">
              {preparedMessage}
            </pre>

            {studioConfig.demoMode ? (
              <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#A3A3A3]">
                <span>
                  Real WhatsApp deep link is held in Demo Test Mode to prevent
                  unintended messages.
                </span>
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-subheading uppercase tracking-[0.16em] text-[#D4FF00] hover:underline"
                >
                  <span>TEST WHATSAPP LINK</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-subheading text-xs uppercase tracking-[0.16em] text-[#D4FF00] hover:underline"
              >
                <span>Open WhatsApp manually if browser blocked popup</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
