const TIERS = [
  {
    color: '#10B981',
    label: 'Green (Safe to remove)',
    action: 'Only reachable for private/underscore-prefixed symbols with zero references. Safe to delete directly, then run your test suite to confirm nothing breaks.',
  },
  {
    color: '#F59E0B',
    label: 'Amber (Review before removal)',
    action: 'Usually a protected/package-private symbol, or a private symbol with exactly one stray reference. Search the whole codebase (not just this file) before deleting - it may be used elsewhere.',
  },
  {
    color: '#EF4444',
    label: 'Red (Do not remove without checking)',
    action: 'Public symbol with zero in-file references. This scanner only sees one file at a time, so it cannot rule out usage from other files, external packages, or dynamic calls. Treat this as "needs investigation," not "confirmed dead."',
  },
];

export default function TierLegend() {
  return (
    <div
      className="rounded-card border p-4 mb-6"
      style={{ background: 'rgba(18,18,22,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <h3 className="font-headline text-sm font-semibold text-white mb-3">What to do with each result</h3>
      <div className="flex flex-col gap-3">
        {TIERS.map((tier) => (
          <div key={tier.label} className="flex gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
              style={{ background: tier.color, boxShadow: `0 0 6px ${tier.color}` }}
            />
            <div>
              <p className="font-code text-xs font-semibold" style={{ color: tier.color }}>
                {tier.label}
              </p>
              <p className="font-body text-xs text-textMuted mt-0.5">{tier.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
