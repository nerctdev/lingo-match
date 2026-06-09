const STORAGE_KEY = 'lingo-match-stats'

const defaultStats = {
  gamesPlayed: 0,
  totalCorrect: 0,
  totalIncorrect: 0,
  bestStreak: 0,
  wordsLearned: [],   // en words the player got correct at least once
  lastPlayed: null,
}

export function getStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...defaultStats, ...JSON.parse(raw) } : { ...defaultStats }
  } catch {
    return { ...defaultStats }
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
  } catch { /* storage full */ }
}

export function updateStats({ correct, incorrect, streak, wordsLearned }) {
  const stats = getStats()
  stats.gamesPlayed++
  stats.totalCorrect += correct
  stats.totalIncorrect += incorrect
  if (streak > stats.bestStreak) stats.bestStreak = streak
  if (wordsLearned) {
    const existing = new Set(stats.wordsLearned)
    wordsLearned.forEach(w => existing.add(w))
    stats.wordsLearned = [...existing]
  }
  stats.lastPlayed = Date.now()
  saveStats(stats)
  return stats
}

export function getAccuracy(stats) {
  const total = stats.totalCorrect + stats.totalIncorrect
  return total === 0 ? 0 : Math.round((stats.totalCorrect / total) * 100)
}
