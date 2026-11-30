'use client'

import { ArrowRight, CheckCircle2, Layers, Sparkles, Target, X } from 'lucide-react'
import { useEffect } from 'react'
import { DetailItem } from '../lib/cognivaxData'

interface DetailModalProps {
  item: DetailItem | null
  onClose: () => void
  onEnquire: (topic: string) => void
}

/**
 * Accessible detail modal displaying comprehensive deliverables, use cases, stack, and outcomes
 * for any CognivaX Labs capability or build.
 */
export default function DetailModal({ item, onClose, onEnquire }: DetailModalProps) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md dark:bg-black/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#0a0f18] dark:shadow-[0_0_60px_rgba(34,211,238,0.16)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              {'number' in item ? `${item.category} ${item.number}` : item.category}
            </span>
            <h3
              id="detail-modal-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-white/60">
              {item.overview}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              <Layers className="h-4 w-4" />
              What We Deliver
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700 dark:text-white/75">
              {item.deliverables.map((entry) => (
                <li key={entry} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                <Target className="h-4 w-4" />
                Common Use Cases
              </h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700 dark:text-white/75">
                {item.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-300" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                Expected Outcomes
              </h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700 dark:text-white/75">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-white/40">
            Architecture &amp; Stack
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white/75"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:text-white/75 dark:hover:bg-white/10"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onEnquire(item.title)}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
          >
            Enquire about {item.title}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
