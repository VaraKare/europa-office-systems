import { describe, expect, it } from 'vitest'
import { callbackWhatsappUrl } from '@/lib/whatsapp'
import { validateEnquiry } from '@/lib/enquiry'
import { enquiryCategoryOptions } from '@/lib/services'

describe('WhatsApp callback handoff', () => {
  it('uses Europa’s number and preserves validated details as message text', () => {
    const category = enquiryCategoryOptions[0]
    const { data } = validateEnquiry({
      name: 'Test Customer', phone: '9876543210', category: category.value,
      location: 'KPHB', message: 'Lamp & image issue? Model: A+1', consent: true,
    })
    expect(data).toBeDefined()
    const url = new URL(callbackWhatsappUrl(data!))
    expect(url.origin).toBe('https://wa.me')
    expect(url.pathname).toBe('/917416261929')
    expect([...url.searchParams.keys()]).toEqual(['text'])
    const text = url.searchParams.get('text')!
    expect(text).toContain('Name: Test Customer')
    expect(text).toContain('Phone: +919876543210')
    expect(text).toContain(`Service: ${category.label}`)
    expect(text).toContain('Area: KPHB')
    expect(text).toContain('Lamp & image issue? Model: A+1')
  })
})
