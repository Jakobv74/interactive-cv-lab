import { AssessmentPage } from '../types';

// T-3 curated transcripts — sourced from the four real AI assessments (2026-06-11).
// Source files: GPT OPINION.txt (ChatGPT), GEMINI OPINION.txt (Gemini, the
// "Comprehensive Analysis" — had access to project artefacts), PERPLEXITY OPINION.txt
// (Perplexity — [perplexity]-cited, profile-only), and the Claude session capture
// ("a consistent instinct to wrap unpredictable AI behaviour…").
// Honesty filter applied per content-honesty-rules.md + spec CR-1..CR-4:
//   - Stem Cell Agents framed research-validated, not production (CR-2)
//   - Trading architecture framed planning-stage, zero production code (CR-2)
//   - No revenue figures; 47-vehicles + 90 hrs/month are approved CV anchors (CR-3)
//   - Helix NOT named; streaming-supervision kept as a concept, not a shipped system
//   - No founder/solo-entrepreneur overclaim; dealership tools framed as operational, not a venture
// verificationStatus stays 'source_backed' — final 'verified_public' is Jakob's CR sign-off (spec §7.1).

export const assessmentPages: AssessmentPage[] = [
  {
    id: 'chatgpt',
    model: 'chatgpt',
    name: 'ChatGPT',
    title: 'Controlled autonomy',
    summary:
      "ChatGPT's consolidated read across the conversation history: a commercial operator who decomposes messy workflows into governed AI systems.",
    evaluates: 'Core identity, systems decomposition, governed automation, and the commercial-to-technical bridge.',
    promptContext:
      "Based on everything in our history — my projects, my background, how I work — what's the most accurate picture of me?",
    methodology:
      'Saved ChatGPT output, curated for length and clarity. Not a live, endorsed, or independently verified assessment.',
    caution:
      "Claims about specific systems are the model's framing of work that is largely prototype or concept stage. Commercial anchors (47-vehicle month, 90+ hours/month saved) are CV-sourced.",
    takeaways: ['Governed automation over raw autonomy', 'Workflow decomposition as a habit', 'Operator-builder intersection'],
    relatedEvidence: ['interactive-cv'],
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'source_backed',
    verificationStatus: 'source_backed',
    evidenceType: 'assessment',
    featured: true,
    messages: [
      {
        role: 'user',
        content:
          "Based on everything in our conversation history — my projects, my background, how I work — what's the most accurate picture of me? What's the core identity?",
      },
      {
        role: 'assistant',
        content:
          `You come across as a rare mix of commercial operator, systems thinker, and AI architect. The most accurate picture isn't "car salesperson who likes tech" or "aspiring developer" — it's more specific: you see messy human workflows, decompose them into systems, then design AI and software layers to make those systems faster, safer, clearer, and more autonomous. That's the core identity.\n\nThe clearest theme in your thinking is controlled autonomy. You don't just want AI to do things — you want systems that can act, but within boundaries. It shows up everywhere: code generation, but with audit trails; automation, but with rollback; debugging, but with loop detection; local file access, but with security monitoring; autonomy, but with manual, assisted, and full-autonomous modes. A lot of people chase automation. You keep coming back to governed automation.\n\nYour strongest recurring ideas are architectural: a local autonomous software engineer that plans work and structures projects end-to-end rather than just chatting; a dev-agent pipeline that runs prompt → plan → generate → save → review; closed-loop debugging that connects code generation, runtime feedback, and correction; AI loop-and-drift detection that notices when a system is spiralling or losing the original problem; and audit-trail, rollback, and dependency-graph thinking treated as first-class infrastructure. The pattern underneath all of them is the same instinct: make the clever part traceable and reversible.\n\nYour commercial background is the proof layer, not a side note. A rapid promotion to Deputy Sales Manager, FCA-regulated finance, Motability customers, a 47-vehicle month, and automation that reclaimed over 90 hours of manual work a month — that's evidence you understand operational pressure as well as system design. A lot of technical people build tools without understanding real pressure; a lot of commercial people can't design the system layer. You sit between the two, and that intersection — not any single project — is the defensible brand. Cleanest framing: commercial operator turned AI systems architect, building controlled autonomy for real workflows.`,      },
    ],
  },
  {
    id: 'claude',
    model: 'claude',
    name: 'Claude',
    title: 'Determinism at the core, intelligence at the edges',
    summary:
      "Claude's read of the whole ecosystem: a containment-first instinct that wraps unpredictable AI in deterministic, auditable scaffolding.",
    evaluates: 'Operating philosophy, governance discipline, originality vs competence, and evidence maturity.',
    promptContext:
      "Look across my whole ecosystem — projects, governance, the way I build. What's the through-line, and what's genuinely distinctive?",
    methodology:
      'Saved Claude session analysis, curated for length. Presented as model commentary, not a live or verified audit.',
    caution:
      'Research-stage concepts (Stem Cell Agents, streaming supervision) are flagged as research-validated or conceptual, not deployed. The strongest hard proof is the deployed 90+ hours/month automation.',
    takeaways: ['Containment-first by default', 'Production-grade governance for a solo estate', 'Honest about concept vs deployed'],
    relatedEvidence: ['interactive-cv', 'local-ops'],
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'source_backed',
    verificationStatus: 'source_backed',
    evidenceType: 'assessment',
    featured: true,
    messages: [
      {
        role: 'user',
        content:
          "Look across my whole ecosystem — the projects, the governance, the way I build. What's the through-line, and what's genuinely distinctive versus just competent?",
      },
      {
        role: 'assistant',
        content:
          `What stands out most is a consistent instinct to wrap unpredictable AI behaviour in deterministic, auditable scaffolding — governance, schemas, circuit-breakers, tool ceilings — rather than chasing maximal autonomy. You build the boring spine so the clever part can be trusted. That containment-first reflex, applied by a solo operator to a personal ecosystem at near-production rigour, is the through-line and the genuinely distinctive thing. Many of the individual projects are competently executed but not novel; the operating philosophy underneath them is where the originality sits.\n\nThe unifying idea is determinism at the core, intelligence at the edges. You treat AI as an untrusted component: every design assumes the model will hallucinate, drift, or fail, and builds the constraint first. Your governance system is the clearest example — PR-gated writes to a single source of truth, schema-validated state per project, audit-only logging, a canonical taxonomy to kill naming drift. Individually these are borrowed infrastructure norms; the originality is applying production-grade governance to a one-person AI estate as a default, not an afterthought. You're engineering against agent drift and silent corruption — failure modes most solo builders never even name.\n\nThe most interesting concepts sit at the research edge, and it's worth being precise about their maturity. The Stem Cell Agents idea — blank agents equipped by a deterministic orchestrator, with a Decomposition Integrity Check that validates the task breakdown itself as a first-class failure mode — is a genuinely original framing, but it's research-validated across a small set of prompts, not deployed at scale; say so. The streaming-supervision concept — an adversarial supervisor that can interrupt an AI output mid-stream using a circuit-breaker pattern borrowed from reliability engineering — is a real piece of technical imagination, and also a design concept rather than a shipped product. Your strongest proof, by contrast, is concrete: a deployed automation reclaiming over 90 hours a month against messy real-world input, built for robustness rather than the happy path.\n\nYour unfair advantage is the operator-builder intersection: you automate the regulated, customer-facing workflows you personally run, paired with a containment-first engineering instinct. The defensible identity isn't "AI hobbyist" or "founder" — it's someone who engineers trust boundaries around autonomy, grounded in workflows he actually runs.`,      },
    ],
  },
  {
    id: 'gemini',
    model: 'gemini',
    name: 'Gemini',
    title: 'Deterministic orchestration of probabilistic systems',
    summary:
      "Gemini's deep technical analysis of the actual project documents: governed, localised ecosystems that constrain volatile models with deterministic boundaries.",
    evaluates: 'System architecture, engineering decisions, methodology, and commercial awareness of cost and safety.',
    promptContext:
      "Go deep on the actual systems in my project documents — the architecture and engineering decisions. What's the strongest technical signal?",
    methodology:
      "Saved Gemini assessment of the project documentation, curated for length. Static dossier; figures are the model's and are not independently verified.",
    caution:
      "The trading architecture is planning-stage with no production code. Performance figures (e.g. ~70% token reduction) are the model's account of design targets, not audited production metrics.",
    takeaways: ['Quarantine the probabilistic, keep the spine deterministic', 'Cost-and-safety-aware orchestration', 'Localised/edge scale, framed honestly'],
    relatedEvidence: ['interactive-cv', 'local-ops'],
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'source_backed',
    verificationStatus: 'source_backed',
    evidenceType: 'assessment',
    featured: true,
    messages: [
      {
        role: 'user',
        content:
          "Go deep on the actual systems in my project documents — the architecture, the engineering decisions, the methodology. What's the strongest technical signal?",
      },
      {
        role: 'assistant',
        content:
          `What stands out most is the structural discipline you apply to non-deterministic problems. You don't simply build AI wrappers or string together automations; you architect governed, localised ecosystems where volatile language models are strictly constrained by deterministic engineering boundaries. There's a clear transition across the material from hobbyist scripting to multi-agent orchestration, characterised by epistemic gating, zero-trust data handling, and an acute awareness of where generative output must not be allowed to reach.\n\nThe unifying theme is deterministic orchestration of probabilistic systems. You treat AI not as an infallible core but as an untrusted, volatile component that must be encased in mathematically verifiable boundaries. The clearest expression is the AI model selector, which deliberately refuses the industry default of using language models to judge other models — circular bias and sycophancy. Instead it runs a deterministic pipeline: headless scrapers collect raw benchmarks from dozens of sources across many categories, normalise them to a uniform range, and rank by sorted mathematical position. The language model is demoted to a translator of tabular data, never the judge. Inside it sits a genuinely commercial idea — reasoning-depth optimisation, matching the reasoning a task requires against a model's reasoning strength so you stop spending expensive tokens on trivial work.\n\nThe same instinct repeats everywhere. In your network-assistant, a brain-body split runs mathematical aggregation locally before any API call, cutting context size dramatically — on the order of a 70% reduction in processing cost — with a cost-efficient model condensing telemetry before a flagship model makes the structured decision. In the file-management work, an agent originally built to move files autonomously was deliberately refactored into a passive compliance auditor, behind an absolute "no AI deletes anything" policy and non-destructive archiving. And in the trading architecture, language models are quarantined entirely to offline historical analysis so the live path stays purely deterministic — though it's important to be accurate that this one is a designed architecture in the planning stage, with no production trading code, not a live market engine.\n\nYour strongest thinking patterns are defensive decomposition — drawing hard lines between what can be mathematically verified and what is merely semantic output — anticipatory failure mapping, where you assume the happy path collapses and inject synthetic failures to prove resilience, and a pragmatic rejection of maintenance overhead, folding drifting services back into a single ecosystem rather than paying the cost of separation. The unfair advantage is the intersection: low-level systems engineering applied to govern the chaos of generative AI, with a real understanding of the cost and safety pressures of deploying it. Framed honestly, this is localised, edge, and personal-productivity scale — not Fortune-500 SaaS — and that's exactly where its credibility comes from.`,      },
    ],
  },
  {
    id: 'perplexity',
    model: 'perplexity',
    name: 'Perplexity',
    title: 'Workflow-native AI systems',
    summary:
      "Perplexity's positioning read, inferred from the public profile and stack: AI embedded in the tools people already use, not a separate app.",
    evaluates: 'Positioning, orchestration fabric, security-informed automation, and honest claim boundaries.',
    promptContext: 'Based on my public profile and the tools I work with, how would you position what I do?',
    methodology:
      'Saved Perplexity output, curated for length. The model states it inferred from a public profile rather than project artefacts — treat as positioning, not verified fact.',
    caution:
      "Explicitly inference-based: no specific project claims are made. The model's own caveat — no novel-research or massive-enterprise-scale claims — is preserved.",
    takeaways: ['AI where work already happens', 'Security-research mindset in automation', 'Infra + security + product intersection'],
    relatedEvidence: ['interactive-cv'],
    confidence: 'medium',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'source_backed',
    verificationStatus: 'source_backed',
    evidenceType: 'assessment',
    featured: true,
    messages: [
      {
        role: 'user',
        content: 'Based on my public profile and the tools I work with, how would you position what I do?',
      },
      {
        role: 'assistant',
        content:
          `What stands out most is that you think like a systems architect for human–AI workflows: you keep noticing where real work actually happens, then design tightly scoped, automatable structures around it. A note on method first — this read is inferred from your public profile and stack rather than from specific project artefacts, so treat it as positioning rather than verified fact.\n\nThe strongest pattern is that you treat AI not as a chat front-end but as a set of orchestrated services embedded in tools people already use — Slack, Google Workspace, Raycast, the terminal, custom CLIs. That's a step beyond "I built a bot": you specify the operating context and the orchestration fabric, which is where most systems actually fail. A related instinct is to put intelligence at low-friction entry points — a keyboard launcher, a terminal, a bespoke CLI — rather than yet another web dashboard, which shortens the loop between intent and execution.\n\nTwo more threads round it out. You pair a security-research mindset with automation, which implies designing agents like potentially hostile actors — sandboxes, least privilege, observable behaviour — a discipline most agent builders skip. And you sit at the intersection of infrastructure, security, and product thinking: many engineers work on one of those, fewer reason fluently across all three. The defensible phrase for all of it is workflow-native AI systems — you don't talk about models in isolation, you talk about integrations, orchestration, and the tools that sit in the critical path of daily work.\n\nCleanest positioning: I turn messy human workflows into reliable AI-driven systems — Slack, Google Workspace, cloud infrastructure, custom CLI tools — with safety, observability, and business value built in. Two honest boundaries: nothing here evidences novel model research, so don't claim pioneering new architectures; and keep scale claims to team or production level rather than massive enterprise until there are specific numbers behind them.`,      },
    ],
  },
];
