export default function Hero() {
  return (
    <section id="hero" className="relative z-10 flex flex-col items-center text-center pt-28 pb-16 px-4">
      <div className="font-code text-xs px-3 py-1 rounded-full border mb-6" style={{ borderColor: 'rgba(56,189,248,0.25)', color: '#4DA6FF', background: 'rgba(56,189,248,0.08)' }}>
        Maple Engine 2.4 Released &mdash; AST &amp; Dynamic Reachability Analysis
      </div>

      <h1 className="font-headline text-4xl sm:text-5xl font-bold text-white max-w-3xl leading-tight">
        Eradicate <span style={{ color: '#38BDF8' }}>dead code</span> before it slows your build.
      </h1>

      <p className="font-body text-textMuted mt-4 max-w-xl text-sm sm:text-base">
        Static analysis meets runtime trace trees. Maple precisely isolates unreferenced
        functions, dangling exports, and ghost micro-services across multi-repo codebases
        with mathematical confidence.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <a
          href="/signup"
          className="font-headline font-semibold px-6 py-3 rounded-sm inline-block"
          style={{ background: '#38BDF8', color: '#082F49', boxShadow: '0 0 16px rgba(56,189,248,0.4)' }}
        >
          Audit Your Repository Free &rarr;
        </a>
        <span
          className="font-code text-sm px-6 py-3 rounded-sm border"
          style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#e5e1e4', background: 'rgba(255,255,255,0.04)' }}
        >
          $ npx maple-scan
        </span>
      </div>
    </section>
  );
}
