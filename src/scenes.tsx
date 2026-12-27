// The nine scenes of the DefendSOC walkthrough. Every scene is an 800 x 450 SVG that animates
// itself through CSS delays (class "in") and SVG motion paths (Packet). Remounting restarts it.
import type { CSSProperties, ReactNode } from 'react'

const at = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

type Tone = 'mine' | 'team' | 'db' | 'plain' | 'a' | 'b' | 'ok'

export function Box({ x, y, w, h, title, sub, tone = 'plain', t = 0 }: { x: number; y: number; w: number; h: number; title: string; sub?: string; tone?: Tone; t?: number }) {
  return (
    <g className={`in box ${tone}`} style={at(t)}>
      <rect x={x} y={y} width={w} height={h} rx={12} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -3 : 5)} textAnchor="middle" className="t">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" className="sub">
          {sub}
        </text>
      )}
    </g>
  )
}

export function Arrow({ d, t = 0, dashed = false }: { d: string; t?: number; dashed?: boolean }) {
  return <path d={d} className="in arrow" style={at(t)} markerEnd="url(#ah)" fill="none" strokeDasharray={dashed ? '5 4' : undefined} />
}

export function Label({ x, y, children, t = 0, tone = '' }: { x: number; y: number; children: ReactNode; t?: number; tone?: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" className={`in sub mono ${tone}`} style={at(t)}>
      {children}
    </text>
  )
}

/** A dot that travels along a path once, starting after `t` seconds. */
function Packet({ path, t, dur = 1, color = '#f2b48c' }: { path: string; t: number; dur?: number; color?: string }) {
  const begin = `${t}s`
  return (
    <circle r={5} fill={color} opacity={0}>
      <animateMotion path={path} begin={begin} dur={`${dur}s`} fill="freeze" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" begin={begin} dur={`${dur}s`} fill="freeze" />
    </circle>
  )
}

export function Chips({ items, y, t = 0, tone = 'plain' }: { items: string[]; y: number; t?: number; tone?: Tone }) {
  const widths = items.map((s) => s.length * 7.2 + 24)
  const total = widths.reduce((a, b) => a + b, 0) + (items.length - 1) * 8
  let x = 400 - total / 2
  return (
    <>
      {items.map((s, i) => {
        const x0 = x
        x += widths[i] + 8
        return (
          <g key={s} className={`in box ${tone}`} style={at(t + i * 0.18)}>
            <rect x={x0} y={y} width={widths[i]} height={26} rx={13} />
            <text x={x0 + widths[i] / 2} y={y + 17} textAnchor="middle" className="sub chip">
              {s}
            </text>
          </g>
        )
      })}
    </>
  )
}

/* 1 ─ The product ────────────────────────────────────────────────────────────────────────── */
function Product() {
  const names = ['Workspace A', 'Workspace B', 'Workspace C']
  return (
    <>
      <text x={400} y={52} textAnchor="middle" className="in big" style={at(0.1)}>
        One platform, many isolated workspaces
      </text>
      {names.map((n, i) => {
        const x = 50 + i * 240
        return (
          <g key={n}>
            <Box x={x} y={96} w={220} h={250} title="" tone="plain" t={0.5 + i * 0.5} />
            <text x={x + 110} y={128} textAnchor="middle" className="in t" style={at(0.7 + i * 0.5)}>
              🔒 {n}
            </text>
            {['Live dashboard', 'Team chat', 'Alert management'].map((r, k) => (
              <g key={r} className="in box mine" style={at(1 + i * 0.5 + k * 0.25)}>
                <rect x={x + 20} y={150 + k * 58} width={180} height={42} rx={9} />
                <text x={x + 110} y={176 + k * 58} textAnchor="middle" className="sub chip">
                  {r}
                </text>
              </g>
            ))}
          </g>
        )
      })}
      <text x={400} y={392} textAnchor="middle" className="in sub" style={at(3.4)}>
        Security teams collaborate here. Each team only ever sees its own data.
      </text>
      <text x={400} y={420} textAnchor="middle" className="in sub mine-text" style={at(4.4)}>
        Built by a team of 5 at 1337
      </text>
    </>
  )
}

/* 2 ─ Architecture ───────────────────────────────────────────────────────────────────────── */
function Architecture() {
  return (
    <>
      <g className="in" style={at(0.2)}>
        <rect x={196} y={36} width={588} height={378} rx={18} className="frame" />
        <text x={214} y={60} className="sub">
          Docker Compose
        </text>
      </g>
      <Box x={24} y={185} w={124} h={70} title="Browser" sub="React + TypeScript" tone="mine" t={0.5} />
      <Box x={232} y={185} w={110} h={70} title="nginx" sub="reverse proxy" t={1} />
      <Box x={430} y={96} w={150} h={70} title="NestJS" sub="team backend" tone="team" t={1.6} />
      <Box x={430} y={274} w={150} h={70} title="FastAPI" sub="my backend" tone="mine" t={2.2} />
      <Box x={640} y={274} w={124} h={70} title="PostgreSQL" sub="database" tone="db" t={2.8} />
      <Arrow d="M148 220 L232 220" t={1} />
      <Arrow d="M342 205 L430 140" t={1.6} />
      <Arrow d="M342 235 L430 300" t={2.2} />
      <Arrow d="M580 309 L640 309" t={2.8} />
      <Label x={190} y={207} t={1.2}>
        HTTPS
      </Label>
      <Label x={190} y={243} t={1.4}>
        Socket.IO
      </Label>
      <Packet path="M148 220 L232 220" t={3.4} dur={0.8} />
      <Packet path="M342 235 L430 300" t={4.2} dur={0.9} />
      <Packet path="M580 309 L640 309" t={5.1} dur={0.7} />
      <g className="in" style={at(5.6)}>
        <rect x={470} y={376} width={12} height={12} rx={3} className="mine-fill" />
        <text x={490} y={387} className="sub">
          What I worked on
        </text>
      </g>
    </>
  )
}

/* 3 ─ Login and sessions ─────────────────────────────────────────────────────────────────── */
function Login() {
  return (
    <>
      <Box x={40} y={150} w={140} h={110} title="Browser" sub="login form" tone="mine" t={0.2} />
      <Box x={330} y={150} w={150} h={110} title="FastAPI" sub="authentication + sessions" tone="mine" t={0.5} />
      <Box x={640} y={150} w={120} h={110} title="PostgreSQL" sub="users" tone="db" t={0.8} />
      <Arrow d="M180 180 L330 180" t={1} />
      <Label x={255} y={170} t={1}>
        POST /auth/login
      </Label>
      <Arrow d="M480 180 L640 180" t={2.2} />
      <Label x={560} y={170} t={2.2}>
        find user
      </Label>
      <Arrow d="M640 235 L480 235" t={3.4} />
      <Label x={560} y={256} t={3.4}>
        user found
      </Label>
      <Arrow d="M330 235 L180 235" t={4.6} />
      <Label x={255} y={256} t={4.6} tone="ok-text">
        200 + session cookie
      </Label>
      <Packet path="M180 180 L330 180" t={1.2} />
      <Packet path="M480 180 L640 180" t={2.4} />
      <Packet path="M640 235 L480 235" t={3.6} />
      <Packet path="M330 235 L180 235" t={4.8} color="#7fd69a" />
      <g className="in" style={at(5.3)}>
        <text x={405} y={300} textAnchor="middle" className="ok-text t">
          ✔ session created
        </text>
      </g>
      <text x={400} y={400} textAnchor="middle" className="in sub" style={at(5.6)}>
        Every later request carries the session, so the API knows who is asking.
      </text>
    </>
  )
}

/* 4 ─ Workspace isolation ────────────────────────────────────────────────────────────────── */
const ROWS: { ws: 'a' | 'b'; text: string }[] = [
  { ws: 'a', text: 'Failed login burst' },
  { ws: 'b', text: 'Port scan' },
  { ws: 'a', text: 'Malware match' },
  { ws: 'b', text: 'Phishing report' },
  { ws: 'a', text: 'New admin account' },
  { ws: 'b', text: 'Unusual upload' },
]
const COLOR = { a: '#6c8ebf', b: '#e9c46a' }

function Isolation() {
  const out = (ws: 'a' | 'b') => ROWS.filter((r) => r.ws === ws)
  return (
    <>
      <Box x={30} y={50} w={224} h={330} title="" t={0.2} />
      <text x={142} y={76} textAnchor="middle" className="in sub mono" style={at(0.3)}>
        alerts table (all workspaces)
      </text>
      {ROWS.map((r, i) => (
        <g key={i} className="in" style={at(0.5 + i * 0.2)}>
          <rect x={44} y={92 + i * 46} width={196} height={36} rx={8} fill={COLOR[r.ws] + '30'} stroke={COLOR[r.ws]} />
          <circle cx={62} cy={110 + i * 46} r={5} fill={COLOR[r.ws]} />
          <text x={76} y={115 + i * 46} className="sub chip">
            {r.ws.toUpperCase()} · {r.text}
          </text>
        </g>
      ))}
      <Box x={320} y={165} w={190} h={120} title="FastAPI" sub="reads the user's workspace" tone="mine" t={2} />
      <text x={415} y={265} textAnchor="middle" className="in sub mono mine-text" style={at(2.2)}>
        WHERE workspace_id = …
      </text>
      <Arrow d="M254 225 L320 225" t={2} />
      <Packet path="M254 215 L320 220" t={2.4} color={COLOR.a} />
      <Packet path="M254 235 L320 230" t={2.6} color={COLOR.b} />
      <Arrow d="M510 205 C545 205 535 128 570 128" t={3.2} />
      <Arrow d="M510 245 C545 245 535 322 570 322" t={3.2} />
      <Packet path="M510 205 C545 205 535 128 570 128" t={3.5} color={COLOR.a} />
      <Packet path="M510 245 C545 245 535 322 570 322" t={3.7} color={COLOR.b} />
      {(['a', 'b'] as const).map((ws, k) => (
        <g key={ws}>
          <Box x={570} y={56 + k * 190} w={206} h={146} title="" tone={ws} t={3.5 + k * 0.2} />
          <text x={673} y={82 + k * 190} textAnchor="middle" className="in t" style={at(3.7 + k * 0.2)}>
            Workspace {ws.toUpperCase()} sees
          </text>
          {out(ws).map((r, i) => (
            <g key={i} className="in" style={at(4 + k * 0.2 + i * 0.25)}>
              <rect x={584} y={96 + k * 190 + i * 34} width={178} height={26} rx={7} fill={COLOR[ws] + '30'} stroke={COLOR[ws]} />
              <text x={596} y={113 + k * 190 + i * 34} className="sub chip">
                {r.text}
              </text>
            </g>
          ))}
        </g>
      ))}
      <text x={400} y={420} textAnchor="middle" className="in sub" style={at(5.4)}>
        One team can never read another team&apos;s alerts.
      </text>
    </>
  )
}

/* 5 ─ REST API and PostgreSQL ────────────────────────────────────────────────────────────── */
function Api() {
  const card = (x: number, w: number, head: string, lines: string[], t: number, tone: Tone) => (
    <g>
      <Box x={x} y={110} w={w} h={210} title="" tone={tone} t={t} />
      <text x={x + 16} y={138} className="in sub" style={at(t + 0.1)}>
        {head}
      </text>
      {lines.map((l, i) => (
        <text key={i} x={x + 16} y={168 + i * 24} className="in mono code" style={at(t + 0.4 + i * 0.35)}>
          {l}
        </text>
      ))}
    </g>
  )
  return (
    <>
      {card(24, 232, 'REQUEST', ['GET /api/alerts', '  ?severity=high', '  &page=2', 'cookie: session=…'], 0.2, 'mine')}
      {card(292, 258, 'POSTGRESQL', ['SELECT * FROM alerts', 'WHERE workspace_id = :ws', "  AND severity = 'high'", 'ORDER BY created_at DESC', 'LIMIT 20 OFFSET 20;'], 2.4, 'db')}
      {card(586, 190, 'RESPONSE · 200', ['{ "items": [ … ],', '  "page": 2,', '  "total": 143 }'], 5, 'ok')}
      <Arrow d="M256 215 L292 215" t={2.2} />
      <Arrow d="M550 215 L586 215" t={4.8} />
      <Packet path="M256 215 L292 215" t={2.2} dur={0.6} />
      <Packet path="M550 215 L586 215" t={4.8} dur={0.6} color="#7fd69a" />
      <text x={400} y={372} textAnchor="middle" className="in sub" style={at(6)}>
        The API reads PostgreSQL and returns JSON, always scoped to the workspace.
      </text>
    </>
  )
}

/* 6–8 ─ The alerts dashboard ─────────────────────────────────────────────────────────────── */
type Sev = 'High' | 'Medium' | 'Low'
const SEV: Record<Sev, string> = { High: '#e76f51', Medium: '#e9c46a', Low: '#7fd69a' }
const ALERTS: { sev: Sev; title: string; src: string; ago: string }[] = [
  { sev: 'High', title: 'Multiple failed logins', src: 'auth-gateway', ago: '2m' },
  { sev: 'Medium', title: 'Unusual outbound traffic', src: 'firewall', ago: '9m' },
  { sev: 'High', title: 'Malware signature match', src: 'endpoint-14', ago: '15m' },
  { sev: 'Low', title: 'New admin account created', src: 'directory', ago: '31m' },
  { sev: 'Medium', title: 'Port scan detected', src: 'ids-sensor', ago: '44m' },
]
const ROW_Y = (i: number) => 158 + i * 38

function Row({ y, a, className = '', t = 0 }: { y: number; a: (typeof ALERTS)[number]; className?: string; t?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <g className={className} style={at(t)}>
        <rect x={72} y={0} width={656} height={30} rx={7} className="row" />
        <rect x={82} y={5} width={62} height={20} rx={10} fill={SEV[a.sev] + '30'} stroke={SEV[a.sev]} />
        <text x={113} y={19} textAnchor="middle" className="sub chip">
          {a.sev}
        </text>
        <text x={190} y={20} className="sub chip">
          {a.title}
        </text>
        <text x={470} y={20} className="sub">
          {a.src}
        </text>
        <text x={650} y={20} className="sub">
          {a.ago === 'now' ? 'now' : `${a.ago} ago`}
        </text>
      </g>
    </g>
  )
}

function Frame({ children, filter = false, t = 0 }: { children: ReactNode; filter?: boolean; t?: number }) {
  return (
    <>
      <g className="in" style={at(t)}>
        <rect x={60} y={44} width={680} height={372} rx={14} className="window" />
        <circle cx={80} cy={60} r={4} fill="#ff5f57" />
        <circle cx={94} cy={60} r={4} fill="#febc2e" />
        <circle cx={108} cy={60} r={4} fill="#28c840" />
        <text x={400} y={64} textAnchor="middle" className="sub">
          DefendSOC · Alerts
        </text>
        {['All', 'High', 'Medium', 'Low'].map((c, i) => (
          <g key={c} className="box plain">
            <rect x={[80, 130, 190, 266][i]} y={84} width={[44, 54, 70, 48][i]} height={26} rx={13} />
            <text x={[80, 130, 190, 266][i] + [22, 27, 35, 24][i]} y={101} textAnchor="middle" className="sub chip">
              {c}
            </text>
          </g>
        ))}
        {!filter && (
          <g className="box mine">
            <rect x={80} y={84} width={44} height={26} rx={13} />
            <text x={102} y={101} textAnchor="middle" className="sub chip">
              All
            </text>
          </g>
        )}
        <text x={80} y={140} className="sub head">
          SEVERITY
        </text>
        <text x={190} y={140} className="sub head">
          ALERT
        </text>
        <text x={470} y={140} className="sub head">
          SOURCE
        </text>
        <text x={650} y={140} className="sub head">
          TIME
        </text>
      </g>
      {children}
    </>
  )
}

function Dashboard() {
  return (
    <>
      <Frame t={0.1}>
        <g className="in" style={at(0.3)}>
          <g className="box plain">
            <rect x={630} y={84} width={94} height={26} rx={13} />
            <text x={677} y={101} textAnchor="middle" className="sub chip">
              Export CSV
            </text>
          </g>
        </g>
        {ALERTS.map((a, i) => (
          <Row key={i} y={ROW_Y(i)} a={a} className="in" t={0.8 + i * 0.35} />
        ))}
      </Frame>
      <g className="in" style={at(3)}>
        <rect x={204} y={424} width={392} height={22} rx={11} className="code-chip" />
        <text x={400} y={439} textAnchor="middle" className="mono code small">
          {"useQuery({ queryKey: ['alerts', filters] })"}
        </text>
      </g>
      <Chips items={['React', 'TypeScript', 'TanStack Query', 'Tailwind']} y={356} t={3.6} tone="mine" />
    </>
  )
}

function Live() {
  const fresh = { sev: 'High' as Sev, title: 'Privilege escalation attempt', src: 'edr-agent', ago: 'now' }
  return (
    <>
      <Frame>
        {ALERTS.map((a, i) => (
          <Row key={i} y={ROW_Y(i)} a={a} className="shift" t={2.7} />
        ))}
        <g className="in" style={at(0.4)}>
          <g className="box team">
            <rect x={470} y={6} width={190} height={26} rx={13} />
            <text x={565} y={23} textAnchor="middle" className="sub chip mono">
              Socket.IO · alert:new
            </text>
          </g>
        </g>
        <Packet path="M565 32 C565 90 400 90 400 158" t={1.4} dur={1} color="#e76f51" />
        <Row y={ROW_Y(0)} a={fresh} className="slidein" t={3} />
      </Frame>
      <text x={400} y={438} textAnchor="middle" className="in sub" style={at(3.6)}>
        The new alert appears on every open dashboard. No refresh needed.
      </text>
    </>
  )
}

function Filters() {
  return (
    <>
      <Frame filter>
        <g className="in" style={at(1)}>
          <rect x={130} y={84} width={54} height={26} rx={13} className="mine-fill" />
          <text x={157} y={101} textAnchor="middle" className="chip dark">
            High
          </text>
        </g>
        {ALERTS.map((a, i) => (
          <Row key={i} y={ROW_Y(i)} a={a} className={i === 2 ? 'up' : i === 0 ? '' : 'out'} t={i === 2 ? 1.6 : 1.4} />
        ))}
        <g>
          {['‹', '1', '2', '3', '›'].map((p, i) => (
            <g key={p} className="box plain">
              <rect x={332 + i * 30} y={384} width={24} height={24} rx={7} />
              <text x={344 + i * 30} y={400} textAnchor="middle" className="sub chip">
                {p}
              </text>
            </g>
          ))}
          <g className="in" style={at(3)}>
            <rect x={392} y={384} width={24} height={24} rx={7} className="mine-fill" />
            <text x={404} y={400} textAnchor="middle" className="chip dark">
              2
            </text>
          </g>
        </g>
        <g className="in pulse" style={at(4.2)}>
          <rect x={630} y={84} width={94} height={26} rx={13} className="mine-fill" />
          <text x={677} y={101} textAnchor="middle" className="chip dark">
            Export CSV
          </text>
        </g>
        <Packet path="M677 110 L677 400" t={4.6} dur={0.9} color="#f2b48c" />
        <g className="in" style={at(5.4)}>
          <rect x={600} y={382} width={116} height={28} rx={8} className="box-ok" />
          <text x={658} y={400} textAnchor="middle" className="sub chip ok-text">
            ⬇ alerts.csv
          </text>
        </g>
      </Frame>
      <text x={400} y={438} textAnchor="middle" className="in sub" style={at(5.8)}>
        Filter by severity, move between pages, export what you see.
      </text>
    </>
  )
}

/* 9 ─ Docker ─────────────────────────────────────────────────────────────────────────────── */
function Ship() {
  const boxes: [string, string, Tone][] = [
    ['nginx', 'proxy', 'plain'],
    ['NestJS', 'backend', 'team'],
    ['FastAPI', 'backend', 'mine'],
    ['PostgreSQL', 'database', 'db'],
  ]
  return (
    <>
      <text x={60} y={74} className="in mono code" style={at(0.2)}>
        $ docker compose up -d
      </text>
      {boxes.map(([n, s, tone], i) => {
        const x = 60 + i * 176
        return (
          <g key={n}>
            <Box x={x} y={100} w={156} h={96} title={n} sub={s} tone={tone} t={0.9 + i * 0.5} />
            <g className="in" style={at(1.4 + i * 0.5)}>
              <circle cx={x + 18} cy={118} r={4.5} fill="#7fd69a" />
              <text x={x + 28} y={122} className="sub ok-text">
                running
              </text>
            </g>
          </g>
        )
      })}
      <Chips items={['React', 'TypeScript', 'TanStack Query', 'Tailwind']} y={238} t={3.2} tone="mine" />
      <Chips items={['FastAPI', 'PostgreSQL', 'SQLModel', 'Docker', 'nginx', 'Socket.IO']} y={274} t={4} tone="plain" />
      <text x={400} y={350} textAnchor="middle" className="in big" style={at(5)}>
        One command starts the whole platform.
      </text>
      <text x={400} y={384} textAnchor="middle" className="in sub" style={at(5.6)}>
        Team of 5 · multi-service · containerized
      </text>
    </>
  )
}

export const scenes = [Product, Architecture, Login, Isolation, Api, Dashboard, Live, Filters, Ship]
