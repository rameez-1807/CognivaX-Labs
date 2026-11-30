export interface CapabilityDetail {
  id: string
  category: 'Capability'
  title: string
  summary: string
  overview: string
  highlights: string[]
  deliverables: string[]
  useCases: string[]
  stack: string[]
  outcomes: string[]
}

export interface BuildDetail {
  id: string
  number: string
  category: 'Case Prototype'
  title: string
  summary: string
  overview: string
  stackLabel: string
  deliverables: string[]
  useCases: string[]
  stack: string[]
  outcomes: string[]
}

export type DetailItem = CapabilityDetail | BuildDetail

export interface FeedbackItem {
  id: string
  name: string
  role: string
  category: 'Company' | 'Project'
  subject: string
  rating: number
  comment: string
  createdAt: string
}

export const FEEDBACK_TARGETS = [
  'CognivaX Labs (Company)',
  'Enterprise AI Knowledge Assistant',
  'Intelligent Document Processing',
  'AI Customer Operations Agent',
  'Generative AI & Copilots',
  'Digital Engineering & Cloud',
] as const

export const INITIAL_FEEDBACK: FeedbackItem[] = [
  {
    id: 'fb-1',
    name: 'Aarav Mehta',
    role: 'VP of Operations, FinEdge Systems',
    category: 'Project',
    subject: 'Intelligent Document Processing',
    rating: 5,
    comment:
      'CognivaX Labs automated our invoice and contract extraction pipeline in four weeks. Manual review time dropped by over 70% with clean validation checks.',
    createdAt: '2026-10-18',
  },
  {
    id: 'fb-2',
    name: 'Sophia Reynolds',
    role: 'Head of Knowledge, Northstar Advisory',
    category: 'Project',
    subject: 'Enterprise AI Knowledge Assistant',
    rating: 5,
    comment:
      'The RAG assistant gives our consultants instant, citation-backed answers across thousands of policy PDFs. Security permissions worked out of the box.',
    createdAt: '2026-10-29',
  },
  {
    id: 'fb-3',
    name: 'Rohan Kapoor',
    role: 'Founder, VelocityOps',
    category: 'Company',
    subject: 'CognivaX Labs (Company)',
    rating: 5,
    comment:
      'Rare combination of practical AI depth and disciplined product engineering. They move fast from discovery to reliable production systems without fluff.',
    createdAt: '2026-11-06',
  },
  {
    id: 'fb-4',
    name: 'Elena Rostova',
    role: 'Director of CX, CartFlow',
    category: 'Project',
    subject: 'AI Customer Operations Agent',
    rating: 5,
    comment:
      'Connecting the AI agent to our live order APIs and escalation guardrails cut first-response wait times from hours to seconds while keeping quality high.',
    createdAt: '2026-11-15',
  },
  {
    id: 'fb-5',
    name: 'Kabir Sharma',
    role: 'CTO, CloudBridge India',
    category: 'Company',
    subject: 'CognivaX Labs (Company)',
    rating: 4,
    comment:
      'Clear communication, transparent architecture decisions, and solid post-launch observability. Their team feels like an extension of our own engineering org.',
    createdAt: '2026-11-22',
  },
]

export const CAPABILITIES_DATA: CapabilityDetail[] = [
  {
    id: 'generative-ai',
    category: 'Capability',
    title: 'Generative AI',
    summary: 'LLM applications, enterprise knowledge assistants, RAG systems and AI copilots.',
    overview:
      'We architect production-grade Generative AI systems grounded in your proprietary enterprise data — combining hybrid retrieval, citation verification, role-based access control, and automated quality evaluations.',
    highlights: ['Custom RAG Pipelines', 'Enterprise Copilots', 'Guardrails & Evals'],
    deliverables: [
      'Hybrid semantic + keyword Retrieval-Augmented Generation (RAG) architecture',
      'Internal knowledge assistants with inline document citations and access permissions',
      'Prompt orchestration, model routing, and automated LLM evaluation harnesses',
      'PII redaction, hallucination guardrails, latency caching, and cost controls',
    ],
    useCases: [
      'Company policy, SOP, and legal contract Q&A assistants',
      'Sales engineering & customer support response copilots',
      'Automated research synthesis and executive report drafting',
    ],
    stack: ['OpenAI / Gemini / Claude', 'Vector Databases', 'Hybrid RAG', 'Guardrails', 'Eval Suites'],
    outcomes: [
      '60–80% faster internal knowledge discovery',
      'Grounded answers backed by verifiable source links',
      'Zero model training on your private company data',
    ],
  },
  {
    id: 'ai-agents',
    category: 'Capability',
    title: 'AI Agents',
    summary: 'Agentic workflows that reason, retrieve context and execute business actions.',
    overview:
      'We build autonomous and human-in-the-loop AI agents that break down goals, query internal APIs, CRMs, or databases, validate business rules, and execute multi-step workflows with full auditability.',
    highlights: ['Tool-Calling Agents', 'Human-in-the-Loop', 'Multi-Agent Orchestration'],
    deliverables: [
      'State-machine and multi-agent workflow orchestration with deterministic fallbacks',
      'Schema-validated tool connectors for CRMs, ERPs, ticketing, and internal APIs',
      'Approval checkpoints (human-in-the-loop) before sensitive external actions',
      'End-to-end execution traces, confidence scoring, and audit logging',
    ],
    useCases: [
      'Autonomous customer operations triage and account resolution',
      'Employee onboarding, IT service desk, and procurement assistants',
      'Continuous market research and competitive intelligence agents',
    ],
    stack: ['Agent Orchestration', 'Function Calling', 'Memory & State', 'REST / GraphQL Tools', 'Tracing'],
    outcomes: [
      '24/7 autonomous handling of routine multi-step tasks',
      'Reduced manual handoffs across operations teams',
      'Full visibility into every tool call and decision',
    ],
  },
  {
    id: 'intelligent-automation',
    category: 'Capability',
    title: 'Intelligent Automation',
    summary: 'AI-powered workflows that reduce repetitive work and accelerate operations.',
    overview:
      'We eliminate manual bottlenecks by combining multimodal AI extraction, smart classification, and event-driven integrations so documents, emails, and approvals flow cleanly across your existing stack.',
    highlights: ['Document OCR & Extraction', 'Smart Routing', 'ERP / CRM Sync'],
    deliverables: [
      'Intelligent Document Processing (IDP) for invoices, contracts, and scanned PDFs',
      'Automated email, ticket, and lead classification with structured JSON output',
      'Event-driven bridges connecting Slack, Email, CRM, billing, and ERP systems',
      'Human review queues for low-confidence edge cases and exception handling',
    ],
    useCases: [
      'Accounts payable invoice matching and purchase order extraction',
      'KYC, compliance, and vendor onboarding document verification',
      'Inbound support & sales lead enrichment and routing',
    ],
    stack: ['Vision & OCR Models', 'Structured Extraction', 'Webhooks & Queues', 'API Automation'],
    outcomes: [
      '70%+ reduction in manual document & data-entry hours',
      'Near real-time turnaround on customer and vendor requests',
      'Consistent, validated records across business systems',
    ],
  },
  {
    id: 'digital-engineering',
    category: 'Capability',
    title: 'Digital Engineering',
    summary: 'Modern web platforms, APIs, applications and product engineering.',
    overview:
      'From customer-facing SaaS products to internal operational portals, we engineer fast, secure, maintainable web applications and APIs with TypeScript-first architectures and refined user experiences.',
    highlights: ['Next.js & React Apps', 'Scalable APIs', 'Design Systems'],
    deliverables: [
      'Full-stack Next.js, React, and TypeScript web applications and portals',
      'Resilient REST/GraphQL APIs with authentication, SSO, and role-based access',
      'AI-native interfaces (streaming chat, copilots, interactive dashboards)',
      'Automated QA, accessibility standards, and Core Web Vitals optimization',
    ],
    useCases: [
      'Zero-to-one AI SaaS product launches and MVPs',
      'Enterprise client portals and workflow management hubs',
      'Modernizing legacy monoliths into clean modular platforms',
    ],
    stack: ['Next.js / React', 'TypeScript', 'Node.js / Python', 'PostgreSQL', 'Tailwind CSS'],
    outcomes: [
      'Faster product launches with production-grade code quality',
      'High-conversion, responsive UX across desktop and mobile',
      'Maintainable architecture your team can extend effortlessly',
    ],
  },
  {
    id: 'data-analytics',
    category: 'Capability',
    title: 'Data & Analytics',
    summary: 'Data platforms, analytics and intelligence designed for decisions at scale.',
    overview:
      'We unify fragmented operational data into clean warehouses, automated pipelines, and decision-ready analytics — giving leadership real-time visibility while preparing high-quality datasets for AI.',
    highlights: ['ETL / ELT Pipelines', 'Executive BI', 'AI-Ready Data'],
    deliverables: [
      'Reliable batch and streaming ETL/ELT ingestion pipelines',
      'Clean dimensional modeling, data quality tests, and lineage tracking',
      'Interactive executive KPI dashboards and operational reporting',
      'Curated feature stores and vector indexing pipelines for AI workloads',
    ],
    useCases: [
      'Unified Customer 360, retention, and revenue attribution analytics',
      'Real-time operations, inventory, and SLA bottleneck monitoring',
      'Demand forecasting, anomaly detection, and churn risk scoring',
    ],
    stack: ['PostgreSQL / Warehouses', 'ELT Pipelines', 'Python Analytics', 'BI Dashboards', 'Vector Indexing'],
    outcomes: [
      'Single trusted source of truth across departments',
      'Minutes instead of days for recurring leadership reports',
      'Clean, governed data ready for RAG and predictive models',
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Capability',
    title: 'Cloud & DevOps',
    summary: 'Cloud-native architecture, deployment automation, reliability and scale.',
    overview:
      'We harden the infrastructure behind your software and AI workloads — automating deployments, container orchestration, observability, and security controls so production systems stay fast and resilient.',
    highlights: ['CI/CD Automation', 'Containers & Scale', 'Security & Observability'],
    deliverables: [
      'Infrastructure-as-Code (IaC) across AWS, GCP, Azure, or Vercel',
      'Zero-downtime CI/CD pipelines, Dockerization, and auto-scaling clusters',
      'Centralized logs, APM tracing, uptime alerting, and SLO dashboards',
      'Secrets management, least-privilege IAM, backups, and cloud cost tuning',
    ],
    useCases: [
      'Scaling latency-sensitive AI APIs and background worker queues',
      'Security hardening and audit-ready deployment pipelines',
      'Cloud migrations and multi-environment staging/production setups',
    ],
    stack: ['AWS / GCP / Azure', 'Docker & Kubernetes', 'Terraform', 'GitHub Actions', 'OpenTelemetry'],
    outcomes: [
      'High-availability infrastructure with automated rollbacks',
      'Faster, safer releases without manual server steps',
      'Clear visibility into performance, errors, and cloud spend',
    ],
  },
]

export const BUILDS_DATA: BuildDetail[] = [
  {
    id: 'enterprise-knowledge-assistant',
    number: '01',
    category: 'Case Prototype',
    title: 'Enterprise AI Knowledge Assistant',
    summary: 'Search, understand and answer questions across company documents and knowledge.',
    overview:
      'An internal AI workspace that indexes PDFs, Notion/Confluence pages, spreadsheets, and SOPs — delivering instant, permission-aware answers with clickable source citations.',
    stackLabel: 'RAG • LLM • Vector Search',
    deliverables: [
      'Automated document ingestion, smart chunking, and incremental re-indexing',
      'Hybrid vector + BM25 search with reranking for high-precision retrieval',
      'Inline page/section citations so teams verify every answer in one click',
      'Department-level access control ensuring users only query authorized docs',
    ],
    useCases: [
      'Engineering & product teams querying architecture specs and runbooks',
      'HR & operations answering employee policy and compliance questions',
      'Support teams retrieving troubleshooting steps during live calls',
    ],
    stack: ['Hybrid RAG', 'Vector Store', 'LLM Orchestration', 'Document Parsers', 'RBAC'],
    outcomes: [
      'Cuts internal search time from 20+ minutes to seconds',
      'Eliminates outdated handbook answers via live sync',
      'Full audit log of queries and cited documents',
    ],
  },
  {
    id: 'intelligent-document-processing',
    number: '02',
    category: 'Case Prototype',
    title: 'Intelligent Document Processing',
    summary: 'Extract structured business data from invoices, contracts, reports and forms.',
    overview:
      'An automated document pipeline that ingests multi-format PDFs, scans, and email attachments, extracts validated structured fields, flags anomalies, and pushes clean records into downstream systems.',
    stackLabel: 'AI • OCR • Workflow Automation',
    deliverables: [
      'Layout-aware OCR and multimodal extraction for tables, line items, and signatures',
      'Strict JSON schema validation and cross-field math/consistency checks',
      'Confidence-based human review queue for flagged exceptions',
      'Direct webhook/API export to accounting, ERP, or database systems',
    ],
    useCases: [
      'Automated invoice & receipt capture for finance teams',
      'Contract clause extraction and renewal date alerts',
      'Insurance, logistics, and KYC form digitization',
    ],
    stack: ['Multimodal AI', 'OCR Engine', 'Schema Validation', 'Review Queue UI', 'ERP Webhooks'],
    outcomes: [
      'Up to 80% faster document turnaround time',
      'Consistent structured data without manual re-keying',
      'Clear audit trail comparing original scan vs. extracted fields',
    ],
  },
  {
    id: 'ai-customer-operations-agent',
    number: '03',
    category: 'Case Prototype',
    title: 'AI Customer Operations Agent',
    summary: 'Connect conversational AI to business rules, knowledge and internal systems.',
    overview:
      'A multi-channel AI operations agent capable of answering policy questions, checking live order/account status via APIs, executing approved workflows, and escalating smoothly to human agents with full context.',
    stackLabel: 'Agents • APIs • Guardrails',
    deliverables: [
      'Conversational agent connected to live order, CRM, and ticketing APIs',
      'Policy & tone guardrails preventing off-script promises or unsafe actions',
      'Seamless human escalation with auto-generated conversation summaries',
      'Analytics dashboard tracking resolution rate, CSAT, and deflection metrics',
    ],
    useCases: [
      '24/7 tier-1 customer support & order status resolution',
      'Automated appointment booking, rescheduling, and intake',
      'Guided troubleshooting with live diagnostic tool calls',
    ],
    stack: ['Tool-Calling Agent', 'CRM / Helpdesk APIs', 'Policy Guardrails', 'Escalation Routing'],
    outcomes: [
      'Instant response times around the clock',
      'Higher first-contact resolution without rigid decision trees',
      'Human agents focus on complex, high-value conversations',
    ],
  },
]
