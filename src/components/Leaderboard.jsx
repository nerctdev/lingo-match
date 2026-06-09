import { useState, useEffect } from 'react'
import { getLeaderboard, clearLeaderboard, addScore } from '../utils/leaderboard'
import { LANGUAGES } from '../data/dictionary'

export default function Leaderboard({ lastScore, onBack }) {
  const [entries, setEntries] = useState([])
  const [playerName, setPlayerName] = useState('')
  const [saved, setSaved] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    setEntries(getLeaderboard())
  }, [])

  function saveScore() {
    if (!lastScore || !playerName.trim()) return
    const name = playerName.trim()
    const langPair = `${LANGUAGES[lastScore.sourceLang]?.native || lastScore.sourceLang} → ${LANGUAGES[lastScore.targetLang]?.native || lastScore.targetLang}`
    const updated = addScore({
      playerName: name,
      score: lastScore.score,
      combo: lastScore.combo,
      correct: lastScore.correct,
      total: lastScore.total,
      langPair,
    })
    setEntries(updated)
    setSaved(true)
  }

  function handleClear() {
    clearLeaderboard()
    setEntries([])
    setShowConfirm(false)
  }

  function formatDate(ts) {
    const d = new Date(ts)
    return d.toLocaleDateString()
  }

  const medal = (i) => {
    if (i === 0) return '🥇'
    if (i === 1) return '🥈'
    if (i === 2) return '🥉'
    return ''
  }

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
          ← Back
        </button>
        <h2 className="text-2xl font-bold heading-gradient">🏆 Leaderboard</h2>
        <div className="w-[44px]" />
      </div>

      {/* Save score */}
      {lastScore && !saved && (
        <div className="glass-panel space-y-3">
          <p className="text-sm text-gray-300">
            Score: <span className="text-white font-bold">{lastScore.score}</span>
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={playerName}
              onChange={e => setPlayerName(e.target.value)}
              placeholder="Your name"
              maxLength={20}
              className="flex-1 px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10
                         text-white placeholder-gray-500 focus:outline-none focus:ring-2
                         focus:ring-purple-500/50 min-h-[44px]"
              onKeyDown={e => e.key === 'Enter' && saveScore()}
            />
            <button
              onClick={saveScore}
              disabled={!playerName.trim()}
              className="btn-neon"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {saved && (
        <div className="text-center text-emerald-400 text-sm animate-fade-in">
          ✓ Score saved!
        </div>
      )}

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="glass-panel text-center text-gray-500 py-8">
          No scores yet. Play a game to get on the board!
        </div>
      ) : (
        <div className="glass-panel p-2 space-y-1 max-h-[60vh] overflow-y-auto scrollbar-hide">
          {entries.map((e, i) => (
            <div
              key={`${e.date}-${i}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
                ${i < 3 ? 'bg-white/5' : 'hover:bg-white/5'}`}
            >
              <span className="text-lg w-8 text-center">{medal(i) || `#${i + 1}`}</span>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-white truncate">{e.playerName}</div>
                <div className="text-xs text-gray-500">
                  {e.langPair} · {e.correct}/{e.total} · {formatDate(e.date)}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-purple-300">{e.score}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {entries.length > 0 && (
        <div className="text-center">
          <button
            onClick={() => setShowConfirm(true)}
            className="text-xs text-gray-600 hover:text-red-400 transition-colors underline"
          >
            Clear Leaderboard
          </button>
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-panel text-center space-y-4 max-w-xs mx-4">
            <p className="text-gray-300">Clear all leaderboard data?</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setShowConfirm(false)} className="btn-neon-outline text-sm px-4 py-2">
                Cancel
              </button>
              <button onClick={handleClear} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-colors min-h-[44px]">
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
