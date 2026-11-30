'use client'

import { Bot, MessageCircleQuestion, RotateCcw, Send, Sparkles, X } from 'lucide-react'
import { FormEvent, useEffect, useRef, useState } from 'react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm the CognivaX Labs assistant. Ask me anything about our AI solutions, engineering process, or how to start a project.",
}

const QUICK_PROMPTS = [
  'What services do you offer?',
  'What is your build process?',
  'Show featured AI builds',
  'How can I send an enquiry?',
]

/**
 * Floating "Ask Me Anything" chatbot widget available across all pages in both light and dark modes.
 */
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const listEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isSending])

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim()
    if (!text || isSending) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    }

    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setInput('')
    setIsSending(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory.map(({ role, content }) => ({ role, content })),
        }),
      })

      const data = (await response.json()) as { ok?: boolean; reply?: string; error?: string }
      const replyText =
        response.ok && data.ok && data.reply
          ? data.reply
          : data.error ?? 'Sorry, I could not process that right now. Please try again.'

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: replyText,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: 'Connection issue — please try again in a moment.',
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(input)
  }

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE])
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          aria-label="Ask Me Anything Chatbot"
          className="flex h-[500px] max-h-[75vh] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0a0f18]/95 dark:shadow-[0_0_50px_rgba(34,211,238,0.14)] sm:w-[390px]"
        >
          <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-500 text-slate-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Ask Me Anything
                </h2>
                <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-white/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  CognivaX AI Assistant
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-slate-950 text-white dark:bg-cyan-400 dark:text-slate-950'
                      : 'rounded-bl-sm border border-slate-200 bg-slate-100 text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/90'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isSending && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 transition hover:border-cyan-500/40 hover:bg-cyan-50 dark:border-white/10 dark:bg-white/5 dark:text-white/75 dark:hover:border-cyan-400/40 dark:hover:bg-white/10"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-600 dark:text-cyan-300" />
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isSending && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-slate-100 px-4 py-2.5 text-xs text-slate-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/50">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-white/10"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              aria-label="Ask me anything"
              className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35 dark:focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-950 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Ask Me Anything chat' : 'Open Ask Me Anything chat'}
        className="inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-800 dark:border-cyan-300/30 dark:bg-[#0d1424] dark:text-white dark:shadow-[0_0_30px_rgba(34,211,238,0.22)] dark:hover:border-cyan-300/60"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 text-cyan-300" />
            <span>Close Chat</span>
          </>
        ) : (
          <>
            <MessageCircleQuestion className="h-4 w-4 text-cyan-300" />
            <span>Ask me anything</span>
          </>
        )}
      </button>
    </div>
  )
}
