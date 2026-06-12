import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { assessmentPages, modelThemes } from '../data';
import { DataReadinessCallout, EvidenceChip, MetadataStrip, Panel, SectionHeader } from '../components/UI';

export const AIAssessments: React.FC = () => (
  <div className="page">
    <SectionHeader
      eyebrow="Saved assessment layer"
      title="Four model perspectives, treated as evidence records."
      subtitle="These pages are static dossiers. They do not call model APIs, imitate vendor endorsement, or behave like live chat."
    />

    <DataReadinessCallout title="Methodology note" tone="info">
      <p>
        The assessments are saved model outputs adapted for portfolio review. They should be read alongside confidence,
        source, and caution metadata rather than treated as independent verification.
      </p>
    </DataReadinessCallout>

    <div className="assessment-grid">
      {assessmentPages.map((assessment) => {
        const theme = modelThemes.find((item) => item.model === assessment.model);
        return (
          <Panel key={assessment.id} className={theme?.panelClass} accent={assessment.model}>
            <div className="card-topline">
              <EvidenceChip sensitivity={assessment.sensitivity} accent={assessment.model}>
                {theme?.shortLabel ?? assessment.title}
              </EvidenceChip>
              <span>{assessment.name}</span>
            </div>
            <h2>{assessment.title}</h2>
            <p>{assessment.summary}</p>
            <div className="mini-section">
              <strong>Evaluates</strong>
              <p>{assessment.evaluates}</p>
            </div>
            <MetadataStrip metadata={assessment} />
            <Link to={`/ai/${assessment.model}`} className="button button-secondary">
              Open saved assessment <ArrowRight size={15} />
            </Link>
          </Panel>
        );
      })}
    </div>

    <DataReadinessCallout title="Provider caution" tone="warn">
      <p>
        Model names are plain text labels only. The pages avoid vendor logos and do not imply endorsement by any model
        provider.
      </p>
      <Info size={1} aria-hidden="true" />
    </DataReadinessCallout>
  </div>
);
