import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Volume2 } from 'lucide-react'
import Petals from './Petals.jsx'
import Fireflies from './Fireflies.jsx'

export default function Intro({ onDone }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0) // 0 loading, then three beats

  const box = useRef(null)
  useEffect(() => { box.current?.focus() }, [])

  useEffect(() => {
    if (reduced) { setStep(3); return }
    const timers = [900, 3900, 6400].map((ms, i) => setTimeout(() => setStep(i + 1), ms))
    return () => timers.forEach(clearTimeout)
  }, [reduced])

  const fade = { initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)' }, transition: { duration: 1.4 } }

  return (
    <motion.div ref={box} tabIndex={-1} role="dialog" aria-label="Opening scene" onKeyDown={(e) => e.key === 'Escape' && onDone()}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center"
      exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 1 }}>
      {/* Cinematic letterbox bars */}
      <motion.div aria-hidden="true" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-[#140e22]/90 sm:h-14" />
      <motion.div aria-hidden="true" exit={{ y: '100%' }} transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-[#140e22]/90 sm:h-14" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,#8b5f86_0%,transparent_65%)]" />
      <Petals count={14} />
      <Fireflies count={12} />

      <div className="relative z-20 min-h-60 w-full" aria-live="polite">
        {step === 0 && <p className="mt-24 animate-pulse font-hand text-3xl text-blossom">Cueing the scene… 🎬</p>}
        {step === 1 && (
          <motion.div {...fade} className="mx-auto mt-16 max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[.3em] text-peach/80">Episode 01 · 새로운 시작</p>
            <p className="font-display text-3xl italic sm:text-5xl">Some moments deserve their own K-drama...</p>
          </motion.div>
        )}
        {step === 2 && <motion.p {...fade} className="mx-auto mt-16 max-w-xl font-display text-3xl italic sm:text-5xl">Where the OST swells, and the main character steps into the light...</motion.p>}
        {step === 3 && (
          <motion.div {...fade} className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-peach/15 blur-3xl" />
            <p className="font-display text-xl italic text-blossom">Starring as the Main Character...</p>
            <h1 className="glow mt-4 font-display text-6xl font-semibold tracking-[.14em] sm:text-8xl">SRIVANI</h1>
            <button type="button" autoFocus className="btn mt-9 shadow-[0_0_25px_rgb(255_201_163/0.25)]" onClick={onDone}>
              <Sparkles size={16} aria-hidden="true" className="text-peach" />
              Enter
            </button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs tracking-wide text-cream/60">
              <Volume2 size={13} aria-hidden="true" /> Gentle soundtrack begins on entry
            </p>
          </motion.div>
        )}
      </div>
      <button type="button" className="absolute bottom-14 right-6 z-20 p-2 text-sm text-cream/75 underline underline-offset-4 sm:bottom-16" onClick={onDone}>Skip intro</button>
    </motion.div>
  )
}
