import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Flower2, Moon, Star, NotebookPen, Heart } from 'lucide-react'

const EGGS = {
  blossom: [Flower2, 'Cherry blossom', 'Keep collecting beautiful moments.'],
  moon: [Moon, 'Moon', 'Even the quietest nights lead to brighter mornings.'],
  star: [Star, 'Star', 'Your next chapter might be your favourite one.'],
  notebook: [NotebookPen, 'Notebook', 'One day, you’ll look back and smile at how far you’ve come.'],
  heart: [Heart, 'Heart', 'There are people quietly rooting for you.'],
}

export default function EasterEgg({ type, className, found, onFind }) {
  const [open, setOpen] = useState(false)
  const [Icon, label, message] = EGGS[type]
  const button = useRef(null)
  const inView = useInView(button)
  useEffect(() => { if (!inView) setOpen(false) }, [inView])
  useEffect(() => {
    if (!open) return
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); button.current.focus() } }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  return (
    <>
      <motion.button ref={button} type="button" aria-label={`Hidden keepsake: ${label}`} aria-expanded={open}
        className={`absolute z-20 rounded-full p-3 ${found.includes(type) ? 'text-peach' : 'text-cream/60'} hover:text-peach ${className}`}
        whileHover={{ scale: 1.3, rotate: 12 }} whileTap={{ scale: 0.85 }}
        onClick={() => { setOpen((o) => !o); onFind(type) }}>
        <Icon size={24} strokeWidth={1.4} />
      </motion.button>
      {createPortal(<AnimatePresence>
        {open && (
          <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="paper fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm px-6 py-4 text-center">
            <p className="font-hand text-2xl leading-8">{message}</p>
            <p className="mt-2 text-sm text-dusk">{found.length} of 5 keepsakes found</p>
            <button type="button" className="mt-2 px-4 py-1 text-sm underline" onClick={() => { setOpen(false); button.current.focus({ preventScroll: true }) }}>Close</button>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  )
}
