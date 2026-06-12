import React from 'react';
import { ExternalLink, FileText, GitBranch, Mail } from 'lucide-react';
import { DataReadinessCallout, Panel, SectionHeader } from '../components/UI';
import { siteMeta } from '../data';

const contactItems = [
  {
    id: 'email',
    label: 'Direct contact',
    status: 'Available upon request',
    icon: Mail,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    status: 'Profile URL not configured',
    icon: ExternalLink,
  },
  {
    id: 'github',
    label: 'GitHub',
    status: 'Public repository URL not configured',
    icon: GitBranch,
  },
  {
    id: 'cv',
    label: 'Traditional CV',
    status: 'Download file not attached',
    icon: FileText,
  },
];

export const Contact: React.FC = () => (
  <div className="page page-narrow">
    <SectionHeader
      eyebrow="Contact"
      title="Safe next actions without fake links."
      subtitle="This prototype does not publish placeholder email addresses or dead links as if they were real contact channels."
    />

    <DataReadinessCallout title="Contact status" tone="warn">
      <p>{siteMeta.contactStatus}</p>
    </DataReadinessCallout>

    <div className="contact-grid">
      {contactItems.map((item) => {
        const Icon = item.icon;
        return (
          <Panel key={item.id} className="contact-card">
            <Icon size={22} />
            <div>
              <h2>{item.label}</h2>
              <p>{item.status}</p>
            </div>
            <span className="disabled-pill">Not configured</span>
          </Panel>
        );
      })}
    </div>
  </div>
);
