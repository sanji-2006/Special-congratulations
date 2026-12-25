import { memo } from 'react'
import { RotateCcw } from 'lucide-react'
import { Sunset } from '../components/Scenery.jsx'
import Photo from '../components/Photo.jsx'
import Petals from '../components/Petals.jsx'
import Fireflies from '../components/Fireflies.jsx'
import Reveal from '../components/Reveal.jsx'
import EasterEgg from '../components/EasterEgg.jsx'

function Finale({ onReplay, egg }) {
  return (
    <section id="finale" className="scene !justify-start !pb-48 text-center" aria-label="The finale">
      <Sunset id="sky-finale" />
      <Photo name="finale" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/55 to-transparent" />
      <Petals count={26} />
      <Fireflies count={18} />
      <Reveal><p className="font-display text-2xl italic sm:text-3xl">Some stories have happy endings.</p></Reveal>
      <Reveal delay={0.4} className="mt-4"><p className="font-display text-2xl italic sm:text-3xl">Others have beautiful beginnings.</p></Reveal>
      <Reveal delay={0.8} className="mt-6"><p className="font-display text-3xl font-semibold sm:text-5xl">YOURS IS STILL UNFOLDING.</p></Reveal>
      <Reveal className="mt-14"><h2 className="glow shimmer-gold font-display text-[clamp(1.75rem,8.5vw,3.75rem)] font-semibold leading-tight">CONGRATULATIONS,<br />SRIVANI!</h2></Reveal>
      <Reveal className="mt-6">
        <p className="font-hand text-3xl">Season 1: A Beautiful Beginning</p>
        <p className="mt-2 tracking-[.18em] text-sm text-cream/85">Status: TO BE CONTINUED... (계속)</p>
        <div className="mx-auto mt-7 max-w-sm rounded-lg border border-cream/20 bg-ink/60 px-5 py-4 text-left shadow-xl backdrop-blur-md">
          <p className="text-[11px] uppercase tracking-[.25em] text-peach">Next Episode Preview · 다음 화 예고</p>
          <ul className="mt-2 space-y-1 text-sm text-cream/90">
            <li>• New adventures &amp; brighter mornings</li>
            <li>• Dreams turning into everyday reality</li>
            <li>• A story that&apos;s only getting better</li>
          </ul>
        </div>
        <button type="button" className="btn mt-7 bg-ink/50" onClick={onReplay}><RotateCcw size={18} aria-hidden="true" /> Replay the episode</button>
      </Reveal>
      <EasterEgg type="blossom" className="bottom-20 left-4 sm:left-20" {...egg} />
    </section>
  )
}

export default memo(Finale)
