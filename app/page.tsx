'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Bot, BrainCircuit, Check, Cloud, Code2, Database, LucideIcon, Menu, Network, Sparkles, Star, X, Zap } from 'lucide-react'
import DetailModal from '../components/DetailModal'
import EnquiryForm from '../components/EnquiryForm'
import ThemeToggle from '../components/ThemeToggle'
import { BUILDS_DATA, CAPABILITIES_DATA, DetailItem, INITIAL_FEEDBACK } from '../lib/cognivaxData'

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  'generative-ai': BrainCircuit,
  'ai-agents': Bot,
  'intelligent-automation': Zap,
  'digital-engineering': Code2,
  'data-analytics': Database,
  'cloud-devops': Cloud,
}

export default function Home() {
  const [open, setOpen] = useState(false)
  const [selectedDetail, setSelectedDetail] = useState<DetailItem | null>(null)
  const [enquiryTopic, setEnquiryTopic] = useState<{ topic: string; key: number } | null>(null)

  const handleEnquireFromDetail = (topic: string) => {
    setSelectedDetail(null)
    setEnquiryTopic({ topic, key: Date.now() })
    document.getElementById('enquiry-box')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="noise overflow-hidden">
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#05070d]/75">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 via-indigo-400 to-violet-500 text-sm font-black text-slate-950">
              CX
            </span>
            <span>
              Cogniva<span className="text-cyan-600 dark:text-cyan-300">X</span>{' '}
              <span className="text-slate-500 dark:text-white/45">Labs</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-slate-600 dark:text-white/65 md:flex">
            <a href="#capabilities" className="hover:text-slate-950 dark:hover:text-white">Capabilities</a>
            <a href="#builds" className="hover:text-slate-950 dark:hover:text-white">What we build</a>
            <a href="#approach" className="hover:text-slate-950 dark:hover:text-white">Approach</a>
            <Link href="/feedback" className="hover:text-slate-950 dark:hover:text-white">Feedback</Link>
            <a href="#contact" className="hover:text-slate-950 dark:hover:text-white">Contact</a>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/enquiry"
              className="hidden rounded-full border border-slate-300 bg-slate-900/5 px-5 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-slate-900/10 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 md:block"
            >
              Start a conversation <ArrowUpRight className="ml-1 inline h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="rounded-lg border border-slate-200 p-2 dark:border-white/10 md:hidden"
              aria-label="Menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-slate-200 px-6 py-5 dark:border-white/10 md:hidden">
            <div className="flex flex-col gap-5 text-slate-700 dark:text-white/70">
              <a onClick={() => setOpen(false)} href="#capabilities">Capabilities</a>
              <a onClick={() => setOpen(false)} href="#builds">What we build</a>
              <a onClick={() => setOpen(false)} href="#approach">Approach</a>
              <Link onClick={() => setOpen(false)} href="/feedback">Feedback</Link>
              <a onClick={() => setOpen(false)} href="#contact">Contact</a>
              <Link onClick={() => setOpen(false)} href="/enquiry">Enquiry</Link>
            </div>
          </div>
        )}
      </nav>

      <section id="top" className="grid-bg relative flex min-h-screen items-center pt-24">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs tracking-wide text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white/65 dark:shadow-none">
              <Sparkles className="h-4 w-4 text-cyan-600 dark:text-cyan-300" /> AI • TECHNOLOGY • CONSULTING
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-.045em] sm:text-6xl lg:text-7xl">
              Engineering <span className="gradient-text">intelligence</span> for the modern enterprise.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-white/55">
              CognivaX Labs turns emerging technology into production-ready AI systems, intelligent automation and scalable digital solutions.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#capabilities"
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
              >
                Explore capabilities <ArrowUpRight className="ml-1 inline h-4 w-4" />
              </a>
              <a
                href="#enquiry-box"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Send enquiry
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs uppercase tracking-[.18em] text-slate-400 dark:text-white/35">
              <span>AI Engineering</span>
              <span>Automation</span>
              <span>Cloud</span>
              <span>Data</span>
              <span>Security</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-cyan-400/15 via-indigo-500/10 to-violet-500/15 blur-2xl dark:from-cyan-400/10 dark:to-violet-500/10" />
            <div className="relative rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[.035] dark:shadow-glow">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-400 dark:border-white/10 dark:text-white/40">
                <span>COGNIVAX / INTELLIGENCE ENGINE</span>
                <span className="flex items-center gap-2">
                  <i className="h-2 w-2 rounded-full bg-emerald-400" />ONLINE
                </span>
              </div>
              <div className="grid gap-3 py-6 sm:grid-cols-2">
                {[
                  ['01', 'Understand', 'Documents • Data • Context'],
                  ['02', 'Reason', 'Models • Rules • Memory'],
                  ['03', 'Act', 'Tools • APIs • Workflows'],
                  ['04', 'Measure', 'Evaluation • Security • Cost'],
                ].map(([n, t, s]) => (
                  <div
                    key={n}
                    className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-black/20"
                  >
                    <span className="text-xs text-cyan-600 dark:text-cyan-300/70">{n}</span>
                    <h3 className="mt-5 text-lg font-medium">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-white/40">{s}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 dark:border-indigo-300/10 dark:bg-indigo-400/[.06]">
                <div className="mb-3 flex items-center gap-2 text-sm">
                  <Network className="h-4 w-4 text-cyan-600 dark:text-cyan-300" /> Business workflow
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-white/45">
                  <span className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 dark:border-transparent dark:bg-white/5">User</span>
                  <span>→</span>
                  <span className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 dark:border-transparent dark:bg-white/5">AI Agent</span>
                  <span>→</span>
                  <span className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 dark:border-transparent dark:bg-white/5">Tools</span>
                  <span>→</span>
                  <span className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 dark:border-transparent dark:bg-white/5">Outcome</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="mx-auto max-w-7xl px-6 py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">Capabilities</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Technology built around business outcomes.</h2>
          <p className="mt-5 leading-7 text-slate-600 dark:text-white/50">
            From strategy and prototypes to production systems, click any capability to explore full deliverables, use cases, and architecture.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES_DATA.map((capability) => {
            const Icon = CAPABILITY_ICONS[capability.id] ?? Sparkles
            return (
              <article
                key={capability.id}
                onClick={() => setSelectedDetail(capability)}
                className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-md dark:border-white/10 dark:bg-white/[.025] dark:shadow-none dark:hover:border-cyan-300/30 dark:hover:bg-white/[.045]"
              >
                <div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5">
                    <Icon className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />
                  </div>
                  <h3 className="mt-6 text-xl font-medium">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/45">{capability.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {capability.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedDetail(capability)
                  }}
                  className="mt-6 inline-flex items-center gap-1.5 text-left text-xs font-semibold tracking-wider text-cyan-700 group-hover:underline dark:text-cyan-300"
                >
                  EXPLORE DETAILS →
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <section id="builds" className="border-y border-slate-200 bg-slate-100/60 dark:border-white/10 dark:bg-white/[.018]">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">CognivaX Builds</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Proof through engineering.</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500 dark:text-white/45">
              Select any solution blueprint below to inspect its architecture, deliverables, and expected business impact.
            </p>
          </div>
          <div className="mt-12 grid gap-4">
            {BUILDS_DATA.map((build) => (
              <article
                key={build.id}
                onClick={() => setSelectedDetail(build)}
                className="group grid cursor-pointer gap-6 rounded-3xl border border-slate-200 bg-white p-7 transition hover:border-cyan-500/40 dark:border-white/10 dark:bg-[#080b13] dark:hover:border-cyan-300/30 md:grid-cols-[90px_1fr_auto] md:items-center"
              >
                <div className="text-4xl font-semibold text-slate-200 dark:text-white/15">{build.number}</div>
                <div>
                  <h3 className="text-xl font-medium">{build.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-white/45">{build.summary}</p>
                  <p className="mt-4 text-xs uppercase tracking-[.15em] text-cyan-700 dark:text-cyan-300/70">{build.stackLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedDetail(build)
                  }}
                  aria-label={`Inspect ${build.title}`}
                  className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition group-hover:border-cyan-500/40 group-hover:text-cyan-700 dark:border-white/10 dark:text-white/70 dark:group-hover:border-cyan-300/40 dark:group-hover:text-cyan-300 md:self-center"
                >
                  View details <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">Our approach</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">From AI idea to production system.</h2>
            <p className="mt-6 max-w-xl leading-8 text-slate-600 dark:text-white/50">
              We focus on practical implementation: clear business problems, rapid validation, robust engineering and measurable outcomes.
            </p>
          </div>
          <div className="grid gap-3">
            {[
              ['01', 'Discover', 'Map the business problem, data, ROI opportunity, and security boundaries.'],
              ['02', 'Prototype', 'Build a focused proof of concept with real data to validate accuracy and value.'],
              ['03', 'Engineer', 'Harden architecture, guardrails, integrations, reliability, and product UX.'],
              ['04', 'Scale', 'Deploy with CI/CD, monitor metrics and latency, and continuously optimize.'],
            ].map(([n, t, d]) => (
              <div
                key={n}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-transparent"
              >
                <span className="text-sm text-cyan-600 dark:text-cyan-300/60">{n}</span>
                <div>
                  <h3 className="font-medium">{t}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-white/40">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-8 dark:border-white/10 dark:from-indigo-500/10 dark:via-white/[.03] dark:to-cyan-400/10 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">Built for the next wave</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Don&apos;t stop at an AI demo. Build the system around it.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-white/45">
                Security, data, integrations, evaluation and operations matter just as much as the model.
              </p>
            </div>
            <div className="grid gap-2 text-sm text-slate-700 dark:text-white/55">
              <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Production-minded</span>
              <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Enterprise-ready</span>
              <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Outcome-focused</span>
            </div>
          </div>
        </div>
      </section>

      <section id="feedback" className="border-t border-slate-200 bg-slate-100/50 dark:border-white/10 dark:bg-white/[.015]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">Client Feedback</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Trusted on company &amp; project delivery.</h2>
            </div>
            <Link
              href="/feedback"
              className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 md:self-auto"
            >
              View all feedback &amp; share yours <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {INITIAL_FEEDBACK.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#080b13] dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                      {item.subject}
                    </span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            star <= item.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200 dark:text-white/15'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-white/65">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-3 dark:border-white/10">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-slate-500 dark:text-white/45">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[.2em] text-cyan-600 dark:text-cyan-300">Start a conversation</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Have an AI or technology challenge?</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/45">
                Tell us what you&apos;re trying to build. We&apos;ll help turn the idea into a practical roadmap.
              </p>
              <div className="mt-8 grid gap-2.5 text-sm text-slate-700 dark:text-white/55">
                <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Discovery &amp; architecture roadmap</span>
                <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Production-ready AI &amp; automation</span>
                <span><Check className="mr-2 inline h-4 w-4 text-cyan-600 dark:text-cyan-300" />Direct engineering consultation</span>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="mailto:ayushkr2003singh@gmail.com"
                  className="inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
                >
                  ayushkr2003singh@gmail.com <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
                <Link
                  href="/enquiry"
                  className="inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Dedicated enquiry page <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div id="enquiry-box" className="scroll-mt-28">
              <EnquiryForm
                title="Send an Enquiry"
                subtitle="Share your contact details and project goals — we'll get back to you promptly."
                prefillTopic={enquiryTopic}
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-slate-500 dark:text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 CognivaX Labs. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-slate-900 dark:hover:text-white">Back to top ↑</a>
            <Link href="/feedback" className="hover:text-slate-900 dark:hover:text-white">Feedback</Link>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white">Contact</a>
          </div>
        </div>
      </footer>

      <DetailModal
        item={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        onEnquire={handleEnquireFromDetail}
      />
    </main>
  )
}
