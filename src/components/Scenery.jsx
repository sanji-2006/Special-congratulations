/* Original golden-hour artwork, drawn entirely in SVG. */
function Roof({ x, y, w, wall = 90 }) {
  return (
    <g>
      <rect x={x + 14} y={y + 20} width={w - 28} height={wall} fill="#4b355c" />
      <path d={`M${x - 12} ${y + 18} Q${x + 8} ${y + 24} ${x + 30} ${y} H${x + w - 30} Q${x + w - 8} ${y + 24} ${x + w + 12} ${y + 18} Q${x + w / 2} ${y + 36} ${x - 12} ${y + 18}Z`} fill="#33254a" />
      {[0.28, 0.6].map((f) => <rect key={f} x={x + w * f} y={y + 46} width="22" height="28" fill="#ffd59a" opacity=".85" />)}
    </g>
  )
}

const STARS = Array.from({ length: 24 }, (_, i) => ({
  cx: (i * 97 + 35) % 780,
  cy: (i * 53 + 18) % 210,
  r: 0.8 + (i % 3) * 0.55,
  o: 0.25 + (i % 4) * 0.16,
}))

export function Sky({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c3c6b" /><stop offset=".38" stopColor="#a98bb8" />
          <stop offset=".68" stopColor="#f2a9ac" /><stop offset=".85" stopColor="#ffd0a0" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}><stop offset="0" stopColor="#fff3d6" /><stop offset=".25" stopColor="#ffd9a0" stopOpacity=".9" /><stop offset="1" stopColor="#ffc9a3" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id})`} />
      {STARS.map((s, i) => <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff7e6" opacity={s.o} />)}
      <circle cx="400" cy="380" r="190" fill={`url(#${id}-sun)`} />
      <path d="M0 410 Q140 340 260 395 T520 385 T800 370 V600 H0Z" fill="#8a6f9c" opacity=".7" />
    </>
  )
}

function Blossoms({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={Math.cos(i * 2.4) * (i * 3.6)} cy={Math.sin(i * 2.4) * (i * 2)} r={30 - i * 0.55} fill={['#f2b8c6', '#ffd4dd', '#e59ab5'][i % 3]} opacity=".85" />
      ))}
    </g>
  )
}

export function Street({ id }) {
  return (
    <svg className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Sky id={id} />
      <Roof x={-20} y={385} w={190} wall={220} /><Roof x={140} y={440} w={150} wall={160} />
      <Roof x={515} y={430} w={150} wall={170} /><Roof x={635} y={375} w={200} wall={230} />
      <path d="M365 450 H435 L660 600 H140Z" fill="#59436a" />
      <path d="M400 465 L396 600 H410Z" fill="#ffd0a0" opacity=".35" />
      <g stroke="#2b2440" strokeWidth="6" fill="none">
        <path d="M230 600 V250 M210 272 H252 M585 600 V290 M568 310 H604" />
        <path strokeWidth="1.2" d="M0 215 Q120 275 230 272 Q410 345 585 310 Q700 310 800 260 M0 250 Q140 300 252 272 Q430 320 568 310" />
      </g>
      <Blossoms x={40} y={190} /><Blossoms x={770} y={160} />
    </svg>
  )
}

export function Sunset({ id }) {
  return (
    <svg className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Sky id={id} />
      <path d="M0 470 Q200 440 400 465 T800 450 V600 H0Z" fill="#775b86" />
      <path d="M0 535 Q250 495 500 525 T800 515 V600 H0Z" fill="#2b2440" />
      <path d="M660 530 Q645 390 690 300 M668 410 Q630 360 590 350 M675 370 Q720 330 760 335" stroke="#2b2440" strokeWidth="11" fill="none" />
      <Blossoms x={690} y={270} />
      <g transform="translate(400 468)" stroke="#2b2440" strokeWidth="5" fill="none" strokeLinecap="round">
        <circle cx="-48" cy="28" r="34" /><circle cx="56" cy="28" r="34" />
        <path d="M-48 28 L-18 -20 L34 -18 L4 28 Z M-18 -20 L4 28 M-24 -32 H-8 M34 -18 L56 28 M34 -18 L28 -38 L42 -42" />
        <rect x="40" y="-24" width="26" height="17" fill="#2b2440" />
      </g>
    </svg>
  )
}
