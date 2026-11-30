import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import FeedbackBoard from '../../components/FeedbackBoard'
import ThemeToggle from '../../components/ThemeToggle'

export default function FeedbackPage() {
  return (
    <main className="noise min-h-screen bg-slate-50 text-slate-900 dark:bg-[#05070d] dark:text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <ThemeToggle />
        </div>

        <FeedbackBoard />
      </div>
    </main>
  )
}
