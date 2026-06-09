export default function ProgressBar({ current, max, label }) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100))

  // Color transitions: green → yellow → red
  const barColor =
    pct > 66 ? 'from-emerald-500 to-emerald-400' :
    pct > 33 ? 'from-yellow-500 to-yellow-400' :
    'from-red-500 to-red-400'

  const urgent = pct <= 20

  return (
    <div className="w-full" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={max}>
      {label && (
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{label}</span>
          <span>{Math.ceil(current)}s</span>
        </div>
      )}
      <div className="h-3 bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-300 ease-out ${urgent ? 'animate-timer-pulse' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
