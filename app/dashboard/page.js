import { redirect } from 'next/navigation';
import { createClient } from '../lib/supabase-server';
import DeadCodeGauge from '../components/DeadCodeGauge';
import ConfidenceStats from '../components/ConfidenceStats';
import FlaggedItemsList from '../components/FlaggedItemsList';
import DownloadReportButton from '../components/DownloadReportButton';
import ScanForm from '../components/ScanForm';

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

  const { data: rows } = await supabase
    .from('content')
    .select('title, metadata, created_at')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false });

  const hasRealData = rows && rows.length > 0;

  const items = hasRealData
    ? rows.map((row) => ({
        name: row.title,
        type: row.metadata?.type ?? 'Unknown',
        path: row.metadata?.path ?? '',
        confidence: row.metadata?.confidence ?? 0,
      }))
    : mockItems;

  const totalLines = hasRealData ? rows[0]?.metadata?.total_lines ?? 0 : 142890;
  const count = items.length;
  const percent = totalLines ? Math.round((count / totalLines) * 1000) / 10 : 3;
  const avgConfidence = Math.round(
    items.reduce((sum, i) => sum + i.confidence, 0) / (items.length || 1)
  );
  const riskLabel = avgConfidence >= 60 ? 'Low Risk' : avgConfidence >= 35 ? 'Medium Risk' : 'High Risk';

  return (
    <main className="min-h-screen bg-canvas px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-white">Dashboard</h1>
            <p className="font-body text-sm text-textMuted">
              Signed in as {user.email}
              {!hasRealData && ' \u2014 showing sample data, no scans run yet'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <DownloadReportButton
              count={count}
              totalLines={totalLines}
              confidenceScore={avgConfidence}
              riskLabel={riskLabel}
              items={items}
            />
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

        <div
          className="rounded-drawer border p-6"
          style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
        >
          <DeadCodeGauge count={count} totalLines={totalLines} percent={percent} />
          <ConfidenceStats confidenceScore={avgConfidence} riskLabel={riskLabel} />
          <FlaggedItemsList items={items} />
        </div>
      </div>
    </main>
  );
}
