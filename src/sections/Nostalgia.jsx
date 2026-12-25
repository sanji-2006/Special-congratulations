import { memo } from 'react'
import { Sunset } from '../components/Scenery.jsx'
import Photo from '../components/Photo.jsx'
import Petals from '../components/Petals.jsx'
import Fireflies from '../components/Fireflies.jsx'
import Reveal from '../components/Reveal.jsx'
import EasterEgg from '../components/EasterEgg.jsx'

function Nostalgia({ egg }) {
  return (
    <section id="nostalgia" className="scene !justify-start !pt-20" aria-label="A little nostalgia">
      <Sunset id="sky-nostalgia" />
      <Photo name="nostalgia" />
      <Petals />
      <Fireflies count={14} />
      <Reveal className="w-full max-w-lg">
        <div className="paper relative -rotate-2 py-8 pl-12 pr-6">
          <span aria-hidden="true" className="absolute inset-y-0 left-8 w-px bg-blossom" />
          <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-3 bg-peach/80" />
          <p className="font-hand text-3xl leading-8">May life always give you beautiful reasons to smile, unexpected adventures, and memories worth keeping.</p>
        </div>
      </Reveal>
      <Reveal delay={0.35} className="mt-10 max-w-md text-center">
        <p className="rounded bg-ink/65 px-4 py-1.5 text-sm italic tracking-wide text-[#ffe68a] shadow-lg backdrop-blur-sm">
          &ldquo;Some evenings feel like a scene you never want to fast-forward.&rdquo;
        </p>
      </Reveal>
      <EasterEgg type="notebook" className="bottom-6 left-4 sm:left-16" {...egg} />
    </section>
  )
}

export default memo(Nostalgia)
