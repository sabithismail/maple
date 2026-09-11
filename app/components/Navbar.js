export default function Navbar() {
  const links = ['Product', 'Architecture', 'Benchmarks', 'Docs', 'Pricing', 'Changelog'];

  return (
    <nav className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="flex items-center gap-2">
        <span className="font-headline font-bold text-white text-lg">Maple</span>
        <span className="font-code text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#71717A' }}>
          v2.4
        </span>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a key={link} href="#" className="font-body text-sm text-textMuted hover:text-white transition-colors">
            {link}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden sm:flex items-center gap-1 font-code text-xs text-textMuted">
          &#9733; 4.8k
        </span>
        <a href="#" className="font-body text-sm text-textMuted hover:text-white transition-colors hidden sm:inline">
          Sign In
        </a>
        <button
          className="font-headline text-sm font-semibold px-4 py-2 rounded-sm"
          style={{ background: '#38BDF8', color: '#082F49' }}
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}
