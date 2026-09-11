export default function DeadCodeGauge({ count, totalLines, percent }) {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const fillPercent = Math.min(percent, 100);
  const offset = circumference - (fillPercent / 100) * circumference;

  return (
    <div className="relative w-[220px] h-[220px] flex items-center justify-center mx-auto">
      <svg width="220" height="220" viewBox="0 0 220 220" className="-rotate-90">
        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke="#27272A"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke="url(#gaugeGradient)"
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.6))' }}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4DA6FF" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center text-center">
        <span className="font-code text-xs text-textMuted uppercase tracking-wide">
          Analyzed {totalLines?.toLocaleString() ?? '0'} lines
        </span>
        <span className="font-headline text-4xl font-bold text-white mt-1">
          {count} <span className="text-2xl">ITEMS</span>
        </span>
        <span className="font-body text-sm text-textMuted mt-1">Dead Code Detected</span>
        <span className="font-code text-xs text-primary mt-1">({fillPercent}% of codebase)</span>
      </div>
    </div>
  );
}
