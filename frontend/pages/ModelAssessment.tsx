import React from 'react';
import { Navigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bot, FileText, User } from 'lucide-react';
import { assessmentPages, getModelTheme, projectCaseStudies } from '../data';
import {
  DataReadinessCallout,
  EvidenceChip,
  MetadataStrip,
  Panel,
  ReadOnlyComposer,
} from '../components/UI';

export const ModelAssessment: React.FC = () => {
  const { model } = useParams<{ model: string }>();
  const assessment = assessmentPages.find((item) => item.model === model);

  if (!assessment) return <Navigate to="/ai" replace />;

  const theme = getModelTheme(assessment.model);
  const relatedProjects = projectCaseStudies.filter((project) => assessment.relatedEvidence.includes(project.id));
  const prompt = assessment.messages.find((message) => message.role === 'user');
  const response = assessment.messages.find((message) => message.role === 'assistant');

  return (
    <div className={`model-page ${theme.accentClass}`}>
      <header className="model-header">
        <Link to="/ai" className="icon-link" aria-label="Back to AI assessments">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="label">Static saved assessment</p>
          <h1>{assessment.name} dossier</h1>
        </div>
        <EvidenceChip sensitivity={assessment.sensitivity} accent={assessment.model}>
          {theme.shortLabel}
        </EvidenceChip>
      </header>

      <main className="model-content model-thread">
        <Panel className="dossier-intro" accent={assessment.model}>
          <h2>{assessment.title}</h2>
          <p>{assessment.summary}</p>
          <MetadataStrip metadata={assessment} />
        </Panel>

        <section className="transcript-pane">
          <article className="prompt-block">
            <div className="transcript-label">
              <User size={16} />
              Prompt context
            </div>
            <p>{prompt?.content ?? assessment.promptContext}</p>
          </article>

          <article className="response-block">
            <div className="transcript-label">
              <Bot size={16} />
              {assessment.name} evaluation
            </div>
            <p>{response?.content}</p>
          </article>
        </section>

        <section className="detail-grid">
          <Panel>
            <div className="transcript-label">
              <FileText size={16} />
              Takeaways
            </div>
            <ul className="check-list">
              {assessment.takeaways.map((takeaway) => (
                <li key={takeaway}>{takeaway}</li>
              ))}
            </ul>
          </Panel>

          <DataReadinessCallout title="Content caution" tone="warn">
            <p>{assessment.caution}</p>
          </DataReadinessCallout>
        </section>

        <DataReadinessCallout title="Methodology" tone="info">
          <p>{assessment.methodology}</p>
        </DataReadinessCallout>

        {relatedProjects.length > 0 && (
          <section>
            <h2>Related evidence</h2>
            <div className="stack-list">
              {relatedProjects.map((project) => (
                <Link key={project.id} to={`/projects/${project.slug}`} className={`feature-row accent-${project.accent}`}>
                  <div>
                    <EvidenceChip sensitivity={project.sensitivity}>{project.status}</EvidenceChip>
                    <h3>{project.title}</h3>
                    <p>{project.publicSafeSummary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="model-composer">
        <ReadOnlyComposer />
      </footer>
    </div>
  );
};
