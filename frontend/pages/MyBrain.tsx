import React from 'react';
import { operatingPrinciples, projectCaseStudies } from '../data';
import { DataReadinessCallout, EvidenceChip, MetadataStrip, Panel, SectionHeader } from '../components/UI';

export const MyBrain: React.FC = () => (
  <div className="page">
    <SectionHeader
      eyebrow="Operating style"
      title="How Jakob works with ambiguity, documentation, and AI."
      subtitle="A mature view of delegation boundaries, human judgement, and spec-first execution."
    />

    <DataReadinessCallout title="Tone boundary" tone="info">
      <p>
        This page is intentionally practical. It avoids genius branding or manifesto language and keeps the focus on
        reviewable working habits.
      </p>
    </DataReadinessCallout>

    <div className="principle-grid">
      {operatingPrinciples.map((principle) => {
        const related = projectCaseStudies.filter((project) => principle.relatedProjects.includes(project.id));
        return (
          <Panel key={principle.id} accent={principle.featured ? 'violet' : undefined}>
            <div className="card-topline">
              <EvidenceChip sensitivity={principle.sensitivity}>{principle.confidence} confidence</EvidenceChip>
              <span>{principle.id}</span>
            </div>
            <h2>{principle.title}</h2>
            <p>{principle.description}</p>
            <p className="muted">{principle.boundary}</p>
            <div className="tag-list">
              {related.map((project) => (
                <span key={project.id}>{project.title}</span>
              ))}
            </div>
            <MetadataStrip metadata={principle} />
          </Panel>
        );
      })}
    </div>
  </div>
);
