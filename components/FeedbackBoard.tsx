'use client'

import { AlertCircle, Building2, CheckCircle2, FolderKanban, MessageSquarePlus, Send, Star } from 'lucide-react'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { FEEDBACK_TARGETS, FeedbackItem, INITIAL_FEEDBACK } from '../lib/cognivaxData'

type FilterTab = 'All' | 'Company' | 'Project'

const FIELD_CLASS_NAME =
  'mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/25 dark:focus:border-cyan-400 dark:focus:bg-white/[0.07]'

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * Interactive client board displaying company & project reviews alongside a live feedback submission box.
 */
export default function FeedbackBoard() {
  const [items, setItems] = useState<FeedbackItem[]>(INITIAL_FEEDBACK)
  const [filter, setFilter] = useState<FilterTab>('All')

  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [subject, setSubject] = useState<string>(FEEDBACK_TARGETS[0])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedbackMsg, setFeedbackMsg] = useState('')

  useEffect(() => {
    let active = true
    fetch('/api/feedback')
      .then((res) => res.json())
      .then((data: { ok?: boolean; items?: FeedbackItem[] }) => {
        if (active && data.ok && Array.isArray(data.items)) {
          setItems(data.items)
        }
      })
      .catch(() => {
        // Keep initial seeded feedback if fetch fails.
      })
    return () => {
      active = false
    }
  }, [])

  const filteredItems = useMemo(() => {
    if (filter === 'All') return items
    return items.filter((item) => item.category === filter)
  }, [items, filter])

  const averageRating = useMemo(() => {
    if (items.length === 0) return '5.0'
    const sum = items.reduce((acc, item) => acc + item.rating, 0)
    return (sum / items.length).toFixed(1)
  }, [items])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedbackMsg('')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role, subject, rating, comment }),
      })

      const data = (await response.json()) as {
        ok?: boolean
        item?: FeedbackItem
        error?: string
      }

      if (!response.ok || !data.ok || !data.item) {
        setStatus('error')
        setFeedbackMsg(data.error ?? 'Could not save your feedback. Please try again.')
        return
      }

      setItems((prev) => [data.item!, ...prev])
      setName('')
      setRole('')
      setSubject(FEEDBACK_TARGETS[0])
      setRating(5)
      setComment('')
      setStatus('success')
      setFeedbackMsg('Thank you! Your feedback has been published below.')
    } catch {
      setStatus('error')
      setFeedbackMsg('Unable to reach the server right now. Please try again in a moment.')
    }
  }

  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none md:p-9">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">
            Client &amp; Project Feedback
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            What people say about CognivaX Labs.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-white/60">
            Honest feedback from teams, founders, and stakeholders who partnered with us on AI
            systems, automation workflows, and digital engineering builds.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black/20">
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/40">
                Average Rating
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-3xl font-semibold">{averageRating}</span>
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black/20">
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/40">
                Total Reviews
              </p>
              <p className="mt-2 text-3xl font-semibold">{items.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black/20">
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/40">
                Project Focus
              </p>
              <p className="mt-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                AI • Agents • Cloud
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {(['All', 'Company', 'Project'] as const).map((tab) => {
              const active = filter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10'
                  }`}
                >
                  {tab === 'All' ? `All (${items.length})` : `${tab} Feedback`}
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0f18]/90 dark:shadow-[0_0_40px_rgba(34,211,238,0.08)] md:p-8">
          <div className="mb-5 border-b border-slate-200 pb-4 dark:border-white/10">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-300">
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Share Feedback
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight">Rate our company or a project</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-slate-700 dark:text-white/70">
                Your Name<span className="ml-1 text-cyan-600 dark:text-cyan-300">*</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className={FIELD_CLASS_NAME}
                  required
                />
              </label>

              <label className="block text-sm text-slate-700 dark:text-white/70">
                Role / Company
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. CTO, Acme Corp"
                  className={FIELD_CLASS_NAME}
                />
              </label>
            </div>

            <label className="block text-sm text-slate-700 dark:text-white/70">
              Feedback About
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={FIELD_CLASS_NAME}
              >
                {FEEDBACK_TARGETS.map((target) => (
                  <option key={target} value={target} className="bg-white text-slate-900 dark:bg-[#0a0f18] dark:text-white">
                    {target}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="block text-sm text-slate-700 dark:text-white/70">
                Rating<span className="ml-1 text-cyan-600 dark:text-cyan-300">*</span>
              </span>
              <div className="mt-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    className="rounded-lg p-1.5 transition hover:scale-110"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        value <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-white/20'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-medium text-slate-500 dark:text-white/50">
                  {rating} / 5
                </span>
              </div>
            </div>

            <label className="block text-sm text-slate-700 dark:text-white/70">
              Your Feedback<span className="ml-1 text-cyan-600 dark:text-cyan-300">*</span>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience working with CognivaX Labs or using one of our builds..."
                className={`${FIELD_CLASS_NAME} min-h-[96px] resize-y`}
                required
              />
            </label>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
            >
              <Send className="h-4 w-4" />
              {status === 'submitting' ? 'Publishing...' : 'Submit Feedback'}
            </button>

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                  {item.category === 'Company' ? (
                    <Building2 className="h-3.5 w-3.5" />
                  ) : (
                    <FolderKanban className="h-3.5 w-3.5" />
                  )}
                  {item.subject}
                </span>
                <span className="text-xs text-slate-400 dark:text-white/35">{item.createdAt}</span>
              </div>

              <div className="mt-4 flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= item.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200 dark:text-white/15'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-white/75">
                &ldquo;{item.comment}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-xs font-bold text-slate-950">
                {getInitials(item.name)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{item.name}</p>
                <p className="truncate text-xs text-slate-500 dark:text-white/45">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
