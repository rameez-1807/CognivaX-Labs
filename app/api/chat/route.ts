import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export const runtime = 'nodejs'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const CONTACT_EMAIL = 'ayushkr2003singh@gmail.com'

const SYSTEM_PROMPT = `You are the helpful "Ask Me Anything" assistant on the CognivaX Labs website.
Keep answers concise, clear, accurate, and friendly.

Company context:
- Name: CognivaX Labs (AI • Technology • Consulting)
- Mission: Engineering intelligence for the modern enterprise — turning emerging technology into production-ready AI systems, intelligent automation, and scalable digital solutions.
- Core Capabilities:
  1. Generative AI (LLM applications, enterprise knowledge assistants, RAG systems, AI copilots)
  2. AI Agents (agentic workflows that reason, retrieve context, and execute business actions)
  3. Intelligent Automation (AI-powered workflows reducing repetitive work and accelerating operations)
  4. Digital Engineering (modern web platforms, APIs, applications, product engineering)
  5. Data & Analytics (data platforms, analytics, decision intelligence at scale)
  6. Cloud & DevOps (cloud-native architecture, deployment automation, reliability, scale)
- Featured Builds:
  - Enterprise AI Knowledge Assistant (RAG • LLM • Vector Search)
  - Intelligent Document Processing (AI • OCR • Workflow Automation)
  - AI Customer Operations Agent (Agents • APIs • Guardrails)
- Delivery Approach: 01 Discover -> 02 Prototype -> 03 Engineer -> 04 Scale
- Feedback & Reviews: Visitors can read client/project reviews and post feedback at /feedback.
- Contact & Enquiries: Users can submit the Enquiry Box directly on the website (#enquiry-box), visit /enquiry, or email ${CONTACT_EMAIL}.`

const KNOWLEDGE_RULES: ReadonlyArray<{ keywords: RegExp; reply: string }> = [
  {
    keywords: /\b(hi|hello|hey|hii|hola|namaste|good morning|good afternoon|good evening)\b/i,
    reply:
      "Hi! Welcome to CognivaX Labs. Ask me anything about our AI capabilities, agentic workflows, delivery process, or how to start a project with us.",
  },
  {
    keywords: /\b(service|services|capabilit|offer|what do you do|ai|rag|llm|agent|automation|cloud|data|engineering)\b/i,
    reply:
      'CognivaX Labs specializes in 6 core areas:\n• Generative AI (LLMs, RAG, enterprise copilots)\n• AI Agents (reasoning & tool-using workflows)\n• Intelligent Automation (document & workflow automation)\n• Digital Engineering (web platforms & APIs)\n• Data & Analytics\n• Cloud & DevOps\n\nWhich of these matches what you are looking to build?',
  },
  {
    keywords: /\b(build|portfolio|project|example|case|prototype|document|knowledge|customer)\b/i,
    reply:
      'Our featured engineering builds include:\n1. Enterprise AI Knowledge Assistant (RAG + Vector Search across company docs)\n2. Intelligent Document Processing (AI + OCR for invoices, contracts, and forms)\n3. AI Customer Operations Agent (conversational AI wired to business rules & guardrails)\n\nIf you have a similar use case, drop your details in the Enquiry Box on the page!',
  },
  {
    keywords: /\b(approach|process|how do you work|step|methodology|timeline|discover|scale)\b/i,
    reply:
      'We follow a 4-stage delivery model:\n01 Discover — map the business problem, data, and ROI\n02 Prototype — build a focused proof of concept to validate value\n03 Engineer — harden architecture, security, UX, and guardrails\n04 Scale — deploy, monitor, and continuously optimize',
  },
  {
    keywords: /\b(feedback|review|reviews|testimonial|testimonials|rating|client)\b/i,
    reply:
      'You can read client and partner reviews about CognivaX Labs and our AI projects — and submit your own rating — on the Feedback page (/feedback).',
  },
  {
    keywords: /\b(price|pricing|cost|budget|quote|hire|consult|enquiry|contact|email|reach|call|talk)\b/i,
    reply: `Every project is scoped around your goals and complexity. You can reach us directly at ${CONTACT_EMAIL} or fill out the Enquiry Box right on the website (#enquiry-box or /enquiry) with your requirements, and our team will follow up with a practical roadmap.`,
  },
]

function sanitizeMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return []
  return input
    .filter(
      (item): item is ChatMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        (item as ChatMessage).role !== undefined &&
        ((item as ChatMessage).role === 'user' || (item as ChatMessage).role === 'assistant') &&
        typeof (item as ChatMessage).content === 'string',
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, 1000),
    }))
    .filter((item) => item.content.length > 0)
    .slice(-10)
}

function buildFallbackReply(prompt: string): string {
  const matched = KNOWLEDGE_RULES.find((rule) => rule.keywords.test(prompt))
  if (matched) return matched.reply

  return `Great question! At CognivaX Labs, we help organizations design and ship production-ready AI systems, automation workflows, and modern software platforms.\n\nIf you'd like specific guidance for your use case, share a quick note in the Enquiry Box (#enquiry-box) or email ${CONTACT_EMAIL} and our engineering team will help map out next steps.`
}

async function tryGeminiReply(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) return null

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: messages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
      }),
    },
  )

  if (!response.ok) return null
  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
  }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
  return text || null
}

async function tryOpenAIReply(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim()
  if (!apiKey) return null

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.5,
    }),
  })

  if (!response.ok) return null
  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }
  const text = data.choices?.[0]?.message?.content?.trim()
  return text || null
}

async function logChatToSupabase(
  sessionId: string,
  userMessage: string,
  assistantReply: string,
  mode: string,
): Promise<void> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()
  ) {
    return
  }

  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    await supabase.from('chat_messages').insert({
      session_id: sessionId,
      user_message: userMessage,
      assistant_reply: assistantReply,
      mode,
    })
  } catch {
    // Do not fail chat responses if logging table is not created yet.
  }
}

/**
 * Handles "Ask Me Anything" website chatbot messages and logs interactions to Supabase.
 */
export async function POST(request: Request) {
  let body: { messages?: unknown; sessionId?: unknown }
  try {
    body = (await request.json()) as { messages?: unknown; sessionId?: unknown }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid chat payload.' }, { status: 400 })
  }

  const messages = sanitizeMessages(body.messages)
  const latestUserMessage = [...messages].reverse().find((m) => m.role === 'user')
  const sessionId =
    typeof body.sessionId === 'string' && body.sessionId.trim()
      ? body.sessionId.trim().slice(0, 80)
      : 'web-session'

  if (!latestUserMessage) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a question to continue.' },
      { status: 400 },
    )
  }

  let reply: string | null = null
  let mode = 'assistant'

  try {
    const geminiReply = await tryGeminiReply(messages)
    if (geminiReply) {
      reply = geminiReply
      mode = 'gemini'
    } else {
      const openAIReply = await tryOpenAIReply(messages)
      if (openAIReply) {
        reply = openAIReply
        mode = 'openai'
      }
    }
  } catch (error) {
    console.warn('[CognivaX Chat] Falling back to built-in assistant:', error)
  }

  if (!reply) {
    reply = buildFallbackReply(latestUserMessage.content)
  }

  await logChatToSupabase(sessionId, latestUserMessage.content, reply, mode)

  return NextResponse.json({ ok: true, reply, mode })
}
