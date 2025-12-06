export function getRankColor(rank) {
  const ranks = {
    bronze: '#CD7F32',
    silver: '#C0C0C0',
    gold: '#FFD700',
    platinum: '#E5E4E2',
    diamond: '#B9F2FF',
    legendary: '#FF6B6B',
  };
  return ranks[rank] || '#808080';
}

export function getRankLabel(level) {
  if (level < 10) return 'Novice';
  if (level < 20) return 'Intermediate';
  if (level < 30) return 'Advanced';
  if (level < 50) return 'Expert';
  if (level < 75) return 'Master';
  return 'Legend';
}

export function calculateLevelProgress(experience, level) {
  const expPerLevel = 500;
  const currentLevelExp = experience - (level * expPerLevel);
  const nextLevelExp = (level + 1) * expPerLevel;
  return (currentLevelExp / (nextLevelExp - (level * expPerLevel))) * 100;
}
