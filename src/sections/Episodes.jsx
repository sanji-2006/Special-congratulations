import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EasterEgg from '../components/EasterEgg.jsx'

const EPISODES = [
  ['The Beginning', 'Every big journey starts somewhere.', '첫 페이지 · Quiet mornings & first steps', 'from-[#7d93b8] to-[#ffd9b8]', <><circle cx="50" cy="62" r="15" fill="#fff0cf" /><path d="M0 62 H100 V80 H0Z" fill="#46386a" /><path d="M46 62 L20 80 H80 L54 62Z" fill="#e9b7a8" /></>],
  ['The Little Dreams', 'Some dreams quietly become plans.', '별빛 아래서 · Late nights & big hopes', 'from-[#2b2440] to-[#8d79b5]', <><path d="M30 8 a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22Z" fill="#fbf1e4" /><path d="M48 52 L82 40 L68 66 L64 54Z" fill="#ffc9a3" /><path d="M10 70 Q35 72 62 58" stroke="#fbf1e4" strokeDasharray="2 3" fill="none" /></>],
  ['The Plot Twist', 'Life has a way of surprising us.', '우산 속의 기적 · Turning points in the rain', 'from-[#56618c] to-[#c59bb4]', <><path d="M20 40 Q50 2 80 40 Q65 32 50 40 Q35 32 20 40Z" fill="#f2b8c6" /><path d="M50 22 V64 q0 8 -8 5" stroke="#2b2440" strokeWidth="2.5" fill="none" /><path d="M14 12 l-5 14 M88 18 l-5 14 M72 52 l-5 14 M28 54 l-5 14" stroke="#e5edff" /></>],
  ['The Next Chapter', 'A new beginning is waiting.', '찬란한 내일 · Golden hour, wide open', 'from-[#e79bae] to-[#ffdcae]', <><path d="M50 62 Q32 50 12 56 V24 Q34 18 50 30 Q66 18 88 24 V56 Q68 50 50 62Z" fill="#fdf6ea" /><path d="M50 30 V62" stroke="#c59bb4" /><circle cx="64" cy="14" r="4" fill="#fff" /><circle cx="76" cy="8" r="2.5" fill="#fff" /></>],
]

function Episodes({ egg }) {
  const [activeCard, setActiveCard] = useState(null)

  return (
    <section id="episodes" className="scene bg-cream text-ink" aria-labelledby="episodes-h">
      <h2 id="episodes-h" className="font-display text-4xl italic sm:text-5xl">Four little episodes</h2>
      <p className="mt-2 text-sm text-dusk/75">Tap any frame for a director&apos;s note</p>
      <ol className="mt-10 grid w-full max-w-6xl list-none gap-x-7 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {EPISODES.map(([title, line, note, sky, art], i) => {
          const isOpen = activeCard === i
          return (
            <motion.li key={title} initial={{ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
              whileHover={{ y: -8, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.1 }}
              className="mx-auto w-full max-w-xs">
              <button type="button" onClick={() => setActiveCard(isOpen ? null : i)} aria-expanded={isOpen}
                className="block w-full bg-white p-3 pb-6 text-left shadow-[0_18px_40px_rgb(70_40_80/.22)] transition-shadow hover:shadow-[0_24px_50px_rgb(70_40_80/.32)]">
                <svg viewBox="0 0 100 80" aria-hidden="true" className={`block w-full bg-gradient-to-b ${sky}`}>{art}</svg>
                <p className="mt-4 font-hand text-2xl text-dusk">Episode 0{i + 1}</p>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-ink/85">{line}</p>
                <AnimatePresence>
                  {isOpen && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="mt-3 overflow-hidden border-t border-dusk/15 pt-2 font-hand text-xl text-dusk">
                      {note}
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            </motion.li>
          )
        })}
      </ol>
      <div className="text-dusk"><EasterEgg type="star" className="left-4 top-6 !text-dusk" {...egg} /></div>
    </section>
  )
}

export default memo(Episodes)
