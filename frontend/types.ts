export type Confidence = 'high' | 'medium' | 'low' | 'unknown';
export type AccentKey = 'violet' | 'cyan' | 'green' | 'amber' | 'blue' | 'rose' | 'aqua' | 'indigo';
export type AgentKey = 'claude-code' | 'codex' | 'copilot' | 'gemini';

export interface UsageStat {
  agentKey: AgentKey;
  displayName: string;
  accentKey: AccentKey;
  periodLabel: string;
  periodDays: number;
  activeDays: number;
  activeDaysApprox: boolean;
  sessions: number;
  prompts: number;
  promptsApprox: boolean;
  toolCalls: number | null;
  outputTokens: number | null;
  totalTokens: number | null;
  cacheReads: number | null;
  hours: number | null;
  avgSessionMinutes: number | null;
  filesTouched: number | null;
  models: string | null;
  notes: string | null;
}
export type Sensitivity = 'public' | 'summary_only' | 'needs_redaction' | 'internal';
export type RedactionStatus = 'public_safe' | 'summary_only' | 'needs_review' | 'do_not_publish';
export type SourceStatus = 'source_backed' | 'candidate' | 'pending_curation' | 'needs_verification';
export type VerificationStatus = 'verified_public' | 'source_backed' | 'candidate' | 'needs_verification';
export type FeatureMaturity = 'current_prototype' | 'planned_later' | 'deferred_production';
export type DatePrecision = 'day' | 'month' | 'year' | 'unknown';
export type EvidenceType = 'assessment' | 'project' | 'timeline' | 'stack' | 'principle' | 'contact';

export interface EvidenceMetadata {
  confidence: Confidence;
  sensitivity: Sensitivity;
  redactionStatus: RedactionStatus;
  sourceStatus: SourceStatus;
  verificationStatus: VerificationStatus;
  evidenceType: EvidenceType;
  featured?: boolean;
  tags?: string[];
  displayNotes?: string;
  publicSafeSummary?: string;
}

export interface NavigationItem {
  path: string;
  label: string;
}

export interface SiteMeta {
  name: string;
  title: string;
  proposition: string;
  summary: string;
  contactStatus: string;
}

export interface ModelTheme {
  model: AssessmentModel;
  accentName: string;
  accentClass: string;
  panelClass: string;
  shortLabel: string;
}

export type AssessmentModel = 'chatgpt' | 'claude' | 'gemini' | 'perplexity';

export interface AssessmentMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AssessmentPage extends EvidenceMetadata {
  id: string;
  model: AssessmentModel;
  name: string;
  title: string;
  summary: string;
  evaluates: string;
  promptContext: string;
  methodology: string;
  caution: string;
  messages: AssessmentMessage[];
  takeaways: string[];
  relatedEvidence: string[];
}

export interface ProjectCard extends EvidenceMetadata {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  tools: string[];
  accent: string;
}

export interface ProjectCaseStudy extends ProjectCard {
  role: string;
  contribution: string;
  problem: string;
  approach: string;
  architecture: string;
  tradeoffs: string[];
  outcome: string;
  publicBoundary: string;
  relatedTools: string[];
  relatedPrinciples: string[];
}

export interface TimelineEvent extends EvidenceMetadata {
  id: string;
  date: string | null;
  datePrecision: DatePrecision;
  title: string;
  category: string;
  summary: string;
}

export interface StackItem extends EvidenceMetadata {
  id: string;
  name: string;
  domain: string;
  usage: string;
  maturity: 'current_use' | 'evaluated' | 'planned' | 'candidate_interest';
  accent: string;
}

export interface OperatingPrinciple extends EvidenceMetadata {
  id: string;
  title: string;
  description: string;
  boundary: string;
  relatedProjects: string[];
}

export interface HomepageHighlight extends EvidenceMetadata {
  id: string;
  title: string;
  summary: string;
  href: string;
  accent: string;
}

export interface FeaturePlan {
  id: string;
  route: string;
  title: string;
  plannedFeature: string;
  featureMaturity: FeatureMaturity;
  dataRequired: string[];
  contentNeeded: string[];
  riskNotes: string[];
}

export interface ContentRisk {
  id: string;
  label: string;
  risk: string;
  mitigation: string;
}
