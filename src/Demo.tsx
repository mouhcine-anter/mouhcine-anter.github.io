import { useEffect, useRef, useState } from 'react'
import { demos } from './demos'
import type { Project } from './projects'

const isTyped = (line: string) => line.startsWith('$ ') || line.startsWith('> ')

/** Types the commands one by one and prints their output. */
function Terminal({ lines }: { lines: string[] }) {
  const [at, setAt] = useState({ line: 0, char: 0 })
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setAt({ line: lines.length, char: 0 })
  }, [lines])

  useEffect(() => {
    box.current!.scrollTop = box.current!.scrollHeight
    const line = lines[at.line]
    if (line === undefined) return
    const typing = isTyped(line) && at.char < line.length
    const wait = typing ? (at.char <= 2 ? 450 : 35) : 280
    const timer = setTimeout(
      () => setAt(typing ? { line: at.line, char: Math.max(2, at.char) + 1 } : { line: at.line + 1, char: 0 }),
      wait,
    )
    return () => clearTimeout(timer)
  }, [at, lines])

  const current = lines[at.line]

  return (
    <div className="term">
      <div className="term_bar">
        <span>TERMINAL</span>
        <button type="button" onClick={() => setAt({ line: 0, char: 0 })}>
          ↻ Run again
        </button>
      </div>
      <div className="term_body" ref={box}>
        {lines.slice(0, at.line).map((l, i) => (
          <div key={i} className={isTyped(l) ? 'cmd' : ''}>
            {l}
          </div>
        ))}
        {current !== undefined && isTyped(current) && <div className="cmd caret">{current.slice(0, Math.max(2, at.char))}</div>}
      </div>
    </div>
  )
}

export default function Demo({ project, onClose, onWatch }: { project: Project; onClose: () => void; onWatch: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const demo = demos[project.name]

  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
    dialog.focus() // Otherwise the first button gets a focus ring on open.
  }, [])

  return (
    <dialog
      data-lenis-prevent=""
      ref={ref}
      className="demo"
      tabIndex={-1}
      aria-labelledby="demo-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="demo_inner">
        {demo && (
          <div className="ide">
            <div className="ide_title">
              <i />
              <i />
              <i />
              <span>
                {demo.file} — {project.name} — Visual Studio Code
              </span>
            </div>
            {demo.video ? (
              <video className="ide_video" src={`${import.meta.env.BASE_URL}${demo.video}`} autoPlay muted loop playsInline controls />
            ) : (
              <>
                <div className="ide_main">
                  <ul className="ide_tree">
                    <li className="ide_folder">⌄ {project.name}</li>
                    {demo.tree.map((f) => (
                      <li key={f} className={f.endsWith(demo.file) ? 'is-open' : ''}>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="ide_editor">
                    <div className="ide_tab">{demo.file}</div>
                    <pre>
                      {demo.code.split('\n').map((l, i) => (
                        <span key={i} className="ide_line">
                          {l || ' '}
                        </span>
                      ))}
                    </pre>
                  </div>
                </div>
                <Terminal lines={demo.run} />
              </>
            )}
          </div>
        )}
        <aside className="demo_side">
          <button type="button" className="demo_close" aria-label="Close" onClick={() => ref.current!.close()}>
            ✕
          </button>
          <em>{project.tag}</em>
          <h3 id="demo-title">{project.name}</h3>
          <p>{project.about}</p>
          <div className="demo_links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="is-live">
                ● Live site ↗
              </a>
            )}
            <a href={project.repo} target="_blank" rel="noreferrer">
              GitHub repo ↗
            </a>
          </div>
          {project.name === 'DefendSOC' && (
            <button type="button" className="demo_watch" onClick={onWatch}>
              ▶ Watch the walkthrough
            </button>
          )}
          {demo && (
            <>
              <h4>What it covers</h4>
              <ul>
                {demo.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {!demo.video && <small>Simulated demo with example code.</small>}
            </>
          )}
        </aside>
      </div>
    </dialog>
  )
}
