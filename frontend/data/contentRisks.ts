import { ContentRisk } from '../types';

export const contentRisks: ContentRisk[] = [
  {
    id: 'unverified-metrics',
    label: 'Unverified metrics',
    risk: 'Numeric outcomes can read as finished proof before source evidence is reviewed.',
    mitigation: 'Do not publish metrics until verified and approved; use candidate or needs-verification labels.',
  },
  {
    id: 'commercial-detail',
    label: 'Commercial/internal detail',
    risk: 'AI systems and local operations can expose sensitive context if described too specifically.',
    mitigation: 'Keep Helix and internal workflow material summary-only unless Jakob approves public copy.',
  },
  {
    id: 'fake-contact',
    label: 'Contact placeholders',
    risk: 'Fake links or email addresses reduce trust and can mislead recruiters.',
    mitigation: 'Render missing contact channels as disabled configuration-needed states.',
  },
  {
    id: 'vendor-endorsement',
    label: 'Vendor endorsement implication',
    risk: 'Model assessments could look like official endorsement if logos or brand-accurate chrome are overused.',
    mitigation: 'Use plain model names, inspired accent colours, and clear saved-assessment methodology notes.',
  },
];
