import { useRef } from 'react'
import { Sparkles } from 'lucide-react'

export default function Keepsakes({ count }) {
  const dialog = useRef(null)
  const done = count === 5
  return (
    <>
      <div className={`keepsakes ${done ? 'border border-peach/70 shadow-[0_0_20px_rgb(255_201_163/0.4)]' : ''}`} role="status">
        {done
          ? (
            <button type="button" onClick={() => dialog.current.showModal()} className="inline-flex items-center gap-1.5 text-peach">
              <Sparkles size={14} className="animate-pulse" aria-hidden="true" />
              All 5 found. Open your bonus
            </button>
          )
          : <span>{count} of 5 keepsakes<span aria-hidden="true" className="ml-2 tracking-widest text-peach">{'●'.repeat(count) + '○'.repeat(5 - count)}</span></span>}
      </div>
      <dialog ref={dialog} className="bonus paper" aria-labelledby="bonus-h">
        <h2 id="bonus-h" className="font-display text-3xl italic">One more, just for you</h2>
        <p className="mt-4 font-hand text-3xl">You noticed the little things. May your next chapter be full of them, and may you enjoy every page you write.</p>
        <form method="dialog"><button className="mt-5 p-2 underline">Close</button></form>
      </dialog>
    </>
  )
}
