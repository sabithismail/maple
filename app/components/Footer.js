export default function Footer() {
  return (
    <footer className="relative z-10 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-code text-xs text-textMuted">
          QUICK INSTALL &nbsp;
          <span className="text-white">$ curl -fsSL https://maple.dev/install.sh | bash</span>
        </span>
        <span className="font-code text-xs flex items-center gap-1.5" style={{ color: '#10B981' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
          All systems operational
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        <span className="font-body text-xs text-textMuted">
          &copy; 2026 Maple Technologies Inc. Precision Dead-Code Elimination Engine.
        </span>
        <div className="flex items-center gap-4">
          {['CLI Manual', 'Security & Privacy', 'Release Notes', 'GitHub'].map((link) => (
            <a key={link} href="#" className="font-body text-xs text-textMuted hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
