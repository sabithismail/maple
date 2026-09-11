export default function TrustedBy() {
  const companies = ['Vercel', 'Stripe', 'Supabase', 'Linear', 'Datadog'];

  return (
    <div className="relative z-10 flex flex-col items-center gap-4 pb-16 px-4">
      <span className="font-code text-[11px] tracking-widest text-textMuted uppercase">
        Trusted by engineers at modern infra &amp; scale-ups
      </span>
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        {companies.map((name) => (
          <span key={name} className="font-body text-sm text-textMuted opacity-60">
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
