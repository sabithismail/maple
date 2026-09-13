import { NextResponse } from 'next/server';
import { createClient } from '../../lib/supabase-server';
import { getAnalyzerForFile } from '../../lib/analyzers';

const MAX_FILES = 40;

function parseRepoUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname !== 'github.com') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    return { owner: parts[0], repo: parts[1].replace(/\.git$/, '') };
  } catch {
    return null;
  }
}

export async function POST(request) {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'You must be signed in to run a scan.' }, { status: 401 });
  }

  const { repoUrl } = await request.json();
  const parsed = parseRepoUrl(repoUrl || '');

  if (!parsed) {
    return NextResponse.json({ error: 'Enter a valid GitHub repo URL, e.g. https://github.com/user/repo' }, { status: 400 });
  }

  const { owner, repo } = parsed;

  const repoInfoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!repoInfoRes.ok) {
    return NextResponse.json({ error: 'Repo not found or private. Only public repos are supported right now.' }, { status: 404 });
  }
  const repoInfo = await repoInfoRes.json();
  const branch = repoInfo.default_branch;

  const treeRes = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`
  );
  if (!treeRes.ok) {
    return NextResponse.json({ error: 'Could not read repository contents.' }, { status: 502 });
  }
  const treeData = await treeRes.json();

  const codeFiles = (treeData.tree || [])
    .filter((item) => item.type === 'blob' && getAnalyzerForFile(item.path))
    .filter((item) => !item.path.includes('node_modules') && !item.path.includes('.git/'))
    .slice(0, MAX_FILES);

  if (codeFiles.length === 0) {
    return NextResponse.json({ error: 'No Python, JavaScript, or Java files found in this repo.' }, { status: 200 });
  }

  let totalLines = 0;
  const flagged = [];

  for (const file of codeFiles) {
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${file.path}`;
    const contentRes = await fetch(rawUrl);
    if (!contentRes.ok) continue;

    const code = await contentRes.text();
    totalLines += code.split('\n').length;

    const { language, analyzer } = getAnalyzerForFile(file.path);
    const results = analyzer(code);

    for (const item of results) {
      flagged.push({ ...item, language, filePath: file.path });
    }
  }

  // Clear previous scan results before inserting fresh ones
  await supabase.from('content').delete().eq('owner_id', user.id);

  const rows = flagged.map((item) => ({
    owner_id: user.id,
    title: item.qualifiedName,
    body: item.reason,
    metadata: {
      type: `${item.language} ${item.type}`,
      path: `${item.filePath}:${item.line}`,
      confidence: item.confidence,
      total_lines: totalLines,
      risk: item.risk,
      recommendation: item.recommendation,
      source_repo: repoUrl,
    },
  }));

  if (rows.length > 0) {
    const { error: insertError } = await supabase.from('content').insert(rows);
    if (insertError) {
      return NextResponse.json({ error: `Scan completed but saving results failed: ${insertError.message}` }, { status: 500 });
    }
  }

  // Record that a scan happened, even if it found nothing - this is what
  // lets the dashboard distinguish "never scanned" from "scanned, clean."
  // Upsert (not update) since a profiles row may not exist yet for this user.
  await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      last_scan_at: new Date().toISOString(),
      last_scan_repo: repoUrl,
      last_scan_total_lines: totalLines,
      last_scan_flagged_count: flagged.length,
      last_scan_files_count: codeFiles.length,
    });

  return NextResponse.json({
    success: true,
    filesScanned: codeFiles.length,
    totalLines,
    flaggedCount: flagged.length,
  });
}
