import { redirect } from 'next/navigation';
import { createClient } from '../lib/supabase-server';
import DeadCodeGauge from '../components/DeadCodeGauge';
import ConfidenceStats from '../components/ConfidenceStats';
import FlaggedItemsList from '../components/FlaggedItemsList';
import DownloadReportButton from '../components/DownloadReportButton';
import ScanForm from '../components/ScanForm';
import TierLegend from '../components/TierLegend';

const mockItems = [
  {
    name: 'legacyUserTransformer.ts',
    type: 'Export normalizeUserV1',
    path: '/src/services/auth/legacyUserTransformer.ts:84',
    confidence: 94,
  },
  {
    name: 'experimentFlagsHook.tsx',
    type: 'Hook useDarkLaunchCohort',
    path: '/src/hooks/experimentFlagsHook.tsx:42',
    confidence: 52,
  },
  {
    name: 'analyticsBeaconWorker.js',
    type: 'Class TelemetryWorker',
    path: '/public/workers/analyticsBeaconWorker.js:12',
    confidence: 20,
  },
];

export default async function DashboardPage() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('last_scan_at, last_scan_repo, last_scan_total_lines, last_scan_flagged_count')
    .eq('id', user.id)
    .single();

  const hasScanned = Boolean(profile?.last_scan_at);
  const foundNothing = hasScanned && profile.last_scan_flagged_count === 0;
  const hasRealResults = hasScanned && profile.last_scan_flagged_count > 0;

  let items = mockItems;
  let totalLines = 142890;

  if (hasRealResults) {
    const { data: rows } = await supabase
      .from('content')
      .select('title, metadata, created_at')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false });

    items = (rows || []).map((row) => ({
      name: row.title,
      type: row.metadata?.type ?? 'Unknown',
      path: row.metadata?.path ?? '',
      confidence: row.metadata?.confidence ?? 0,
      githubUrl: row.metadata?.github_url ?? null,
    }));
    totalLines = profile.last_scan_total_lines ?? 0;
  }

  const count = items.length;
  const percent = totalLines ? Math.round((count / totalLines) * 1000) / 10 : 0;
  const avgConfidence = items.length
    ? Math.round(items.reduce((sum, i) => sum + i.confidence, 0) / items.length)
    : 0;
  const riskLabel = avgConfidence >= 60 ? 'Low Risk' : avgConfidence >= 35 ? 'Medium Risk' : 'High Risk';

  return (
    <main className="min-h-screen bg-canvas px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-white">Dashboard</h1>
            <p className="font-body text-sm text-textMuted">
              Signed in as {user.email}
              {!hasScanned && ' \u2014 showing example data, run a scan below'}
              {foundNothing && ` \u2014 last scan: ${profile.last_scan_repo}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {hasRealResults && (
              <DownloadReportButton
                count={count}
                totalLines={totalLines}
                confidenceScore={avgConfidence}
                riskLabel={riskLabel}
                items={items}
              />
            )}
            <form action="/auth/signout" method="post">
              <button
                className="font-code text-xs px-3 py-1.5 rounded-sm border"
                style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#bdc8d1' }}
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        <ScanForm />

        {foundNothing ? (
          <div
            className="rounded-drawer border p-10 text-center"
            style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(16,185,129,0.25)' }}
          >
            <div
              className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'rgba(16,185,129,0.12)' }}
            >
              <span style={{ color: '#10B981', fontSize: '22px' }}>&#10003;</span>
            </div>
            <h2 className="font-headline text-xl font-bold text-white mb-2">No dead code found</h2>
            <p className="font-body text-sm text-textMuted max-w-md mx-auto">
              Scanned {profile.last_scan_repo} and didn&apos;t find any unreferenced functions or
              methods across the supported languages. Your repository looks clean.
            </p>
          </div>
        ) : (
          <div
            className="rounded-drawer border p-6"
            style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <DeadCodeGauge count={count} totalLines={totalLines} percent={percent} />
            <ConfidenceStats confidenceScore={avgConfidence} riskLabel={riskLabel} />
            {hasRealResults && <TierLegend />}
            <FlaggedItemsList items={items} />
          </div>
        )}
      </div>
    </main>
  );
}
