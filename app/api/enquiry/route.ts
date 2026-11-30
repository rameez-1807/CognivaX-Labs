import { NextResponse } from 'next/server'

interface EnquiryPayload {
  name?: unknown
  phone?: unknown
  email?: unknown
  location?: unknown
  message?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeField(value: unknown, maxLength = 300): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

/**
 * Accepts website enquiry submissions, validates core fields, and returns a confirmation payload.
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

  const receivedAt = new Date().toISOString()
  console.info('[CognivaX Enquiry]', { ...enquiry, receivedAt })

  return NextResponse.json(
    {
      ok: true,
      receivedAt,
      message: 'Your enquiry has been received successfully.',
    },
    { status: 201 },
  )
}
