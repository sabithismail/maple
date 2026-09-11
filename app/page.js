import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import DeadCodeGauge from './components/DeadCodeGauge';
import ConfidenceStats from './components/ConfidenceStats';
import FlaggedItemsList from './components/FlaggedItemsList';
import EngineArchitecture from './components/EngineArchitecture';
import CTAStrip from './components/CTAStrip';
import Footer from './components/Footer';

// Mock data for now - swap this for a Supabase query once the
// content/embeddings tables are wired to real scan results.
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

export default function Home() {
  return (
    <main className="relative min-h-screen bg-canvas overflow-hidden">
      <ThreeBackground />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <TrustedBy />

        <section className="max-w-3xl mx-auto px-4 pb-24">
          <div
            className="rounded-drawer border p-6"
            style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(16px)' }}
          >
            <DeadCodeGauge count={47} totalLines={142890} percent={3} />
            <ConfidenceStats confidenceScore={88} riskLabel="Low Risk" />
            <FlaggedItemsList items={mockItems} />
          </div>
        </section>

        <EngineArchitecture />
        <CTAStrip />
        <Footer />
      </div>
    </main>
  );
}
