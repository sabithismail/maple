import { getConfidenceTier } from '../lib/confidence';

export default function FlaggedItemsList({ items = [] }) {
  return (
    <div className="mt-8 rounded-card border p-4" style={{ background: 'rgba(18,18,22,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-headline text-lg font-semibold text-white">Flagged Items</h3>
          <p className="font-body text-xs text-textMuted">Recently detected unreferenced symbols</p>
        </div>
        <a href="#" className="font-code text-xs text-primary hover:underline">
          View All &rarr;
        </a>
      </div>

      <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        {items.map((item, i) => {
          const tier = getConfidenceTier(item.confidence);
          const ButtonTag = item.githubUrl ? 'a' : 'button';
          const buttonProps = item.githubUrl
            ? { href: item.githubUrl, target: '_blank', rel: 'noopener noreferrer' }
            : { disabled: true, title: 'No source link available for this item' };

          return (
            <div
              key={i}
              className="flex items-center justify-between py-3 transition-colors hover:bg-surfaceHigh rounded-sm px-2 -mx-2"
            >
              <div className="flex items-start gap-3">
                <span
                  className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: tier.color, boxShadow: `0 0 6px ${tier.color}` }}
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-code text-sm text-white">{item.name}</span>
                    <span className="font-code text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#bdc8d1' }}>
                      {item.type}
                    </span>
                  </div>
                  <p className="font-code text-xs text-textDim mt-0.5">{item.path}</p>
                  <p className="font-body text-xs mt-1" style={{ color: tier.color }}>
                    {item.confidence}% Confidence &mdash; {tier.label}
                  </p>
                </div>
              </div>
              <ButtonTag
                {...buttonProps}
                className="font-code text-[11px] px-3 py-1 rounded-sm flex-shrink-0 inline-block text-center disabled:opacity-40"
                style={{ background: tier.bg, color: tier.color, border: `1px solid ${tier.border}` }}
              >
                View
              </ButtonTag>
            </div>
          );
        })}
      </div>
    </div>
  );
}
