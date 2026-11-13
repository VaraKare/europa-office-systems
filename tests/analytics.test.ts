import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('consent-gated Google Ads measurement', () => {
  let calls: unknown[][]
  beforeEach(() => {
    vi.resetModules()
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_ID', 'AW-TEST')
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_LEAD_CONVERSION_LABEL', 'lead')
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_PHONE_CLICK_CONVERSION_LABEL', 'phone')
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CLICK_CONVERSION_LABEL', 'whatsapp')
    calls = []
    vi.stubGlobal('window', {
      location: { pathname: '/projector-repair/' },
      sessionStorage: { getItem: () => null },
      gtag: (...args: unknown[]) => calls.push(args),
    })
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

  it('sends nothing before consent or after withdrawal, even with gtag present', async () => {
    const a = await import('@/lib/analytics')
    a.track('phone_click')
    a.trackLead({}, 'before-consent')
    expect(calls).toEqual([])
    a.setMeasurementConsent('granted')
    a.track('phone_click')
    a.setMeasurementConsent('denied')
    const count = calls.length
    a.track('whatsapp_click')
    a.trackLead({}, 'after-withdrawal')
    expect(calls).toHaveLength(count)
  })

  it('routes intent clicks to separate labels without recording a lead', async () => {
    const a = await import('@/lib/analytics')
    a.setMeasurementConsent('granted')
    a.track('phone_click', { cta_location: 'hero' })
    a.track('whatsapp_click', { cta_location: 'footer' })
    expect(calls.filter(c => c[1] === 'conversion').map(c => c[2])).toEqual([
      { send_to: 'AW-TEST/phone' }, { send_to: 'AW-TEST/whatsapp' },
    ])
    expect(calls.some(c => c[1] === 'generate_lead')).toBe(false)
  })

  it('counts a confirmed enquiry once and supplies its opaque transaction ID', async () => {
    const a = await import('@/lib/analytics')
    a.setMeasurementConsent('granted')
    a.trackLead({ form_type: 'contact' }, 'enquiry-123')
    a.trackLead({ form_type: 'contact' }, 'enquiry-123')
    expect(calls.filter(c => c[1] === 'generate_lead')).toHaveLength(1)
    expect(calls.filter(c => c[1] === 'conversion')).toEqual([
      ['event', 'conversion', { send_to: 'AW-TEST/lead', transaction_id: 'enquiry-123' }],
    ])
  })

  it('keeps generic events working when optional click labels are absent', async () => {
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_PHONE_CLICK_CONVERSION_LABEL', '')
    const a = await import('@/lib/analytics')
    a.setMeasurementConsent('granted')
    a.track('phone_click')
    expect(calls).toHaveLength(1)
    expect(calls[0][1]).toBe('phone_click')
  })
})
