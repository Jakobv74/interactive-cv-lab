import React from 'react';
import { usageStats, usageStatsPage } from '../data';
import { AgentUsageCard, StatMetric, UsageBarChart } from '../components/Stats';

export const Stats: React.FC = () => {
  const cc = usageStats.find((s) => s.agentKey === 'claude-code')!;
  const cx = usageStats.find((s) => s.agentKey === 'codex')!;
  const cp = usageStats.find((s) => s.agentKey === 'copilot')!;
  const gm = usageStats.find((s) => s.agentKey === 'gemini')!;

  const totalPrompts = usageStats.reduce((sum, s) => sum + s.prompts, 0);
  const totalSessions = usageStats.reduce((sum, s) => sum + s.sessions, 0);
  const totalHours = (cc.hours ?? 0) + (cx.hours ?? 0);
  const totalToolCalls = (cc.toolCalls ?? 0) + (cx.toolCalls ?? 0);

  const promptSeries = usageStats.map((s) => ({
    label: s.displayName,
    accentKey: s.accentKey,
    value: s.prompts,
    approx: s.promptsApprox,
  }));

  const sessionSeries = usageStats.map((s) => ({
    label: s.displayName,
    accentKey: s.accentKey,
    value: s.sessions,
  }));

  const toolCallSeries = usageStats.map((s) => ({
    label: s.displayName,
    accentKey: s.accentKey,
    value: s.toolCalls,
  }));

  const tokenSeries = usageStats.map((s) => ({
    label: s.displayName,
    accentKey: s.accentKey,
    value: s.totalTokens,
  }));

  return (
    <div className="page">
      <header className="stats-page-header">
        <p className="label">Agentic coding CLIs · Feb 3 – Jun 11, 2026</p>
        <h1>{usageStatsPage.title}</h1>
        <p className="stats-lede">{usageStatsPage.lede}</p>
      </header>

      {/* Headline metrics */}
      <section aria-label="Headline metrics" className="stats-headline">
        <StatMetric
          value={totalPrompts.toLocaleString('en-GB')}
          label="Total prompts"
          sublabel="Across all four agents"
          accent="violet"
        />
        <StatMetric
          value={totalSessions.toLocaleString('en-GB')}
          label="Total sessions"
          sublabel="Top-level sessions"
          accent="blue"
        />
        <StatMetric
          value={`${totalHours.toLocaleString('en-GB')} hrs`}
          label="Logged session hours"
          sublabel="Claude Code + Codex only"
          accent="green"
        />
        <StatMetric
          value={totalToolCalls.toLocaleString('en-GB')}
          label="Total tool calls"
          sublabel="Claude Code + Codex only"
          accent="amber"
        />
      </section>

      {/* Charts */}
      <section aria-label="Usage charts" className="bar-chart-section">
        <div className="section-heading-row">
          <div>
            <p className="label">Breakdown by agent</p>
            <h2>Usage across four CLIs.</h2>
          </div>
        </div>

        <div className="charts-grid">
          <UsageBarChart
            caption="Prompts"
            series={promptSeries}
          />
          <UsageBarChart
            caption="Sessions"
            series={sessionSeries}
          />
          <UsageBarChart
            caption="Tool calls"
            series={toolCallSeries}
          />
          <UsageBarChart
            caption="Total tokens"
            series={tokenSeries}
            formatValue={(n) => {
              if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
              if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
              return n.toLocaleString('en-GB');
            }}
          />
        </div>
      </section>

      {/* Per-agent cards */}
      <section aria-label="Per-agent detail" className="agent-section">
        <div className="section-heading-row">
          <div>
            <p className="label">Per-agent detail</p>
            <h2>Full captured stat grid.</h2>
          </div>
        </div>

        <div className="agent-grid">
          {usageStats.map((agent) => (
            <AgentUsageCard key={agent.agentKey} agent={agent} />
          ))}
        </div>
      </section>

      {/* Methodology note */}
      <aside className="methodology-note" aria-label="Methodology and data notes">
        <p className="label">Data methodology</p>
        <p>{usageStatsPage.methodologyNote}</p>
        <p className="methodology-legend">
          <strong>—</strong> Not logged &nbsp;·&nbsp; <strong>~</strong> Approximate value
        </p>
      </aside>
    </div>
  );
};
