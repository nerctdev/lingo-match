const STORAGE_KEY = 'lingo-match-leaderboard'
const MAX_ENTRIES = 100

export function getLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addScore({ playerName, score, combo, correct, total, langPair }) {
  const leaderboard = getLeaderboard()
  leaderboard.push({
    playerName: playerName.slice(0, 20),
    score,
    combo,
    correct,
    total,
    langPair,
    date: Date.now(),
  })
  // Sort by score descending
  leaderboard.sort((a, b) => b.score - a.score)
  // Keep top N
  const trimmed = leaderboard.slice(0, MAX_ENTRIES)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
  } catch { /* storage full */ }
  return trimmed
}

export function clearLeaderboard() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch { /* ignore */ }
}
