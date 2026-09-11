export default function CTAStrip() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-4 pb-20">
      <div
        className="rounded-drawer border p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <div className="text-center sm:text-left">
          <span className="font-code text-xs text-safe uppercase tracking-widest">Immediate savings</span>
          <h3 className="font-headline text-xl sm:text-2xl font-bold text-white mt-2">
            Slash bundle size and CI minutes today.
          </h3>
          <p className="font-body text-sm text-textMuted mt-2 max-w-md">
            Connect your GitHub or GitLab organization in less than 60 seconds. Receive a
            deterministic audit diff without altering your build pipeline.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
          <span className="font-code text-xs px-3 py-2 rounded-sm border" style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#bdc8d1' }}>
            $ brew install maple-cli
          </span>
          <button
            className="font-headline text-sm font-semibold px-5 py-2.5 rounded-sm whitespace-nowrap"
            style={{ background: '#38BDF8', color: '#082F49' }}
          >
            Start Free Audit
          </button>
        </div>
      </div>
    </section>
  );
}
