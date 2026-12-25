import { useMemo } from 'react'

export default function Fireflies({ count = 16 }) {
  const motes = useMemo(() => Array.from({ length: count }, (_, i) => {
    const size = 3 + (i % 4)
    return {
      left: `${(i * 29 + 7) % 96}%`,
      top: `${(i * 41 + 12) % 88}%`,
      width: size,
      height: size,
      animationDuration: `${5 + (i % 5) * 1.6}s`,
      animationDelay: `-${(i * 1.3) % 7}s`,
    }
  }), [count])

  return (
    <div className="fireflies" aria-hidden="true">
      {motes.map((s, i) => <span key={i} className="firefly" style={s} />)}
    </div>
  )
}
