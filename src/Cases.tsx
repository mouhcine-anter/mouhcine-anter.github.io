import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { tilt } from './hooks'
import { Arrow, Box, Label } from './scenes'
import { Heading } from './Sections'
import { projects } from './projects'

const PERIOD = 6 // seconds: every diagram loops every 6 seconds

/* ── Moving parts shared by the diagrams ─────────────────────────────────────────────── */

/** A dot that travels along a path for `travel` seconds, then rests until the loop restarts. */
function Dot({ path, begin, travel = 0.6, color }: { path: string; begin: number; travel?: number; color: string }) {
  const f = travel / PERIOD
  const common = { begin: `${begin}s`, dur: `${PERIOD}s`, repeatCount: 'indefinite' as const }
  return (
    <circle r={5} fill={color} opacity={0}>
      <animateMotion path={path} {...common} keyPoints="0;1;1" keyTimes={`0;${f};1`} calcMode="linear" />
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes={`0;0.02;${f - 0.02};${f};1`} {...common} />
    </circle>
  )
}

/** Several dots in a row: each one starts where the previous one ended. */
function Chain({ paths, begin = 0, travel = 0.6, color }: { paths: string[]; begin?: number; travel?: number; color: string }) {
  return (
    <>
      {paths.map((p, i) => (
        <Dot key={i} path={p} begin={begin + i * travel} travel={travel} color={color} />
      ))}
    </>
  )
}

/** Text that pops in at `at` seconds into each loop and fades before the next. */
function Pop({ x, y, at, children, className = 'sub', anchor = 'middle' }: { x: number; y: number; at: number; children: ReactNode; className?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={`loop ${className}`} style={{ '--p': `${PERIOD}s`, '--d': `${at}s` } as CSSProperties}>
      {children}
    </text>
  )
}

/* ── 1. DefendSOC ────────────────────────────────────────────────────────────────────── */
function DefendArt() {
  const A = '#6c8ebf'
  const B = '#e9c46a'
  const fwd = ['M128 232 L186 232', 'M282 250 L350 348', 'M480 362 L526 362']
  const back = ['M526 378 L480 378', 'M350 362 L282 262', 'M186 252 L128 252']
  return (
    <>
      <g className="in" style={{ animationDelay: '0.1s' }}>
        <rect x={150} y={36} width={480} height={408} rx={18} className="frame" />
        <text x={168} y={60} className="sub">
          Docker Compose
        </text>
      </g>
      <Box x={16} y={205} w={112} h={70} title="Browser" sub="React + TS" tone="mine" t={0.2} />
      <Box x={186} y={205} w={96} h={70} title="nginx" sub="proxy" t={0.4} />
      <Box x={350} y={78} w={130} h={66} title="NestJS" sub="team backend" tone="team" t={0.6} />
      <Box x={350} y={335} w={130} h={66} title="FastAPI" sub="my backend" tone="mine" t={0.8} />
      <Box x={526} y={335} w={96} h={66} title="PostgreSQL" tone="db" t={1} />
      <Arrow d="M128 240 L186 240" t={0.5} />
      <Arrow d="M282 225 L350 125" t={0.7} />
      <Arrow d="M282 255 L350 352" t={0.9} />
      <Arrow d="M480 368 L526 368" t={1.1} />
      <Arrow d="M350 104 C260 104 160 160 100 205" t={1.2} dashed />
      <Label x={226} y={130} t={1.3}>
        Socket.IO
      </Label>
      <Pop x={226} y={146} at={1.6} className="sub mono">
        alert:new
      </Pop>

      <Chain paths={[...fwd, ...back]} begin={0} color={A} />
      <Chain paths={[...fwd, ...back]} begin={3} color={B} />
      <Dot path="M350 104 C260 104 160 160 100 205" begin={1.8} travel={1.3} color="#e76f51" />

      <Pop x={414} y={430} at={1.9} className="sub mono mine-text">
        WHERE workspace_id = …
      </Pop>
    </>
  )
}

/* ── 2. Born2beroot ──────────────────────────────────────────────────────────────────── */
const TERMINAL = ['Architecture: Linux x86_64', 'CPU load: 2%', 'Memory: 212 / 1987 MB', 'Disk used: 24%']

function BornArt() {
  const lanes = [
    { y: 150, port: '80' },
    { y: 225, port: '22' },
    { y: 330, port: '4242' },
  ]
  return (
    <>
      <Box x={14} y={190} w={100} h={70} title="Internet" sub="anyone" t={0.1} />

      <g className="in" style={{ animationDelay: '0.3s' }}>
        <rect x={196} y={96} width={22} height={216} rx={5} className="wall" />
        <rect x={196} y={348} width={22} height={50} rx={5} className="wall" />
        <text x={207} y={80} textAnchor="middle" className="sub">
          firewall (ufw)
        </text>
        {lanes.map((l) => (
          <g key={l.port}>
            <path d={`M120 ${l.y} L196 ${l.y}`} className="lane" />
            <text x={186} y={l.y - 8} textAnchor="end" className="sub mono">
              :{l.port}
            </text>
          </g>
        ))}
      </g>

      <Dot path="M120 150 L192 150" begin={0.6} travel={0.7} color="#e76f51" />
      <Pop x={207} y={154} at={1.3} className="sub deny">
        ✕
      </Pop>
      <Dot path="M120 225 L192 225" begin={1.4} travel={0.7} color="#e76f51" />
      <Pop x={207} y={229} at={2.1} className="sub deny">
        ✕
      </Pop>
      <Dot path="M120 330 L304 330" begin={2.2} travel={1.2} color="#7fd69a" />
      <Pop x={207} y={334} at={2.6} className="sub ok-text">
        ✓
      </Pop>

      <g className="in" style={{ animationDelay: '0.5s' }}>
        <rect x={290} y={44} width={336} height={392} rx={18} className="frame" />
        <text x={308} y={66} className="sub">
          Virtual machine
        </text>
        <rect x={306} y={84} width={304} height={152} rx={10} className="term-box" />
        <text x={320} y={106} className="sub mono">
          monitoring.sh · every 10 min
        </text>
      </g>
      {TERMINAL.map((l, i) => (
        <Pop key={l} x={322} y={136 + i * 24} at={3 + i * 0.5} className="mono code" anchor="start">
          {l}
        </Pop>
      ))}

      <Box x={306} y={300} w={130} h={60} title="sshd" sub="port 4242 only" tone="mine" t={0.8} />
      <Box x={470} y={300} w={140} h={60} title="users + sudo" sub="strict rules" tone="mine" t={1} />
      <Arrow d="M436 330 L470 330" t={1.2} />
      <Dot path="M436 330 L470 330" begin={3.4} travel={0.5} color="#7fd69a" />

      <g className="in" style={{ animationDelay: '1.3s' }}>
        <rect x={306} y={384} width={304} height={34} rx={17} className="box-chip" />
        <text x={458} y={406} textAnchor="middle" className="sub chip">
          🔒 encrypted LVM disk
        </text>
      </g>
    </>
  )
}

/* ── 3. Inception ────────────────────────────────────────────────────────────────────── */
function InceptionArt() {
  const fwd = ['M108 232 L170 232', 'M288 232 L336 232', 'M454 232 L500 232']
  const back = ['M500 250 L454 250', 'M336 250 L288 250', 'M170 250 L108 250']
  return (
    <>
      <Box x={12} y={205} w={96} h={70} title="Internet" sub="HTTPS" t={0.1} />
      <g className="in" style={{ animationDelay: '0.2s' }}>
        <rect x={150} y={44} width={480} height={392} rx={18} className="frame" />
        <text x={168} y={66} className="sub">
          docker network
        </text>
        <text x={390} y={110} textAnchor="middle" className="sub">
          one Dockerfile per service
        </text>
      </g>
      <Box x={170} y={205} w={118} h={70} title="nginx" sub="TLS only" tone="mine" t={0.5} />
      <Box x={336} y={205} w={118} h={70} title="WordPress" sub="php-fpm" tone="mine" t={0.7} />
      <Box x={500} y={205} w={118} h={70} title="MariaDB" sub="database" tone="mine" t={0.9} />
      <Label x={139} y={222} t={0.6}>
        443
      </Label>
      <Arrow d="M108 240 L170 240" t={0.6} />
      <Arrow d="M288 240 L336 240" t={0.8} />
      <Arrow d="M454 240 L500 240" t={1} />

      <Box x={326} y={340} w={138} h={48} title="wp files" sub="volume" tone="db" t={1.2} />
      <Box x={490} y={340} w={128} h={48} title="db data" sub="volume" tone="db" t={1.4} />
      <Arrow d="M395 275 L395 340" t={1.3} dashed />
      <Arrow d="M559 275 L559 340" t={1.5} dashed />

      <Chain paths={[...fwd, ...back]} begin={0} color="#7fd69a" />
      <Chain paths={[...fwd, ...back]} begin={3.2} color="#6fc7d1" />
      <Pop x={390} y={420} at={3.6} className="sub mine-text">
        ↻ restart a container: the data stays
      </Pop>
    </>
  )
}

/* ── The section: a large case study for each project ──────────────────────────────── */
type Case = {
  name: string
  eyebrow: string
  tagline: string
  role: string
  facts: string[]
  stack: string[]
  art: () => ReactNode
  caption: [ReactNode, ReactNode]
}

const cases: Case[] = [
  {
    name: 'DefendSOC',
    eyebrow: 'Team of 5 · Full-stack web',
    tagline: 'A platform where security teams share live dashboards, chat and alerts, each in its own workspace.',
    role: 'My role: the FastAPI and PostgreSQL back end, and the alerts dashboard in React.',
    facts: [
      'REST APIs with authentication and per-workspace access control: a team only ever sees its own data.',
      'The alerts dashboard in React and TypeScript, with live updates, filtering, pagination and CSV export.',
      'Two backends, NestJS and FastAPI, behind nginx in Docker Compose, with real-time features over Socket.IO.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'nginx', 'Socket.IO'],
    art: DefendArt,
    caption: [
      <>
        <i style={{ color: '#6c8ebf' }}>●</i> workspace A &nbsp; <i style={{ color: '#e9c46a' }}>●</i> workspace B
      </>,
      'every request stays in its workspace',
    ],
  },
  {
    name: 'Born2beroot',
    eyebrow: 'System administration',
    tagline: 'A Linux server I configured and hardened myself.',
    role: 'A virtual machine set up the way a real server should be: closed by default, with strict rules and a script that reports its health.',
    facts: [
      'A firewall that lets in SSH on a single custom port and keeps everything else closed.',
      'Users, groups and strict sudo rules, with a password policy.',
      'A monitoring script that broadcasts the machine’s CPU, memory and disk status every 10 minutes.',
    ],
    stack: ['Linux', 'SSH', 'UFW', 'sudo', 'LVM', 'Bash'],
    art: BornArt,
    caption: ['ufw · only :4242 is open', 'monitoring.sh · every 10 min'],
  },
  {
    name: 'Inception',
    eyebrow: 'DevOps · Docker',
    tagline: 'A multi-service web stack, with every service in its own container.',
    role: 'NGINX, a database and WordPress, wired together with Docker Compose into one stack that starts with a single command.',
    facts: [
      'One Dockerfile per service, written by hand rather than pulling ready-made images.',
      'NGINX is the only way in, and it serves HTTPS with TLS.',
      'Volumes keep the database and site files safe when containers restart, and the services talk over a private Docker network.',
    ],
    stack: ['Docker', 'Docker Compose', 'NGINX', 'MariaDB', 'WordPress', 'TLS'],
    art: InceptionArt,
    caption: ['3 containers · 2 volumes', 'one command: docker compose up'],
  },
]

function Stage({ art, caption }: { art: () => ReactNode; caption: [ReactNode, ReactNode] }) {
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => tilt(card.current), [])
  const Art = art
  return (
    <div className="case_card reveal" ref={card}>
      <div className="wt_stage case_art">
        <svg viewBox="0 0 640 480" aria-hidden="true">
          <defs>
            <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9 z" fill="#9aa0a6" />
            </marker>
          </defs>
          <Art />
        </svg>
      </div>
      <div className="case_cap">
        <span>{caption[0]}</span>
        <span>{caption[1]}</span>
      </div>
    </div>
  )
}

export default function Cases({ onOpen, onWatch }: { onOpen: (i: number) => void; onWatch: () => void }) {
  return (
    <section id="work" className="sec sec--wide">
      <Heading n="05" cmd="$ ls work/" title="Selected Work" />
      {cases.map((c, n) => {
        const index = projects.findIndex((p) => p.name === c.name)
        const project = projects[index]
        const delay = (i: number): CSSProperties => ({ transitionDelay: `${i * 90}ms` })
        return (
          <article key={c.name} className={`case${n % 2 ? ' is-flipped' : ''}`}>
            <div className="case_text">
              <span className="case_num reveal" style={delay(0)} aria-hidden="true">
                0{n + 1}
              </span>
              <span className="case_eyebrow reveal" style={delay(1)}>
                {c.eyebrow}
              </span>
              <h3 className="reveal" style={delay(2)}>
                {c.name}
              </h3>
              <p className="case_tag reveal" style={delay(3)}>
                {c.tagline}
              </p>
              <p className="case_role reveal" style={delay(4)}>
                {c.role}
              </p>
              <ul className="case_facts reveal" style={delay(5)}>
                {c.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="chips chips--mono reveal" style={delay(6)}>
                {c.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <div className="case_actions reveal" style={delay(7)}>
                {project.live && (
                  <a className="case_btn is-primary" href={project.live} target="_blank" rel="noreferrer">
                    ● Live site ↗
                  </a>
                )}
                {c.name === 'DefendSOC' && (
                  <button type="button" className="case_btn" onClick={onWatch}>
                    ▶ Watch the walkthrough
                  </button>
                )}
                <button type="button" className={`case_btn${project.live ? '' : ' is-primary'}`} onClick={() => onOpen(index)}>
                  Open the code demo →
                </button>
                <a className="case_btn" href={project.repo} target="_blank" rel="noreferrer">
                  GitHub repo ↗
                </a>
              </div>
            </div>
            <Stage art={c.art} caption={c.caption} />
          </article>
        )
      })}
    </section>
  )
}
