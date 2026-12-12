// Single source of truth for portfolio content.
// Every link here points to a public, working destination. Private codebases
// are marked with `privateRepo: true` and are shown without a repository link.

export type LinkKind = 'github' | 'live' | 'pr'

export interface ProjectLink {
  label: string
  href: string
  kind: LinkKind
}

export interface Project {
  slug: string
  title: string
  tagline: string
  period: string
  role: string
  description: string
  highlights: string[]
  stack: string[]
  links: ProjectLink[]
  privateRepo?: boolean
  inProduction?: boolean
}

export interface Contribution {
  title: string
  href: string
  summary: string
  stats: string
  merged: string
}

export interface OpenSourceProject {
  name: string
  org: string
  repoUrl: string
  description: string
  stack: string[]
  contributions: Contribution[]
}

export const profile = {
  name: 'Nicanor Nicolas',
  headline: 'Backend & Network Systems Engineer',
  roles: [
    'Full-Stack Engineer',
    'Backend & Payments Engineer',
    'Google Cloud Professional Cloud Architect',
    'Applied AI Engineer',
  ],
  summary:
    'I take production platforms from design to live operation: ISP billing and network operations, multi-tenant property management, and payments across M-Pesa, card and crypto rails, plus the cloud infrastructure and AI features around them.',
  location: 'Kenya',
  email: 'nyererenicolas33@gmail.com',
  universityEmail: 'nicanornicolas4@mylife.mku.ac.ke',
  socials: {
    github: 'https://github.com/nicanornicolas',
    linkedin: 'https://www.linkedin.com/in/nicanornicolas64',
    x: 'https://x.com/Nik_aNo',
  },
}

export const stats = [
  { value: '4', label: 'production systems shipped in 2026' },
  { value: '465+', label: 'REST endpoints in the IBS backend' },
  { value: '3', label: 'merged open-source PRs' },
  { value: 'GCP', label: 'Professional Cloud Architect certified' },
]

export const productionProjects: Project[] = [
  {
    slug: 'ibs-backend',
    title: 'IBS: ISP Billing & OSS/BSS Backend',
    tagline: 'Billing, RADIUS AAA and network operations for internet service providers',
    period: '2026',
    role: 'Backend & Network Systems Engineer (contract, Ikonex Systems)',
    description:
      'The Spring Boot core of the Internet Billing System, a multi-tenant billing, network operations and customer-care platform. It runs in production and serves several ISP companies from one deployment.',
    highlights: [
      'Bills PPPoE, hotspot and TV subscribers with M-Pesa Daraja payments, invoices, a double-entry ledger and reconciliation',
      'Controls network access through FreeRADIUS (AAA and Change-of-Authorisation) and drives MikroTik routers over a WireGuard VPN',
      'Zero-touch provisioning: each MikroTik router bootstraps a WireGuard tunnel to the core, registers itself and pulls its config',
      'Led a payment-to-RADIUS audit that traced dropped M-Pesa confirmations to four root causes; paying customers now connect immediately',
      'Planned the production cutover and automated zero-downtime releases with GitHub Actions and health checks',
      'Multi-tenant isolation with PostgreSQL row-level security; ~100k lines, ~465 endpoints, 45+ scheduled jobs',
    ],
    stack: ['Java 17', 'Spring Boot 3', 'PostgreSQL 16', 'Flyway', 'FreeRADIUS', 'MikroTik API', 'Resilience4j', 'Docker'],
    links: [
      { label: 'Source', href: 'https://github.com/nicanornicolas/Operations-Support-System-Backend-', kind: 'github' },
      { label: 'Live platform', href: 'https://beesmartbedak.com', kind: 'live' },
    ],
    inProduction: true,
  },
  {
    slug: 'ibs-frontend',
    title: 'IBS: ISP Operations Web Client',
    tagline: 'NOC dashboard, subscriber CRM, billing and self-service portal',
    period: '2026',
    role: 'Backend & Network Systems Engineer (contract, Ikonex Systems)',
    description:
      'One Next.js application serving three audiences: a role-aware back office for ISP staff, a restricted investor portal, and public captive-portal and PPPoE self-renewal pages for subscribers.',
    highlights: [
      'Role and permission-aware dashboards for admins, finance, NOC and support teams',
      'Hotspot captive portal: buy a package with M-Pesa, redeem a voucher, sign in on the router, tuned for older phones',
      'Investor portal with router funding, revenue share, statements and invoices',
      'Consumer-driven contract tests with Pact, plus MSW-backed Vitest suites',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'Redux Toolkit', 'Auth.js', 'Pact'],
    links: [
      { label: 'Source', href: 'https://github.com/nicanornicolas/Operations-System-Support-Frontend.', kind: 'github' },
      { label: 'Live platform', href: 'https://beesmartbedak.com', kind: 'live' },
    ],
    inProduction: true,
  },
  {
    slug: 'rentflow360',
    title: 'RentFlow360',
    tagline: 'All-in-one rental operations and finance platform',
    period: 'Nov 2025 – Present',
    role: 'Backend Engineer (remote, reporting to the CTO)',
    description:
      'Helps property teams manage leases, tenants, rent collection, arrears, accounting, maintenance, vendors and documents from one secure system, with dashboards for admins, property managers, tenants, vendors and agents.',
    highlights: [
      'Stripe (including Connect for landlord payouts), Paystack and Plaid, with signed webhook verification and purpose-specific encryption keys',
      'Digital signature service for lease documents with tamper-evident notarisation, plus Onfido KYC for tenant screening',
      'AI features delivered through a dedicated AI sidecar service, with prompts iterated for property-manager and tenant workflows',
      'Security controls: TOTP 2FA, field-level encryption, CSRF protection, rate limiting and ClamAV scanning of uploads',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Node.js', 'Prisma', 'Redis / BullMQ', 'Stripe', 'Docker', 'Sentry'],
    links: [{ label: 'Live site', href: 'https://www.rentflow360.com', kind: 'live' }],
    privateRepo: true,
    inProduction: true,
  },
  {
    slug: 'pos',
    title: 'POS Payments Backend',
    tagline: 'Card, offline and crypto settlement for point-of-sale terminals',
    period: 'Apr – Aug 2026',
    role: 'Sole engineer',
    description:
      'A .NET 8 backend for the full POS transaction lifecycle, with strict financial invariants, provider-agnostic settlement and secure refunds.',
    highlights: [
      'Clean Architecture with CQRS/MediatR and strict inward dependencies',
      'Idempotent, HMAC-verified webhooks for Yellow Card, IvoryPay and PayRam',
      'Offline terminal batch sync, plus merchant wallet settlement for instant fiat-to-USDC flows',
      'Refund guardrails: merchant tenancy, settled-only reversals and daily agent limits',
    ],
    stack: ['C#', '.NET 8', 'EF Core', 'PostgreSQL', 'MediatR', 'JWT', 'Docker'],
    links: [],
    privateRepo: true,
  },
]

export const openSource: OpenSourceProject[] = [
  {
    name: 'ChatterRoom',
    org: 'PiratesOfDevs',
    repoUrl: 'https://github.com/PiratesOfDevs/ChatterRoom',
    description:
      'End-to-end encrypted, zero-storage, ephemeral WebSocket chat. Keys live only in the URL fragment and the server is an in-memory relay.',
    stack: ['TypeScript', 'Node.js', 'Fastify', 'WebSocket', 'React', 'Web Crypto'],
    contributions: [
      {
        title: 'WebSocket concurrency & load benchmark',
        href: 'https://github.com/PiratesOfDevs/ChatterRoom/pull/45',
        summary:
          'Load-tested the relay at 500 concurrent connections across 20 rooms: 100% delivery, 1.8 ms p50 / 5.6 ms p99 fan-out latency. Also fixed a socket-handling bug the benchmark exposed.',
        stats: '+590 −1',
        merged: 'Nov 2026',
      },
      {
        title: 'Room capacity limits and idle room reaper',
        href: 'https://github.com/PiratesOfDevs/ChatterRoom/pull/66',
        summary:
          'Added a RoomManager that enforces participant limits, plus a reaper that closes inactive rooms, with dedicated close codes and client feedback.',
        stats: '+762 −32',
        merged: 'Dec 2026',
      },
      {
        title: 'Structured WebSocket error codes and health telemetry',
        href: 'https://github.com/PiratesOfDevs/ChatterRoom/pull/68',
        summary:
          'Introduced structured error codes for the WebSocket protocol and a health endpoint that reports telemetry without exposing sensitive data.',
        stats: '+451 −49',
        merged: 'Dec 2026',
      },
    ],
  },
]

export const infrastructureProjects: Project[] = [
  {
    slug: 'cloud-infrastructure',
    title: 'GCP & Firebase Infrastructure Engineering',
    tagline: 'Six practical tasks for a parcel-locker platform',
    period: 'Nov 2026',
    role: 'Infrastructure engineer',
    description:
      'Diagnosed and fixed backend and infrastructure problems on Google Cloud and Firebase. Each fix is proven on emulators or with Terraform tests, with no live project needed.',
    highlights: [
      'Rewrote a Scheduler → Pub/Sub → Firestore pipeline to be idempotent and transactional (no double-booked compartments)',
      'Capacity plan for 300 → 6,000 lockers: Pub/Sub, BigQuery and Memorystore cut Firestore writes from 600 to ~24/s',
      'Cost plan for a $7,670/month bill: about −73% without touching high availability, implemented in Terraform',
      'Least-privilege reusable Terraform modules, alerts and billing budgets',
    ],
    stack: ['Terraform', 'GCP', 'Cloud Functions', 'Pub/Sub', 'Firestore', 'BigQuery', 'Node.js'],
    links: [{ label: 'Source', href: 'https://github.com/nicanornicolas/cloud-infrastructure', kind: 'github' }],
  },
]

export const aiProjects: Project[] = [
  {
    slug: 'ai-agents',
    title: 'Smart Factory Multi-Agent Orchestration',
    tagline: 'Agentic automation for IoT telemetry, anomaly triage and ERP sync',
    period: 'Dec 2025',
    role: 'Builder',
    description:
      'An n8n multi-agent workflow that coordinates shop-floor telemetry, anomaly classification and ERP/PLC handoffs, with human-in-the-loop checks before any command reaches the machines.',
    highlights: [
      'Sentinel agent polls IoT telemetry every five minutes and normalizes the readings',
      'Webhook-driven anomaly channel classifies severity and keeps an audit log',
      'Human-in-the-loop approval gates calibration commands sent to the PLC gateway',
      'Enterprise agent syncs production schedules with ERP/HR systems',
    ],
    stack: ['n8n', 'AI agents', 'Webhooks', 'REST APIs', 'Google Sheets'],
    links: [{ label: 'Source', href: 'https://github.com/nicanornicolas/ai_agents', kind: 'github' }],
  },
  {
    slug: 'heartguard-ai',
    title: 'HeartGuard AI',
    tagline: 'Real-time heart-rate anomaly detection with an LSTM',
    period: '2026',
    role: 'Builder',
    description:
      'A PyTorch LSTM that predicts expected heart rate from 60 minutes of heart-rate and activity history and flags deviations, served behind an API and a live dashboard.',
    highlights: [
      'Three-tier alerts: normal, WARNING (>10 BPM deviation) and CRITICAL_ANOMALY (>20 BPM)',
      'scikit-learn preprocessing with saved scalers and model artifacts for reproducible inference',
      'FastAPI inference service, Streamlit dashboard with a wearable simulator, Docker image',
      'pytest suite covering API endpoints and prediction logic',
    ],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'FastAPI', 'Streamlit', 'Docker', 'pytest'],
    links: [{ label: 'Source', href: 'https://github.com/nicanornicolas/HEARTGUARD_AI', kind: 'github' }],
  },
  {
    slug: 'bennie',
    title: 'Bennie',
    tagline: 'Backend for an AI-integrated speech-therapy web app',
    period: '2025',
    role: 'Backend engineer',
    description: 'Node.js backend for a speech-therapy platform that integrates AI into therapy sessions.',
    highlights: ['Authentication and user management', 'Therapy session tracking', 'CI workflows on GitHub Actions'],
    stack: ['Node.js', 'REST APIs', 'GitHub Actions'],
    links: [{ label: 'Source', href: 'https://github.com/nicanornicolas/Bennie-website', kind: 'github' }],
  },
]

export interface Role {
  title: string
  company: string
  period: string
  location: string
  points: string[]
}

export const experience: Role[] = [
  {
    title: 'Backend & Network Systems Engineer (Contract)',
    company: 'Ikonex Systems · client: IBS',
    period: '2026 – Present',
    location: 'Kenya',
    points: [
      'Delivered IBS, an ISP billing and network-operations platform, from development into production as delegate contractor',
      'Built the end-to-end subscriber flow: PPPoE line assignment, M-Pesa payment, RADIUS authorization, accounting telemetry and automated renewal or disconnection',
      'Wrote the end-to-end test strategy, router onboarding runbook and live test procedures used by the operations team',
    ],
  },
  {
    title: 'Backend Engineer',
    company: 'RentFlow360',
    period: 'Nov 2025 – Present',
    location: 'Washington, WA (remote)',
    points: [
      'Build and run a multi-tenant property management SaaS live at rentflow360.com',
      'Payments, KYC, digital lease signing, AI sidecar features and security controls',
      'Introduced automated testing (Jest, Mocha) and linting standards; manage production configuration across 10+ third-party integrations',
    ],
  },
  {
    title: 'AI/ML Engineer',
    company: 'SubyTech',
    period: 'Jun 2025 – Present',
    location: 'Mombasa, Kenya',
    points: [
      'Customer-segmentation models with Random Forest and Logistic Regression, including feature engineering',
      'Integrated ML services into existing APIs, databases and web servers; built internal automation tooling',
    ],
  },
  {
    title: 'Freelance AI Trainer (RLHF & Code)',
    company: 'Scale AI',
    period: 'Jun 2024 – Dec 2025',
    location: 'Remote',
    points: [
      'Evaluated model-generated code for correctness, efficiency and instruction-following, with written justifications',
      'Wrote prompts and reference solutions used to train and assess LLMs through RLHF',
    ],
  },
]

export const earlierExperience = [
  'Computer Technician, Thika Computer Consultants (May – Aug 2024)',
  'AI Data Annotator, Oasis Outsourcing (Feb – Jul 2024)',
  'Technical Writing Intern, CoolMusters (Jun 2022 – May 2023)',
  'Data Analyst Intern, IEBC (Feb – Mar 2022)',
  'Sales Agent & IT Support, Axiom Telecommunications (May – Nov 2020)',
]

export interface Certification {
  name: string
  issuer: string
  date: string
  detail?: string
  href?: string
}

export const certifications: Certification[] = [
  {
    name: 'Professional Cloud Architect',
    issuer: 'Google Cloud',
    date: 'Jul 2026',
    detail: 'Valid to Jul 2028 · Credential ID a5c0d9cb32114767b76384f9eb554c6f',
    href: '/certificates/google-cloud-professional-cloud-architect.pdf',
  },
  {
    name: 'Data Scientist',
    issuer: 'DataCamp',
    date: 'Jun 2026',
    detail: 'Certificate DS0029373279752',
    href: '/certificates/datacamp-data-scientist.pdf',
  },
  { name: 'AI Engineer for Data Scientists', issuer: 'DataCamp', date: '2026' },
  { name: 'Internet Governance', issuer: 'Internet Society', date: '2025' },
]

export const education = [
  { name: 'B.Sc. Technology in Computer and Electronic Systems', school: 'Mount Kenya University', date: 'Aug 2026' },
  { name: 'AI for Software Engineering (coursework: Software Testing)', school: 'PowerLearnProject Africa', date: 'Dec 2025' },
]

export const languages = 'English (professional) · Swahili (advanced) · French (conversational)'

export const cvs = [
  { label: 'Backend & Network Systems', href: '/cv/Nicanor_Nicolas_CV_Backend_Network_Systems.pdf' },
  { label: 'ML & AI Evaluation', href: '/cv/Nicanor_Nicolas_CV_ML_AI_Evaluation.pdf' },
  { label: 'IT Change, Testing & Release', href: '/cv/Nicanor_Nicolas_CV_IT_Change_Release.pdf' },
]

export const journey = [
  {
    period: '2020 – 2024',
    title: 'Foundations',
    description: 'IT support, data analysis at IEBC, technical writing and AI data annotation, alongside a Computer & Electronic Systems degree.',
  },
  {
    period: 'Jun 2024 – Dec 2025',
    title: 'AI training & evaluation',
    description: 'Evaluated model-generated code and wrote reference solutions for RLHF at Scale AI.',
  },
  {
    period: 'Jun 2025',
    title: 'Applied ML',
    description: 'Joined SubyTech as an AI/ML engineer building segmentation models and integrating them into production APIs.',
  },
  {
    period: 'Nov 2025',
    title: 'Production SaaS',
    description: 'Became a backend engineer on RentFlow360: payments, KYC, digital signatures and AI features.',
  },
  {
    period: '2026',
    title: 'Production platforms & cloud',
    description:
      'Took the IBS ISP platform live for Ikonex Systems, built a .NET POS payments backend, and earned Google Cloud Professional Cloud Architect certification.',
  },
  {
    period: 'Nov – Dec 2026',
    title: 'Infrastructure & open source',
    description: 'GCP/Terraform infrastructure work and three merged PRs to the ChatterRoom encrypted chat relay.',
  },
]

export const skillGroups = [
  { name: 'Languages', skills: ['TypeScript', 'Java', 'C#', 'JavaScript', 'Python', 'SQL / PL/pgSQL', 'HCL'] },
  { name: 'Backend', skills: ['Spring Boot', '.NET 8 / EF Core', 'Node.js / Fastify', 'Next.js API routes', 'Prisma', 'BullMQ'] },
  { name: 'Frontend', skills: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Redux Toolkit', 'TanStack'] },
  { name: 'Data', skills: ['PostgreSQL (RLS)', 'MySQL', 'Redis', 'Firestore', 'BigQuery', 'Flyway'] },
  { name: 'Payments & Networks', skills: ['M-Pesa Daraja', 'Stripe', 'Paystack', 'Plaid', 'Crypto on/off-ramps', 'FreeRADIUS', 'MikroTik RouterOS', 'WireGuard'] },
  { name: 'Cloud & DevOps', skills: ['Docker', 'Terraform', 'GCP', 'Firebase', 'GitHub Actions', 'nginx', 'Sentry'] },
  { name: 'Testing', skills: ['JUnit / Mockito', 'ArchUnit', 'Pact', 'Vitest', 'Jest / Mocha', 'pytest', 'Playwright'] },
  { name: 'AI & ML', skills: ['PyTorch', 'scikit-learn', 'Pandas / NumPy', 'LLM prompt design', 'AI sidecar services', 'RLHF', 'n8n agents'] },
]
