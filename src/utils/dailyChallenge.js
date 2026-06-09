import WORDS from '../data/dictionary'

// Seeded pseudo-random based on date string (mulberry32-like)
function seededRandom(dateStr) {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    const char = dateStr.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  // Thomas Wang integer mixing for better distribution
  hash = (hash ^ 61) ^ (hash >>> 16)
  hash = hash + (hash << 3)
  hash = hash ^ (hash >>> 4)
  hash = hash * 0x27d4eb2d
  hash = hash ^ (hash >>> 15)

  return function () {
    hash = (hash + 0x6d2b79f5) | 0
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function getDateStr() {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

// Deterministic Fisher-Yates shuffle
function shuffle(array, rng) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function getDailyChallengeWords(wordCount = 15) {
  const dateStr = getDateStr()
  const rng = seededRandom(dateStr)
  const shuffled = shuffle(WORDS, rng)
  return shuffled.slice(0, wordCount).map(w => ({
    id: w.en.replace(/\s+/g, '-'),
    en: w.en,
  }))
}

export function getDailyChallengeDate() {
  return getDateStr()
}
