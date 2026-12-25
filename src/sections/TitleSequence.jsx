import { memo } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Street } from '../components/Scenery.jsx'
import Photo from '../components/Photo.jsx'
import Petals from '../components/Petals.jsx'
import Fireflies from '../components/Fireflies.jsx'
import EasterEgg from '../components/EasterEgg.jsx'

function TitleSequence({ playing, egg }) {
  const rise = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: playing ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }, transition: { duration: 1.4, delay } })
  return (
    <section id="title" tabIndex={-1} className="scene !justify-start !pt-[13svh] text-center" aria-label="Title sequence">
      <Street id="sky-title" />
      <Photo name="title" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/10 to-transparent" />
      <Petals />
      <Fireflies count={14} />
      <motion.h1 {...rise(0.2)} className="mb-4 font-display text-sm tracking-[.22em] text-peach/90 sm:text-lg">A ORIGINAL MINI-SERIES · 오늘의 주인공</motion.h1>
      <motion.h2 {...rise(0.4)} className="shimmer-gold font-display text-[clamp(3.2rem,12vw,8.5rem)] font-semibold leading-[.95] drop-shadow-[0_4px_20px_rgb(43_36_64/.6)]">
        THE NEXT<br />CHAPTER
      </motion.h2>
      <motion.p {...rise(1.1)} className="mt-4 font-hand text-4xl">Starring: Srivani</motion.p>
      <motion.div {...rise(1.8)} className="mt-6 rounded-md border border-cream/15 bg-ink/60 px-6 py-3.5 shadow-xl backdrop-blur-md">
        <p>Genre: Youth, Dreams &amp; Quiet Magic</p>
        <p className="text-cream/85">Season 01 · 2026 · OST: Golden Hour</p>
        <p className="mt-2 font-hand text-xl text-blossom">Five keepsakes are hidden along the way.</p>
      </motion.div>

      <motion.a
        href="#reveal"
        onClick={(e) => { e.preventDefault(); document.getElementById('reveal')?.scrollIntoView() }}
        initial={{ opacity: 0 }}
        animate={playing ? { opacity: 0.75, y: [0, 6, 0] } : { opacity: 0 }}
        transition={{ opacity: { delay: 2.5, duration: 1 }, y: { delay: 2.5, duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }}
        className="mt-auto mb-4 flex flex-col items-center gap-1 text-xs uppercase tracking-[.22em] text-cream/80 hover:text-peach"
      >
        <span>Scroll to begin</span>
        <ChevronDown size={18} aria-hidden="true" />
      </motion.a>

      <EasterEgg type="moon" className="bottom-24 left-4 sm:left-24" {...egg} />
    </section>
  )
}

export default memo(TitleSequence)
