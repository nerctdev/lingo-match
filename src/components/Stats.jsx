import { getStats, getAccuracy } from '../utils/stats'

export default function Stats({ onBack }) {
  const stats = getStats()
  const accuracy = getAccuracy(stats)

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
          ← Back
        </button>
        <h2 className="text-2xl font-bold heading-gradient">📊 My Stats</h2>
        <div className="w-[44px]" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Games Played" value={stats.gamesPlayed} icon="🎮" />
        <StatCard label="Accuracy" value={`${accuracy}%`} icon="🎯" />
        <StatCard label="Best Streak" value={`${stats.bestStreak}x`} icon="🔥" />
        <StatCard label="Words Learned" value={stats.wordsLearned.length} icon="📖" />
      </div>

      <div className="glass-panel">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Detailed Stats</h3>
        <div className="space-y-2 text-sm">
          <Row label="Total correct" value={stats.totalCorrect} color="text-emerald-400" />
          <Row label="Total incorrect" value={stats.totalIncorrect} color="text-red-400" />
          <Row label="Total answers" value={stats.totalCorrect + stats.totalIncorrect} color="text-gray-300" />
        </div>
      </div>

      <button onClick={onBack} className="btn-neon-outline w-full">
        Back to Menu
      </button>
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="glass-panel text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  )
}

function Row({ label, value, color }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className={`font-semibold ${color}`}>{value}</span>
    </div>
  )
}
