import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projectCaseStudies } from '../data';
import { EvidenceChip, MetadataStrip, Panel, SectionHeader } from '../components/UI';

export const Projects: React.FC = () => (
  <div className="page">
    <SectionHeader
      eyebrow="Project evidence"
      title="Case studies with publication boundaries."
      subtitle="The project index distinguishes public-safe prototype work from summary-only or redaction-sensitive material."
    />

    <div className="project-grid">
      {projectCaseStudies.map((project) => (
        <Panel key={project.id} accent={project.accent} className="project-card">
          <div className="card-topline">
            <EvidenceChip sensitivity={project.sensitivity}>{project.status}</EvidenceChip>
            <span>{project.category}</span>
          </div>
          <h2>{project.title}</h2>
          <p>{project.publicSafeSummary ?? project.summary}</p>
          <div className="tag-list">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
          <MetadataStrip metadata={project} />
          <Link to={`/projects/${project.slug}`} className="button button-secondary">
            Read case study <ArrowRight size={15} />
          </Link>
        </Panel>
      ))}
    </div>
  </div>
);
