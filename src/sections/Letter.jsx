import { memo, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

import Reveal from '../components/Reveal.jsx'

const LETTER = [
  'Dear Srivani,',
  'If your life were a K-drama, you wouldn’t just be the main character—you’d be the person who walks into someone’s worst day and somehow makes everything feel lighter just by being there.',
  'Congratulations on your placement — 3.11 LPA!',
  'Some people have a rare gift of lifting everyone around them out of a bad mood without even trying. You have that kind of warmth, and the world is genuinely better with your energy in it.',
  'Because you’re always bringing smiles to everyone else, I just want you to remember one thing for yourself:',
  'Whenever you have a quiet, heavy, or overwhelming day, you never have to carry it alone or pretend to be okay. You’ll always have me right here in your corner—ready to listen, stand by you, and remind you how much you matter.',
  'Take this new chapter at your own pace, keep being your bright, effortless self, and know that someone is always cheering for your peace and happiness.',
  'Always in your corner,',
]

function Letter() {
  const [state, setState] = useState('sealed') // sealed, opening, open
  const [smiles, setSmiles] = useState(0)
  const paper = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (state !== 'opening') return
    const t = setTimeout(() => setState('open'), 2100)
    return () => clearTimeout(t)
  }, [state])

  useEffect(() => { if (state === 'open') paper.current?.focus({ preventScroll: true }) }, [state])

  return (
    <section id="note" className="scene bg-gradient-to-b from-[#c9b8de] to-[#f4c9cc] text-ink" aria-labelledby="note-h">
      <h2 id="note-h" className="mb-10 text-center font-display text-4xl italic sm:text-5xl">A little note for you</h2>
      <AnimatePresence mode="wait">
        {state !== 'open' ? (
          <motion.div key="env" exit={{ opacity: 0, y: 40 }} className="w-full max-w-sm">
            <Reveal>
              <button type="button" onClick={() => setState(reduced ? 'open' : 'opening')} aria-label="Open the envelope"
                className="relative block aspect-[3/2] w-full bg-[#f3e2cc] shadow-2xl [perspective:900px]">
                <motion.span aria-hidden="true" className="paper absolute inset-x-5 top-3 h-3/4" animate={{ y: state === 'opening' ? '-45%' : 0 }} transition={{ delay: 1.1, duration: 0.9, ease: [0.3, 0.7, 0.3, 1] }} />
                <span aria-hidden="true" className="absolute inset-0 z-10 bg-[linear-gradient(32deg,#e6cdb0_40%,#f1ddc4_50%,#e9d1b5_62%)] drop-shadow-md [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
                <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-[60%] origin-top bg-[#e2c4a6] [clip-path:polygon(0_0,100%_0,50%_100%)]"
                  animate={state === 'opening' ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }} transition={{ delay: 0.45, duration: 0.7, ease: 'easeInOut' }} />
                {[-1, 1].map((d) => (
                  <motion.span key={d} aria-hidden="true" className="seal" style={{ clipPath: d < 0 ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)' }}
                    animate={state === 'opening' ? { x: d * 18, y: 14, rotate: d * 22, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }} transition={{ duration: 0.55 }}>S</motion.span>
                ))}
              </button>
              <p className="mt-6 text-center">Tap the seal to open it.</p>
            </Reveal>
          </motion.div>
        ) : (
          <motion.article key="letter" ref={paper} tabIndex={-1} initial={{ opacity: 0, y: 70, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9 }}
            className="paper letter w-full max-w-xl px-7 py-8 font-hand text-[1.65rem] leading-8 sm:px-12">
            {LETTER.map((line, i) => <motion.p key={line} initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 0.3 + i * 0.35, duration: 0.8 }} className="mb-8 [text-wrap:pretty]">{line}</motion.p>)}
            <p className="text-right">Someone who’s always got your back.</p>
            <div className="mt-8 flex flex-col items-center border-t border-dusk/15 pt-5 text-center">
              <motion.button type="button" whileTap={{ scale: 0.9 }} onClick={() => setSmiles((s) => s + 1)}
                className="inline-flex items-center gap-2 rounded-full border border-dusk/30 bg-white/70 px-5 py-2 font-sans text-sm text-ink shadow-sm transition hover:bg-blossom/30">
                <Heart size={16} className={smiles > 0 ? 'fill-[#c4546a] text-[#c4546a]' : 'text-[#8e2f43]'} aria-hidden="true" />
                {smiles > 0 ? 'Smile received ♥' : 'Send a little smile back'}
              </motion.button>
              {smiles > 0 && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 font-hand text-xl text-dusk">
                  Caught it! Wishing you the brightest days ahead.
                </motion.p>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}

export default memo(Letter)
