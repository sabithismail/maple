import { getConfidenceTier } from '../lib/confidence';

export default function ConfidenceStats({ confidenceScore, riskLabel }) {
  const tier = getConfidenceTier(confidenceScore);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
      <div className="rounded-card border p-4" style={{ background: 'rgba(18,18,22,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-code text-xs text-textMuted uppercase tracking-wide">Confidence Score</span>
          <span
            className="font-code text-[11px] px-2 py-0.5 rounded-full"
            style={{ background: tier.bg, color: tier.color, border: `1px solid ${tier.border}` }}
          >
            {tier.label}
          </span>
        </div>
        <div className="font-headline text-3xl font-bold" style={{ color: tier.color }}>
          {confidenceScore}%
        </div>
        <div className="w-full h-1.5 rounded-full mt-3 overflow-hidden" style={{ background: '#27272A' }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${confidenceScore}%`, background: tier.color }}
          />
        </div>
      </div>

      <div className="rounded-card border p-4" style={{ background: 'rgba(18,18,22,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-code text-xs text-textMuted uppercase tracking-wide">Risk Level</span>
        </div>
        <div className="font-headline text-3xl font-bold" style={{ color: tier.color }}>
          {riskLabel}
        </div>
        <p className="font-body text-xs text-textMuted mt-2">Deterministic graph verified</p>
      </div>
    </div>
  );
}
