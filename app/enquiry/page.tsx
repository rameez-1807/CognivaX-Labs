import Link from 'next/link'
import { ArrowLeft, Mail, MapPin, MessageSquareText, Phone, UserRound } from 'lucide-react'
import EnquiryForm from '../../components/EnquiryForm'

const ENQUIRY_HIGHLIGHTS = [
  { icon: UserRound, label: 'Name', value: 'Your business or project lead' },
  { icon: Phone, label: 'Phone', value: 'Available for consultation' },
  { icon: Mail, label: 'Email', value: 'hello@cognivaxlabs.com' },
  { icon: MapPin, label: 'Location', value: 'Tell us your city or country' },
  { icon: MessageSquareText, label: 'Enquiry', value: 'Goals, timeline, or AI challenge' },
]

export default function EnquiryPage() {
  return (
    <main className="noise min-h-screen bg-[#05070d] text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Enquiry</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Let’s build your next intelligent solution.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/60">
              Share a few details and we’ll reach out to learn more about your goals, timeline,
              and the kind of AI or technology transformation you need.
            </p>

            <div className="mt-8 space-y-4">
              {ENQUIRY_HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <Icon className="mt-1 h-5 w-5 text-cyan-300" />
                  <div>
                    <p className="text-sm text-white/40">{label}</p>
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
