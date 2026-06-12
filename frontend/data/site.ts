import { HomepageHighlight, NavigationItem, SiteMeta } from '../types';

export const siteMeta: SiteMeta = {
  name: 'JAKOB.',
  title: 'Interactive CV',
  proposition: 'An interactive CV built as proof of work.',
  summary:
    'A static portfolio prototype where the interface, evidence model, and saved AI assessments demonstrate how Jakob thinks, structures, and communicates.',
  contactStatus: 'Direct contact details are held back until public profile links are confirmed.',
};

export const navigationItems: NavigationItem[] = [
  { path: '/', label: 'Home' },
  { path: '/ai', label: 'AI Assessments' },
  { path: '/projects', label: 'Projects' },
  { path: '/stack', label: 'Stack' },
  { path: '/stats', label: 'Stats' },
  { path: '/my-brain', label: 'My Brain' },
  { path: '/about', label: 'About' },
];

export const homepageHighlights: HomepageHighlight[] = [
  {
    id: 'assessment-layer',
    title: 'Four saved AI assessments',
    summary:
      'A signature proof layer showing different model perspectives as static, curated records rather than live chat.',
    href: '/ai',
    accent: 'aqua',
    confidence: 'medium',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'pending_curation',
    verificationStatus: 'needs_verification',
    evidenceType: 'assessment',
    featured: true,
  },
  {
    id: 'project-evidence',
    title: 'Evidence-aware project records',
    summary:
      'Case-study surfaces distinguish public proof, candidate evidence, summary-only material, and redaction-sensitive work.',
    href: '/projects',
    accent: 'violet',
    confidence: 'medium',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'candidate',
    verificationStatus: 'needs_verification',
    evidenceType: 'project',
    featured: true,
  },
  {
    id: 'operating-style',
    title: 'Operating style, not slogans',
    summary:
      'The prototype explains how specs, documentation, AI delegation, and human review fit together in practice.',
    href: '/my-brain',
    accent: 'amber',
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'candidate',
    verificationStatus: 'source_backed',
    evidenceType: 'principle',
    featured: true,
  },
  {
    id: 'usage-stats',
    title: 'Real agentic CLI usage data',
    summary:
      '11,909 prompts, 223 sessions, 2,179 logged hours across Claude Code, Codex, Copilot, and Gemini — with honest gaps marked, not estimated.',
    href: '/stats',
    accent: 'indigo',
    confidence: 'high',
    sensitivity: 'public',
    redactionStatus: 'public_safe',
    sourceStatus: 'source_backed',
    verificationStatus: 'source_backed',
    evidenceType: 'assessment',
    featured: true,
  },
];
