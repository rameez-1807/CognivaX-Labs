import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { getSupabaseEnv } from '@/lib/supabaseEnv'

export const runtime = 'nodejs'

interface EnquiryPayload {
  name?: unknown
  phone?: unknown
  email?: unknown
  location?: unknown
  message?: unknown
}

const DEFAULT_RECIPIENT = 'ayushkr2003singh@gmail.com'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeField(value: unknown, maxLength = 300): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendViaResend(params: {
  apiKey: string
  toEmail: string
  replyTo: string
  subject: string
  text: string
  html: string
}): Promise<boolean> {
  const from = process.env.RESEND_FROM_EMAIL?.trim() || 'CognivaX Labs <onboarding@resend.dev>'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${params.apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [params.toEmail],
      reply_to: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  })
  return response.ok
}

/**
 * Validates website enquiry submissions, saves them to Supabase (`public.enquiries`),
 * and emails them directly to ayushkr2003singh@gmail.com via Gmail SMTP or Resend.
 */
export async function POST(request: Request) {
  let body: EnquiryPayload
  try {
    body = (await request.json()) as EnquiryPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    )
  }

  const enquiry = {
    name: sanitizeField(body.name, 120),
    phone: sanitizeField(body.phone, 40),
    email: sanitizeField(body.email, 160),
    location: sanitizeField(body.location, 120),
    message: sanitizeField(body.message, 3000),
  }

  if (!enquiry.name) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your full name.' },
      { status: 400 },
    )
  }

  if (!EMAIL_PATTERN.test(enquiry.email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 },
    )
  }

  if (!enquiry.message) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your enquiry message.' },
      { status: 400 },
    )
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || DEFAULT_RECIPIENT
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com'
  const parsedPort = Number(process.env.SMTP_PORT || '465')
  const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : smtpPort === 465
  const smtpUser = process.env.SMTP_USER?.trim() || ''
  // Google displays App Passwords in 4-char groups with spaces; strip whitespace safely.
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '')
  const resendKey = process.env.RESEND_API_KEY?.trim() || ''
  const receivedAt = new Date().toISOString()

  const subject = `New CognivaX Labs Enquiry from ${enquiry.name}`
  const textBody = [
    'New CognivaX Labs Website Enquiry',
    '',
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'Not provided'}`,
    `Location: ${enquiry.location || 'Not provided'}`,
    `Received At: ${receivedAt}`,
    '',
    'Enquiry Message:',
    enquiry.message,
  ].join('\n')

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;background:#05070d;color:#eef2ff;padding:24px;border-radius:12px;">
      <h2 style="margin:0 0 16px;color:#67e8f9;">New CognivaX Labs Website Enquiry</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;">
        <tr><td style="padding:6px 0;color:#94a3b8;width:110px;">Name</td><td style="padding:6px 0;">${escapeHtml(enquiry.name)}</td></tr>
        <tr><td style="padding:6px 0;color:#94a3b8;">Email</td><td style="padding:6px 0;">${escapeHtml(enquiry.email)}</td></tr>
        <tr><td style="padding:6px 0;color:#94a3b8;">Phone</td><td style="padding:6px 0;">${escapeHtml(enquiry.phone || 'Not provided')}</td></tr>
        <tr><td style="padding:6px 0;color:#94a3b8;">Location</td><td style="padding:6px 0;">${escapeHtml(enquiry.location || 'Not provided')}</td></tr>
        <tr><td style="padding:6px 0;color:#94a3b8;">Received</td><td style="padding:6px 0;">${escapeHtml(receivedAt)}</td></tr>
      </table>
      <div style="margin-top:20px;padding:16px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;">
        <p style="margin:0 0 8px;color:#94a3b8;font-size:13px;">Enquiry Message</p>
        <p style="margin:0;white-space:pre-wrap;line-height:1.6;">${escapeHtml(enquiry.message)}</p>
      </div>
    </div>
  `

  let emailSent = false
  let emailError: string | null = null

  if (smtpUser && smtpPass) {
    const sendWithPort = async (port: number, secure: boolean) => {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: { user: smtpUser, pass: smtpPass },
      })
      await transporter.sendMail({
        from: `"CognivaX Labs Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: enquiry.email,
        subject,
        text: textBody,
        html: htmlBody,
      })
    }

    try {
      await sendWithPort(smtpPort, smtpSecure)
      emailSent = true
    } catch (firstError) {
      const firstErr = firstError as { code?: string; responseCode?: number }
      const isAuthFailure = firstErr.responseCode === 535 || firstErr.code === 'EAUTH'

      if (!isAuthFailure && smtpHost === 'smtp.gmail.com' && smtpPort === 465) {
        try {
          await sendWithPort(587, false)
          emailSent = true
        } catch (secondError) {
          const err = secondError as { code?: string; responseCode?: number }
          console.error('[CognivaX Enquiry] SMTP send failed (465 & 587):', secondError)
          const detail = err.responseCode
            ? `SMTP ${err.responseCode}`
            : err.code || 'Auth/Connection error'
          emailError = `Email failed (${detail}): verify SMTP_USER (${smtpUser}) and 16-char Google App Password in SMTP_PASS.`
        }
      } else {
        console.error('[CognivaX Enquiry] SMTP send failed:', firstError)
        const detail = firstErr.responseCode
          ? `SMTP ${firstErr.responseCode}`
          : firstErr.code || 'Auth/Connection error'
        emailError = `Email failed (${detail}): verify SMTP_USER (${smtpUser}) and 16-char Google App Password in SMTP_PASS.`
      }
    }
  } else if (resendKey) {
    try {
      emailSent = await sendViaResend({
        apiKey: resendKey,
        toEmail,
        replyTo: enquiry.email,
        subject,
        text: textBody,
        html: htmlBody,
      })
      if (!emailSent) {
        emailError = `Resend email delivery to ${toEmail} failed.`
      }
    } catch (error) {
      console.error('[CognivaX Enquiry] Resend send failed:', error)
      emailError = `Resend email delivery to ${toEmail} failed.`
    }
  } else {
    emailError = 'SMTP_PASS or RESEND_API_KEY is missing.'
  }

  let savedToSupabase = false
  let supabaseError: string | null = null
  const supabaseEnv = getSupabaseEnv()

  if (!supabaseEnv) {
    supabaseError = 'Supabase URL/key env vars are missing.'
  } else {
    try {
      const supabase = createSupabaseClient(supabaseEnv.url, supabaseEnv.key)
      const { error } = await supabase.from('enquiries').insert({
        name: enquiry.name,
        phone: enquiry.phone,
        email: enquiry.email,
        location: enquiry.location,
        message: enquiry.message,
        email_sent: emailSent,
      })
      if (!error) {
        savedToSupabase = true
      } else {
        supabaseError = error.message
        console.warn('[CognivaX Enquiry] Supabase insert failed:', error.message)
      }
    } catch (error) {
      supabaseError = error instanceof Error ? error.message : 'Supabase connection error.'
      console.warn('[CognivaX Enquiry] Supabase error:', error)
    }
  }

  if (!emailSent && !savedToSupabase) {
    return NextResponse.json(
      {
        ok: false,
        error: [emailError, supabaseError ? `Database: ${supabaseError}` : null]
          .filter(Boolean)
          .join(' | '),
      },
      { status: 503 },
    )
  }

  if (emailError) {
    console.warn('[CognivaX Enquiry] Email warning:', emailError)
  }

  return NextResponse.json(
    {
      ok: true,
      receivedAt,
      toEmail,
      savedToSupabase,
      emailSent,
      message:
        emailSent && savedToSupabase
          ? `Your enquiry has been saved and emailed directly to ${toEmail}.`
          : emailSent
            ? `Your enquiry has been emailed directly to ${toEmail}.`
            : `Your enquiry has been saved. Our team will review it shortly.`,
    },
    { status: 201 },
  )
}
