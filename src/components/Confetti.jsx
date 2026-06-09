import { useEffect } from 'react'

const COLORS = ['#a855f7', '#ec4899', '#06b6d4', '#22d3a7', '#facc15', '#f97316']
const SHAPES = ['■', '●', '▲', '★', '♦']

export default function Confetti({ active }) {
  useEffect(() => {
    if (!active) return

    const container = document.getElementById('root')
    if (!container) return

    const pieces = []
    const count = 40

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div')
      el.className = 'confetti-piece'
      el.textContent = SHAPES[Math.floor(Math.random() * SHAPES.length)]
      el.style.left = Math.random() * 100 + '%'
      el.style.top = '-5%'
      el.style.fontSize = (Math.random() * 16 + 10) + 'px'
      el.style.color = COLORS[Math.floor(Math.random() * COLORS.length)]
      el.style.animationDuration = (Math.random() * 1.5 + 1) + 's'
      el.style.animationDelay = (Math.random() * 0.5) + 's'
      el.style.transform = `rotate(${Math.random() * 360}deg)`
      el.style.fontWeight = 'bold'

      // Random horizontal drift via CSS
      const driftX = (Math.random() - 0.5) * 200
      el.style.setProperty('--drift-x', driftX + 'px')

      container.appendChild(el)
      pieces.push(el)
    }

    const timer = setTimeout(() => {
      pieces.forEach(el => el.remove())
    }, 2500)

    return () => {
      clearTimeout(timer)
      pieces.forEach(el => el.remove())
    }
  }, [active])

  return null
}
