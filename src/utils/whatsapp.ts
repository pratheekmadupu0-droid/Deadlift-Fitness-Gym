import { studioConfig } from '../config/studioConfig'

export interface MembershipEnquiryInput {
  fullName: string
  phone: string
  preferredMembership: string
  fitnessGoal?: string
  preferredContactTime: string
}

export function formatWhatsAppEnquiryMessage(input: MembershipEnquiryInput): string {
  return [
    `Hello ${studioConfig.businessName},`,
    ``,
    `I am interested in your gym membership.`,
    ``,
    `Name: ${input.fullName.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Preferred membership: ${input.preferredMembership}`,
    `Fitness goal: ${input.fitnessGoal?.trim() || 'General fitness & strength'}`,
    `Preferred contact time: ${input.preferredContactTime}`,
    ``,
    `Please share the available membership details.`,
    ``,
    `Thank you.`,
  ].join('\n')
}

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg = `Hello ${studioConfig.businessName}, I would like to enquire about gym memberships and studio timings in Safilguda.`
  const text = message || defaultMsg
  return `https://wa.me/${studioConfig.contact.whatsappRaw}?text=${encodeURIComponent(text)}`
}
