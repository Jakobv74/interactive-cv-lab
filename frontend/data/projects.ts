import { ProjectCaseStudy } from '../types';

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    id: 'interactive-cv',
    slug: 'interactive-cv',
    title: 'Interactive CV',
    category: 'Portfolio System',
    status: 'Active prototype',
    summary:
      'A static portfolio design lab that turns the CV itself into evidence: route structure, saved AI assessments, typed content, and redaction-aware case studies.',
    publicSafeSummary:
      'Public-safe prototype work. Final copy, source reports, and production architecture still need review.',
    role: 'Designer and implementation lead for the local prototype.',
    contribution:
      'Defined route responsibilities, static data models, UI patterns, assessment dossiers, and publication-risk handling.',
    problem:
      'A conventional CV could not show systems thinking, redaction discipline, AI workflow literacy, and interface quality in one artefact.',
    approach:
      'Use a static Vite/React design lab to shape the experience before making final production architecture decisions.',
    architecture:
      'React, Vite, TypeScript, HashRouter, local static modules, and local CSS tokens.',
    tradeoffs: [
      'Static local data keeps iteration safe but requires manual curation.',
      'Hash routing preserves static preview simplicity while deferring final URL decisions.',
      'Public-safe summaries are less dramatic than raw internal evidence, but safer and more credible.',
    ],
    outcome:
      'Current state: active design prototype. Public launch copy and source evidence still need final review.',
    publicBoundary:
      'Public-safe. Remove draft labels only after source reports, contact details, and case-study claims are approved.',
    relatedTools: ['react', 'typescript', 'vite', 'local-data'],
    relatedPrinciples: ['clarity-before-activity', 'evidence-over-claims'],
    tools: ['React', 'TypeScript', 'Vite', 'Static data'],
    accent: 'aqua',
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'candidate',
    verificationStatus: 'source_backed',
    evidenceType: 'project',
    featured: true,
    tags: ['portfolio', 'prototype', 'static'],
  },
  {
    id: 'helix-memory',
    slug: 'helix-memory',
    title: 'Helix Memory & Orchestration',
    category: 'AI Systems',
    status: 'Summary only',
    summary:
      'A redaction-sensitive AI memory and orchestration concept. Public portfolio use should stay at architecture-summary level.',
    publicSafeSummary:
      'Summary-only AI systems work. Do not publish operational details, traces, client context, or commercial specifics.',
    role: 'System designer and implementation contributor; public role language requires review.',
    contribution:
      'Designed around context persistence, retrieval boundaries, and safe handoff between AI-assisted work sessions.',
    problem:
      'AI-assisted work can lose context across sessions or expose too much raw working material when memory is treated casually.',
    approach:
      'Frame memory as bounded, redaction-aware context rather than an unfiltered transcript store.',
    architecture:
      'High-level architecture only: typed records, retrieval boundaries, redaction controls, and operator review.',
    tradeoffs: [
      'Detailed implementation evidence is not suitable for public display.',
      'Summary-only presentation protects sensitive context but limits proof depth.',
      'Future publication needs a reviewed public case-study version.',
    ],
    outcome:
      'Current state: internal or commercial-sensitive material. Public view remains summary-only pending review.',
    publicBoundary:
      'Do not publish raw traces, commercial context, operational workflows, or internal implementation specifics.',
    relatedTools: ['typescript', 'ai-agents', 'documentation'],
    relatedPrinciples: ['bounded-delegation', 'human-review-boundary'],
    tools: ['TypeScript', 'AI workflow design', 'Documentation'],
    accent: 'rose',
    confidence: 'medium',
    sensitivity: 'needs_redaction',
    redactionStatus: 'summary_only',
    sourceStatus: 'candidate',
    verificationStatus: 'needs_verification',
    evidenceType: 'project',
    featured: false,
    publishStatus: 'REDACT',
    tags: ['ai', 'redaction', 'summary-only'],
    displayNotes: 'Keep as summary-only until Jakob approves a public version.',
  },
  {
    id: 'local-ops',
    slug: 'local-ops',
    title: 'Local Automation & Ops Notes',
    category: 'Workflow Infrastructure',
    status: 'Candidate evidence',
    summary:
      'A candidate evidence stream around local automation, documentation hygiene, and repeatable operating practices.',
    publicSafeSummary:
      'Useful for showing operating discipline, but needs selection and cleanup before public publication.',
    role: 'Owner/operator of local workflow experiments.',
    contribution:
      'Turned recurring workflow issues into written runbooks, handover prompts, and checkable operating notes.',
    problem:
      'Local workflows can become hard to reproduce when knowledge stays in chat history or one-off notes.',
    approach:
      'Capture repeatable practices in public-safe summaries and separate sensitive local configuration details.',
    architecture:
      'Markdown records, local scripts where appropriate, and evidence status fields in the portfolio data model.',
    tradeoffs: [
      'Many notes are useful internally but too raw for a recruiter-facing portfolio.',
      'Publication should prioritize clear lessons over exhaustive operational detail.',
    ],
    outcome:
      'Current state: candidate evidence. Needs curation into a concise public case-study narrative.',
    publicBoundary:
      'Do not publish private machine details, keys, hostnames, or operational secrets.',
    relatedTools: ['documentation', 'github-actions'],
    relatedPrinciples: ['documentation-as-leverage', 'clarity-before-activity'],
    tools: ['Markdown', 'Automation notes', 'Process design'],
    accent: 'amber',
    confidence: 'medium',
    sensitivity: 'summary_only',
    redactionStatus: 'needs_review',
    sourceStatus: 'candidate',
    verificationStatus: 'needs_verification',
    evidenceType: 'project',
    featured: false,
    tags: ['ops', 'process', 'candidate'],
  },
];

export const projectCards = projectCaseStudies.map(
  ({ role, contribution, problem, approach, architecture, tradeoffs, outcome, publicBoundary, relatedTools, relatedPrinciples, ...card }) =>
    card
);
