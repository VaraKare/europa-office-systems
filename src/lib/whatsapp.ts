import type { EnquiryInput } from './enquiry'
import { enquiryCategoryOptions } from './services'
import { business } from './site'

/**
 * Official click-to-chat format: https://wa.me/<digits>?text=<urlencoded>
 * Opening the link only starts a chat with the message pre-filled; the visitor still
 * has to press send.
 */
export function whatsappUrl(message: string, digits: string = business.phone.whatsappDigits) {
  const clean = digits.replace(/\D/g, '')
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`
}

/** Only called after form validation; no personal details are sent to analytics. */
export function callbackWhatsappUrl(data: EnquiryInput) {
  const category = enquiryCategoryOptions.find(option => option.value === data.category)?.label || data.category
  return whatsappUrl([
    `Hello ${business.name}, please call me back about this enquiry.`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Service: ${category}`,
    `Area: ${data.location}`,
    `Problem or requirement: ${data.message}`,
  ].join('\n'))
}
