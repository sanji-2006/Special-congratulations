import { useMemo } from 'react'

export default function Petals({ count = 18 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => {
    const size = 7 + ((i * 7) % 9)
    return { left: `${(i * 37) % 100}%`, width: size, height: size, opacity: 0.55 + (i % 4) * 0.12,
      animationDuration: `${11 + (i % 7) * 2}s`, animationDelay: `-${(i * 1.7) % 19}s` }
  }), [count])
  return <div className="petals" aria-hidden="true">{petals.map((s, i) => <span key={i} className="petal" style={s} />)}</div>
}
