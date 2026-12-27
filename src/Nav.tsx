import { useEffect, useState } from 'react'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['stack', 'Stack'],
  ['education', 'Education'],
  ['work', 'Work'],
  ['contact', 'Contact'],
] as const

/** A floating glass bar. The link of the section on screen is highlighted. */
export default function Nav() {
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) seen.observe(el)
    })
    return () => seen.disconnect()
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="nav">
        <a className="logo" href="#home" aria-label="Home">
          <i>&gt;_</i> mouhcine
        </a>
        <nav className={`nav_links${menu ? ' is-open' : ''}`} aria-label="Sections">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-now' : ''} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav_cta" href="#contact">
          Contact
        </a>
        <button type="button" className="nav_menu" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}>
          {menu ? '✕' : '☰'}
        </button>
      </header>
    </>
  )
}
