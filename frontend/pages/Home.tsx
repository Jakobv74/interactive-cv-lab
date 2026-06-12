import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers3, Sparkles } from 'lucide-react';
import {
  assessmentPages,
  homepageHighlights,
  projectCaseStudies,
  siteMeta,
  timelineEvents,
} from '../data';
import { Button, DataReadinessCallout, EvidenceChip, MetadataStrip, Panel, Timeline } from '../components/UI';

export const Home: React.FC = () => {
  const featuredProjects = projectCaseStudies.filter((project) => project.featured).slice(0, 2);
  const featuredTimeline = timelineEvents.filter((event) => event.featured).slice(0, 3);

  return (
    <div className="page">
      <section className="hero-grid">
        <div className="hero-copy">
          <p className="label">Interactive CV design lab</p>
          <h1>{siteMeta.proposition}</h1>
          <p className="hero-summary">
            {siteMeta.summary} The portfolio is the artefact: its routes, data model, caution labels, and saved
            assessments are part of the proof.
          </p>
          <div className="button-row">
            <Button to="/ai">Read the AI assessments</Button>
            <Button to="/projects" variant="secondary">
              View project evidence
            </Button>
          </div>
        </div>

        <div className="assessment-wall" aria-label="Featured assessment dossiers">
          <div className="wall-header">
            <span>Assessment dossiers</span>
            <Link to="/ai">View all</Link>
          </div>
          {assessmentPages.map((assessment) => (
            <Link key={assessment.id} to={`/ai/${assessment.model}`} className={`assessment-strip theme-${assessment.model}`}>
              <span>{assessment.name}</span>
              <strong>{assessment.title}</strong>
              <p>{assessment.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-band">
        <div className="section-heading-row">
          <div>
            <p className="label">Proof layers</p>
            <h2>Designed evidence, not a generic CV page.</h2>
          </div>
        </div>
        <div className="highlight-grid">
          {homepageHighlights.map((highlight) => (
            <Panel key={highlight.id} accent={highlight.accent}>
              <Sparkles size={20} />
              <h3>{highlight.title}</h3>
              <p>{highlight.summary}</p>
              <MetadataStrip metadata={highlight} />
              <Link to={highlight.href} className="text-link">
                Open surface <ArrowRight size={15} />
              </Link>
            </Panel>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="label">Featured evidence</p>
          <h2>Project records with publication boundaries.</h2>
          <p>
            Each card carries source, confidence, and redaction metadata so the prototype can stay impressive without
            pretending draft evidence is final public proof.
          </p>
        </div>
        <div className="stack-list">
          {featuredProjects.map((project) => (
            <Link key={project.id} to={`/projects/${project.slug}`} className={`feature-row accent-${project.accent}`}>
              <div>
                <EvidenceChip sensitivity={project.sensitivity}>{project.status}</EvidenceChip>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="split-section">
        <DataReadinessCallout title="Current prototype posture" tone="info">
          <p>
            This local design lab is static and content-aware. It deliberately separates public-safe copy from
            summary-only and redaction-sensitive material before any production architecture decision.
          </p>
        </DataReadinessCallout>
        <Panel accent="indigo">
          <Layers3 size={22} />
          <h3>Recent build signal</h3>
          <Timeline events={featuredTimeline} compact />
        </Panel>
      </section>
    </div>
  );
};
