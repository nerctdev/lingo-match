// Web Audio API sound effects
const AudioCtx = window.AudioContext || window.webkitAudioContext
let ctx = null

function getCtx() {
  if (!ctx) ctx = new AudioCtx()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function playCorrect() {
  try {
    const c = getCtx()
    const o = c.createOscillator()
    const g = c.createGain()
    o.connect(g)
    g.connect(c.destination)
    o.type = 'sine'
    g.gain.setValueAtTime(0.3, c.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.3)

    // Pleasant ascending two-tone
    o.frequency.setValueAtTime(523.25, c.currentTime)     // C5
    o.frequency.setValueAtTime(659.25, c.currentTime + 0.1) // E5
    o.start(c.currentTime)
    o.stop(c.currentTime + 0.3)
  } catch { /* audio not available */ }
}

export function playIncorrect() {
  try {
    const c = getCtx()
    const o = c.createOscillator()
    const g = c.createGain()
    o.connect(g)
    g.connect(c.destination)
    o.type = 'sawtooth'
    g.gain.setValueAtTime(0.15, c.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.4)

    o.frequency.setValueAtTime(200, c.currentTime)
    o.frequency.setValueAtTime(150, c.currentTime + 0.15)
    o.start(c.currentTime)
    o.stop(c.currentTime + 0.4)
  } catch { /* audio not available */ }
}

export function playCombo(comboCount) {
  try {
    const c = getCtx()
    const o = c.createOscillator()
    const g = c.createGain()
    o.connect(g)
    g.connect(c.destination)
    o.type = 'sine'
    g.gain.setValueAtTime(0.25, c.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.5)

    // Higher pitch for bigger combos
    const baseFreq = 440 + Math.min(comboCount * 30, 400)
    o.frequency.setValueAtTime(baseFreq, c.currentTime)
    o.frequency.setValueAtTime(baseFreq * 1.25, c.currentTime + 0.15)
    o.frequency.setValueAtTime(baseFreq * 1.5, c.currentTime + 0.3)
    o.start(c.currentTime)
    o.stop(c.currentTime + 0.5)
  } catch { /* audio not available */ }
}

export function playTick(remaining) {
  try {
    const c = getCtx()
    const o = c.createOscillator()
    const g = c.createGain()
    o.connect(g)
    g.connect(c.destination)
    o.type = 'sine'
    const vol = remaining <= 5 ? 0.2 : 0.08
    g.gain.setValueAtTime(vol, c.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.08)
    o.frequency.setValueAtTime(remaining <= 5 ? 800 : 600, c.currentTime)
    o.start(c.currentTime)
    o.stop(c.currentTime + 0.08)
  } catch { /* audio not available */ }
}

export function playGameOver() {
  try {
    const c = getCtx()
    const notes = [523.25, 493.88, 440, 392]
    notes.forEach((freq, i) => {
      const o = c.createOscillator()
      const g = c.createGain()
      o.connect(g)
      g.connect(c.destination)
      o.type = 'sine'
      const t = c.currentTime + i * 0.15
      g.gain.setValueAtTime(0.2, t)
      g.gain.exponentialRampToValueAtTime(0.01, t + 0.3)
      o.frequency.setValueAtTime(freq, t)
      o.start(t)
      o.stop(t + 0.3)
    })
  } catch { /* audio not available */ }
}
