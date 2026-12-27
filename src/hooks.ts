import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { motion } from './motion'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Inertia scrolling: the page glides instead of jumping, and anchor links glide too. */
export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: { offset: -10 } })
    let frame = 0
    const loop = (t: number) => {
      lenis.raf(t)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])
}

/**
 * Intro motion: smoothed pointer position and scroll progress through the intro,
 * moved onto the portrait (depth parallax) and a thin progress bar at the top.
 */
export function useHeroMotion() {
  useEffect(() => {
    const portrait = document.querySelector<HTMLElement>('.portrait')
    const bar = document.querySelector<HTMLElement>('.progress')
    let tx = 0
    let ty = 0
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1
      ty = (e.clientY / innerHeight) * 2 - 1
    }
    addEventListener('pointermove', onMove, { passive: true })

    let frame = 0
    const tick = () => {
      motion.mx += (tx - motion.mx) * 0.06
      motion.my += (ty - motion.my) * 0.06
      const sp = Math.min(1, Math.max(0, scrollY / innerHeight))
      motion.sp += (sp - motion.sp) * 0.18
      if (portrait && !reduced()) {
        portrait.style.translate = `${-motion.mx * 16}px ${motion.sp * 70 - motion.my * 8}px`
        portrait.style.scale = String(1 + motion.sp * 0.06)
        portrait.style.opacity = String(1 - motion.sp * 0.75)
      }
      if (bar) {
        const max = document.documentElement.scrollHeight - innerHeight
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', onMove)
    }
  }, [])
}

/** Tilts an element toward the pointer, as if it were a physical card. */
export function tilt(el: HTMLElement | null) {
  if (!el || reduced()) return () => {}
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }
  const leave = () => (el.style.transform = '')
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', leave)
  return () => {
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', leave)
  }
}
