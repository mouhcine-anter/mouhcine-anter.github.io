import { useCallback, useEffect, useRef, useState } from 'react'
import { scenes } from './scenes'

const STEP_SECONDS = 7

const steps = [
  { title: 'The product', who: 'Overview', text: 'DefendSOC is a platform where security teams work together in isolated workspaces: live dashboards, chat and alert management. We were a team of 5.' },
  { title: 'Architecture', who: 'Overview', text: 'Everything runs behind nginx in Docker Compose, with two backends: NestJS and FastAPI. I worked on the FastAPI and PostgreSQL side, and on the React dashboard.' },
  { title: 'Login and sessions', who: 'My part', text: 'I built authentication in FastAPI. A user logs in and gets a session that every later request carries.' },
  { title: 'Workspace isolation', who: 'My part', text: "Access control is per workspace. The API reads the user's workspace from the session, so a team only ever gets its own alerts." },
  { title: 'REST API and PostgreSQL', who: 'My part', text: 'The REST endpoints read from PostgreSQL and return JSON, always scoped to the workspace.' },
  { title: 'Alerts dashboard', who: 'My part', text: 'I built the alerts dashboard in React and TypeScript, fetching data with TanStack Query and styling it with Tailwind.' },
  { title: 'Live updates', who: 'My part', text: 'The dashboard is connected to the real-time features over Socket.IO, so a new alert shows up without a refresh.' },
  { title: 'Filter, paginate, export', who: 'My part', text: 'Users can filter alerts by severity, move between pages and export the list to CSV.' },
  { title: 'Shipped with Docker', who: 'Team', text: 'The whole multi-service app starts with Docker Compose: nginx, both backends and the database.' },
]

/** A video-style player: nine animated scenes, 7 seconds each, looping. */
export default function Walkthrough({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLElement | null>(null)
  const elapsed = useRef(0)
  const reduced = useRef(matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(!reduced.current)
  const [run, setRun] = useState(0) // changes to restart the current scene

  const go = useCallback((i: number) => {
    elapsed.current = 0
    setStep((i + steps.length) % steps.length)
    setRun((r) => r + 1)
  }, [])

  useEffect(() => {
    dialog.current!.showModal()
    dialog.current!.focus()
  }, [])

  // Clock: moves to the next scene every STEP_SECONDS while playing.
  useEffect(() => {
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000))
      last = now
      if (playing) {
        elapsed.current += dt
        if (elapsed.current >= STEP_SECONDS) go(step + 1)
        else if (bar.current) bar.current.style.width = `${(elapsed.current / STEP_SECONDS) * 100}%`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, step, go])

  // Pausing freezes both the CSS animations and the moving dots.
  useEffect(() => {
    const svg = stage.current!.querySelector('svg')
    if (!svg) return
    if (playing) svg.unpauseAnimations()
    else svg.pauseAnimations()
  }, [playing, step, run])

  const Scene = scenes[step]

  return (
    <dialog
      data-lenis-prevent=""
      ref={dialog}
      className="demo watch_dialog"
      tabIndex={-1}
      aria-labelledby="wt-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(step + 1)
        if (e.key === 'ArrowLeft') go(step - 1)
        if (e.key === ' ' && e.target === e.currentTarget) {
          e.preventDefault()
          setPlaying((p) => !p)
        }
      }}
    >
      <div className="wt">
        <div className="wt_main">
          <div className={`wt_stage${playing ? '' : ' is-paused'}`} ref={stage}>
            <svg key={`${step}-${run}`} viewBox="0 0 800 450" role="img" aria-label={`${steps[step].title}: ${steps[step].text}`}>
              <defs>
                <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 1 L9 5 L0 9 z" fill="#9aa0a6" />
                </marker>
              </defs>
              <Scene />
            </svg>
            <span className="wt_badge">Illustrative data</span>
          </div>

          <p className="wt_caption" key={step} aria-live="polite">
            {steps[step].text}
          </p>

          <div className="wt_controls">
            <button type="button" aria-label="Previous step" onClick={() => go(step - 1)}>
              ⏮
            </button>
            <button type="button" className="wt_play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
              {playing ? '❚❚' : '▶'}
            </button>
            <button type="button" aria-label="Next step" onClick={() => go(step + 1)}>
              ⏭
            </button>
            <div className="wt_track">
              {steps.map((s, i) => (
                <button key={s.title} type="button" aria-label={`Step ${i + 1}: ${s.title}`} onClick={() => go(i)}>
                  <i style={{ width: i < step ? '100%' : '0%' }} ref={i === step ? (el) => void (bar.current = el) : undefined} />
                </button>
              ))}
            </div>
            <span className="wt_count">
              {step + 1} / {steps.length}
            </span>
          </div>
        </div>

        <aside className="demo_side wt_side">
          <button type="button" className="demo_close" aria-label="Close" onClick={() => dialog.current!.close()}>
            ✕
          </button>
          <em>Walkthrough</em>
          <h3 id="wt-title">DefendSOC</h3>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" className={i === step ? 'is-now' : ''} onClick={() => go(i)}>
                  <span>{i + 1}</span>
                  {s.title}
                  <small className={s.who === 'My part' ? 'mine-text' : ''}>{s.who}</small>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </dialog>
  )
}
