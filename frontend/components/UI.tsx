import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Clock3, FileText, Lock } from 'lucide-react';
import { EvidenceMetadata, Sensitivity, TimelineEvent } from '../types';

type ButtonProps = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'quiet';
};

export const Button: React.FC<ButtonProps> = ({ children, to, href, variant = 'primary' }) => {
  const className = `button button-${variant}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return <button className={className}>{children}</button>;
};

export const Panel: React.FC<{
  children: React.ReactNode;
  className?: string;
  accent?: string;
}> = ({ children, className = '', accent }) => (
  <div className={`panel ${accent ? `accent-${accent}` : ''} ${className}`.trim()}>{children}</div>
);

export const SectionHeader: React.FC<{
  title: string;
  eyebrow?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}> = ({ title, eyebrow, subtitle, align = 'left' }) => (
  <header className={`section-header section-header-${align}`}>
    {eyebrow && <p className="section-kicker">{eyebrow}</p>}
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </header>
);

const sensitivityLabels: Record<Sensitivity, string> = {
  public: 'Public-safe',
  summary_only: 'Summary-only',
  needs_redaction: 'Needs redaction',
  internal: 'Internal',
};

export const EvidenceChip: React.FC<{
  children: React.ReactNode;
  sensitivity?: Sensitivity;
  accent?: string;
}> = ({ children, sensitivity = 'public', accent }) => (
  <span className={`chip chip-${sensitivity} ${accent ? `chip-${accent}` : ''}`.trim()}>
    {sensitivity === 'needs_redaction' || sensitivity === 'internal' ? (
      <AlertTriangle size={13} aria-hidden="true" />
    ) : (
      <CheckCircle2 size={13} aria-hidden="true" />
    )}
    {children}
  </span>
);

export const MetadataStrip: React.FC<{ metadata: EvidenceMetadata }> = ({ metadata }) => (
  <div className="metadata-strip" aria-label="Evidence metadata">
    <span>{sensitivityLabels[metadata.sensitivity]}</span>
    <span>{metadata.sourceStatus.replaceAll('_', ' ')}</span>
    <span>{metadata.verificationStatus.replaceAll('_', ' ')}</span>
    <span>{metadata.confidence} confidence</span>
  </div>
);

export const DataReadinessCallout: React.FC<{
  title: string;
  children: React.ReactNode;
  tone?: 'info' | 'warn' | 'good';
}> = ({ title, children, tone = 'info' }) => (
  <aside className={`callout callout-${tone}`}>
    <div className="callout-icon">
      {tone === 'warn' ? <AlertTriangle size={18} /> : tone === 'good' ? <CheckCircle2 size={18} /> : <FileText size={18} />}
    </div>
    <div>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  </aside>
);

const formatDate = (date: string | null, precision: TimelineEvent['datePrecision']) => {
  if (!date || precision === 'unknown') return 'Date to confirm';
  if (precision === 'year') return date.slice(0, 4);
  if (precision === 'month') {
    const [year, month] = date.split('-');
    const parsed = new Date(Number(year), Number(month) - 1);
    return parsed.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  }
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const Timeline: React.FC<{ events: TimelineEvent[]; compact?: boolean }> = ({ events, compact = false }) => (
  <div className={`timeline ${compact ? 'timeline-compact' : ''}`}>
    {events.map((event) => (
      <article key={event.id} className={`timeline-item ${event.sensitivity !== 'public' ? 'timeline-sensitive' : ''}`}>
        <div className="timeline-marker" aria-hidden="true">
          <Clock3 size={15} />
        </div>
        <div className="timeline-content">
          <div className="timeline-meta">
            <span>{formatDate(event.date, event.datePrecision)}</span>
            <span>{event.category}</span>
          </div>
          <h3>{event.title}</h3>
          <p>{event.summary}</p>
          <MetadataStrip metadata={event} />
        </div>
      </article>
    ))}
  </div>
);

export const ReadOnlyComposer: React.FC<{ label?: string }> = ({ label = 'Saved assessment - not live chat.' }) => (
  <div className="readonly-composer" aria-disabled="true">
    <Lock size={15} aria-hidden="true" />
    <span>{label}</span>
  </div>
);
