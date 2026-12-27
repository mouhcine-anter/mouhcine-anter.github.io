import { useEffect, useRef } from 'react'

const W = 720
const H = 860
const CELL = 4

/** Placeholder bust, used until public/photo.png exists. */
function drawPlaceholder(c: CanvasRenderingContext2D) {
  const light = c.createLinearGradient(150, 80, 600, 700)
  light.addColorStop(0, '#f2b48c')
  light.addColorStop(0.35, '#8a8d93')
  light.addColorStop(1, '#17181a')
  c.fillStyle = light
  c.beginPath()
  c.ellipse(360, 285, 148, 190, 0, 0, Math.PI * 2)
  c.fill()
  c.fillRect(298, 430, 124, 130)
  c.beginPath()
  c.moveTo(30, H)
  c.bezierCurveTo(50, 620, 210, 560, 298, 535)
  c.quadraticCurveTo(360, 585, 422, 535)
  c.bezierCurveTo(510, 560, 670, 620, 690, H)
  c.fill()
}

/** Draws the photo as a fine dot screen that assembles block by block. */
export default function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!
    let frame = 0
    let alive = true

    const source = document.createElement('canvas')
    source.width = W
    source.height = H
    const s = source.getContext('2d')!

    const reveal = () => {
      // Dot screen: punch a small gap between cells.
      s.globalCompositeOperation = 'destination-out'
      s.fillStyle = 'rgba(0,0,0,.3)'
      for (let x = 0; x < W; x += CELL) s.fillRect(x, 0, 1, H)
      for (let y = 0; y < H; y += CELL) s.fillRect(0, y, W, 1)

      const size = CELL * 6
      const blocks: [number, number, number][] = []
      for (let x = 0; x < W; x += size)
        for (let y = 0; y < H; y += size) blocks.push([x, y, Math.random() * 0.6 + (y / H) * 0.4])
      blocks.sort((a, b) => a[2] - b[2])

      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const start = performance.now()
      let done = 0
      const step = (now: number) => {
        const t = still ? 1 : Math.min(1, (now - start) / 1800)
        while (done < blocks.length && blocks[done][2] <= t) {
          const [x, y] = blocks[done++]
          ctx.drawImage(source, x, y, size, size, x, y, size, size)
        }
        if (done < blocks.length) frame = requestAnimationFrame(step)
      }
      ctx.clearRect(0, 0, W, H)
      frame = requestAnimationFrame(step)
    }

    const photo = new Image()
    photo.onload = () => {
      if (!alive) return
      // Keep the whole person in frame, standing on the bottom edge.
      const scale = Math.min(W / photo.width, H / photo.height)
      const w = photo.width * scale
      const h = photo.height * scale
      s.filter = 'brightness(1.12)'
      s.drawImage(photo, (W - w) / 2, H - h, w, h)
      s.filter = 'none'
      reveal()
    }
    photo.onerror = () => {
      if (!alive) return
      drawPlaceholder(s)
      reveal()
    }
    photo.src = `${import.meta.env.BASE_URL}photo.png`

    return () => {
      alive = false
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} width={W} height={H} className="portrait" aria-label="Portrait of Mouhcine Anter" role="img" />
}
