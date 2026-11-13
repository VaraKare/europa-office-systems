'use client'

import Link from 'next/link'
import { useId, useRef, useState } from 'react'
import { enquiryCategoryOptions } from '@/lib/services'
import { LIMITS, validateEnquiry, type FieldErrors } from '@/lib/enquiry'
import { track } from '@/lib/analytics'
import { business } from '@/lib/site'
import { callbackWhatsappUrl } from '@/lib/whatsapp'

type Props = {
  defaultCategory?: string
  /** Analytics label for where the form sits, e.g. "contact_page" */
  formType: string
}

const fieldOrder = ['name', 'phone', 'category', 'location', 'message', 'consent'] as const

export function QuoteForm({ defaultCategory = '', formType }: Props) {
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`
  const formRef = useRef<HTMLFormElement>(null)
  const started = useRef(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  function onFirstInteraction() {
    if (started.current) return
    started.current = true
    track('quote_form_start', { form_type: formType, product_category: defaultCategory || undefined })
  }

  function focusFirstError(errs: FieldErrors) {
    const first = fieldOrder.find((k) => errs[k])
    if (first) document.getElementById(id(first))?.focus()
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const values = Object.fromEntries(fd.entries()) as Record<string, string>
    const payload = { ...values, consent: fd.get('consent') === 'on' }

    const { data, errors: clientErrors } = validateEnquiry(payload)
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors)
      focusFirstError(clientErrors)
      return
    }
    setErrors({})
    if (!data) return
    // Opening WhatsApp is intent only; delivery requires the customer to tap Send.
    track('whatsapp_click', { form_type: formType, cta_location: 'callback_form', product_category: data.category })
    window.location.assign(callbackWhatsappUrl(data))
  }

  const describedBy = (name: string, hint?: boolean) =>
    [hint ? id(`${name}-hint`) : '', errors[name as keyof FieldErrors] ? id(`${name}-error`) : ''].filter(Boolean).join(' ') || undefined

  const err = (name: keyof FieldErrors) =>
    errors[name] ? (
      <p className="field-error" id={id(`${name}-error`)}>
        <span aria-hidden="true">!</span> {errors[name]}
      </p>
    ) : null

  const errorCount = Object.keys(errors).length

  return (
    <form
      ref={formRef}
      className="form"
      noValidate
      onSubmit={onSubmit}
      onFocus={onFirstInteraction}
      aria-describedby={id('intro')}
    >
      <p id={id('intro')} className="small muted">
        Fill in your details, then continue to WhatsApp to send your callback request. We use these details only to reply to you.
      </p>

      {errorCount > 0 && (
        <div className="alert alert-error" role="alert">
          <h3>Please correct {errorCount === 1 ? '1 field' : `${errorCount} fields`}</h3>
          <ul>
            {fieldOrder
              .filter((k) => errors[k])
              .map((k) => (
                <li key={k}>
                  <a href={`#${id(k)}`}>{errors[k]}</a>
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor={id('name')}>Your name</label>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
          />
          {err('name')}
        </div>

        <div className="field">
          <label htmlFor={id('phone')}>Phone or WhatsApp number</label>
          <p className="hint" id={id('phone-hint')}>
            So we can call or message you back.
          </p>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={LIMITS.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone', true)}
          />
          {err('phone')}
        </div>

        <div className="field">
          <label htmlFor={id('category')}>Service needed</label>
          <select
            id={id('category')}
            name="category"
            required
            defaultValue={defaultCategory}
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={describedBy('category')}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {enquiryCategoryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {err('category')}
        </div>

        <div className="field">
          <label htmlFor={id('location')}>Your area</label>
          <p className="hint" id={id('location-hint')}>
            For example KPHB, Miyapur, Nizampet.
          </p>
          <input
            id={id('location')}
            name="location"
            type="text"
            autoComplete="address-level3"
            required
            maxLength={LIMITS.location}
            aria-invalid={errors.location ? true : undefined}
            aria-describedby={describedBy('location', true)}
          />
          {err('location')}
        </div>

        <div className="field field-full">
          <label htmlFor={id('message')}>Problem or requirement</label>
          <p className="hint" id={id('message-hint')}>
            For example “Epson projector not turning on” or “4 CCTV cameras for my shop”.
          </p>
          <textarea
            id={id('message')}
            name="message"
            required
            rows={5}
            maxLength={LIMITS.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('message', true)}
          />
          {err('message')}
        </div>

        {/* Honeypot: hidden from people and assistive technology; bots tend to fill it. */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor={id('website')}>Leave this field empty</label>
          <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field field-full">
          <div className="consent">
            <input
              id={id('consent')}
              name="consent"
              type="checkbox"
              aria-required="true"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={describedBy('consent')}
            />
            <label htmlFor={id('consent')}>
              I agree that {business.name} may use these details to contact me about this enquiry, as described in the{' '}
              <Link href="/privacy-policy/">privacy policy</Link>.
            </label>
          </div>
          {err('consent')}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-wa btn-lg">
          Continue to WhatsApp
        </button>
        <p className="small muted" aria-live="polite" style={{ margin: 0 }}>
          WhatsApp opens with your details filled in. Tap Send there to deliver your request.
        </p>
      </div>
    </form>
  )
}
