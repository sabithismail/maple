// Same detection technique as the Python analyzers, ported to JS so it
// can run inside a Next.js API route (Vercel's serverless functions run
// Node, not Python).

// Confidence is based on visibility, not just "0 references found in this
// file" - that signal alone can never distinguish safe cases from risky
// ones, since anything flagged already has 0 in-file references by
// definition. A private/underscore-prefixed symbol can only be used
// within this file, so 0 references here is strong evidence it's dead
// (green). A public symbol could easily be used from another file this
// scanner never sees, so 0 references here is much weaker evidence
// (amber) - "review before removal" is the honest answer, not "safe."
function scoreConfidence(isLikelyPrivate) {
  return isLikelyPrivate ? 65 : 45;
}

function classifyRisk(confidence) {
  if (confidence >= 60) return { risk: 'LOW', recommendation: 'SAFE TO REMOVE' };
  if (confidence >= 35) return { risk: 'MEDIUM', recommendation: 'REVIEW BEFORE REMOVAL' };
  return { risk: 'HIGH', recommendation: 'DO NOT REMOVE' };
}

function countOccurrences(name, code) {
  const pattern = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
  const matches = code.match(pattern);
  return matches ? matches.length : 0;
}

export function analyzePython(code) {
  const dead = [];
  const funcPattern = /^\s*def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(/gm;
  let match;

  while ((match = funcPattern.exec(code)) !== null) {
    const name = match[1];

    // Skip dunder methods (called implicitly by Python's own machinery,
    // not by literal name reference) and test functions (called by test
    // runners via reflection) - both are near-guaranteed false positives.
    const isDunder = name.startsWith('__') && name.endsWith('__');
    const isTest = name.startsWith('test_') || name === 'setUp' || name === 'tearDown';
    if (isDunder || isTest) continue;

    const line = code.slice(0, match.index).split('\n').length;
    const occurrences = countOccurrences(name, code);

    if (occurrences <= 1) {
      const isLikelyPrivate = name.startsWith('_');
      const confidence = scoreConfidence(isLikelyPrivate);
      const { risk, recommendation } = classifyRisk(confidence);
      dead.push({
        name,
        qualifiedName: name,
        line,
        type: 'function',
        confidence,
        risk,
        recommendation,
        reason: isLikelyPrivate
          ? 'Function was defined but no static reference was found in this file.'
          : 'Function was defined but no static reference was found in this file - public symbols may be used elsewhere in the codebase.',
      });
    }
  }

  return dead;
}

const JS_IMPLICIT_NAMES = new Set([
  'constructor',
  // React lifecycle methods - called implicitly by the framework, never
  // referenced by name in the file itself
  'render',
  'componentDidMount',
  'componentDidUpdate',
  'componentWillUnmount',
  'shouldComponentUpdate',
  'getDerivedStateFromProps',
  'componentDidCatch',
]);

export function analyzeJavaScript(code) {
  const dead = [];
  const functionPattern = /function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/g;
  const arrowPattern = /(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*\([^)]*\)\s*=>/g;

  const found = [];
  let match;

  while ((match = functionPattern.exec(code)) !== null) {
    found.push({ name: match[1], index: match.index, type: 'function' });
  }
  while ((match = arrowPattern.exec(code)) !== null) {
    found.push({ name: match[1], index: match.index, type: 'arrow function' });
  }

  for (const fn of found) {
    if (JS_IMPLICIT_NAMES.has(fn.name)) continue;

    const line = code.slice(0, fn.index).split('\n').length;
    const occurrences = countOccurrences(fn.name, code);

    if (occurrences <= 1) {
      const isLikelyPrivate = fn.name.startsWith('_');
      const confidence = scoreConfidence(isLikelyPrivate);
      const { risk, recommendation } = classifyRisk(confidence);
      dead.push({
        name: fn.name,
        qualifiedName: fn.name,
        line,
        type: fn.type,
        confidence,
        risk,
        recommendation,
        reason: isLikelyPrivate
          ? 'Function was defined but no static reference was found in this file.'
          : 'Function was defined but no static reference was found in this file - could still be used elsewhere.',
      });
    }
  }

  return dead;
}

const JAVA_IMPLICIT_NAMES = new Set([
  // Overrides of java.lang.Object - called implicitly by collections,
  // string concatenation, equality checks, etc. Never called by literal
  // name reference, so flagging them as unused is almost always wrong.
  'toString',
  'equals',
  'hashCode',
  'clone',
  'finalize',
]);

// Control-flow keywords that look like method calls in the regex
// (e.g. "if (x) {", "for (i=0;...) {") and would otherwise be
// misdetected as method definitions.
const JAVA_KEYWORDS = new Set([
  'if', 'for', 'while', 'switch', 'catch', 'synchronized', 'try', 'else', 'do',
]);

export function analyzeJava(code) {
  const dead = [];
  const methodPattern =
    /(public|private|protected)?\s*(?:static\s+)?(?:final\s+)?[A-Za-z_<>[\],? ]+\s+([A-Za-z_][A-Za-z0-9_]*)\s*\([^)]*\)\s*(?:throws\s+[A-Za-z_, ]+)?\{/g;

  let match;
  while ((match = methodPattern.exec(code)) !== null) {
    const modifierText = match[0].trimStart();
    const modifier = modifierText.startsWith('private')
      ? 'private'
      : modifierText.startsWith('protected')
      ? 'protected'
      : modifierText.startsWith('public')
      ? 'public'
      : null; // package-private, no modifier written
    const name = match[2];
    if (name === 'main' || JAVA_IMPLICIT_NAMES.has(name) || JAVA_KEYWORDS.has(name)) continue;

    const line = code.slice(0, match.index).split('\n').length;
    const occurrences = countOccurrences(name, code);

    if (occurrences <= 1) {
      // Java has three real visibility levels, giving a genuine
      // three-way confidence split instead of just two buckets:
      // private -> can only be called from this file, 0 refs is strong
      //   evidence of dead code (green).
      // protected / package-private (no modifier shown) -> callable from
      //   other classes in the same package, moderate uncertainty (amber).
      // public -> could be called from anywhere in the codebase, or even
      //   be part of a public API external code depends on - the
      //   riskiest to claim "safe to remove" (red).
      let confidence;
      if (modifier === 'private') confidence = 65;
      else if (modifier === 'protected' || !modifier) confidence = 45;
      else confidence = 25; // public

      const { risk, recommendation } = classifyRisk(confidence);
      dead.push({
        name,
        qualifiedName: name,
        line,
        type: 'method',
        confidence,
        risk,
        recommendation,
        reason: modifier === 'private'
          ? 'Method was defined but no static reference was found in this file.'
          : `Method was defined but no static reference was found in this file - ${modifier || 'package-private'} methods may be called from other files.`,
      });
    }
  }

  return dead;
}

const EXTENSION_MAP = {
  '.py': { language: 'Python', analyzer: analyzePython },
  '.js': { language: 'JavaScript', analyzer: analyzeJavaScript },
  '.jsx': { language: 'JavaScript', analyzer: analyzeJavaScript },
  '.java': { language: 'Java', analyzer: analyzeJava },
};

export function getAnalyzerForFile(filename) {
  const ext = filename.slice(filename.lastIndexOf('.')).toLowerCase();
  return EXTENSION_MAP[ext] || null;
}
