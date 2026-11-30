import Link from 'next/link'
import { ArrowLeft, Mail, MapPin, MessageSquareText, Phone, UserRound } from 'lucide-react'
import EnquiryForm from '../../components/EnquiryForm'
import ThemeToggle from '../../components/ThemeToggle'

const ENQUIRY_HIGHLIGHTS = [
  { icon: UserRound, label: 'Name', value: 'Your business or project lead' },
  { icon: Phone, label: 'Phone', value: 'Available for consultation' },
  { icon: Mail, label: 'Email', value: 'ayushkr2003singh@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'Tell us your city or country' },
  { icon: MessageSquareText, label: 'Enquiry', value: 'Goals, timeline, or AI challenge' },
]

export default function EnquiryPage() {
  return (
    <main className="noise min-h-screen bg-slate-50 text-slate-900 dark:bg-[#05070d] dark:text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <ThemeToggle />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Enquiry</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Let’s build your next intelligent solution.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 dark:text-white/60">
              Share a few details and we’ll reach out to learn more about your goals, timeline,
              and the kind of AI or technology transformation you need.
            </p>

            <div className="mt-8 space-y-4">
              {ENQUIRY_HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black/20"
                >
                  <Icon className="mt-1 h-5 w-5 text-cyan-600 dark:text-cyan-300" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-white/40">{label}</p>
                    <p className="text-base font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <EnquiryForm
              title="Send an Enquiry"
              subtitle="Fill out the enquiry box and our team will follow up shortly."
            />
          </section>
        </div>
      </div>
    </main>
  )
}
