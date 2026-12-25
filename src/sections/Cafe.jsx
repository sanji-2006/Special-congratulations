import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import Photo from '../components/Photo.jsx'
import EasterEgg from '../components/EasterEgg.jsx'

const RAIN = Array.from({ length: 45 }, (_, i) => ({ left: `${(i * 23) % 106}%`, height: 30 + (i % 5) * 12, animationDuration: `${0.8 + (i % 6) * 0.14}s`, animationDelay: `-${(i % 13) * 0.17}s` }))
const DROPS = Array.from({ length: 38 }, (_, i) => ({ left: `${(i * 41) % 97}%`, top: `${(i * 29) % 93}%`, width: 3 + (i % 5) * 1.6, height: 4 + (i % 5) * 2 }))
const LIGHTS = [[8, 30, 70, '#ffc9a3'], [24, 58, 44, '#f2b8c6'], [46, 22, 30, '#ffe3a8'], [66, 48, 80, '#ffb888'], [84, 26, 52, '#c9b8ff'], [78, 68, 36, '#ffe3a8']]
const RECEIPT_NOTES = [
  'For the girl who effortlessly makes everyone else smile.',
  'On the days you feel tired, you never have to carry it alone.',
  'Even in the quietest café, your warmth lights up the room.',
]

function Cafe({ egg }) {
  const [sips, setSips] = useState(0)
  const sipped = sips > 0
  const note = RECEIPT_NOTES[(Math.max(1, sips) - 1) % RECEIPT_NOTES.length]

  return (
    <section id="cafe" className="scene bg-[#2a1b24] text-center" aria-labelledby="cafe-h">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_75%,#8a5040_0%,transparent_60%)]" />
      <h2 id="cafe-h" className="font-display text-4xl italic sm:text-5xl">The little café</h2>
      <div className="relative mt-8 w-full max-w-2xl">
        <div className="window h-[22rem] sm:h-[26rem]" aria-hidden="true">
          <Photo name="cafe" />
          {LIGHTS.map(([x, y, s, c], i) => <span key={i} className="bokeh" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, background: c, animationDelay: `-${i}s` }} />)}
          {RAIN.map((s, i) => <span key={i} className="rain" style={s} />)}
          {DROPS.map((s, i) => <span key={i} className="drop" style={s} />)}
          <span className="absolute -left-10 top-0 h-full w-24 -skew-x-12 bg-white/10" />
          <span className="absolute left-28 top-0 h-full w-6 -skew-x-12 bg-white/10" />
          <span className="absolute inset-y-0 left-1/2 w-2 bg-[#4a2f2b]" />
        </div>
        <div aria-hidden="true" className="h-5 bg-[#7a4a36] shadow-lg" />
        <motion.button type="button" onClick={() => setSips((n) => n + 1)} aria-label="Pick up the coffee cup" whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}
          className="absolute bottom-2 left-1/2 w-40 -translate-x-1/2">
          {sipped && <span key={`r${sips}`} aria-hidden="true" className="ripple" />}
          <motion.svg key={sips} viewBox="0 0 160 150" aria-hidden="true" className="overflow-visible"
            animate={sipped ? { y: [0, -34, -34, 0], rotate: [0, -12, -12, 0] } : {}} transition={{ duration: 1.5, times: [0, 0.3, 0.7, 1] }}>
            {[55, 75, 95].map((x, i) => <path key={x} className="steam" style={{ animationDelay: `${i * 0.8}s` }} d={`M${x} 55 q-12 -12 0 -24 t0 -24`} stroke="#fbf1e4" strokeWidth="3" fill="none" strokeLinecap="round" />)}
            <ellipse cx="75" cy="135" rx="66" ry="10" fill="#e9d3c4" />
            <path d="M32 68 H118 L110 118 Q105 135 75 135 Q45 135 40 118Z" fill="#fbf1e4" />
            <path d="M116 78 q28 -2 20 18 q-6 14 -27 12" stroke="#fbf1e4" strokeWidth="9" fill="none" />
            <ellipse cx="75" cy="68" rx="43" ry="9" fill="#6b4030" />
            <path d="M75 72 c-14 -7 -8 -12 0 -6 c8 -6 14 -1 0 6Z" fill="#e8c4a0" />
          </motion.svg>
        </motion.button>
      </div>
      <div aria-live="polite" className="mt-7 flex min-h-56 w-full flex-col items-center">
        {sipped ? (
          <motion.div key={sips} initial={{ clipPath: 'inset(0 0 100% 0)', y: -16 }} animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }} transition={{ delay: 0.45, duration: 1.2 }} className="receipt">
            <p className="text-sm">Window Seat · Order #{sips}</p>
            <p className="my-3 border-y border-dashed border-ink/40 py-3 font-hand text-3xl">{note}</p>
            <p className="text-sm">Total: on the house (tap cup for another)</p>
          </motion.div>
        ) : <p className="text-cream/80">Tap the cup.</p>}
      </div>
      <EasterEgg type="heart" className="right-3 top-16 sm:right-20" {...egg} />
    </section>
  )
}

export default memo(Cafe)
