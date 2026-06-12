import React from 'react';
import { stackItems } from '../data';
import { EvidenceChip, MetadataStrip, Panel, SectionHeader } from '../components/UI';

export const Stack: React.FC = () => {
  const domains = Array.from(new Set(stackItems.map((item) => item.domain)));

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Software and systems"
        title="A stack map with maturity and evidence status."
        subtitle="The page separates current prototype tools from evaluated or planned capabilities so the portfolio does not overstate production use."
      />

      <div className="domain-list">
        {domains.map((domain) => (
          <section key={domain}>
            <div className="section-heading-row">
              <h2>{domain}</h2>
            </div>
            <div className="stack-grid">
              {stackItems
                .filter((item) => item.domain === domain)
                .map((item) => (
                  <Panel key={item.id} accent={item.accent}>
                    <div className="card-topline">
                      <EvidenceChip sensitivity={item.sensitivity}>{item.maturity.replaceAll('_', ' ')}</EvidenceChip>
                      <span>{item.confidence}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.usage}</p>
                    <MetadataStrip metadata={item} />
                  </Panel>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
