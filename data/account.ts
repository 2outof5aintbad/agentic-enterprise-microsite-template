// ─────────────────────────────────────────────────────────────────────────────
// ACCOUNT CONFIGURATION — Centene Corporation
// ─────────────────────────────────────────────────────────────────────────────

// ── Optional feature types ─────────────────────────────────────────────────

export interface GlobalMapOU {
  id: string;
  label: string;
  countries: string[];
  status: "live" | "in-progress";
  agentforce?: boolean;
  before?: string;
  current: string;
  future?: string;
  futureHighlights?: string[];
  zoom?: { coordinates: [number, number]; zoom: number };
}

export interface GlobalMapTimelineFrame {
  year: number;
  label: string;
  caption?: string;
  ouStatus: Record<string, "live" | "in-progress" | "none">;
}

export interface ROISlider {
  label: string;
  sublabel: string;
  min: number;
  max: number;
  step: number;
  default: number;
  format: (v: number) => string;
}

export interface Headless360Pillar {
  number: string;
  eyebrow: string;
  headline: string;
  body: string;
  detail: string;
  capabilities: string[];
  tag: string;
}

export interface Headless360Play {
  category: string;
  label: string;
  description: string;
  surface: string;
}

export interface InnovationExperiment {
  id: string;
  status: "active" | "scoping" | "complete";
  title: string;
  function: string;
  tagline: string;
  description: string;
  why: string;
  signals: string[];
  stage: string;
  origin: string;
}

export type DemoCategory =
  | "agentforce" | "data" | "service" | "sales" | "platform"
  | "slack" | "tableau" | "analytics" | "watsonx";

export interface DemoVideo {
  id: string;
  title: string;
  description: string;
  category: DemoCategory;
  embedUrl: string;
  duration?: string;
  featured?: boolean;
}

export type TeamGroup =
  | "sales" | "engineering" | "architecture" | "success"
  | "specialist" | "analytics" | "data";

export interface TeamMember {
  name: string;
  role: string;
  group: TeamGroup;
  description: string;
  image?: string;
  email?: string;
  slack?: string;
}

export type AgentCategory =
  | "sales" | "service" | "field-service" | "marketing"
  | "operations" | "finance" | "hr" | "consulting" | "platform";

export interface SpecializedAgent {
  id: string;
  name: string;
  category: AgentCategory;
  tagline: string;
  description: string;
  image?: string;
}

export interface ArchLayer {
  name: string;
  tagline: string;
  products: string[];
  color?: string;
}

export interface StrategyRow {
  dimension: string;
  from: string;
  to: string;
  poweredBy: string[];
}

export interface ProofFunction {
  id: string;
  name: string;
  stats: { value: string; label: string }[];
  agentCapabilities: string[];
  results: { metric: string; label: string }[];
  quote?: { text: string; attribution: string };
}

export const ACCOUNT = {

  // ── Identity ───────────────────────────────────────────────────────────────
  company: "Centene Corporation",

  brand: {
    primary:     "#024069",   // Regal Blue
    primaryDark: "#012d4a",
    bg:          "#F5F6F7",
    light:       "#FFFFFF",
    // "modern" — clean, institutional, no-fuss sans-serif. Matches Centene's
    // typographic-wordmark identity and restrained corporate voice.
    fonts: "modern" as "editorial" | "refined" | "modern" | "technical" | "bold",

    // "corporate" — light gray background, structured, conservative.
    // Trust-first rather than flashy. Right for Centene's regulated context.
    theme: "corporate" as "dark" | "light" | "editorial" | "bold" | "corporate",

    // "split" — authority over spectacle. Headline left, key stat right.
    heroLayout: "split" as "centered" | "split" | "minimal",

    // Healthcare background — clinical, institutional feel
    heroImage: "/images/hero-healthcare.png" as string | undefined,

    // Left-aligned — grounded, editorial, professional
    headerAlign: "left" as "left" | "center",

    // Default density — professional and controlled, not dense or airy
    density: "default" as "compact" | "default" | "spacious",

    customerLogo: undefined as string | undefined,
    customerLogoDark: undefined as string | undefined,
  },

  // ── Pages ──────────────────────────────────────────────────────────────────
  pages: [
    "act-1",
    "act-2",
    "act-3",
    "use-cases",
    "architecture",
    "strategy",
    "agent-tracker",
    "business-case",
    "pilot",
    "account-team",
  ] as string[],

  // ── Hero ───────────────────────────────────────────────────────────────────
  hero: {
    eyebrow: "Executive Briefing · Centene Corporation",
    headline: "The Intelligence Layer\nBehind Every Decision",
    subheadline:
      "Centene doesn't need to replace what it has built. It needs a governed foundation that makes everything trustworthy, connected, and productive — and an operations engine that puts AI to work immediately where the ROI is fastest to prove.",
    ctaPrimary:   { label: "See the Story",      href: "/act-1" },
    ctaSecondary: { label: "Meet the Team",       href: "/account-team" },
  },

  // ── Platform investments tile grid ────────────────────────────────────────
  platformInvestments: [
    { product: "Data Cloud",    category: "Data",        highlight: true,  role: "Governed member & provider 360" },
    { product: "MuleSoft",      category: "Integration", highlight: false, role: "Cross-system connectivity" },
    { product: "Agentforce",    category: "AI Platform", highlight: true,  role: "Governed AI harness for the enterprise" },
    { product: "Agentforce Operations", category: "Operations", highlight: true, role: "Back-office automation — Claims, Legal, Finance" },
  ],

  // ── The burning platform (home gap section) ───────────────────────────────
  gap: {
    headline: "Two mandates. One platform that fulfills both at once.",
    subhead:  "Centene's board is asking for data investment before AI scale — and AI in production now. Salesforce is where those two mandates become the same initiative.",
    body:     "Centene's CRM transformation has stalled. Member and provider data is fragmented across health plans, subsidiaries, and functions. AI pilots are running ungoverned in Claims, procurement, and service — each one a potential compliance exposure at Centene's regulatory scale. And no single view of a member or provider exists anywhere in the enterprise, so every AI initiative inherits that fragmentation as its ceiling.",
    stats: [
      { value: "50 states",   label: "of regulatory exposure across Medicaid, Medicare, and Marketplace" },
      { value: "Fragmented",  label: "member and provider data across plans, subsidiaries, and functions" },
      { value: "Ungoverned",  label: "AI pilots in Claims, procurement, and service — each an isolated exposure" },
    ],
  },

  // ── Three chapters (home page nav cards) ─────────────────────────────────
  acts: [
    {
      number: "The Problem",
      href: "/act-1",
      title: "The Fragmented Foundation",
      tagline: "No single view. Ungoverned AI. A board demanding both at once.",
      description: "Every AI initiative Centene runs inherits the fragmentation of its data as a ceiling. That ceiling has to come down before AI can scale safely.",
    },
    {
      number: "The Foundation",
      href: "/act-2",
      title: "One Governed Intelligence Layer",
      tagline: "Data Cloud + MuleSoft + Agentforce — the context every AI action depends on.",
      description: "Data Cloud and MuleSoft turn fragmented member and provider records into one trusted 360. Agentforce governs every AI action on top of it.",
    },
    {
      number: "The Future",
      href: "/act-3",
      title: "Back-Office Automation — Now",
      tagline: "Agentforce Operations in Claims, procurement, legal, and finance.",
      description: "Production-grade digital labor applied to the highest-volume payer workflows — delivering measurable outcomes in months, not years.",
    },
  ],

  // ── Act 1: The Problem ─────────────────────────────────────────────────────
  act1: {
    meta: { title: "The Problem · Centene Executive Briefing" },
    hero: {
      eyebrow: "The Problem",
      headline: "Every AI initiative\ninherits the fragmentation.",
      subheadline: "No single view of a member or provider exists anywhere in Centene's enterprise. Teams are running AI pilots in isolation — ungoverned, unauditable, and exposed. The board is asking for data investment and AI in production simultaneously. There is no system today that connects those two demands.",
    },
    narrative: [
      {
        title: "The CRM Transformation That Stalled",
        body: "Centene's CRM initiative has stalled. Without a clear activation path, the foundational investment has not translated into operational change — and the window to build momentum around it is narrowing.",
      },
      {
        title: "Fragmented Member and Provider Data",
        body: "Member and provider context lives across health plans, subsidiaries, and functions. No unified view exists. Every AI action — in the contact center, in claims, in procurement — starts from an incomplete picture. Fragmented data isn't just a technical inconvenience; it is the ceiling on every AI investment Centene makes.",
      },
      {
        title: "Ungoverned AI Pilots — a Real Exposure",
        body: "Teams across Claims, procurement, and service are already running AI pilots in isolation. Each one is ungoverned, each one lacks an enterprise audit trail, and each one is a potential compliance and security exposure at Centene's regulatory scale — Medicaid, Medicare, and Marketplace across all 50 states.",
      },
      {
        title: "Two Board Mandates, No System That Connects Them",
        body: "Centene's leadership is being asked to invest in data and context before scaling AI, and to automate core payer operations now. Those aren't competing instructions — but without a platform that does both simultaneously, they become exactly that.",
      },
    ],
    beforeAfter: {
      eyebrow: "Before vs. After",
      title:   "What payer operations look like with a governed intelligence layer.",
      rows: [
        {
          dimension: "Member & Provider Context",
          before: "Member and provider records are fragmented across plans, subsidiaries, and functions. No single view exists. Every downstream system — including the contact center — works from an incomplete picture.",
          after: "Data Cloud and MuleSoft resolve all sources into one continuously-updated member and provider 360. Every system, including AWS telephony, works from the same trusted context.",
        },
        {
          dimension: "AI Governance",
          before: "AI pilots run independently in Claims, procurement, and service. No enterprise audit trail. No explainability layer. Each one is a compliance exposure leadership can't quantify.",
          after: "Agentforce runs as the governed harness for every AI action across the enterprise. Full audit trail. Data lineage. Explainable decisions. Board-level confidence to scale.",
        },
        {
          dimension: "Claims Operations",
          before: "Claims adjudication exceptions loop through adjustment specialists manually — rules-based decisions consuming expert capacity on repeatable work.",
          after: "Agentforce Operations triages, resolves, and routes exceptions automatically. Human review reserved for genuine edge cases. Faster cycle time, capacity redirected.",
        },
        {
          dimension: "Procurement & Sourcing",
          before: "Sourcing and vendor management run on manual intake and approval chains across a decentralized, multi-plan structure. No visibility across the enterprise.",
          after: "Agentforce Operations manages intake, vendor matching, and approval routing as a continuous automated workflow. Faster cycles, enterprise spend visibility.",
        },
      ],
    },
    metrics: [
      { value: "50 states",   label: "of regulatory exposure requiring explainable AI" },
      { value: "3 mandates",  label: "operating lines — Medicaid, Medicare, Marketplace" },
      { value: "Fragmented",  label: "member and provider data across every plan and subsidiary" },
      { value: "Ungoverned",  label: "AI pilots already in motion — each one an open exposure" },
    ],
    enablers: [
      {
        name: "Data Cloud + MuleSoft",
        role: "The unified foundation",
        description: "Turns fragmented member and provider records across Centene's health plans and subsidiaries into one trusted 360 — the context every AI action needs to be accurate.",
      },
      {
        name: "Agentforce",
        role: "The governed harness",
        description: "Every agent, every model, every automated decision runs through one governed, auditable layer. Compliance and security aren't retrofitted — they're built in.",
      },
      {
        name: "Agentforce Operations",
        role: "The back-office engine",
        description: "Production-grade digital labor applied to Claims, procurement, legal, and finance — the highest-volume, most repeatable payer workflows — delivering ROI in months.",
      },
    ],
    next: { href: "/act-2", label: "See the Governed Foundation" },
  },

  // ── Act 1 interactive flow ─────────────────────────────────────────────────
  scenarioFlow: {
    scenario: "Claims Adjudication Exception · Centene Health Plan · Medicaid Line",
    steps: [
      {
        id:      "signal",
        number:  "01",
        label:   "Signal",
        title:   "Exception flagged — triage triggered",
        summary: "Agentforce Operations detects a claims adjudication exception and begins autonomous triage.",
        detail:  "The Claims Operations Agent monitors the adjudication system in real time. When a rules-based exception is detected, it pulls the member record from Data Cloud, retrieves claim history, and begins structured triage — without routing to a specialist queue.",
        mockUI: {
          type:      "alert",
          badge:     "EXCEPTION DETECTED",
          headline:  "Claims Adjudication Exception — Medicaid",
          account:   "Centene Health Plan · Missouri",
          metric:    "Claim ID: [REDACTED]",
          submetric: "Rules-based exception · auto-triage initiated",
        },
      },
      {
        id:      "context",
        number:  "02",
        label:   "Context",
        title:   "Member 360 assembled — no system-hopping",
        summary: "Data Cloud pulls the unified member record from previously fragmented sources.",
        detail:  "Member eligibility, prior authorization history, claims history, and plan-specific adjudication rules are resolved from previously fragmented systems into a single context — available to the agent in real time, with no manual data assembly.",
        mockUI: {
          type: "metrics",
          items: [
            { label: "Member Eligibility",    value: "Active",  status: "neutral" },
            { label: "Prior Auth",            value: "On file", status: "neutral" },
            { label: "Exception Type",        value: "Rules-based", status: "warn" },
            { label: "Auto-Resolve Eligible", value: "Yes",     status: "neutral" },
          ],
        },
      },
      {
        id:      "insight",
        number:  "03",
        label:   "Resolution",
        title:   "Exception resolved — audit trail written",
        summary: "The agent resolves the exception autonomously and writes a complete audit trail.",
        detail:  "For rules-based exceptions within defined guardrails, the Claims Operations Agent applies the resolution, updates the adjudication system, and writes a full audit trail — data lineage, decision logic, and timestamp — before any human review is needed.",
        mockUI: {
          type:    "insight",
          finding: "Exception resolved autonomously",
          drivers: [
            "Rules-based exception matched to resolution template",
            "Member eligibility and prior auth confirmed via Data Cloud",
            "Full audit trail written — decision logic and data lineage captured",
          ],
          confidence: 97,
        },
      },
      {
        id:      "action",
        number:  "04",
        label:   "Escalation",
        title:   "Edge cases routed with full context",
        summary: "Genuine edge cases reach a specialist — with everything they need already assembled.",
        detail:  "When the agent determines an exception falls outside automated resolution guardrails, it escalates to a specialist — but with the member 360, claims history, and resolution rationale already assembled. No manual context-gathering required.",
        mockUI: {
          type: "document",
          items: [
            { icon: "doc",   label: "Member 360 Summary — assembled",       status: "ready" },
            { icon: "chart", label: "Exception Analysis + Decision Rationale", status: "ready" },
            { icon: "list",  label: "Escalation Context — ready for specialist", status: "ready" },
          ],
        },
      },
      {
        id:      "execution",
        number:  "05",
        label:   "Governance",
        title:   "Every decision explainable — board-ready",
        summary: "Full audit trail surfaced on demand — for compliance, regulators, or leadership review.",
        detail:  "Every AI-driven claims decision is logged with data lineage, model logic, and approval trail. Centene's compliance team can surface the reasoning behind any automated decision — at the claim level, the plan level, or the enterprise level — without building a separate audit system.",
        mockUI: {
          type:   "comparison",
          before: { label: "Without Agentforce", time: "Manual triage",  mood: "Ungoverned" },
          after:  { label: "With Agentforce",    time: "Autonomous + auditable", mood: "Board-ready" },
        },
      },
    ],
  },

  // ── Act 2: Governed Intelligence Foundation ────────────────────────────────
  data360: {
    meta: { title: "The Governed Foundation · Centene Executive Briefing" },
    hero: {
      eyebrow: "The Foundation",
      headline: "One trusted view.\nEvery plan.\nEvery member.",
      subheadline: "Data Cloud and MuleSoft turn Centene's fragmented member and provider records into one governed 360 — the context every AI action needs to be accurate, and the foundation that makes scaling AI safe instead of risky.",
    },
    narrative: [
      {
        title: "Why Fragmentation Is the Ceiling",
        body: "Every AI initiative Centene runs — in claims, in the contact center, in procurement — inherits the fragmentation of its underlying data. An agent working from an incomplete member record gives incomplete answers. A model trained on siloed plan data makes siloed decisions. The intelligence layer can only be as trustworthy as the data beneath it.",
      },
      {
        title: "What Data Cloud and MuleSoft Do for Centene",
        body: "Data Cloud ingests member eligibility, claims history, prior authorization records, and provider data from across Centene's health plans and subsidiaries — and resolves them into one continuously-updated member and provider 360. MuleSoft provides the integration fabric that connects fragmented source systems without ripping and replacing them. The result: one trusted view, across every plan, available to every downstream system.",
      },
      {
        title: "Agentforce as the Governed Harness",
        body: "Agentforce sits on top of the unified 360 as the enterprise AI harness. Every agent, every model, every automated decision — in claims, procurement, the contact center, or anywhere else — runs through one governed, auditable layer. Compliance isn't an appendix to this architecture. It's the architecture.",
      },
      {
        title: "AWS Keeps the Phones — Salesforce Governs What Happens Next",
        body: "Centene has invested in AWS for contact center telephony. That investment doesn't need to be revisited. The gap isn't the phone system — it's that nothing today gives AI decisions in or around that contact center an explainable, auditable foundation. Data Cloud provides the member context. Agentforce governs the decisions. AWS routes the calls.",
      },
    ],
    dataFlows: [
      { source: "Health Plan Systems",    signal: "Member eligibility, enrollment, and plan-specific adjudication rules", outcome: "One member 360 available to every downstream AI action" },
      { source: "Claims Systems",         signal: "Claims history, adjudication exceptions, prior authorization records",  outcome: "Agent resolves rules-based exceptions with full context, no manual triage" },
      { source: "Provider Data Sources",  signal: "Provider directory, credentialing, network status, contract terms",     outcome: "Accurate provider context for every member interaction and routing decision" },
      { source: "AWS Contact Center",     signal: "Interaction metadata, call routing context, member touchpoints",        outcome: "Every contact center decision grounded in the unified member record" },
    ],
    metrics: [
      { value: "1 record",    label: "per member and provider — across every plan and subsidiary" },
      { value: "Real-time",   label: "data freshness — no stale batch exports feeding AI decisions" },
      { value: "Full audit",  label: "trail on every AI action — data lineage, model logic, timestamp" },
      { value: "50 states",   label: "of regulatory exposure — governed from one platform" },
    ],
    next: { href: "/act-3", label: "See Back-Office Automation" },
  },

  // ── Act 3: Back-Office Automation ─────────────────────────────────────────
  act3: {
    meta: { title: "Back-Office Automation · Centene Executive Briefing" },
    hero: {
      eyebrow: "The Operations Engine",
      headline: "Production AI\nin the back office.\nNow.",
      subheadline: "Agentforce Operations goes to work immediately in Claims, procurement and sourcing, legal, and finance — the highest-volume, most repeatable payer workflows. Measurable outcomes in months. Compounding returns as the governed foundation grows.",
    },
    narrative: [
      {
        title: "Two Engines That Reinforce Each Other",
        body: "The governed intelligence foundation and back-office automation aren't sequential — they run simultaneously and compound. Back-office automation generates real operational data and trust, which strengthens the foundation. The foundation makes every new back-office deployment faster and safer to stand up. Neither is a stepping stone to the other.",
      },
      {
        title: "The CEO's Mandate, Already in Motion",
        body: "Centene's CEO has publicly committed to automating core payer operations. Agentforce Operations applies production-grade digital labor to the workflows that commitment describes — claims adjudication exceptions, procurement and sourcing, contract review, and finance close. This is not a pilot roadmap. It is the deployment path.",
      },
    ],
    scenario: {
      eyebrow:  "End-to-End Operations Flow",
      title:    "Claims exception to resolution.",
      subtitle: "Autonomous where the rules are clear. Human where judgment matters.",
      steps: [
        {
          step: "01", agent: "Claims Operations Agent",
          title: "Adjudication exception detected",
          description: "The agent monitors the claims system in real time and flags exceptions as they occur — no specialist queue, no batch triage.",
          autonomous: true, note: null,
        },
        {
          step: "02", agent: "Data Cloud Intelligence",
          title: "Member 360 assembled automatically",
          description: "Member eligibility, prior auth, claims history, and plan-specific rules are pulled from unified sources into a single resolution context.",
          autonomous: true, note: null,
        },
        {
          step: "03", agent: "Claims Operations Agent",
          title: "Rules-based exceptions resolved autonomously",
          description: "Exceptions within defined guardrails are resolved automatically, with full audit trail written before any human review is required.",
          autonomous: true, note: null,
        },
        {
          step: "04", agent: "Escalation Logic",
          title: "Edge cases escalated with full context assembled",
          description: "Genuine edge cases reach a specialist — but with the member record, exception analysis, and resolution rationale already in hand. No manual context-gathering.",
          autonomous: false, note: "Human review for complex cases — but the context work is already done.",
        },
        {
          step: "05", agent: "Governance Layer",
          title: "Full audit trail — explainable on demand",
          description: "Every automated decision is logged with data lineage, decision logic, and timestamp. Surfaceable for compliance review, regulatory examination, or board oversight.",
          autonomous: true, note: null,
        },
      ],
    },
    outcomes: [
      { metric: "[TODO: approved proof point]", label: "claims exceptions resolved without specialist triage" },
      { metric: "[TODO: approved proof point]", label: "faster procurement cycle time" },
      { metric: "[TODO: approved proof point]", label: "reduction in contract review cycle" },
      { metric: "Board-ready",                  label: "audit trail on every AI-driven decision" },
    ],
    vision: "Centene doesn't have to choose between investing in data and context or automating operations now — Salesforce is the platform where both happen together, starting immediately in the back office and compounding into the enterprise-wide intelligence foundation Centene's board is asking for.",
    workflowComparison: {
      title:    "The same outcome. A governed way of getting there.",
      subtitle: "Claims adjudication exception handling — one of the highest-volume, most repeatable workflows in Centene's back office.",
      human: {
        label: "Without Agentforce Operations",
        stat:  "Manual triage · siloed context · no audit trail",
        steps: [
          { actor: "Specialist", action: "Exception routed to queue — waits for assignment", time: "Day 1" },
          { actor: "Specialist", action: "Manually pulls member record from multiple plan systems", time: "Day 1-2" },
          { actor: "Specialist", action: "Reviews adjudication rules, determines resolution path", time: "Day 2-3" },
          { actor: "Specialist", action: "Resolves exception, logs outcome — no structured audit trail", time: "Day 3-4" },
        ],
      },
      agentic: {
        label: "With Agentforce Operations",
        stat:  "Autonomous resolution · governed · auditable",
        steps: [
          { agent: "Claims Operations Agent",  action: "Exception detected in real time — triage begins immediately", autonomous: true },
          { agent: "Data Cloud",               action: "Member 360 assembled from unified sources — no manual pulls", autonomous: true },
          { agent: "Claims Operations Agent",  action: "Rules-based exception resolved autonomously within guardrails", autonomous: true },
          { agent: "Governance Layer",         action: "Full audit trail written — data lineage, logic, timestamp captured", autonomous: true },
        ],
      },
    },
    enablers: [
      {
        name: "Agentforce Operations",
        tagline: "The back-office automation engine",
        description: "Applies production-grade digital labor to Claims, procurement and sourcing, legal, and finance — the highest-volume, most repeatable payer workflows — with outcomes measurable in months.",
        actions: [
          "Triages and resolves claims adjudication exceptions autonomously",
          "Manages procurement intake, vendor matching, and approval routing",
          "Standardizes contract intake and finance workflows across subsidiaries",
        ],
      },
      {
        name: "Data Cloud + MuleSoft",
        tagline: "The unified intelligence foundation",
        description: "Turns fragmented member and provider records across Centene's plans and subsidiaries into one trusted 360 — the context every AI action reads from.",
        actions: [
          "Resolves member and provider data from every plan and subsidiary into one record",
          "Real-time freshness — no stale batch exports feeding AI decisions",
          "Governs data access across every downstream system, including AWS telephony",
        ],
      },
      {
        name: "Agentforce",
        tagline: "The governed enterprise AI harness",
        description: "Every agent, every model, every automated decision runs through one governed, auditable layer — compliance built in, not bolted on.",
        actions: [
          "Full audit trail on every AI-driven decision — data lineage, logic, timestamp",
          "Explainable decisions surfaceable for compliance, regulatory, or board review",
          "Scales to every back-office function without compounding compliance risk",
        ],
      },
    ],
    next: { href: "/use-cases", label: "Explore Use Cases" },
  },

  // ── Use Cases ──────────────────────────────────────────────────────────────
  useCases: {
    meta: { title: "Use Cases · Centene Executive Briefing" },
    headline: "Agentforce Operations for Centene",
    opening:  "Five use cases, two engines. The back-office automation delivers ROI immediately. The governed intelligence foundation makes every deployment safer and faster to stand up. Neither waits for the other.",
    cases: [
      {
        id: "case-1",
        title: "Claims Operations Automation",
        challenge: "Claims adjudication exceptions and rework loops consume adjustment specialists' time on repeatable, rules-based decisions. The same patterns recur across plans with no automation layer to handle them — specialist capacity goes to work that doesn't require specialist judgment.",
        what: "Agentforce Operations monitors the adjudication system in real time, triages exceptions as they occur, resolves rules-based cases autonomously within defined guardrails, and routes genuine edge cases to specialists — with member context already assembled and the full decision audit trail already written.",
        systems: ["Claims System", "Data Cloud", "MuleSoft", "Adjudication Platform"],
        workflow: "Exception detected in claims system → member 360 assembled from Data Cloud → rules-based resolution applied autonomously → audit trail written → edge cases escalated with full context → specialist reviews and closes.",
        value: "Faster claims cycle time, adjuster capacity redirected to complex cases, full audit trail on every AI-driven resolution.",
      },
      {
        id: "case-2",
        title: "Procurement & Sourcing Automation",
        challenge: "Sourcing and vendor management run on manual intake and approval chains across Centene's decentralized, multi-plan structure. No enterprise-wide spend visibility. Approval cycles are slow, inconsistent, and disconnected from one plan to the next.",
        what: "Agentforce Operations manages procurement intake, vendor matching, and approval routing as a continuous automated workflow — surfacing enterprise-wide spend context from Data Cloud and routing approvals through standardized chains regardless of which plan or subsidiary is originating the request.",
        systems: ["Procurement System", "Data Cloud", "MuleSoft", "ERP"],
        workflow: "Sourcing request submitted → Data Cloud surfaces vendor history and spend context → Agentforce Operations matches to qualified vendors → approval routing initiated → approvers notified with full context → procurement cycle closed.",
        value: "Faster procurement cycles, enterprise-wide spend visibility across a multi-plan structure, consistent governance regardless of originating subsidiary.",
      },
      {
        id: "case-3",
        title: "Legal & Finance Operations",
        challenge: "Contract review and finance close processes are manual and siloed across Centene's subsidiaries. Each entity follows its own process. Risk flags are inconsistent. Finance close timelines vary. The complexity of Centene's subsidiary structure makes standardization difficult without a platform that spans it.",
        what: "Agentforce Operations standardizes contract intake and review across the enterprise — routing contracts through consistent review workflows, flagging risk automatically, and surfacing context for reviewers. Finance close workflows are automated and made consistent across subsidiaries.",
        systems: ["Contract Management", "Finance Systems", "Data Cloud", "MuleSoft"],
        workflow: "Contract submitted → Agentforce Operations initiates standard review workflow → risk flags surfaced automatically → reviewer notified with full context → approval or escalation → outcome logged with audit trail.",
        value: "Reduced cycle time, consistent governance across a complex subsidiary structure, finance close confidence across the enterprise.",
      },
      {
        id: "case-4",
        title: "Governed Enterprise AI Harness",
        challenge: "AI pilots are already running across Centene's business units — in Claims, procurement, and service — each one ungoverned, each one lacking an enterprise audit trail. At Centene's regulatory scale, operating across Medicaid, Medicare, and Marketplace in all 50 states, ungoverned AI decisions are not a future risk. They are a present one.",
        what: "Agentforce runs as the governed harness for every AI action across the enterprise. Every agent, every model, every automated decision runs through one secured, auditable layer — with full data lineage, decision logic, and explainability built in. New AI deployments are faster and safer to stand up because the governance plane already exists.",
        systems: ["Agentforce Platform", "Data Cloud", "Einstein Trust Layer", "All downstream systems"],
        workflow: "AI action initiated → request routes through Agentforce governance layer → data lineage and context assembled → decision executed within approved guardrails → full audit trail written → explainable on demand for compliance or regulatory review.",
        value: "Board-level confidence to scale AI without compounding compliance risk. Every AI decision explainable on demand. Ungoverned pilots replaced by governed production deployments.",
      },
      {
        id: "case-5",
        title: "Member & Provider 360",
        challenge: "Member and provider context is fragmented across Centene's plans, subsidiaries, and systems. No single view of a member or provider exists anywhere in the enterprise. Every downstream AI action — including in the AWS contact center — starts from an incomplete picture, and every AI investment inherits that fragmentation as its ceiling.",
        what: "Data Cloud and MuleSoft resolve member and provider records from across Centene's entire enterprise into one continuously-updated 360 — available to every downstream system, including AWS telephony, without ripping or replacing existing infrastructure.",
        systems: ["Data Cloud", "MuleSoft", "Health Plan Systems", "AWS Contact Center", "Provider Directory"],
        workflow: "Source systems connected via MuleSoft → Data Cloud resolves and deduplicates records → unified member and provider 360 continuously updated → downstream systems — contact center, claims, procurement, AI agents — read from one trusted source.",
        value: "The foundational context that makes every future AI investment more accurate. AWS keeps routing calls. Every decision around those calls is grounded in trusted data.",
      },
    ],
    beforeAfter: {
      headline: "The workflow Agentforce Operations changes first.",
      workflows: [
        {
          title: "Claims Exception Handling",
          before: "Exception enters the specialist queue. Specialist pulls the member record from multiple plan systems manually. Reviews adjudication rules, determines resolution, logs the outcome. No structured audit trail. Same pattern repeats thousands of times a week.",
          after: "Agentforce Operations detects the exception in real time, assembles the member 360 from Data Cloud, resolves rules-based exceptions autonomously, routes edge cases with context already assembled, and writes a full audit trail — before the queue even populates.",
        },
        {
          title: "Procurement Intake",
          before: "Sourcing request submitted to the relevant plan or subsidiary. Manual routing through approval chains. No cross-plan vendor visibility. Approval cycles are slow and inconsistent. Finance has no enterprise-wide spend picture until the quarter closes.",
          after: "Agentforce Operations receives the request, surfaces vendor history and enterprise spend context from Data Cloud, routes approvals through standardized chains, and closes the procurement cycle — consistently, across every plan and subsidiary.",
        },
      ],
    },
    valueLevers: {
      headline: "Where the Value Accrues",
      disclaimer: "The goal isn't more AI experiments. The goal is a payer that can say every AI decision is governed, every member record is trusted, and every back-office workflow that doesn't require human judgment is already automated.",
      levers: [
        { title: "Claims Efficiency",      description: "Rules-based exceptions resolved autonomously — adjuster capacity redirected to complex cases where judgment matters." },
        { title: "Procurement Speed",      description: "Faster cycles and enterprise spend visibility across a decentralized, multi-plan structure." },
        { title: "Governance at Scale",    description: "Every AI action runs through one auditable layer — board-level confidence to scale without compounding compliance exposure." },
        { title: "Foundation Compounding", description: "Every new back-office deployment is faster and safer to stand up because the governed member and provider 360 already exists." },
      ],
    },
  },

  // ── Business Case ──────────────────────────────────────────────────────────
  businessCase: {
    meta: { title: "Business Case · Centene Executive Briefing" },
    headline: "The Business Case for Centene",
    subhead:  "Two engines that compound. One platform that fulfills both board mandates at once.",
    investmentLines: [
      { product: "Data Cloud + MuleSoft",        stage: "Enterprise Member & Provider 360", status: "[TODO: current Salesforce relationship status]" },
      { product: "Agentforce Operations",         stage: "Claims, Procurement, Legal, Finance", status: "Production deployment — immediate back-office ROI" },
      { product: "Agentforce Governance Harness", stage: "Enterprise AI Harness",               status: "Replaces ungoverned pilots with auditable production" },
    ],
    valueUnlocked: [
      {
        label: "Claims Automation",
        value: "[TODO: approved proof point]",
        description: "Rules-based claims adjudication exceptions resolved autonomously — specialist capacity redirected to complex cases. [TODO: volume and cost-per-exception benchmarks approved by account team].",
      },
      {
        label: "Procurement Efficiency",
        value: "[TODO: approved proof point]",
        description: "Faster procurement cycles and enterprise spend visibility across Centene's decentralized multi-plan structure. [TODO: cycle time and spend visibility benchmarks].",
      },
      {
        label: "Governance Risk Reduction",
        value: "Quantifiable",
        description: "Every ungoverned AI pilot is a compliance and regulatory exposure at Centene's scale. Replacing isolated pilots with one governed harness converts open-ended risk into a controlled, auditable posture. [TODO: legal/compliance team to quantify exposure value].",
      },
      {
        label: "Foundation ROI",
        value: "Compounding",
        description: "Every new AI deployment is faster and cheaper to stand up because the governed member and provider 360 already exists. The foundation investment amortizes across every future use case.",
      },
    ],
    clientZeroNote: "Centene operates in one of the most regulated corners of healthcare — Medicaid, Medicare, and Marketplace across all 50 states. Any AI strategy that can't show its work doesn't survive a board or regulator review. The case for Salesforce isn't just operational efficiency. It's the only architecture that lets Centene say yes to scaling AI without saying yes to unmanaged risk.",
    windowNote: "Centene's AI pilots are already in motion — ungoverned, isolated, and accumulating compliance exposure with every iteration. The window to establish the governance layer before that exposure compounds is open now, not after the next audit cycle.",
    ask: "The Integrated Ask",
    askNote: "Data Cloud, MuleSoft, Agentforce Operations, and the governance harness are four components that tell one story: a payer that can automate its back office immediately, scale AI safely, and give its board confidence that every AI decision is explainable on demand. Selling them separately means a deployment that's incomplete by design — and a governance gap that remains open.",
  },

  // ── Pilot Plan ────────────────────────────────────────────────────────────
  pilotPlan: {
    meta: { title: "Next Steps · Centene Executive Briefing" },
    headline: "The Natural Next Step",
    cta: "A working session with Centene's data and operations leadership to map the first Agentforce Operations use case against a live back-office workflow — with the governed foundation architecture running in parallel.",
    phases: [
      {
        phase: "Phase 1",
        title: "Align",
        weeks: "Weeks 1–3",
        steps: [
          "Working session with Centene's data and operations leadership — identify the first Agentforce Operations use case (Claims or Procurement) against a live back-office workflow.",
          "Map current-state exception volumes and cycle times for the selected workflow — establish the baseline that outcomes will be measured against.",
          "Confirm Data Cloud architecture for member and provider 360 — identify source systems, integration points via MuleSoft, and data residency requirements.",
          "Align legal and compliance stakeholders on the governance harness architecture — establish the audit trail and explainability requirements for the pilot.",
        ],
      },
      {
        phase: "Phase 2",
        title: "Connect",
        weeks: "Weeks 4–8",
        steps: [
          "MuleSoft connects the selected back-office source systems to Data Cloud — member and provider 360 begins populating.",
          "Agentforce Operations configured for the selected workflow — define resolution guardrails, escalation rules, and audit trail requirements.",
          "Einstein Trust Layer validation — confirm data lineage, PII handling, and audit trail meet Centene's regulatory standards.",
          "Parallel track: governance harness architecture validated against Centene's existing ungoverned AI pilots — define migration path.",
        ],
      },
      {
        phase: "Phase 3",
        title: "Launch",
        weeks: "Weeks 9–12",
        steps: [
          "Go live with Agentforce Operations on the selected back-office workflow — monitor resolution rate, cycle time, escalation rate, and audit trail completeness.",
          "Week 10 review with data and operations leadership — adoption curve, resolution quality, governance posture.",
          "Document outcomes — build expansion business case for the next workflow (Procurement if Claims was Phase 1, or Legal/Finance).",
          "Present full governed foundation + operations automation roadmap to executive leadership — both mandates fulfilled from one platform.",
        ],
      },
    ],
  },

  // ── Specialized Agents ────────────────────────────────────────────────────
  agents: {
    meta: { title: "Operations Agents · Centene Executive Briefing" },
    headline: "The agents built for Centene's back office.",
    opening: "Purpose-built for the highest-volume, most repeatable payer workflows — each one governed, each one auditable, each one deployable against a live workflow immediately.",
    categories: [
      { id: "operations", label: "Operations",   count: 3 },
      { id: "finance",    label: "Finance",      count: 1 },
      { id: "platform",   label: "Platform",     count: 1 },
    ] as { id: AgentCategory; label: string; count: number }[],
    roster: [
      {
        id: "claims-operations",
        name: "Claims Operations Agent",
        category: "operations" as AgentCategory,
        tagline: "I triage, resolve, and route claims exceptions automatically — with a full audit trail on every decision.",
        description: "Monitors the adjudication system in real time, pulls the unified member record from Data Cloud, resolves rules-based exceptions within defined guardrails, and routes edge cases to specialists with context already assembled. Every decision is logged with data lineage, resolution logic, and timestamp.",
      },
      {
        id: "procurement-agent",
        name: "Procurement & Sourcing Agent",
        category: "operations" as AgentCategory,
        tagline: "I manage intake, vendor matching, and approval routing as one continuous automated workflow.",
        description: "Receives sourcing requests, surfaces vendor history and enterprise spend context from Data Cloud, matches to qualified vendors, and routes approvals through standardized chains — consistently, across every Centene plan and subsidiary.",
      },
      {
        id: "contract-review",
        name: "Contract Review Agent",
        category: "operations" as AgentCategory,
        tagline: "I route, review, and flag contracts for risk automatically — before a lawyer opens the file.",
        description: "Routes contracts through standardized intake workflows, surfaces risk flags automatically, and assembles reviewer context — reducing cycle time and making governance consistent across Centene's complex subsidiary structure.",
      },
      {
        id: "finance-close",
        name: "Finance Close Agent",
        category: "finance" as AgentCategory,
        tagline: "I make finance close consistent across every Centene subsidiary — automatically.",
        description: "Automates and standardizes finance close workflows across subsidiaries, surfacing exceptions and discrepancies to the right reviewers with context already assembled. Close confidence without manual coordination.",
      },
      {
        id: "governance-harness",
        name: "AI Governance Agent",
        category: "platform" as AgentCategory,
        tagline: "I make every AI decision across the enterprise explainable on demand.",
        description: "Runs as the governed harness layer for every AI action across Centene's enterprise. Full data lineage, decision logic, and audit trail on every automated decision — surfaceable for compliance review, regulatory examination, or board oversight.",
      },
    ] as SpecializedAgent[],
  },

  // ── Architecture ──────────────────────────────────────────────────────────
  architecture: {
    meta: { title: "Architecture · Centene Executive Briefing" },
    headline: "One governed platform. Five layers. Every payer workflow covered.",
    opening: "This isn't a technology diagram — it's the operating model that connects Centene's existing infrastructure to governed AI automation, without replacing anything that's already working.",
    layers: [
      {
        name: "Outcomes",
        tagline: "What the board sees",
        products: ["Claims Efficiency", "Procurement Speed", "Regulatory Confidence", "AI Governance"],
        color: "var(--brand-primary)",
      },
      {
        name: "Work Surfaces",
        tagline: "Where operations teams interact with agents",
        products: ["Salesforce UI", "AWS Contact Center", "Back-Office Portals", "Compliance Dashboards"],
        color: "var(--brand-primary)",
      },
      {
        name: "Agent Layer",
        tagline: "Autonomous operations — governed by design",
        products: ["Agentforce Operations", "Claims Agent", "Procurement Agent", "Governance Harness"],
        color: "var(--brand-primary)",
      },
      {
        name: "Intelligence",
        tagline: "Reasoning grounded in trusted data",
        products: ["Einstein AI", "LLM Orchestration", "Einstein Trust Layer", "Audit Trail Engine"],
        color: "var(--brand-primary)",
      },
      {
        name: "Data Foundation",
        tagline: "One trusted member and provider 360",
        products: ["Data Cloud", "MuleSoft Integration", "Identity Resolution", "Zero Copy Architecture"],
        color: "var(--brand-primary)",
      },
      {
        name: "Systems of Record",
        tagline: "Existing infrastructure — connected, not replaced",
        products: ["Health Plan Systems", "Claims Platform", "AWS Telephony", "ERP / Finance Systems"],
        color: "var(--brand-primary)",
      },
    ] as ArchLayer[],
    note: "Zero copy. Zero rip-and-replace. AWS keeps routing calls. Every layer builds on Centene's existing infrastructure — nothing here requires replacing what already works.",
  },

  // ── Strategy matrix ────────────────────────────────────────────────────────
  strategy: {
    meta: { title: "Strategy · Centene Executive Briefing" },
    headline: "From fragmented to governed. The Centene transformation framework.",
    opening: "Four capabilities. Each with a clear before and after. Both board mandates fulfilled — from one platform, simultaneously.",
    matrixLabel: "The Governed Intelligence Framework",
    rows: [
      {
        dimension: "Trust the Data",
        from: "Member and provider data lives in fragmented systems across health plans, subsidiaries, and functions. No single view exists. Every AI initiative inherits that fragmentation as its ceiling.",
        to: "Data Cloud and MuleSoft resolve every source into one continuously-updated member and provider 360. Every downstream system — including AWS telephony — works from the same trusted context.",
        poweredBy: ["Data Cloud", "MuleSoft", "Identity Resolution"],
      },
      {
        dimension: "Govern the AI",
        from: "AI pilots run ungoverned across business units — each one isolated, each one lacking an enterprise audit trail. A real compliance and regulatory exposure at Centene's scale.",
        to: "Agentforce runs as the governance harness for every AI action. Full data lineage, decision logic, and audit trail — explainable on demand for compliance, regulators, or the board.",
        poweredBy: ["Agentforce", "Einstein Trust Layer", "Data Cloud"],
      },
      {
        dimension: "Automate the Back Office",
        from: "Claims adjudication exceptions, procurement approvals, contract review, and finance close are manual, siloed across subsidiaries, and inconsistent. Specialist capacity goes to repeatable work.",
        to: "Agentforce Operations handles rules-based work autonomously — triage, resolution, routing — with full audit trail. Specialists focus on cases that require judgment.",
        poweredBy: ["Agentforce Operations", "Data Cloud", "MuleSoft"],
      },
      {
        dimension: "Scale Without Risk",
        from: "Every new AI deployment adds to the compliance exposure. There is no enterprise layer that makes the next initiative faster, safer, or more explainable than the last.",
        to: "The governed foundation and operations engine compound together. Every new deployment is faster because the 360 already exists. Every AI action is safe because the governance layer is already in place.",
        poweredBy: ["Agentforce", "Data Cloud", "Agentforce Operations"],
      },
    ] as StrategyRow[],
    closing: "This is how Centene fulfills both board mandates simultaneously — not by sequencing them, but by building a platform where they are the same initiative.",
  },

  // ── Proof (results by function) ───────────────────────────────────────────
  proof: {
    meta: { title: "Results · Centene Executive Briefing" },
    headline: "[TODO: approved proof points for Centene's functions]",
    opening: "The placeholders below mark where customer-approved evidence belongs. No metrics have been fabricated — each [TODO] flags a proof point to be sourced and approved before use.",
    functions: [
      {
        id: "claims",
        name: "Claims Operations",
        stats: [
          { value: "[TODO]", label: "claims exceptions resolved autonomously — approved proof point needed" },
          { value: "[TODO]", label: "reduction in adjudication cycle time" },
        ],
        agentCapabilities: [
          "Claims Operations Agent triages adjudication exceptions in real time — no specialist queue required",
          "Member 360 assembled automatically from Data Cloud — no manual record pulls",
          "Full audit trail written on every automated resolution — explainable on demand",
        ],
        results: [
          { metric: "[TODO]", label: "exceptions resolved without specialist triage" },
          { metric: "[TODO]", label: "faster cycle time" },
          { metric: "Full",   label: "audit trail on every AI-driven claims decision" },
        ],
      },
      {
        id: "procurement",
        name: "Procurement & Sourcing",
        stats: [
          { value: "[TODO]", label: "faster procurement cycles — approved proof point needed" },
          { value: "[TODO]", label: "enterprise spend visibility improvement" },
        ],
        agentCapabilities: [
          "Procurement & Sourcing Agent manages intake, vendor matching, and approval routing end-to-end",
          "Enterprise spend context surfaced from Data Cloud across all plans and subsidiaries",
          "Standardized approval chains applied consistently regardless of originating entity",
        ],
        results: [
          { metric: "[TODO]", label: "reduction in procurement cycle time" },
          { metric: "[TODO]", label: "spend visibility across plans and subsidiaries" },
          { metric: "Consistent", label: "governance across the multi-plan structure" },
        ],
      },
      {
        id: "governance",
        name: "AI Governance",
        stats: [
          { value: "50 states",  label: "of regulatory exposure — governed from one platform" },
          { value: "One layer",  label: "replacing multiple isolated, ungoverned AI pilots" },
        ],
        agentCapabilities: [
          "Every AI action across the enterprise runs through one governed, auditable harness",
          "Full data lineage and decision logic captured on every automated decision",
          "Explainable AI — any decision surfaceable for compliance, regulatory, or board review",
        ],
        results: [
          { metric: "Explainable", label: "AI decisions on demand — for compliance or the board" },
          { metric: "One",         label: "governance layer replacing isolated ungoverned pilots" },
          { metric: "Built in",    label: "not retrofitted — compliance is the architecture" },
        ],
      },
    ] as ProofFunction[],
  },

  // ── Demo library ──────────────────────────────────────────────────────────
  demos: [
    {
      id: "claims-operations-demo",
      title: "Claims Operations Agent — Live Demo",
      description: "Watch the Claims Operations Agent triage and resolve a claims adjudication exception end-to-end — with a full audit trail, in the time it takes to describe the old process.",
      category: "agentforce" as DemoCategory,
      embedUrl: "https://play.vidyard.com/PLACEHOLDER",
      featured: true,
    },
    {
      id: "member-360-demo",
      title: "Member & Provider 360 — Data Cloud",
      description: "See a unified member record assembled live from previously disconnected sources — eligibility, claims history, prior auth, and provider context resolved into one view.",
      category: "data" as DemoCategory,
      embedUrl: "https://play.vidyard.com/PLACEHOLDER",
    },
    {
      id: "governance-audit-demo",
      title: "Agentforce Governance — Audit Trail Demo",
      description: "An audit trail surfaced live for an AI-driven decision — showing the data lineage and approval logic behind it. The board-level confidence story.",
      category: "platform" as DemoCategory,
      embedUrl: "https://play.vidyard.com/PLACEHOLDER",
    },
  ] as DemoVideo[],

  // ── Account team ──────────────────────────────────────────────────────────
  team: [
    {
      name:        "Aubrey Caldwell",
      role:        "Named Account Executive",
      group:       "sales" as TeamGroup,
      description: "Enterprise Account Director for Centene — primary Salesforce relationship owner.",
      email:       "acaldwell@salesforce.com",
      // No photo available — will render initials
    },
    {
      name:        "Matt Kramer",
      role:        "Named Account Executive",
      group:       "sales" as TeamGroup,
      description: "Named Account Executive supporting the Centene relationship.",
      email:       "kramer.matthew@salesforce.com",
      // No photo available — will render initials
    },
  ] as TeamMember[],

  // ── Agent Tracker ─────────────────────────────────────────────────────────
  agentTracker: {
    meta: { title: "Agent Tracker · Centene Corporation Executive Briefing" },
    platformMilestones: [] as {
      id: string;
      name: string;
      launched: string;
      description: string;
      stats: { value: string; label: string }[];
      highlights: string[];
    }[],
    hero: {
      eyebrow: "Agentforce in Motion",
      headline: "3 agents.\n1 live.\n2 in motion.",
      subheadline: "A live view of every Agentforce agent across Centene Corporation — what's running, what's in pilot, and what's coming next.",
    },
    successMetrics: [
      { value: "1",        label: "agent in production",       sublabel: "Identity Assist, live since Oct 2025" },
      { value: "2",        label: "active pilots + planned",    sublabel: "Knowledge Mgmt Agent Assist, Fidelis Voice" },
      { value: "~1,000",   label: "CSM agents on Agentforce",   sublabel: "Using Identity Assist daily" },
      { value: "Oct 2025", label: "first agent go-live",        sublabel: "Identity Assist" },
    ],
    agents: [
      {
        id: "identity-assist",
        status: "live" as const,
        avatar: "/images/agent-avatar-1.png",
        name: "Centene Agentforce Identity Assist",
        tagline: "I diagnose login and plan-access issues in real time so your call center agents can resolve them on the first call.",
        entity: "Centene Corporation (Wellcare / Contact Center)",
        function: "Member Identity & Login Support",
        description: "Embedded on the internal troubleshooting page used by call center agents. Agentforce receives the member ID, queries Centene's identity system to diagnose the issue, recommends account unlocks or email-suppression actions, and executes the API calls on agent confirmation. Surfaces relevant knowledge articles for manual steps and logs a full conversation history to Snowflake for reporting.",
        goLive: "October 2025",
        metrics: [
          { value: "~1,000",  label: "CSM resources using it daily" },
          { value: "12,500+", label: "monthly login-related calls handled" },
          { value: "1,100+",  label: "Day-1 agent interactions" },
          { value: "5%",      label: "call handle-time reduction" },
        ],
        highlights: [
          "Built and delivered in 10 weeks, kickoff to production.",
          "Only two minor issues reported at go-live, both resolved on the client side.",
          "\"This is evidence of how they value our professional relationship and our long-term success.\" — Centene Executive Sponsor",
          "Executive dashboards live, giving Centene ongoing usage insight and KPIs.",
        ],
      },
      {
        id: "knowledge-management-agent-assist",
        status: "pilot" as const,
        avatar: "/images/agent-avatar-2.png",
        name: "Knowledge Management Agent Assist",
        tagline: "I surface the right knowledge article to contact center associates the moment they need it.",
        entity: "Centene Corporation (Contact Center)",
        function: "Contact Center Knowledge & Case Support",
        description: "An Agentforce Service Agent embedded in a Knowledge Portal built on Experience Cloud, launched ahead of Open Enrollment as the foundation for a broader contact center transformation. Includes a companion provider CRM component now at ~200 users, with assets designed to be reusable as Centene migrates its contact center onto Salesforce.",
        goLive: "Active POC · April 2025",
        metrics: [
          { value: "~200", label: "provider CRM users" },
          { value: "TODO", label: "deflection / resolution metric" },
        ],
        highlights: [
          "Launched ahead of Open Enrollment as a foundation for contact center transformation.",
          "Status and headline metrics not yet confirmed — flagged for follow-up with the account team.",
        ],
      },
      {
        id: "fidelis-agentforce-voice-pilot",
        status: "planned" as const,
        avatar: "/images/agent-avatar-3.png",
        name: "Fidelis Agentforce Voice Pilot",
        tagline: "I'll answer and route Fidelis member calls autonomously once the sandbox is live.",
        entity: "Fidelis Care (NY)",
        function: "Contact Center Voice Deflection",
        description: "A planned Agentforce Voice pilot for the Fidelis NY line of business, using the Fidelis Lightning migration as a repeatable 'chassis' for accelerated deployment. Immediate technical focus is securing Salesforce Voice + Agentforce licenses for the Fidelis sandbox to kick off the pilot.",
        goLive: "TODO — timeline scoped, target date TBD",
        metrics: [
          { value: "TODO", label: "target call deflection %" },
        ],
        highlights: [
          "Licensing and sandbox setup currently in progress — pilot not yet started.",
          "Also under discussion: Amazon Connect + Service Cloud Voice integration for assistive AI at Fidelis.",
        ],
      },
    ],
  },

  // ── Agentforce Embedded Chat ──────────────────────────────────────────────
  // Leave as null — to be configured when Salesforce org details are available
  agentforce: null as null | {
    orgId: string;
    deploymentDevName: string;
    orgUrl: string;
    scrt2Url: string;
    label: string;
  },

  // ── Agent Simulator ───────────────────────────────────────────────────────
  agentSimulator: null as null | {
    eyebrow: string;
    headline: string;
    headlineAccent?: string;
    description: string;
    features?: string[];
    url: string;
    ctaLabel: string;
    ctaSublabel?: string;
    mockChannel?: string;
    mockChannelSub?: string;
    mockMessages: {
      actor: "user" | "agent";
      name: string;
      text: string;
      time: string;
      done?: boolean;
      active?: boolean;
    }[];
  },

  // ── CTA ────────────────────────────────────────────────────────────────────
  cta: {
    headline:  "The back office doesn't need to wait for the board mandate to land.",
    body:      "Agentforce Operations deploys immediately against Claims, procurement, or legal workflows — while the governed member and provider foundation builds in parallel. Both board mandates, one platform, one conversation.",
    primary:   { label: "Talk to the Team",      href: "/account-team" },
    secondary: { label: "See the Next Steps",    href: "/pilot" },
  },
};
