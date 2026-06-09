import { useState, useCallback } from 'react'
import Particles from './components/Particles'
import LanguageSelector from './components/LanguageSelector'
import Game from './components/Game'
import Leaderboard from './components/Leaderboard'
import Stats from './components/Stats'
import { getDailyChallengeWords } from './utils/dailyChallenge'
import { updateStats } from './utils/stats'

export default function App() {
  const [screen, setScreen] = useState('menu') // menu | game | leaderboard | stats
  const [sourceLang, setSourceLang] = useState('en')
  const [targetLang, setTargetLang] = useState('es')
  const [isPractice, setIsPractice] = useState(false)
  const [isDaily, setIsDaily] = useState(false)
  const [dailyWords, setDailyWords] = useState(null)
  const [lastScore, setLastScore] = useState(null)

  function handleStart(practice) {
    setIsPractice(practice)
    setIsDaily(false)
    setDailyWords(null)
    setScreen('game')
  }

  function handleDaily() {
    const words = getDailyChallengeWords(15)
    setDailyWords(words)
    setIsDaily(true)
    setIsPractice(true)
    setScreen('game')
  }

  const handleEnd = useCallback(({ score, correct, incorrect, combo, bestCombo }) => {
    updateStats({ correct, incorrect, streak: bestCombo, wordsLearned: null })
    setLastScore({
      score,
      correct,
      total: correct + incorrect,
      combo: bestCombo || combo,
      sourceLang,
      targetLang,
    })
  }, [sourceLang, targetLang])

  const handleBack = useCallback(() => {
    setScreen('menu')
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Particles />

      <main className="relative z-10 flex-1 flex flex-col px-4 py-6 sm:py-10 max-w-4xl mx-auto w-full">
        {/* Top nav */}
        {screen === 'menu' && (
          <>
            <LanguageSelector
              sourceLang={sourceLang}
              targetLang={targetLang}
              onSourceChange={setSourceLang}
              onTargetChange={setTargetLang}
              onStart={handleStart}
              isDaily={handleDaily}
            />

            {/* Bottom buttons */}
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => setScreen('leaderboard')}
                className="btn-neon-outline text-sm px-4 py-2"
              >
                🏆 Leaderboard
              </button>
              <button
                onClick={() => setScreen('stats')}
                className="btn-neon-outline text-sm px-4 py-2"
              >
                📊 My Stats
              </button>
            </div>
          </>
        )}

        {screen === 'game' && (
          <Game
            key={`${sourceLang}-${targetLang}-${isDaily ? 'daily' : isPractice ? 'practice' : 'timed'}-${Date.now()}`}
            sourceLang={sourceLang}
            targetLang={targetLang}
            isPractice={isPractice}
            isDaily={isDaily}
            words={dailyWords}
            onEnd={handleEnd}
            onBack={handleBack}
          />
        )}

        {screen === 'leaderboard' && (
          <Leaderboard
            lastScore={lastScore}
            onBack={handleBack}
          />
        )}

        {screen === 'stats' && (
          <Stats onBack={handleBack} />
        )}
      </main>

      <footer className="relative z-10 text-center text-xs text-gray-700 pb-4">
        LingoMatch — learn languages through play
      </footer>
    </div>
  )
}
