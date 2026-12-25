import { memo, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Fireflies from '../components/Fireflies.jsx'

const COLORS = ['#f2b8c6', '#ffc9a3', '#b7a6d6', '#fbf1e4', '#ffd66e']
const CONFETTI = Array.from({ length: 85 }, (_, i) => ({
  '--x': `${Math.cos(i * 2.4) * (8 + (i % 11) * 4)}vw`,
  '--y': `${Math.sin(i * 2.4) * (6 + (i % 9) * 4) - 12}vh`,
  '--r': `${(i % 2 ? 1 : -1) * (180 + i * 9)}deg`,
  width: 5 + (i % 3) * 2, height: 10 + (i % 4) * 2, background: COLORS[i % 5], animationDelay: `${(i % 6) * 0.05}s`,
}))

function BigReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.55 })
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const [burst, setBurst] = useState(0)
  const [lpa, setLpa] = useState(reduced ? '3.11' : '0.00')

  useEffect(() => {
    if (!inView || step >= 2) return
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 2400 : 2000)
    return () => clearTimeout(t)
  }, [inView, step])

  const shown = reduced ? 2 : step

  useEffect(() => {
    if (shown !== 2 || reduced) {
      if (shown === 2) setLpa('3.11')
      return
    }
    const target = 3.11
    const duration = 1500
    const start = performance.now() + 650
    let raf
    const tick = (now) => {
      if (now < start) { raf = requestAnimationFrame(tick); return }
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setLpa((target * eased).toFixed(2))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [shown, reduced])

  const pop = { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 }, transition: { type: 'spring', bounce: 0.35, duration: 1.4 } }

  return (
    <section ref={ref} id="reveal" className="scene bg-ink text-center" aria-label="The big reveal">
      <div className={`absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,#8a5d93_0%,transparent_62%)] transition-opacity duration-[2000ms] ${shown === 2 ? 'opacity-100' : 'opacity-25'}`} />
      <Fireflies count={12} />
      <div aria-live="polite" className="relative z-10">
        {shown === 0 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 1.5 }} className="font-display text-3xl italic sm:text-5xl">Every K-drama has that slow-motion moment when the OST hits...</motion.p>}
        {shown === 1 && <motion.p {...pop} className="glow font-display text-4xl font-semibold sm:text-6xl">THIS IS YOUR SCENE.</motion.p>}
        {shown === 2 && (
          <div>
            <motion.p {...pop} className="font-hand text-5xl text-blossom sm:text-6xl">SHE DID IT!</motion.p>
            <motion.h2 {...pop} transition={{ ...pop.transition, delay: 0.35 }} className="mt-2 font-display text-5xl font-semibold tracking-widest sm:text-7xl">PLACED!</motion.h2>
            <motion.p {...pop} transition={{ ...pop.transition, delay: 0.65 }} className="glow mt-4 font-display font-semibold leading-none text-peach">
              <span className="shimmer-gold block text-[clamp(5.2rem,26vw,15rem)]">{lpa}</span>
              <span className="mt-1 block text-4xl tracking-[.3em] text-peach sm:text-6xl">LPA</span>
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.9 }}
              className="mt-8 flex flex-col items-center gap-4">
              <span className="rounded-full border border-peach/35 bg-dusk/50 px-4 py-1 text-xs uppercase tracking-[.25em] text-cream/85">
                Main Character Milestone · 2026
              </span>
              {!reduced && (
                <button type="button" onClick={() => setBurst((b) => b + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-cream/70 transition hover:text-peach">
                  <Sparkles size={13} aria-hidden="true" /> Celebrate again
                </button>
              )}
            </motion.div>
          </div>
        )}
      </div>
      {shown < 2 && <button type="button" className="absolute bottom-20 p-2 text-sm underline underline-offset-4" onClick={() => setStep(2)}>Show the announcement</button>}
      {shown === 2 && !reduced && (
        <div key={burst} className="pointer-events-none absolute inset-0" aria-hidden="true">
          {CONFETTI.map((s, i) => <span key={i} className="confetti" style={s} />)}
        </div>
      )}
    </section>
  )
}

export default memo(BigReveal)
