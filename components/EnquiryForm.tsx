'use client'

import { AlertCircle, CheckCircle2, MessageSquareText, Send } from 'lucide-react'
import { FormEvent, useState } from 'react'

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
  'mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/25 transition focus:border-cyan-400 focus:bg-white/[0.07] focus:outline-none'

/**
 * Reusable CognivaX Labs enquiry box used on the main landing page and the dedicated /enquiry route.
 */
export default function EnquiryForm({
  title,
  subtitle,
  className = '',
}: EnquiryFormProps) {
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_FORM_DATA)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [submittedFor, setSubmittedFor] = useState<{ name: string; email: string } | null>(null)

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

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = (await response.json()) as { ok?: boolean; error?: string }

      if (!response.ok || !result.ok) {
        setStatus('error')
        setFeedback(result.error ?? 'Could not submit your enquiry. Please try again.')
        return
      }

      setSubmittedFor({
        name: formData.name.trim(),
        email: formData.email.trim(),
      })
      setFormData(INITIAL_FORM_DATA)
      setStatus('success')
      setFeedback('Your enquiry has been captured successfully. We will contact you shortly.')
    } catch {
      setStatus('error')
      setFeedback('Unable to reach the server right now. Please try again in a moment.')
    }
  }

  return (
    <div
      className={`rounded-[2rem] border border-white/10 bg-[#0a0f18]/90 p-7 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl md:p-8 ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-6 border-b border-white/10 pb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
            <MessageSquareText className="h-3.5 w-3.5" />
            Enquiry Box
          </div>
          {title && <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>}
          {subtitle && <p className="mt-1.5 text-sm leading-6 text-white/50">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {INPUT_FIELDS.map((field) => (
            <label key={field.name} className="block text-sm text-white/70">
              <span>
                {field.label}
                {field.required ? (
                  <span className="ml-1 text-cyan-300">*</span>
                ) : (
                  <span className="ml-1.5 text-xs text-white/35">(Optional)</span>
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

        <label className="block text-sm text-white/70">
          <span>
            Your Enquiry<span className="ml-1 text-cyan-300">*</span>
          </span>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleFieldChange}
            placeholder="Tell us about your AI, automation, or technology goals..."
            className={`${FIELD_CLASS_NAME} resize-y min-h-[116px]`}
            required
          />
        </label>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}
        </button>

        {status === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-medium">
                {submittedFor
                  ? `Thank you, ${submittedFor.name}!`
                  : 'Enquiry sent!'}
              </p>
              <p className="mt-0.5 text-emerald-200/80">
                {submittedFor
                  ? `${feedback} Confirmation will go to ${submittedFor.email}.`
                  : feedback}
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}
      </form>
    </div>
  )
}
