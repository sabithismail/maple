const ENTRIES = [
  {
    version: 'v2.4',
    date: 'Sept 2026',
    notes: [
      'Multi-language scanning (Python, JavaScript, Java) directly from a pasted GitHub URL',
      'Visibility-aware confidence scoring (private/protected/public) for a real green/amber/red spread',
      'PDF report export',
      'Filtered out known false positives: dunder methods, test functions, React lifecycle methods, Java Object overrides',
    ],
  },
  {
    version: 'v1.0',
    date: 'Sept 2026',
    notes: ['Initial landing page, auth flow, and Supabase-backed dashboard'],
  },
];

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="font-code text-xs text-primary hover:underline">&larr; Back to home</a>
        <h1 className="font-headline text-3xl font-bold text-white mt-4 mb-8">Changelog</h1>

        <div className="flex flex-col gap-8">
          {ENTRIES.map((entry) => (
            <div key={entry.version}>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-headline text-lg font-semibold text-white">{entry.version}</span>
                <span className="font-code text-xs text-textMuted">{entry.date}</span>
              </div>
              <ul className="font-body text-sm text-textMuted flex flex-col gap-1 list-disc list-inside">
                {entry.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
