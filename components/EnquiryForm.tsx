'use client'

import { AlertCircle, CheckCircle2, Mail, MessageSquareText, Send } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'

interface EnquiryFormData {
  name: string
  phone: string
  email: string
  location: string
  message: string
}

interface EnquiryFormProps {
  title?: string
  subtitle?: string
  prefillTopic?: { topic: string; key: number } | null
  className?: string
}

const INITIAL_FORM_DATA: EnquiryFormData = {
  name: '',
  phone: '',
  email: '',
  location: '',
  message: '',
}

const INPUT_FIELDS: ReadonlyArray<{
  name: keyof Omit<EnquiryFormData, 'message'>
  label: string
  type: string
  placeholder: string
  required?: boolean
}> = [
  {
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Your full name',
    required: true,
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    placeholder: '+00 000 000 0000',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    required: true,
  },
  {
    name: 'location',
    label: 'Location',
    type: 'text',
    placeholder: 'City, Country',
  },
]

const FIELD_CLASS_NAME =
  'mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/25 dark:focus:border-cyan-400 dark:focus:bg-white/[0.07]'

function buildMailtoHref(data: EnquiryFormData, toEmail: string): string {
  const subject = encodeURIComponent(`CognivaX Labs Enquiry from ${data.name}`)
  const body = encodeURIComponent(
    [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Location: ${data.location || 'Not provided'}`,
      '',
      'Enquiry:',
      data.message,
    ].join('\n'),
  )
  return `mailto:${toEmail}?subject=${subject}&body=${body}`
}

/**
 * Reusable CognivaX Labs enquiry box used on the main landing page and the dedicated /enquiry route.
 */
export default function EnquiryForm({
  title,
  subtitle,
  prefillTopic,
  className = '',
}: EnquiryFormProps) {
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_FORM_DATA)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [submittedState, setSubmittedState] = useState<{
    data: EnquiryFormData
    toEmail: string
    emailSent: boolean
    savedToSupabase: boolean
  } | null>(null)

  useEffect(() => {
    if (!prefillTopic?.topic) return
    setFormData((prev) => ({
      ...prev,
      message: `Hi CognivaX Labs, I'd like to learn more and discuss a project around ${prefillTopic.topic}.`,
    }))
    setStatus('idle')
    setFeedback('')
  }, [prefillTopic])

  const handleFieldChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    const snapshot = { ...formData }

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      })

      const result = (await response.json()) as {
        ok?: boolean
        toEmail?: string
        emailSent?: boolean
        savedToSupabase?: boolean
        message?: string
        error?: string
      }

      if (!response.ok || !result.ok) {
        setStatus('error')
        setFeedback(result.error ?? 'Could not submit your enquiry. Please try again.')
        return
      }

      setSubmittedState({
        data: snapshot,
        toEmail: result.toEmail ?? 'ayushkr2003singh@gmail.com',
        emailSent: Boolean(result.emailSent),
        savedToSupabase: Boolean(result.savedToSupabase),
      })
      setFormData(INITIAL_FORM_DATA)
      setStatus('success')
      setFeedback(
        result.message ??
          'Your enquiry has been captured successfully. We will contact you shortly.',
      )
    } catch {
      setStatus('error')
      setFeedback('Unable to reach the server right now. Please try again in a moment.')
    }
  }

  return (
    <div
      className={`rounded-[2rem] border border-slate-200 bg-white/95 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0f18]/90 dark:shadow-[0_0_40px_rgba(34,211,238,0.08)] md:p-8 ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-6 border-b border-slate-200 pb-5 dark:border-white/10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-300">
            <MessageSquareText className="h-3.5 w-3.5" />
            Enquiry Box
          </div>
          {title && <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>}
          {subtitle && (
            <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-white/50">{subtitle}</p>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {INPUT_FIELDS.map((field) => (
            <label key={field.name} className="block text-sm text-slate-700 dark:text-white/70">
              <span>
                {field.label}
                {field.required ? (
                  <span className="ml-1 text-cyan-600 dark:text-cyan-300">*</span>
                ) : (
                  <span className="ml-1.5 text-xs text-slate-400 dark:text-white/35">(Optional)</span>
                )}
              </span>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleFieldChange}
                placeholder={field.placeholder}
                className={FIELD_CLASS_NAME}
                required={field.required}
              />
            </label>
          ))}
        </div>

        <label className="block text-sm text-slate-700 dark:text-white/70">
          <span>
            Your Enquiry<span className="ml-1 text-cyan-600 dark:text-cyan-300">*</span>
          </span>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleFieldChange}
            placeholder="Tell us about your AI, automation, or technology goals..."
            className={`${FIELD_CLASS_NAME} min-h-[116px] resize-y`}
            required
          />
        </label>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}
        </button>

        {status === 'success' && submittedState && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-200"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-medium">Thank you, {submittedState.data.name.trim()}!</p>
                <p className="mt-0.5 text-emerald-700 dark:text-emerald-200/85">{feedback}</p>
              </div>
            </div>
            {!submittedState.emailSent && (
              <div className="pl-8">
                <a
                  href={buildMailtoHref(submittedState.data, submittedState.toEmail)}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-white px-4 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-300/30 dark:bg-emerald-500/20 dark:text-emerald-100 dark:hover:bg-emerald-500/30"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Also send via Email App to {submittedState.toEmail}
                </a>
              </div>
            )}
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}
      </form>
    </div>
  )
}
