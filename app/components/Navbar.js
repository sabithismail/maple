export default function Navbar() {
  const links = [
    { label: 'Product', href: '#hero' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Benchmarks', href: '#benchmarks' },
    { label: 'Docs', href: '/docs' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Changelog', href: '/changelog' },
  ];

  return (
    <nav className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="flex items-center gap-2">
        <svg width="28" height="28" viewBox="0 0 120 120" fill="none">
          <defs>
            <linearGradient id="maple-red-smooth-grad" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#ff7b7b" />
              <stop offset="45%" stopColor="#fa5252" />
              <stop offset="100%" stopColor="#d92626" />
            </linearGradient>
            <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <path d="
            M 55.5 24
            C 57 20, 63 20, 64.5 24
            C 66 27.5, 68 29.5, 71.5 28
            C 75.5 26.5, 77.5 31, 75 34.5
            C 78.5 32, 83.5 33, 84 37
            C 84.5 41, 80 43, 81.5 45.5
            C 85.5 44, 92 45.5, 93.5 49
            C 94.5 52, 90 55.5, 87 56.5
            C 89.5 59.5, 92 64, 89.5 66.5
            C 87 69, 81.5 67.5, 78 66
            C 77 69, 74.5 73, 71.5 73.5
            C 68.5 74, 66.5 71, 65 69
            C 64.5 73, 64.5 90, 64.5 92.5
            C 64.5 94, 62.5 94.5, 60 94.5
            C 57.5 94.5, 55.5 94, 55.5 92.5
            C 55.5 90, 55.5 73, 55 69
            C 53.5 71, 51.5 74, 48.5 73.5
            C 45.5 73, 43 69, 42 66
            C 38.5 67.5, 33 69, 30.5 66.5
            C 28 64, 30.5 59.5, 33 56.5
            C 30 55.5, 25.5 52, 26.5 49
            C 28 45.5, 34.5 44, 38.5 45.5
            C 40 43, 35.5 41, 36 37
            C 36.5 33, 41.5 32, 45 34.5
            C 42.5 31, 44.5 26.5, 48.5 28
            C 52 29.5, 54 27.5, 55.5 24
            Z"
            fill="url(#maple-red-smooth-grad)"
            filter="url(#soft-glow)"
          />
          <line x1="60" y1="36" x2="60" y2="72" stroke="#ffe8e8" strokeWidth="2" strokeLinecap="round" opacity="0.95"/>
          <path d="M 60 48 Q 53 45 44 42" stroke="#ffa8a8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.85"/>
          <circle cx="43.5" cy="41.8" r="2.2" fill="#ffffff" />
          <path d="M 60 45 Q 67 42 76 39" stroke="#ffa8a8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.85"/>
          <circle cx="76.5" cy="38.8" r="2.2" fill="#ffffff" />
          <path d="M 60 59 Q 54 58 46 58" stroke="#ffa8a8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8"/>
          <circle cx="45.5" cy="58" r="2" fill="#ffffff" />
          <path d="M 60 61 Q 66 61 74 61" stroke="#ffa8a8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8"/>
          <circle cx="74.5" cy="61" r="2" fill="#ffffff" />
          <circle cx="60" cy="35" r="2.4" fill="#ffffff" />
        </svg>
        <span className="font-headline font-bold text-white text-lg">Maple</span>
        <span className="font-code text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#71717A' }}>
          v2.4
        </span>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="font-body text-sm text-textMuted hover:text-white transition-colors">
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden sm:flex items-center gap-1 font-code text-xs text-textMuted">
          &#9733; 4.8k
        </span>
        <a href="/login" className="font-body text-sm text-textMuted hover:text-white transition-colors hidden sm:inline">
          Sign In
        </a>
        <a
          href="/signup"
          className="font-headline text-sm font-semibold px-4 py-2 rounded-sm"
          style={{ background: '#38BDF8', color: '#082F49' }}
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
