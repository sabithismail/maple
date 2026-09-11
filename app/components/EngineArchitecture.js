const features = [
  {
    icon: '⛓',
    title: 'Zero-False-Positive Static Engine',
    body: 'Constructs complete cross-boundary Abstract Syntax Trees. Handles dynamic imports, barrel files, and monorepo workspaces without naive string matching.',
    link: 'AST Depth Analysis',
    color: '#38BDF8',
  },
  {
    icon: '📡',
    title: 'Runtime Trace Verification',
    body: 'Correlates static findings with distributed OpenTelemetry and eBPF production traces. If an endpoint or hook was touched in 90 days, it\u2019s protected.',
    link: 'OTel Integration',
    color: '#10B981',
  },
  {
    icon: '🔀',
    title: 'One-Click Safe PR Generation',
    body: 'Maple slices out orphan declarations, associated test files, and stale storybook variants, running self-verifying test suites before auto-opening pull requests.',
    link: 'Automated Git Flow',
    color: '#F59E0B',
  },
];

export default function EngineArchitecture() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <span className="font-code text-xs text-primary uppercase tracking-widest">Engine Architecture</span>
        <h2 className="font-headline text-3xl font-bold text-white mt-3">
          Built for mission-critical codebases
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-card border p-5"
            style={{ background: 'rgba(18,18,22,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <div
              className="w-9 h-9 rounded-sm flex items-center justify-center text-lg mb-4"
              style={{ background: `${f.color}1F` }}
            >
              {f.icon}
            </div>
            <h3 className="font-headline text-base font-semibold text-white mb-2">{f.title}</h3>
            <p className="font-body text-sm text-textMuted leading-relaxed mb-4">{f.body}</p>
            <a href="#" className="font-code text-xs" style={{ color: f.color }}>
              {f.link} &rsaquo;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
