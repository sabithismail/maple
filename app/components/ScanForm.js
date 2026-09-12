'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ScanForm() {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoUrl }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Scan failed.');
        return;
      }

      if (data.error) {
        setError(data.error);
        return;
      }

      setResult(data);
      router.refresh();
    } catch (err) {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="rounded-drawer border p-5 mb-6"
      style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
    >
      <h2 className="font-headline text-lg font-semibold text-white mb-1">Scan a repository</h2>
      <p className="font-body text-xs text-textMuted mb-4">
        Paste a public GitHub repo URL. Supports Python, JavaScript, and Java files (first 40 matched files).
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="url"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          placeholder="https://github.com/user/repo"
          required
          className="flex-1 rounded-sm border px-3 py-2 font-code text-sm text-white bg-transparent focus:outline-none"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(10,10,12,0.8)' }}
        />
        <button
          type="submit"
          disabled={loading}
          className="font-headline text-sm font-semibold px-5 py-2 rounded-sm disabled:opacity-60 whitespace-nowrap"
          style={{ background: '#38BDF8', color: '#082F49' }}
        >
          {loading ? 'Scanning...' : 'Run Scan'}
        </button>
      </form>

      {error && <p className="font-body text-xs text-danger mt-3">{error}</p>}
      {result && (
        <p className="font-body text-xs text-safe mt-3">
          Scanned {result.filesScanned} files, {result.totalLines.toLocaleString()} lines &mdash; {result.flaggedCount} item(s) flagged.
        </p>
      )}
    </div>
  );
}
