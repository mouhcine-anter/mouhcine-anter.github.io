import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { domains, education, facts, me } from './data'

export function Heading({ n, cmd, title }: { n: string; cmd: string; title: string }) {
  return (
    <div className="sec_head reveal">
      <span>
        <b>{n}</b> {cmd}
      </span>
      <h2>{title}</h2>
    </div>
  )
}

/* ── About ───────────────────────────────────────────────────────────────────────── */
export function About() {
  return (
    <section id="about" className="sec">
      <Heading n="02" cmd="$ cat about.md" title="About" />
      <div className="about reveal">
        <div className="about_text">
          <p>
            I&apos;m a software engineer trained at <strong>1337</strong>, the 42 Network school where you learn by building real projects with other students, not by listening to lectures.
          </p>
          <p>
            That path took me from <strong>threads and sockets in C and C++</strong> to a full-stack web platform with React, FastAPI and PostgreSQL. Alongside it I earned a <strong>DEUG in Mathematics and Computer Science</strong>, and I now study <strong>cybersecurity</strong>.
          </p>
          <p>I like turning problems into clean, working software, and I want to build reliable applications from end to end.</p>
        </div>
        <dl className="facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ── Stack: domains linked to their tools ─────────────────────────────────────────── */
const techs = Array.from(new Set(domains.flatMap((d) => d.tech)))

export function Stack() {
  const [active, setActive] = useState(domains[0].id)
  const box = useRef<HTMLDivElement>(null)
  const domainEls = useRef<Record<string, HTMLButtonElement | null>>({})
  const techEls = useRef<Record<string, HTMLSpanElement | null>>({})
  const [lines, setLines] = useState<{ d: string; path: string }[]>([])

  useLayoutEffect(() => {
    const measure = () => {
      const c = box.current!.getBoundingClientRect()
      const out: { d: string; path: string }[] = []
      for (const d of domains) {
        const a = domainEls.current[d.id]?.getBoundingClientRect()
        if (!a) continue
        for (const t of d.tech) {
          const b = techEls.current[t]?.getBoundingClientRect()
          if (!b) continue
          const [x1, y1, x2, y2] = [a.right - c.left, a.top + a.height / 2 - c.top, b.left - c.left, b.top + b.height / 2 - c.top]
          const mid = (x1 + x2) / 2
          out.push({ d: d.id, path: `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` })
        }
      }
      setLines(out)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(box.current!)
    document.fonts?.ready.then(measure)
    return () => resize.disconnect()
  }, [])

  const now = domains.find((d) => d.id === active)!

  return (
    <section id="stack" className="sec">
      <Heading n="03" cmd="$ ./skills --graph" title="Stack & Expertise" />
      <div className="stack reveal">
        <div className="graph" ref={box}>
          <p className="graph_hint">hover a domain to trace its tools →</p>
          <svg className="graph_lines" aria-hidden="true">
            {[...lines].sort((a) => (a.d === active ? 1 : -1)).map((l, i) => (
              <path key={i} d={l.path} className={l.d === active ? 'is-on' : ''} />
            ))}
          </svg>
          <div className="graph_domains">
            {domains.map((d) => (
              <button
                key={d.id}
                type="button"
                ref={(el) => {
                  domainEls.current[d.id] = el
                }}
                className={d.id === active ? 'is-on' : ''}
                onPointerEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
                onClick={() => setActive(d.id)}
              >
                <i aria-hidden="true">{d.icon}</i>
                <span>
                  <strong>{d.title}</strong>
                  <small>{d.sub}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="graph_techs">
            {techs.map((t) => (
              <span
                key={t}
                ref={(el) => {
                  techEls.current[t] = el
                }}
                className={now.tech.includes(t) ? 'is-on' : ''}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="panel" aria-live="polite">
          <div className="panel_bar">
            <i />
            <i />
            <i />
            <span>expertise/{now.id}</span>
          </div>
          <div className="panel_body">
            <h3>
              <span aria-hidden="true">{now.icon}</span> {now.title}
            </h3>
            <small>{now.sub}</small>
            <p>{now.blurb}</p>
            <h4>// what I do</h4>
            <ul>
              {now.does.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h4>// stack</h4>
            <div className="chips">
              {now.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Education: a timeline, newest first ──────────────────────────────────────────── */
export function Education() {
  return (
    <section id="education" className="sec">
      <Heading n="04" cmd="$ git log --education" title="Education" />
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.title} className={`reveal ${e.status}`}>
            <span className="timeline_dot" aria-hidden="true" />
            <article>
              <header>
                <time>{e.period}</time>
                {e.status === 'current' && <em>now</em>}
                {e.note && <small>{e.note}</small>}
              </header>
              <h3>{e.title}</h3>
              {e.place && <p className="timeline_place">{e.place}</p>}
              <p>{e.summary}</p>
              {e.points && (
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {e.chips && (
                <div className="chips">
                  {e.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ── Contact ──────────────────────────────────────────────────────────────────────── */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard?.writeText(me.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <section id="contact" className="sec sec--contact">
      <Heading n="06" cmd="$ ./contact --open" title="Let's talk" />
      <div className="contact reveal">
        <p>I&apos;m looking for a software engineering or web development role where I can design and build reliable applications end to end.</p>
        <div className="contact_row">
          <a className="pill pill--solid" href={`mailto:${me.email}`}>
            Say hello →
          </a>
          <button type="button" className="pill" onClick={copy}>
            {copied ? '✔ copied' : me.email}
          </button>
          <a className="pill" href={me.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="pill" href={me.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <footer className="foot">
        <span>© {new Date().getFullYear()} {me.name}</span>
        <span>{me.place}</span>
      </footer>
    </section>
  )
}

/** Fades sections in as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            seen.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
}
