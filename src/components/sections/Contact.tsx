import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { mailtoHref, siteConfig } from '../../data/site'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  InfoIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from '../icons'

type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>
type FormStatus = 'idle' | 'opening' | 'fallback'
type CopyStatus = 'idle' | 'copied' | 'failed'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY_VALUES = { name: '', email: '', message: '' }

export function Contact() {
  const { copy } = useLanguage()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const statusTimer = useRef<number | undefined>(undefined)
  const copyTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (statusTimer.current) window.clearTimeout(statusTimer.current)
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

  function fieldError(field: Field, value: string): string | undefined {
    if (field === 'name') return value.trim() ? undefined : copy.contact.nameRequired
    if (field === 'message') return value.trim() ? undefined : copy.contact.messageRequired
    if (!value.trim()) return copy.contact.emailRequired
    return EMAIL_PATTERN.test(value.trim()) ? undefined : copy.contact.invalidEmail
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus('idle')
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field
    const message = fieldError(field, event.target.value)
    setErrors((current) => ({ ...current, [field]: message }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: Errors = {}
    for (const field of ['name', 'email', 'message'] as const) {
      const message = fieldError(field, values[field])
      if (message) nextErrors[field] = message
    }

    setErrors(nextErrors)
    const firstInvalid = (['name', 'email', 'message'] as const).find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    const subject = `Portfolio message from ${values.name.trim()}`
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setStatus('opening')
    if (statusTimer.current) window.clearTimeout(statusTimer.current)
    statusTimer.current = window.setTimeout(() => setStatus('fallback'), 1600)
  }

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(siteConfig.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyStatus('idle'), 3200)
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow={copy.contact.eyebrow}
          title={copy.contact.title}
          titleId="contact-title"
        />

        <div className="contact-grid">
          <Reveal className="contact-aside">
            <p className="contact-lead">{copy.contact.lead}</p>

            <div className="contact-links">
              <div className="contact-card">
                <a className="contact-card__main" href={mailtoHref}>
                  <span className="contact-card__icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">{copy.contact.emailLabel}</span>
                    <span className="contact-card__value">{siteConfig.email}</span>
                  </span>
                  <ArrowUpRightIcon className="contact-card__arrow" width={18} height={18} />
                </a>
                <button
                  type="button"
                  className="contact-card__copy"
                  onClick={copyEmail}
                  aria-label={copy.a11y.copyEmail}
                  title={copy.a11y.copyEmail}
                >
                  {copyStatus === 'copied' ? (
                    <CheckIcon width={17} height={17} />
                  ) : (
                    <CopyIcon width={17} height={17} />
                  )}
                </button>
                <span className="copy-feedback" role="status" aria-live="polite">
                  {copyStatus === 'copied'
                    ? copy.contact.copied
                    : copyStatus === 'failed'
                      ? copy.contact.copyFailed
                      : ''}
                </span>
              </div>

              <a
                className="contact-card contact-card--link"
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <GithubIcon />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">{copy.contact.githubLabel}</span>
                  <span className="contact-card__value">
                    {siteConfig.github.replace(/^https?:\/\//, '')}
                  </span>
                </span>
                <ArrowUpRightIcon className="contact-card__arrow" width={18} height={18} />
              </a>

              {siteConfig.linkedin ? (
                <a
                  className="contact-card contact-card--link"
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-card__icon" aria-hidden="true">
                    <LinkedinIcon />
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">{copy.contact.linkedinLabel}</span>
                    <span className="contact-card__value">
                      {siteConfig.linkedin.replace(/^https?:\/\//, '')}
                    </span>
                  </span>
                  <ArrowUpRightIcon className="contact-card__arrow" width={18} height={18} />
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={90}>
            <div className="contact-form-card">
              <div className="contact-form-card__head">
                <h3>{copy.contact.formTitle}</h3>
                <span className="contact-form-card__mark" aria-hidden="true">
                  JR
                </span>
              </div>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-name">{copy.contact.name}</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={copy.contact.namePlaceholder}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name ? (
                      <p className="field-error" id="contact-name-error" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">{copy.contact.email}</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={copy.contact.emailPlaceholder}
                      autoComplete="email"
                      inputMode="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {errors.email ? (
                      <p className="field-error" id="contact-email-error" role="alert">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-message">{copy.contact.message}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={copy.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    required
                  />
                  {errors.message ? (
                    <p className="field-error" id="contact-message-error" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button className="btn btn--primary btn--block" type="submit">
                  <span>{copy.contact.send}</span>
                  <SendIcon width={17} height={17} />
                </button>

                <p className="form-note">
                  <InfoIcon width={15} height={15} />
                  <span>{copy.contact.formNote}</span>
                </p>

                <p
                  className={`form-status${status !== 'idle' ? ' is-visible' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'opening'
                    ? copy.contact.statusOpening
                    : status === 'fallback'
                      ? copy.contact.statusFallback
                      : ''}
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
