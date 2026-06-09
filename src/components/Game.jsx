import { useState, useEffect, useCallback, useRef } from 'react'
import WORDS from '../data/dictionary'
import { playCorrect, playIncorrect, playCombo, playTick, playGameOver } from '../utils/sound'
import Confetti from './Confetti'
import ProgressBar from './ProgressBar'

const TIMED_DURATION = 60
const COMBO_BONUS_THRESHOLD = 3
const POINTS_PER_CORRECT = 10
const COMBO_BONUS = 5

export default function Game({ sourceLang, targetLang, isPractice, isDaily, words: dailyWords, onEnd, onBack }) {
  // Build word pool
  function buildWordPool() {
    if (isDaily && dailyWords) {
      return dailyWords
        .map(dw => WORDS.find(w => w.en.replace(/\s+/g, '-') === dw.id))
        .filter(Boolean)
    }
    return [...WORDS]
  }
  const wordPool = useRef(buildWordPool())

  const [state, setState] = useState(() => initRound(wordPool.current, sourceLang, targetLang))
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [incorrect, setIncorrect] = useState(0)
  const [selected, setSelected] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong'
  const [timeLeft, setTimeLeft] = useState(isPractice ? null : TIMED_DURATION)
  const [isPlaying, setIsPlaying] = useState(true)
  const [wordsLearned, setWordsLearned] = useState(new Set())
  const [showConfetti, setShowConfetti] = useState(false)
  const [feedbackText, setFeedbackText] = useState('')
  const usedWordIds = useRef(new Set())

  // Refs to keep timer callback reading latest values
  const scoreRef = useRef(score)
  const correctRef = useRef(correct)
  const incorrectRef = useRef(incorrect)
  const comboRef = useRef(combo)
  const bestComboRef = useRef(bestCombo)
  const feedbackRef = useRef(feedback)
  const isPlayingRef = useRef(isPlaying)
  const onEndRef = useRef(onEnd)
  onEndRef.current = onEnd

  // Keep refs in sync
  useEffect(() => { scoreRef.current = score }, [score])
  useEffect(() => { correctRef.current = correct }, [correct])
  useEffect(() => { incorrectRef.current = incorrect }, [incorrect])
  useEffect(() => { comboRef.current = combo }, [combo])
  useEffect(() => { bestComboRef.current = bestCombo }, [bestCombo])
  useEffect(() => { feedbackRef.current = feedback }, [feedback])
  useEffect(() => { isPlayingRef.current = isPlaying }, [isPlaying])

  // Timer
  useEffect(() => {
    if (!isPlaying || timeLeft === null) return

    if (timeLeft <= 0) {
      playGameOver()
      setIsPlaying(false)
      // Read latest values from refs
      onEndRef.current({
        score: scoreRef.current,
        correct: correctRef.current,
        incorrect: incorrectRef.current,
        combo: comboRef.current,
        bestCombo: bestComboRef.current,
      })
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(t => {
        const next = t - 0.1
        return Math.max(0, next)
      })
    }, 100)

    // Tick sounds in last 10 seconds
    const tickInterval = setInterval(() => {
      const rounded = Math.ceil(timeLeft)
      if (rounded <= 10 && rounded > 0 && feedbackRef.current === null) {
        playTick(rounded)
      }
    }, 1000)

    return () => {
      clearInterval(timer)
      clearInterval(tickInterval)
    }
  }, [isPlaying, timeLeft])

  const markWordUsed = useCallback((wordId) => {
    usedWordIds.current.add(wordId)
  }, [])

  const getNextWord = useCallback(() => {
    const pool = wordPool.current
    // Prefer unused words, fall back to random
    const unused = pool.filter(w => !usedWordIds.current.has(w.en.replace(/\s+/g, '-')))
    const candidates = unused.length > 0 ? unused : pool
    // Pick random from candidates
    const idx = Math.floor(Math.random() * candidates.length)
    return candidates[idx]
  }, [wordPool])

  const [usedWordsInGame, setUsedWordsInGame] = useState(new Set())

  function initRound(pool, src, tgt) {
    const idx = Math.floor(Math.random() * pool.length)
    const word = pool[idx]
    return buildQuestion(word, pool, tgt)
  }

  function buildQuestion(correctWord, pool, tgt) {
    const correctTranslation = correctWord[tgt] || correctWord.en

    // Get 3 wrong options from other words
    const others = pool.filter(w => w.en !== correctWord.en)
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5)
    const wrongOptions = shuffledOthers.slice(0, 3).map(w => w[tgt] || w.en)

    // Combine and shuffle
    const options = [correctTranslation, ...wrongOptions]
      .sort(() => Math.random() - 0.5)

    return {
      word: correctWord,
      correctAnswer: correctTranslation,
      options,
    }
  }

  function nextRound() {
    const nextWord = getNextWord()
    setState(buildQuestion(nextWord, wordPool.current, targetLang))
    setSelected(null)
    setFeedback(null)
    setFeedbackText('')
  }

  function handleAnswer(answer) {
    if (feedback) return // already answered
    setSelected(answer)

    const isCorrect = answer === state.correctAnswer

    if (isCorrect) {
      setFeedback('correct')
      setFeedbackText('✓ Correct!')
      playCorrect()
      setCorrect(c => c + 1)
      setCombo(c => {
        const newCombo = c + 1
        setBestCombo(b => {
          if (newCombo > b) {
            bestComboRef.current = newCombo
            return newCombo
          }
          return b
        })
        if (newCombo >= COMBO_BONUS_THRESHOLD) {
          playCombo(newCombo)
          setShowConfetti(true)
          setTimeout(() => setShowConfetti(false), 100)
        }
        return newCombo
      })
      setScore(s => s + POINTS_PER_CORRECT + (comboRef.current >= COMBO_BONUS_THRESHOLD - 1 ? COMBO_BONUS : 0))
      // Track learned words
      setWordsLearned(prev => new Set([...prev, state.word.en]))
    } else {
      setFeedback('wrong')
      setFeedbackText(`✗ ${state.correctAnswer}`)
      playIncorrect()
      setIncorrect(c => c + 1)
      setCombo(0)
    }

    // Auto advance after delay
    setTimeout(() => {
      if (isPlayingRef.current && (isPractice || timeLeft > 0)) {
        nextRound()
      }
    }, 1000)
  }

  // Keyboard shortcuts (1-4)
  useEffect(() => {
    function handleKey(e) {
      if (!isPlaying) return
      const num = parseInt(e.key)
      if (num >= 1 && num <= 4 && state.options[num - 1]) {
        e.preventDefault()
        handleAnswer(state.options[num - 1])
      }
      if (e.key === 'Escape') {
        onBack()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isPlaying, state, feedback])

  const timerDisplay = timeLeft !== null ? Math.ceil(timeLeft) : null
  const dir = targetLang === 'ar' ? 'rtl' : 'ltr'

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
      <Confetti active={showConfetti} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
          ← Back
        </button>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-gray-400 font-medium">Score: <span className="text-white">{score}</span></span>
          {combo >= COMBO_BONUS_THRESHOLD && (
            <span className="text-neon-yellow font-bold animate-bounce-in">
              🔥 {combo}x
            </span>
          )}
        </div>
      </div>

      {/* Timer */}
      {timeLeft !== null && (
        <ProgressBar
          current={timeLeft}
          max={TIMED_DURATION}
          label="Time"
        />
      )}

      {/* Word Card */}
      <div className="card-neon text-center animate-slide-up" key={state.word.en}>
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          {sourceLang === 'en' ? 'English' : LANG_NAMES[sourceLang] || sourceLang}
        </div>
        <h2
          className={`text-fluid-hero font-bold ${dir === 'rtl' ? 'text-right' : ''}`}
          dir={dir}
          lang={targetLang}
        >
          {state.word[sourceLang] || state.word.en}
        </h2>
        <div className="text-xs text-gray-500 mt-3">
          {targetLang === 'en' ? 'English' : LANG_NAMES[targetLang] || targetLang}
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3" role="group" aria-label="Answer options">
        {state.options.map((opt, i) => {
          let extraClass = ''
          if (selected === opt) {
            extraClass = feedback === 'correct' ? 'correct' : feedback === 'wrong' ? 'wrong' : 'selected'
          } else if (feedback === 'wrong' && opt === state.correctAnswer) {
            extraClass = 'correct'
          }

          return (
            <button
              key={`${state.word.en}-${i}`}
              onClick={() => handleAnswer(opt)}
              disabled={!!feedback}
              className={`btn-option ${extraClass}`}
              dir={dir}
              lang={targetLang}
            >
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-600 font-mono">
                {i + 1}
              </span>
              <span className="ml-4">{opt}</span>
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {feedbackText && (
        <div className={`text-center text-lg font-bold animate-bounce-in ${feedback === 'correct' ? 'text-emerald-400' : 'text-red-400'}`}>
          {feedbackText}
          {feedback === 'correct' && combo >= COMBO_BONUS_THRESHOLD && (
            <span className="block text-sm text-neon-yellow mt-1">Combo bonus! +{COMBO_BONUS}</span>
          )}
        </div>
      )}

      {/* Game Over */}
      {!isPlaying && (
        <div className="card-neon text-center space-y-3 animate-bounce-in">
          <h3 className="text-2xl font-bold heading-gradient">Game Over!</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400">Score</div>
              <div className="text-2xl font-bold text-white">{score}</div>
            </div>
            <div>
              <div className="text-gray-400">Best Combo</div>
              <div className="text-2xl font-bold text-neon-yellow">{bestCombo}x</div>
            </div>
            <div>
              <div className="text-gray-400">Correct</div>
              <div className="text-lg font-bold text-emerald-400">{correct}</div>
            </div>
            <div>
              <div className="text-gray-400">Incorrect</div>
              <div className="text-lg font-bold text-red-400">{incorrect}</div>
            </div>
          </div>
          <button onClick={onBack} className="btn-neon w-full mt-2">
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}

const LANG_NAMES = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
  ar: 'Arabic',
}
