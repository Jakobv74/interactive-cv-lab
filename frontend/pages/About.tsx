import React from 'react';
import { Link } from 'react-router-dom';
import { Button, DataReadinessCallout, Panel, SectionHeader, Timeline } from '../components/UI';
import { siteMeta, timelineEvents } from '../data';

export const About: React.FC = () => (
  <div className="page page-narrow">
    <SectionHeader
      eyebrow="Human context"
      title="A career-transition narrative that still needs final copy review."
      subtitle="This page gives the portfolio a human spine without inventing unsupported work history or personal details."
    />

    <Panel accent="amber">
      <h2>Professional narrative</h2>
      <p>
        Jakob is positioning around product-minded technical execution: turning loose intent into routes, typed data,
        interface systems, documentation, and reviewable artefacts.
      </p>
      <p>
        The current public copy is intentionally cautious. A fuller biography should be written only after the final CV,
        project set, and contact details are approved.
      </p>
    </Panel>

    <DataReadinessCallout title="Next-role framing" tone="info">
      <p>
        The strongest current framing is practical: systems thinking, frontend craft, evidence-aware AI workflows, and
        disciplined publication boundaries.
      </p>
    </DataReadinessCallout>

    <section>
      <h2>Learning and build timeline</h2>
      <Timeline events={timelineEvents} />
    </section>

    <div className="button-row">
      <Button to="/contact">Check contact status</Button>
      <Link to="/projects" className="button button-secondary">
        Review project evidence
      </Link>
    </div>

    <p className="muted">{siteMeta.contactStatus}</p>
  </div>
);
