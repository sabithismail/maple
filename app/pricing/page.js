export default function PricingPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <a href="/" className="font-code text-xs text-primary hover:underline">&larr; Back to home</a>
        <h1 className="font-headline text-3xl font-bold text-white mt-4 mb-3">Pricing</h1>
        <p className="font-body text-sm text-textMuted mb-10">
          Maple is free during the hackathon preview.
        </p>

        <div
          className="rounded-drawer border p-8 inline-block text-left"
          style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(56,189,248,0.25)' }}
        >
          <span className="font-code text-xs text-primary uppercase tracking-widest">Free</span>
          <div className="font-headline text-3xl font-bold text-white mt-2 mb-4">$0</div>
          <ul className="font-body text-sm text-textMuted flex flex-col gap-2 mb-6">
            <li>&#10003; Unlimited public repo scans</li>
            <li>&#10003; Python, JavaScript, and Java support</li>
            <li>&#10003; PDF report export</li>
            <li>&#10003; Up to 40 files per scan</li>
          </ul>
          <a
            href="/signup"
            className="font-headline font-semibold px-5 py-2.5 rounded-sm inline-block"
            style={{ background: '#38BDF8', color: '#082F49' }}
          >
            Get Started
          </a>
        </div>
      </div>
    </main>
  );
}
