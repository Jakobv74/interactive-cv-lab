import React, { useEffect, useState } from 'react';
import { AccentKey, UsageStat } from '../types';

// ─── Formatters ──────────────────────────────────────────────────────────────

function fmt(n: number | null, opts?: { approx?: boolean; compact?: boolean; unit?: string }): string {
  if (n === null) return '—';
  const approxPrefix = opts?.approx ? '~' : '';
  let value: string;
  if (opts?.compact) {
    if (Math.abs(n) >= 1e9) value = `${(n / 1e9).toFixed(2)}B`;
    else if (Math.abs(n) >= 1e6) value = `${(n / 1e6).toFixed(2)}M`;
    else if (Math.abs(n) >= 1e3) value = `${(n / 1e3).toFixed(0)}k`;
    else value = n.toString();
  } else {
    value = n.toLocaleString('en-GB');
  }
  return `${approxPrefix}${value}${opts?.unit ? ` ${opts.unit}` : ''}`;
}

function fmtTokens(n: number | null): string {
  return fmt(n, { compact: true });
}

// ─── StatMetric ──────────────────────────────────────────────────────────────

interface StatMetricProps {
  value: number | string;
  label: string;
  sublabel?: string;
  accent: AccentKey;
}

export const StatMetric: React.FC<StatMetricProps> = ({ value, label, sublabel, accent }) => (
  <div className={`stat-metric accent-${accent}`}>
    <div className="sm-value">{value}</div>
    <div className="sm-label">{label}</div>
    {sublabel && <div className="sm-sublabel">{sublabel}</div>}
  </div>
);

// ─── UsageBarChart ────────────────────────────────────────────────────────────

interface BarSeries {
  label: string;
  accentKey: AccentKey;
  value: number | null;
  approx?: boolean;
}

interface UsageBarChartProps {
  caption: string;
  series: BarSeries[];
  formatValue?: (n: number) => string;
}

export const UsageBarChart: React.FC<UsageBarChartProps> = ({ caption, series, formatValue }) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setAnimated(true), 60);
    return () => clearTimeout(id);
  }, []);

  const logged = series.filter((s) => s.value !== null);
  const max = logged.length > 0 ? Math.max(...logged.map((s) => s.value as number)) : 1;

  return (
    <div className="chart-card">
      <h3>{caption}</h3>

      {/* Visual bars — aria-hidden, table carries accessible meaning */}
      <div className="bar-rows" aria-hidden="true">
        {series.map((s) => {
          const pct = s.value !== null ? (s.value / max) * 100 : 0;
          const displayVal = s.value !== null
            ? (s.approx ? '~' : '') + (formatValue ? formatValue(s.value) : s.value.toLocaleString('en-GB'))
            : 'not logged';
          return (
            <div key={s.label} className="bar-row">
              <span className="bar-agent-name">{s.label}</span>
              <div className="bar-track">
                {s.value !== null && (
                  <div
                    className={`bar-fill accent-${s.accentKey}`}
                    style={{ width: animated ? `${pct}%` : '0%' }}
                  />
                )}
              </div>
              <span className={s.value !== null ? 'bar-value-label' : 'bar-not-logged'}>
                {displayVal}
              </span>
            </div>
          );
        })}
      </div>

      {/* Accessible data table — always present in DOM */}
      <div className="chart-table-wrap">
        <table className="chart-table">
          <caption>{caption} — data table</caption>
          <thead>
            <tr>
              <th scope="col">Agent</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {series.map((s) => (
              <tr key={s.label}>
                <td>{s.label}</td>
                <td>
                  {s.value !== null
                    ? (s.approx ? '~' : '') + (formatValue ? formatValue(s.value) : s.value.toLocaleString('en-GB'))
                    : 'not logged'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── AgentUsageCard ───────────────────────────────────────────────────────────

interface StatRowProps {
  label: string;
  value: string | null;
  approx?: boolean;
}

const StatRow: React.FC<StatRowProps> = ({ label, value, approx }) => (
  <div className="agent-stat-item">
    <div className="asi-label">{label}</div>
    <div className={`asi-value ${value === null ? 'not-logged' : ''}`}>
      {value === null ? 'not logged' : approx ? `~${value}` : value}
    </div>
  </div>
);

export const AgentUsageCard: React.FC<{ agent: UsageStat }> = ({ agent }) => (
  <div className={`agent-card accent-${agent.accentKey}`}>
    <div className="agent-card-header">
      <div>
        <div className="agent-card-name">{agent.displayName}</div>
        <div className="agent-card-period">{agent.periodLabel}</div>
      </div>
      <div className="agent-active-days">
        <span className="asi-label">Active days</span>
        <span className="asi-value">
          {agent.activeDaysApprox ? '~' : ''}{agent.activeDays}
        </span>
      </div>
    </div>

    <div className="agent-stat-grid">
      <StatRow label="Sessions" value={agent.sessions.toString()} />
      <StatRow label="Prompts" value={agent.prompts.toLocaleString('en-GB')} approx={agent.promptsApprox} />
      <StatRow label="Tool calls" value={agent.toolCalls !== null ? agent.toolCalls.toLocaleString('en-GB') : null} />
      <StatRow label="Output tokens" value={agent.outputTokens !== null ? fmtTokens(agent.outputTokens) : null} />
      <StatRow label="Total tokens" value={agent.totalTokens !== null ? fmtTokens(agent.totalTokens) : null} />
      <StatRow label="Cache reads" value={agent.cacheReads !== null ? fmtTokens(agent.cacheReads) : null} />
      <StatRow label="Session hours" value={agent.hours !== null ? `${agent.hours.toLocaleString('en-GB')} hrs` : null} />
      <StatRow label="Avg session" value={agent.avgSessionMinutes !== null ? `${agent.avgSessionMinutes} min` : null} />
      {agent.filesTouched !== null && (
        <StatRow label="Files touched" value={agent.filesTouched.toString()} />
      )}
    </div>

    {agent.models && (
      <div className="agent-models">
        <span className="asi-label">Models</span>
        <span className="agent-models-value">{agent.models}</span>
      </div>
    )}

    {agent.notes && (
      <p className="agent-note">{agent.notes}</p>
    )}
  </div>
);
