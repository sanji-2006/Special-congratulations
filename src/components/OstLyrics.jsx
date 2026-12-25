import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music } from 'lucide-react'

const LYRICS = [
  ['네가 웃으면 다 괜찮아져', 'Everything feels lighter when you smile'],
  ['네 존재 자체가 빛이야', 'Your very existence is a light to everyone'],
  ['힘든 날엔 기대도 돼', 'On heavy days, you can always lean on me'],
  ['넌 늘 누군가의 위로야', 'You’re the warmth people didn’t know they needed'],
  ['찬란한 내일이 기다려', 'A radiant tomorrow is waiting for you'],
  ['내가 항상 네 편일게', 'I’ll always be right here in your corner'],
]

export default function OstLyrics({ playing }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setIndex((i) => (i + 1) % LYRICS.length), 5200)
    return () => clearInterval(id)
  }, [playing])

  if (!playing) return null
  const [kr, en] = LYRICS[index]

  return (
    <div aria-live="off" className="pointer-events-none fixed inset-x-4 bottom-12 z-30 flex justify-center sm:bottom-14">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center rounded-lg bg-[#140e22]/75 px-4 py-1.5 text-center shadow-lg backdrop-blur-md"
        >
          <p className="flex items-center gap-1.5 text-xs tracking-wide text-blossom/95">
            <Music size={11} className="animate-pulse text-peach" aria-hidden="true" />
            <span>{kr}</span>
          </p>
          <p className="text-sm italic tracking-wide text-[#ffe68a]">{en}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
