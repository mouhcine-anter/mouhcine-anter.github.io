import { useState } from 'react'
import Demo from './Demo'
import Nav from './Nav'
import Orbit from './Orbit'
import Portrait from './Portrait'
import { projects } from './projects'
import Cases from './Cases'
import { useHeroMotion, useSmoothScroll } from './hooks'
import { About, Contact, Education, Stack, useReveal } from './Sections'
import Walkthrough from './Walkthrough'

export default function App() {
  const [open, setOpen] = useState<number | null>(null)
  const [watching, setWatching] = useState(false)
  useReveal()
  useSmoothScroll()
  useHeroMotion()

  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">

        <div className="stage">
          <Portrait />
          <Orbit open={open !== null} onOpen={setOpen} />
        </div>

        </section>

        <About />
        <Stack />
        <Education />
        <Cases onOpen={setOpen} onWatch={() => setWatching(true)} />
        <Contact />
      </main>

      {open !== null && (
        <Demo
          key={open}
          project={projects[open]}
          onClose={() => setOpen(null)}
          onWatch={() => {
            setOpen(null)
            setWatching(true)
          }}
        />
      )}
      {watching && <Walkthrough onClose={() => setWatching(false)} />}
    </>
  )
}