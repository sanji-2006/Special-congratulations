import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import { Volume2, VolumeX, ArrowUp } from 'lucide-react'
import Intro from './components/Intro.jsx'
import Keepsakes from './components/Keepsakes.jsx'
import OstLyrics from './components/OstLyrics.jsx'
import useAmbience from './components/useAmbience.js'
import TitleSequence from './sections/TitleSequence.jsx'
import BigReveal from './sections/BigReveal.jsx'
import Episodes from './sections/Episodes.jsx'
import Nostalgia from './sections/Nostalgia.jsx'
import Cafe from './sections/Cafe.jsx'
import Letter from './sections/Letter.jsx'
import Finale from './sections/Finale.jsx'

const SCENES = [
  ['title', 'Prologue · 프롤로그'],
  ['reveal', 'The Climax · 하이라이트'],
  ['episodes', 'Mini-Series · 4부작'],
  ['nostalgia', 'Golden Hour · 노을'],
  ['cafe', 'Rainy Café · 빗소리'],
  ['note', 'The Letter · 편지'],
  ['finale', 'Epilogue · 에필로그'],
]

export default function App() {
  const [intro, setIntro] = useState(true)
  const [run, setRun] = useState(0) // remounts the scenes on replay
  const [found, setFound] = useState([])
  const [active, setActive] = useState('title')
  const [music, toggleMusic, ensureMusic] = useAmbience()
  const { scrollYProgress } = useScroll()
  const onFind = useCallback((t) => setFound((f) => (f.includes(t) ? f : [...f, t])), [])
  const egg = useMemo(() => ({ found, onFind }), [found, onFind])

  useEffect(() => {
    document.body.style.overflow = intro ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [intro])

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-50% 0px -50% 0px' })
    SCENES.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [run])

  // pause decorative animation in scenes that are off screen
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting)))
    document.querySelectorAll('.scene').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [run])

  const enter = useCallback(() => {
    ensureMusic()
    setIntro(false)
    requestAnimationFrame(() => document.getElementById('title')?.focus({ preventScroll: true }))
  }, [ensureMusic])

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setRun((r) => r + 1)
    setFound([])
    setIntro(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{intro && <Intro key={run} onDone={enter} />}</AnimatePresence>
      <div className="grain" aria-hidden="true" />
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-peach" style={{ scaleX: scrollYProgress }} />

      <button type="button" onClick={toggleMusic} aria-pressed={music} aria-label={music ? 'Turn music off' : 'Turn music on'}
        className="fixed right-3 top-4 z-50 rounded-full bg-ink/80 p-3 text-cream">
        {music ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      <main key={run} inert={intro}>
        <TitleSequence playing={!intro} egg={egg} />
        <BigReveal />
        <Episodes egg={egg} />
        <Nostalgia egg={egg} />
        <Cafe egg={egg} />
        <Letter />
        <Finale egg={egg} onReplay={replay} />
      </main>

      {!intro && <OstLyrics playing={music} />}
      {!intro && <Keepsakes key={`k${run}`} count={found.length} />}
      {!intro && active !== 'title' && (
        <div key={active} className="chapter" aria-hidden="true">
          Episode {SCENES.findIndex(([id]) => id === active) + 1}<span>{SCENES.find(([id]) => id === active)[1]}</span>
        </div>
      )}
      {!intro && (
        <nav aria-label="Scenes" className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 flex-col rounded-full bg-ink/60 px-1 py-2 md:flex">
          {SCENES.map(([id, name]) => (
            <a key={id} href={`#${id}`} aria-label={name} title={name} aria-current={active === id ? 'true' : undefined} className="p-2"
              onClick={(e) => { e.preventDefault(); document.getElementById(id).scrollIntoView() }}>
              <span className={`block h-2 w-2 rounded-full ${active === id ? 'scale-150 bg-peach' : 'bg-cream/60'}`} />
            </a>
          ))}
        </nav>
      )}
      {!intro && active !== 'title' && (
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}
          className="fixed bottom-4 right-3 z-40 rounded-full bg-ink/80 p-3 text-cream"><ArrowUp size={20} /></button>
      )}
    </MotionConfig>
  )
}
