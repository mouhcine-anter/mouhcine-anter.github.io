// Everything about you that is not a project. Edit the text here.
export const me = {
  name: 'Mouhcine Anter',
  email: 'mouhcineanter@gmail.com',
  github: 'https://github.com/mouhcine-anter',
  linkedin: 'https://www.linkedin.com/in/mouhcine-anter-bb9b712b6/',
  place: 'Beni Mellal, Morocco',
}

export const facts: [string, string][] = [
  ['role', 'Software engineer / web developer'],
  ['school', '1337 · 42 Network (common core done)'],
  ['studying', 'Cybersecurity (bachelor)'],
  ['degree', 'DEUG in Mathematics & Computer Science (MIP)'],
  ['languages', 'Arabic · French · English'],
  ['based in', me.place],
]

export type Education = {
  title: string
  place?: string
  period: string
  status: 'current' | 'done'
  summary: string
  points?: string[]
  chips?: string[]
  note?: string
}

// Newest first.
export const education: Education[] = [
  {
    title: 'Bachelor in Cybersecurity',
    // place: 'Add your school here',
    period: 'In progress',
    status: 'current',
    summary: 'My current studies. They build on the DEUG, and on the Linux, networking and security-platform work I did at 1337.',
  },
  {
    title: 'Common Core, 1337 Coding School (42 Network)',
    place: '1337, Morocco',
    period: '2024 – 2026',
    status: 'done',
    summary: 'A peer-to-peer, project-based curriculum in software engineering, algorithms and systems programming. Completed the common core.',
    points: [
      'C and C++: concurrency with threads and mutexes, and an IRC server from scratch',
      'Docker infrastructure, a hardened Linux server and network troubleshooting',
      'Team of 5: DefendSOC, a multi-tenant full-stack web platform',
    ],
    chips: ['C', 'C++', 'Python', 'Docker', 'Linux', 'React', 'FastAPI'],
    note: 'Studied at the same time as the DEUG',
  },
  {
    title: 'DEUG MIP: Mathematics, Computer Science & Physics',
    place: 'Faculté des Sciences Appliquées, Béni Mellal',
    period: '2023 – 2025',
    status: 'done',
    summary: 'Two years of university foundations: theory, mathematics and programming, which give me the reasoning behind the code.',
    chips: [
      'Web Programming (JavaScript)',
      'Databases & SQL',
      'Data Structures',
      'Algorithms (Python)',
      'Operating Systems I & II',
      'Computer Architecture',
      'OOP (C++)',
      'Machine Learning',
      'Data Processing & Analysis',
      'Cryptography',
      'Analysis, Algebra, Probability & Statistics',
    ],
  },
]

export type Domain = { id: string; title: string; sub: string; icon: string; blurb: string; does: string[]; tech: string[] }

export const domains: Domain[] = [
  {
    id: 'web',
    title: 'Full-Stack Web',
    sub: 'react · typescript · rest',
    icon: '🌐',
    blurb: 'Interfaces that stay fast and clear, connected to real APIs.',
    does: ['React and TypeScript front ends', 'Data fetching with TanStack Query', 'Live updates over Socket.IO', 'REST APIs: filtering, pagination, CSV export'],
    tech: ['React', 'TypeScript', 'JavaScript', 'Tailwind', 'TanStack Query', 'Socket.IO'],
  },
  {
    id: 'backend',
    title: 'Back End',
    sub: 'python · fastapi · postgresql',
    icon: '🗄️',
    blurb: 'Services with clean data models, authentication and access control.',
    does: ['REST APIs with FastAPI', 'PostgreSQL with SQLModel and SQLAlchemy', 'Authentication and sessions', 'Per-workspace access control'],
    tech: ['Python', 'FastAPI', 'SQLModel', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'infra',
    title: 'DevOps & Linux',
    sub: 'docker · nginx · linux',
    icon: '🐳',
    blurb: 'Multi-service stacks that start with one command.',
    does: ['Docker and Docker Compose stacks', 'nginx as a reverse proxy', 'A hardened Linux server: users, services, firewall', 'A monitoring script in Bash'],
    tech: ['Docker', 'nginx', 'Linux', 'Bash', 'Git'],
  },
  {
    id: 'systems',
    title: 'Systems',
    sub: 'c · c++ · unix',
    icon: '⚙️',
    blurb: 'Low-level programming, from memory to sockets.',
    does: ['C and C++ from the ground up', 'Threads and mutexes without deadlock', 'An IRC server with non-blocking I/O', 'Algorithms and data structures'],
    tech: ['C', 'C++', 'Bash'],
  },
  {
    id: 'security',
    title: 'Security & Networks',
    sub: 'cybersecurity · tcp/ip',
    icon: '🛡️',
    blurb: 'My current direction: how systems are built, and how they are defended.',
    does: ['Studying for a cybersecurity bachelor', 'TCP/IP, subnetting, routing, troubleshooting', 'Hardening a Linux server', 'Cryptography coursework'],
    tech: ['Linux', 'TCP/IP', 'Cryptography'],
  },
]
