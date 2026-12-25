import confetti from 'canvas-confetti'

const DURATION_MS = 1200

export function celebrate() {
  const base = { disableForReducedMotion: true, zIndex: 50 }

  // Big burst from the middle.
  confetti({ ...base, particleCount: 180, spread: 120, startVelocity: 55, origin: { y: 0.6 } })

  // Cannons from both sides.
  const end = Date.now() + DURATION_MS
  const fireSides = () => {
    confetti({ ...base, particleCount: 7, angle: 60, spread: 70, origin: { x: 0, y: 0.7 } })
    confetti({ ...base, particleCount: 7, angle: 120, spread: 70, origin: { x: 1, y: 0.7 } })
    if (Date.now() < end) requestAnimationFrame(fireSides)
  }
  fireSides()
}
