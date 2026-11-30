-- CognivaX Labs Database Schema for Supabase (PostgreSQL 17)

-- 1. Capabilities catalog
CREATE TABLE IF NOT EXISTS public.capabilities (
  id text PRIMARY KEY,
  title text NOT NULL,
  summary text NOT NULL,
  overview text NOT NULL,
  highlights jsonb NOT NULL DEFAULT '[]'::jsonb,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  use_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
  stack jsonb NOT NULL DEFAULT '[]'::jsonb,
  outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Featured Builds / Case Prototypes
CREATE TABLE IF NOT EXISTS public.builds (
  id text PRIMARY KEY,
  number text NOT NULL,
  title text NOT NULL,
  summary text NOT NULL,
  overview text NOT NULL,
  stack_label text NOT NULL,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  use_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
  stack jsonb NOT NULL DEFAULT '[]'::jsonb,
  outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Website Enquiries
CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text DEFAULT '',
  email text NOT NULL,
  location text DEFAULT '',
  message text NOT NULL,
  email_sent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Client & Project Feedback
CREATE TABLE IF NOT EXISTS public.feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT 'Client / Visitor',
  category text NOT NULL CHECK (category IN ('Company', 'Project')),
  subject text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Ask Me Anything Chatbot Logs
CREATE TABLE IF NOT EXISTS public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  user_message text NOT NULL,
  assistant_reply text NOT NULL,
  mode text NOT NULL DEFAULT 'assistant',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes for common query & sort paths
CREATE INDEX IF NOT EXISTS idx_capabilities_sort_order ON public.capabilities (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_builds_sort_order ON public.builds (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON public.feedback (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_category_created_at ON public.feedback (category, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_created_at ON public.chat_messages (session_id, created_at DESC);

-- Explicit Data API grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.capabilities, public.builds TO anon, authenticated;
GRANT INSERT ON public.enquiries, public.chat_messages TO anon, authenticated;
GRANT SELECT, INSERT ON public.feedback TO anon, authenticated;

-- Row Level Security
ALTER TABLE public.capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Policies
DROP POLICY IF EXISTS "Public read capabilities" ON public.capabilities;
CREATE POLICY "Public read capabilities"
  ON public.capabilities FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read builds" ON public.builds;
CREATE POLICY "Public read builds"
  ON public.builds FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert enquiries" ON public.enquiries;
CREATE POLICY "Public insert enquiries"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(name)) > 0
    AND char_length(trim(email)) > 3
    AND char_length(trim(message)) > 0
  );

DROP POLICY IF EXISTS "Public read feedback" ON public.feedback;
CREATE POLICY "Public read feedback"
  ON public.feedback FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert feedback" ON public.feedback;
CREATE POLICY "Public insert feedback"
  ON public.feedback FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    rating BETWEEN 1 AND 5
    AND char_length(trim(name)) > 0
    AND char_length(trim(comment)) >= 8
  );

DROP POLICY IF EXISTS "Public insert chat messages" ON public.chat_messages;
CREATE POLICY "Public insert chat messages"
  ON public.chat_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (char_length(trim(user_message)) > 0);

-- Seed Capabilities
INSERT INTO public.capabilities (id, title, summary, overview, highlights, deliverables, use_cases, stack, outcomes, sort_order)
VALUES
  (
    'generative-ai',
    'Generative AI',
    'LLM applications, enterprise knowledge assistants, RAG systems and AI copilots.',
    'We architect production-grade Generative AI systems grounded in your proprietary enterprise data — combining hybrid retrieval, citation verification, role-based access control, and automated quality evaluations.',
    '["Custom RAG Pipelines","Enterprise Copilots","Guardrails & Evals"]'::jsonb,
    '["Hybrid semantic + keyword Retrieval-Augmented Generation (RAG) architecture","Internal knowledge assistants with inline document citations and access permissions","Prompt orchestration, model routing, and automated LLM evaluation harnesses","PII redaction, hallucination guardrails, latency caching, and cost controls"]'::jsonb,
    '["Company policy, SOP, and legal contract Q&A assistants","Sales engineering & customer support response copilots","Automated research synthesis and executive report drafting"]'::jsonb,
    '["OpenAI / Gemini / Claude","Vector Databases","Hybrid RAG","Guardrails","Eval Suites"]'::jsonb,
    '["60–80% faster internal knowledge discovery","Grounded answers backed by verifiable source links","Zero model training on your private company data"]'::jsonb,
    1
  ),
  (
    'ai-agents',
    'AI Agents',
    'Agentic workflows that reason, retrieve context and execute business actions.',
    'We build autonomous and human-in-the-loop AI agents that break down goals, query internal APIs, CRMs, or databases, validate business rules, and execute multi-step workflows with full auditability.',
    '["Tool-Calling Agents","Human-in-the-Loop","Multi-Agent Orchestration"]'::jsonb,
    '["State-machine and multi-agent workflow orchestration with deterministic fallbacks","Schema-validated tool connectors for CRMs, ERPs, ticketing, and internal APIs","Approval checkpoints (human-in-the-loop) before sensitive external actions","End-to-end execution traces, confidence scoring, and audit logging"]'::jsonb,
    '["Autonomous customer operations triage and account resolution","Employee onboarding, IT service desk, and procurement assistants","Continuous market research and competitive intelligence agents"]'::jsonb,
    '["Agent Orchestration","Function Calling","Memory & State","REST / GraphQL Tools","Tracing"]'::jsonb,
    '["24/7 autonomous handling of routine multi-step tasks","Reduced manual handoffs across operations teams","Full visibility into every tool call and decision"]'::jsonb,
    2
  ),
  (
    'intelligent-automation',
    'Intelligent Automation',
    'AI-powered workflows that reduce repetitive work and accelerate operations.',
    'We eliminate manual bottlenecks by combining multimodal AI extraction, smart classification, and event-driven integrations so documents, emails, and approvals flow cleanly across your existing stack.',
    '["Document OCR & Extraction","Smart Routing","ERP / CRM Sync"]'::jsonb,
    '["Intelligent Document Processing (IDP) for invoices, contracts, and scanned PDFs","Automated email, ticket, and lead classification with structured JSON output","Event-driven bridges connecting Slack, Email, CRM, billing, and ERP systems","Human review queues for low-confidence edge cases and exception handling"]'::jsonb,
    '["Accounts payable invoice matching and purchase order extraction","KYC, compliance, and vendor onboarding document verification","Inbound support & sales lead enrichment and routing"]'::jsonb,
    '["Vision & OCR Models","Structured Extraction","Webhooks & Queues","API Automation"]'::jsonb,
    '["70%+ reduction in manual document & data-entry hours","Near real-time turnaround on customer and vendor requests","Consistent, validated records across business systems"]'::jsonb,
    3
  ),
  (
    'digital-engineering',
    'Digital Engineering',
    'Modern web platforms, APIs, applications and product engineering.',
    'From customer-facing SaaS products to internal operational portals, we engineer fast, secure, maintainable web applications and APIs with TypeScript-first architectures and refined user experiences.',
    '["Next.js & React Apps","Scalable APIs","Design Systems"]'::jsonb,
    '["Full-stack Next.js, React, and TypeScript web applications and portals","Resilient REST/GraphQL APIs with authentication, SSO, and role-based access","AI-native interfaces (streaming chat, copilots, interactive dashboards)","Automated QA, accessibility standards, and Core Web Vitals optimization"]'::jsonb,
    '["Zero-to-one AI SaaS product launches and MVPs","Enterprise client portals and workflow management hubs","Modernizing legacy monoliths into clean modular platforms"]'::jsonb,
    '["Next.js / React","TypeScript","Node.js / Python","PostgreSQL","Tailwind CSS"]'::jsonb,
    '["Faster product launches with production-grade code quality","High-conversion, responsive UX across desktop and mobile","Maintainable architecture your team can extend effortlessly"]'::jsonb,
    4
  ),
  (
    'data-analytics',
    'Data & Analytics',
    'Data platforms, analytics and intelligence designed for decisions at scale.',
    'We unify fragmented operational data into clean warehouses, automated pipelines, and decision-ready analytics — giving leadership real-time visibility while preparing high-quality datasets for AI.',
    '["ETL / ELT Pipelines","Executive BI","AI-Ready Data"]'::jsonb,
    '["Reliable batch and streaming ETL/ELT ingestion pipelines","Clean dimensional modeling, data quality tests, and lineage tracking","Interactive executive KPI dashboards and operational reporting","Curated feature stores and vector indexing pipelines for AI workloads"]'::jsonb,
    '["Unified Customer 360, retention, and revenue attribution analytics","Real-time operations, inventory, and SLA bottleneck monitoring","Demand forecasting, anomaly detection, and churn risk scoring"]'::jsonb,
    '["PostgreSQL / Warehouses","ELT Pipelines","Python Analytics","BI Dashboards","Vector Indexing"]'::jsonb,
    '["Single trusted source of truth across departments","Minutes instead of days for recurring leadership reports","Clean, governed data ready for RAG and predictive models"]'::jsonb,
    5
  ),
  (
    'cloud-devops',
    'Cloud & DevOps',
    'Cloud-native architecture, deployment automation, reliability and scale.',
    'We harden the infrastructure behind your software and AI workloads — automating deployments, container orchestration, observability, and security controls so production systems stay fast and resilient.',
    '["CI/CD Automation","Containers & Scale","Security & Observability"]'::jsonb,
    '["Infrastructure-as-Code (IaC) across AWS, GCP, Azure, or Vercel","Zero-downtime CI/CD pipelines, Dockerization, and auto-scaling clusters","Centralized logs, APM tracing, uptime alerting, and SLO dashboards","Secrets management, least-privilege IAM, backups, and cloud cost tuning"]'::jsonb,
    '["Scaling latency-sensitive AI APIs and background worker queues","Security hardening and audit-ready deployment pipelines","Cloud migrations and multi-environment staging/production setups"]'::jsonb,
    '["AWS / GCP / Azure","Docker & Kubernetes","Terraform","GitHub Actions","OpenTelemetry"]'::jsonb,
    '["High-availability infrastructure with automated rollbacks","Faster, safer releases without manual server steps","Clear visibility into performance, errors, and cloud spend"]'::jsonb,
    6
  )
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  overview = EXCLUDED.overview,
  highlights = EXCLUDED.highlights,
  deliverables = EXCLUDED.deliverables,
  use_cases = EXCLUDED.use_cases,
  stack = EXCLUDED.stack,
  outcomes = EXCLUDED.outcomes,
  sort_order = EXCLUDED.sort_order;

-- Seed Builds
INSERT INTO public.builds (id, number, title, summary, overview, stack_label, deliverables, use_cases, stack, outcomes, sort_order)
VALUES
  (
    'enterprise-knowledge-assistant',
    '01',
    'Enterprise AI Knowledge Assistant',
    'Search, understand and answer questions across company documents and knowledge.',
    'An internal AI workspace that indexes PDFs, Notion/Confluence pages, spreadsheets, and SOPs — delivering instant, permission-aware answers with clickable source citations.',
    'RAG • LLM • Vector Search',
    '["Automated document ingestion, smart chunking, and incremental re-indexing","Hybrid vector + BM25 search with reranking for high-precision retrieval","Inline page/section citations so teams verify every answer in one click","Department-level access control ensuring users only query authorized docs"]'::jsonb,
    '["Engineering & product teams querying architecture specs and runbooks","HR & operations answering employee policy and compliance questions","Support teams retrieving troubleshooting steps during live calls"]'::jsonb,
    '["Hybrid RAG","Vector Store","LLM Orchestration","Document Parsers","RBAC"]'::jsonb,
    '["Cuts internal search time from 20+ minutes to seconds","Eliminates outdated handbook answers via live sync","Full audit log of queries and cited documents"]'::jsonb,
    1
  ),
  (
    'intelligent-document-processing',
    '02',
    'Intelligent Document Processing',
    'Extract structured business data from invoices, contracts, reports and forms.',
    'An automated document pipeline that ingests multi-format PDFs, scans, and email attachments, extracts validated structured fields, flags anomalies, and pushes clean records into downstream systems.',
    'AI • OCR • Workflow Automation',
    '["Layout-aware OCR and multimodal extraction for tables, line items, and signatures","Strict JSON schema validation and cross-field math/consistency checks","Confidence-based human review queue for flagged exceptions","Direct webhook/API export to accounting, ERP, or database systems"]'::jsonb,
    '["Automated invoice & receipt capture for finance teams","Contract clause extraction and renewal date alerts","Insurance, logistics, and KYC form digitization"]'::jsonb,
    '["Multimodal AI","OCR Engine","Schema Validation","Review Queue UI","ERP Webhooks"]'::jsonb,
    '["Up to 80% faster document turnaround time","Consistent structured data without manual re-keying","Clear audit trail comparing original scan vs. extracted fields"]'::jsonb,
    2
  ),
  (
    'ai-customer-operations-agent',
    '03',
    'AI Customer Operations Agent',
    'Connect conversational AI to business rules, knowledge and internal systems.',
    'A multi-channel AI operations agent capable of answering policy questions, checking live order/account status via APIs, executing approved workflows, and escalating smoothly to human agents with full context.',
    'Agents • APIs • Guardrails',
    '["Conversational agent connected to live order, CRM, and ticketing APIs","Policy & tone guardrails preventing off-script promises or unsafe actions","Seamless human escalation with auto-generated conversation summaries","Analytics dashboard tracking resolution rate, CSAT, and deflection metrics"]'::jsonb,
    '["24/7 tier-1 customer support & order status resolution","Automated appointment booking, rescheduling, and intake","Guided troubleshooting with live diagnostic tool calls"]'::jsonb,
    '["Tool-Calling Agent","CRM / Helpdesk APIs","Policy Guardrails","Escalation Routing"]'::jsonb,
    '["Instant response times around the clock","Higher first-contact resolution without rigid decision trees","Human agents focus on complex, high-value conversations"]'::jsonb,
    3
  )
ON CONFLICT (id) DO UPDATE SET
  number = EXCLUDED.number,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  overview = EXCLUDED.overview,
  stack_label = EXCLUDED.stack_label,
  deliverables = EXCLUDED.deliverables,
  use_cases = EXCLUDED.use_cases,
  stack = EXCLUDED.stack,
  outcomes = EXCLUDED.outcomes,
  sort_order = EXCLUDED.sort_order;

-- Seed Initial Feedback
INSERT INTO public.feedback (id, name, role, category, subject, rating, comment, created_at)
VALUES
  ('00000000-0000-4000-8000-000000000001', 'Aarav Mehta', 'VP of Operations, FinEdge Systems', 'Project', 'Intelligent Document Processing', 5, 'CognivaX Labs automated our invoice and contract extraction pipeline in four weeks. Manual review time dropped by over 70% with clean validation checks.', '2026-10-18T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000002', 'Sophia Reynolds', 'Head of Knowledge, Northstar Advisory', 'Project', 'Enterprise AI Knowledge Assistant', 5, 'The RAG assistant gives our consultants instant, citation-backed answers across thousands of policy PDFs. Security permissions worked out of the box.', '2026-10-29T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000003', 'Rohan Kapoor', 'Founder, VelocityOps', 'Company', 'CognivaX Labs (Company)', 5, 'Rare combination of practical AI depth and disciplined product engineering. They move fast from discovery to reliable production systems without fluff.', '2026-11-06T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000004', 'Elena Rostova', 'Director of CX, CartFlow', 'Project', 'AI Customer Operations Agent', 5, 'Connecting the AI agent to our live order APIs and escalation guardrails cut first-response wait times from hours to seconds while keeping quality high.', '2026-11-15T00:00:00Z'),
  ('00000000-0000-4000-8000-000000000005', 'Kabir Sharma', 'CTO, CloudBridge India', 'Company', 'CognivaX Labs (Company)', 4, 'Clear communication, transparent architecture decisions, and solid post-launch observability. Their team feels like an extension of our own engineering org.', '2026-11-22T00:00:00Z')
ON CONFLICT (id) DO NOTHING;
