export default function DocsPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="font-code text-xs text-primary hover:underline">&larr; Back to home</a>
        <h1 className="font-headline text-3xl font-bold text-white mt-4 mb-6">Docs</h1>

        <div className="flex flex-col gap-8 font-body text-sm text-textMuted leading-relaxed">
          <section>
            <h2 className="font-headline text-lg font-semibold text-white mb-2">Getting started</h2>
            <p>
              Sign up for a free account, then paste any public GitHub repository URL into the
              scan form on your dashboard. Maple analyzes Python, JavaScript, and Java files
              (up to 40 matched files per scan) and flags functions or methods with no detected
              references.
            </p>
          </section>

          <section>
            <h2 className="font-headline text-lg font-semibold text-white mb-2">Confidence tiers</h2>
            <p className="mb-2"><span style={{ color: '#10B981' }}>Green (Safe to remove)</span> &mdash; private/underscore-prefixed symbols with zero references. Safe to delete directly.</p>
            <p className="mb-2"><span style={{ color: '#F59E0B' }}>Amber (Review before removal)</span> &mdash; protected or package-private symbols. Search the full codebase before deleting.</p>
            <p><span style={{ color: '#EF4444' }}>Red (Do not remove without checking)</span> &mdash; public symbols. Cannot rule out usage from other files or external code.</p>
          </section>

          <section>
            <h2 className="font-headline text-lg font-semibold text-white mb-2">Limitations</h2>
            <p>
              Maple currently analyzes one file at a time and does not trace cross-file imports,
              dynamic calls, decorators, or reflection-based invocation (e.g. pytest fixtures).
              Treat results as a starting point for investigation, not a final verdict.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
