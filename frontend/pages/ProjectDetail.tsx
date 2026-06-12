import React from 'react';
import { Navigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { operatingPrinciples, projectCaseStudies, stackItems, timelineEvents } from '../data';
import { DataReadinessCallout, EvidenceChip, MetadataStrip, Panel, Timeline } from '../components/UI';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectCaseStudies.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  const relatedTools = stackItems.filter((tool) => project.relatedTools.includes(tool.id));
  const relatedPrinciples = operatingPrinciples.filter((principle) => project.relatedPrinciples.includes(principle.id));
  const relatedTimeline = timelineEvents.filter(
    (event) => event.tags?.includes(project.id) || event.title.toLowerCase().includes(project.title.split(' ')[0].toLowerCase())
  );

  return (
    <div className="page page-narrow">
      <Link to="/projects" className="back-link">
        <ArrowLeft size={16} /> Back to projects
      </Link>

      <header className="case-header">
        <div className="card-topline">
          <EvidenceChip sensitivity={project.sensitivity}>{project.status}</EvidenceChip>
          <span>{project.category}</span>
        </div>
        <h1>{project.title}</h1>
        <p>{project.publicSafeSummary ?? project.summary}</p>
        <MetadataStrip metadata={project} />
      </header>

      <section className="case-section">
        <Panel accent={project.accent}>
          <h2>Problem</h2>
          <p>{project.problem}</p>
        </Panel>
        <Panel>
          <h2>Role and contribution</h2>
          <p>{project.role}</p>
          <p>{project.contribution}</p>
        </Panel>
      </section>

      <section className="case-section">
        <Panel>
          <h2>Approach</h2>
          <p>{project.approach}</p>
        </Panel>
        <Panel>
          <h2>Architecture</h2>
          <p>{project.architecture}</p>
        </Panel>
      </section>

      <Panel>
        <h2>Trade-offs</h2>
        <ul className="check-list">
          {project.tradeoffs.map((tradeoff) => (
            <li key={tradeoff}>{tradeoff}</li>
          ))}
        </ul>
      </Panel>

      <DataReadinessCallout
        title={project.sensitivity === 'public' ? 'Public boundary' : 'Redaction boundary'}
        tone={project.sensitivity === 'public' ? 'good' : 'warn'}
      >
        <p>{project.publicBoundary}</p>
      </DataReadinessCallout>

      <Panel>
        <h2>Outcome / current status</h2>
        <p>{project.outcome}</p>
      </Panel>

      {relatedTimeline.length > 0 && (
        <section>
          <h2>Timeline</h2>
          <Timeline events={relatedTimeline} />
        </section>
      )}

      <section className="detail-grid">
        <Panel>
          <h2>Related tools</h2>
          <div className="tag-list">
            {relatedTools.map((tool) => (
              <span key={tool.id}>{tool.name}</span>
            ))}
          </div>
        </Panel>
        <Panel>
          <h2>Related principles</h2>
          <div className="tag-list">
            {relatedPrinciples.map((principle) => (
              <span key={principle.id}>{principle.title}</span>
            ))}
          </div>
        </Panel>
      </section>
    </div>
  );
};
