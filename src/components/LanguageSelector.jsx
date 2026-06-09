import { LANGUAGE_LIST } from '../data/dictionary'

export default function LanguageSelector({ sourceLang, targetLang, onSourceChange, onTargetChange, onStart, isDaily }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-fluid-hero font-extrabold heading-gradient text-shadow-neon">
          LingoMatch
        </h2>
        <p className="text-gray-400 text-fluid-base">
          Match words across languages
        </p>
      </div>

      <div className="glass-panel space-y-5 max-w-md mx-auto">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            I know
          </label>
          <select
            value={sourceLang}
            onChange={e => onSourceChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10
                       text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50
                       appearance-none cursor-pointer min-h-[44px]
                       bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%23888%22%3E%3Cpath%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.17l3.71-3.94a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%2F%3E%3C%2Fsvg%3E')]
                       bg-[length:20px_20px] bg-[right_12px_center] bg-no-repeat"
          >
            {LANGUAGE_LIST.map(l => (
              <option key={l.code} value={l.code}>{l.native} ({l.name})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            I want to learn
          </label>
          <select
            value={targetLang}
            onChange={e => onTargetChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10
                       text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50
                       appearance-none cursor-pointer min-h-[44px]
                       bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%23888%22%3E%3Cpath%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.17l3.71-3.94a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%2F%3E%3C%2Fsvg%3E')]
                       bg-[length:20px_20px] bg-[right_12px_center] bg-no-repeat"
          >
            {LANGUAGE_LIST.filter(l => l.code !== sourceLang).map(l => (
              <option key={l.code} value={l.code}>{l.native} ({l.name})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <button onClick={() => onStart(false)} className="btn-neon flex-1">
          <span className="text-lg">⚡</span>
          <span className="ml-2">Timed Mode (60s)</span>
        </button>
        <button onClick={() => onStart(true)} className="btn-neon-outline flex-1">
          <span className="text-lg">📚</span>
          <span className="ml-2">Practice Mode</span>
        </button>
      </div>

      <div className="text-center">
        <button
          onClick={isDaily}
          className="text-sm text-purple-400 hover:text-purple-300 transition-colors underline underline-offset-2"
        >
          🌟 Daily Challenge
        </button>
      </div>
    </div>
  )
}
