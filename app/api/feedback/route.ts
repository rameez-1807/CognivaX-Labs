import { promises as fs } from 'node:fs'
import path from 'node:path'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { FeedbackItem, INITIAL_FEEDBACK } from '@/lib/cognivaxData'
import { createClient } from '@/utils/supabase/server'

export const runtime = 'nodejs'

const DATA_FILE = path.join(process.cwd(), 'data', 'feedback.json')
let memoryAdditions: FeedbackItem[] = []

interface SupabaseFeedbackRow {
  id: string
  name: string
  role: string
  category: 'Company' | 'Project'
  subject: string
  rating: number
  comment: string
  created_at: string
}

function sanitize(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim(),
  )
}

function mapSupabaseRow(row: SupabaseFeedbackRow): FeedbackItem {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    category: row.category,
    subject: row.subject,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at.slice(0, 10),
  }
}

async function readStoredAdditions(): Promise<FeedbackItem[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) {
      return parsed as FeedbackItem[]
    }
  } catch {
    // Return in-memory additions if the local file does not exist yet or cannot be read.
  }
  return memoryAdditions
}

async function saveStoredAdditions(items: FeedbackItem[]): Promise<void> {
  memoryAdditions = items
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
    await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8')
  } catch {
    // Graceful fallback to in-memory storage on read-only filesystems.
  }
}

/**
 * Returns feedback from Supabase (`feedback` table), falling back to local storage + seed data.
 */
export async function GET() {
  if (isSupabaseConfigured()) {
    try {
      const cookieStore = await cookies()
      const supabase = createClient(cookieStore)
      const { data, error } = await supabase
        .from('feedback')
        .select('id, name, role, category, subject, rating, comment, created_at')
        .order('created_at', { ascending: false })

      if (!error && Array.isArray(data) && data.length > 0) {
        return NextResponse.json({
          ok: true,
          source: 'supabase',
          items: (data as SupabaseFeedbackRow[]).map(mapSupabaseRow),
        })
      }
    } catch {
      // Fall back to local/seeded items if Supabase table is not created yet.
    }
  }

  const additions = await readStoredAdditions()
  const items = [...additions, ...INITIAL_FEEDBACK]
  return NextResponse.json({ ok: true, source: 'local', items })
}

/**
 * Validates and persists a new piece of company or project feedback to Supabase (or local fallback).
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid feedback payload.' }, { status: 400 })
  }

  const name = sanitize(body.name, 100)
  const role = sanitize(body.role, 120) || 'Client / Visitor'
  const subject = sanitize(body.subject, 120) || 'CognivaX Labs (Company)'
  const comment = sanitize(body.comment, 1500)
  const ratingValue = Number(body.rating)
  const rating =
    Number.isInteger(ratingValue) && ratingValue >= 1 && ratingValue <= 5 ? ratingValue : 0

  if (!name) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 })
  }
  if (!rating) {
    return NextResponse.json(
      { ok: false, error: 'Please select a star rating from 1 to 5.' },
      { status: 400 },
    )
  }
  if (!comment || comment.length < 8) {
    return NextResponse.json(
      { ok: false, error: 'Please write at least a short sentence of feedback.' },
      { status: 400 },
    )
  }

  const category: FeedbackItem['category'] = subject.toLowerCase().includes('company')
    ? 'Company'
    : 'Project'

  if (isSupabaseConfigured()) {
    try {
      const cookieStore = await cookies()
      const supabase = createClient(cookieStore)
      const { data, error } = await supabase
        .from('feedback')
        .insert({ name, role, category, subject, rating, comment })
        .select('id, name, role, category, subject, rating, comment, created_at')
        .single()

      if (!error && data) {
        return NextResponse.json(
          { ok: true, source: 'supabase', item: mapSupabaseRow(data as SupabaseFeedbackRow) },
          { status: 201 },
        )
      }
      if (error) {
        console.warn('[CognivaX Feedback] Supabase insert fallback:', error.message)
      }
    } catch (error) {
      console.warn('[CognivaX Feedback] Supabase error:', error)
    }
  }

  const newItem: FeedbackItem = {
    id: `fb-${Date.now()}`,
    name,
    role,
    category,
    subject,
    rating,
    comment,
    createdAt: new Date().toISOString().slice(0, 10),
  }

  const existing = await readStoredAdditions()
  await saveStoredAdditions([newItem, ...existing])

  return NextResponse.json({ ok: true, source: 'local', item: newItem }, { status: 201 })
}
