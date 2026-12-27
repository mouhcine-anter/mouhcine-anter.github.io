import { useEffect, useRef, useState } from 'react'
import { motion } from './motion'
import { projects } from './projects'

const SECONDS_PER_TURN = 50

/** Project cards on a tilted ring: in front of the portrait, then behind it. */
export default function Orbit({ open, onOpen }: { open: boolean; onOpen: (i: number) => void }) {
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const paused = useRef(false)
  const [active, setActive] = useState<number | null>(null)

  const hover = useRef(0)

  useEffect(() => {
    paused.current = open || active !== null
  }, [active, open])

  useEffect(() => () => clearTimeout(hover.current), [])

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let turn = 0
    let speed = 1
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      speed += ((paused.current || still ? 0 : 1) - speed) * Math.min(1, dt * 6)
      turn += (dt * speed * Math.PI * 2) / SECONDS_PER_TURN

      // Scrolling away opens the ring up; the pointer shifts near cards more than far ones.
      const rx = Math.min(innerWidth * 0.36, 560) * (1 + motion.sp * 0.55)
      const rz = rx * 0.75
      cards.current.forEach((card, i) => {
        if (!card) return
        const a = turn + (i / projects.length) * Math.PI * 2
        const depth = Math.cos(a) // 1 = front, -1 = back
        const x = Math.sin(a) * rx
        const y = depth * innerHeight * 0.07 + (i % 2 ? 34 : -34)
        const px = x + motion.mx * 46 * depth
        const py = y + motion.my * 30 * depth + motion.sp * 90 * (1 - depth)
        card.style.transform = `translate(-50%, -50%) perspective(1400px) translate3d(${px}px, ${py}px, ${depth * rz * 0.4}px) rotateY(${Math.sin(a) * 48 + motion.mx * 8}deg) rotateX(${-motion.my * 6}deg)`
        card.style.zIndex = depth > 0 ? '3' : '1'
        card.style.opacity = String((0.45 + 0.55 * ((depth + 1) / 2)) * (1 - motion.sp * 0.85))
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      {projects.map((p, i) => (
        <button
          key={p.name}
          ref={(el) => {
            cards.current[i] = el
          }}
          type="button"
          className={`card${active === i ? ' is-active' : ''}`}
          onPointerEnter={(e) => {
            setActive(i)
            // A short delay, so that passing over a card does not open it.
            if (e.pointerType === 'mouse') hover.current = window.setTimeout(() => onOpen(i), 500)
          }}
          onPointerLeave={() => {
            clearTimeout(hover.current)
            setActive(null)
          }}
          onClick={() => {
            clearTimeout(hover.current)
            onOpen(i)
          }}
          onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(i)}
          onBlur={() => setActive(null)}
        >
          <span className="card_head">
            <strong>{p.name}</strong>
            <em>{p.tag}</em>
          </span>
          <code>{p.code.join('\n')}</code>
        </button>
      ))}
    </>
  )
}
