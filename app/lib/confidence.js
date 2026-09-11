// Confidence tier logic shared across components
// >=60: safe (green), 35-59: review (orange), <35: high risk (red)

export function getConfidenceTier(score) {
  if (score >= 60) {
    return {
      label: 'Safe to remove',
      color: '#10B981',
      bg: 'rgba(16,185,129,0.12)',
      border: 'rgba(16,185,129,0.25)',
      tier: 'safe',
    };
  }
  if (score >= 35) {
    return {
      label: 'Review recommended',
      color: '#F59E0B',
      bg: 'rgba(245,158,11,0.12)',
      border: 'rgba(245,158,11,0.25)',
      tier: 'warn',
    };
  }
  return {
    label: 'High risk, do not remove',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.12)',
    border: 'rgba(239,68,68,0.25)',
    tier: 'danger',
  };
}
