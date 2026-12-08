import { useId, useMemo } from 'react'

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/* Original, code-drawn key art — one motif per project. viewBox is 800x1000;
   the main subject sits in the vertical middle so it survives both the
   portrait poster frame and the wide full-bleed crop. */
export default function PosterArt({ motif, palette }) {
  const uid = useId().replace(/:/g, '')
  const [c1, c2, c3] = palette

  const extra = useMemo(() => {
    const r = rng(motif.length * 97 + 13)
    return {
      windows: Array.from({ length: 120 }, () => ({
        x: 40 + Math.floor(r() * 36) * 20,
        y: 560 + Math.floor(r() * 18) * 22,
        on: r() > 0.55,
      })),
      stars: Array.from({ length: 60 }, () => ({
        x: r() * 800,
        y: r() * 520,
        r: 0.6 + r() * 1.6,
        o: 0.3 + r() * 0.7,
      })),
      towers: Array.from({ length: 16 }, (_, i) => ({
        x: i * 52 - 10,
        h: 160 + r() * 300,
        w: 40 + r() * 20,
      })),
    }
  }, [motif])

  const Stars = () =>
    extra.stars.map((s, i) => (
      <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
    ))

  let art = null

  if (motif === 'road') {
    art = (
      <>
        <Stars />
        <circle cx="400" cy="400" r="190" fill={c3} opacity=".16" />
        <circle cx="400" cy="400" r="110" fill={c3} />
        <path d="M0 560 L140 470 L260 540 L400 440 L560 545 L690 480 L800 560 V620 H0Z" fill="#0a0814" />
        <path d="M-40 1000 L385 560 H415 L840 1000Z" fill="#0d0b16" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = i / 7
          const y = 580 + t * t * 400
          const h = 8 + t * 70
          const w = 3 + t * 16
          return <rect key={i} x={400 - w / 2} y={y} width={w} height={h} fill="#ffd9a0" opacity=".9" />
        })}
        <path d="M385 560 L330 1000 M415 560 L470 1000" stroke={c3} strokeOpacity=".25" strokeWidth="2" />
      </>
    )
  } else if (motif === 'door') {
    art = (
      <>
        <rect x="0" y="0" width="800" height="1000" fill={c2} opacity=".25" />
        <path d="M300 700 L120 1000 H680 L500 700Z" fill={c3} opacity=".35" />
        <path d="M300 700 L200 1000 H600 L500 700Z" fill={c3} opacity=".35" />
        <rect x="290" y="290" width="220" height="420" fill="#0a0f14" stroke={c3} strokeWidth="6" />
        <rect x="302" y="302" width="196" height="396" fill={c3} opacity=".92" />
        <path d="M302 302 H498 V698 H302Z" fill={c3} />
        <circle cx="400" cy="640" r="22" fill="#0a0f14" />
        <rect x="392" y="640" width="16" height="58" rx="6" fill="#0a0f14" />
        <path d="M0 760 H800" stroke="#000" strokeOpacity=".5" strokeWidth="2" />
        <circle cx="400" cy="500" r="260" fill={c3} opacity=".08" />
      </>
    )
  } else if (motif === 'city') {
    art = (
      <>
        <Stars />
        {[90, 150, 220, 300].map((r, i) => (
          <circle key={r} cx="400" cy="430" r={r} fill="none" stroke={c3} strokeWidth="2" opacity={0.65 - i * 0.14} />
        ))}
        <circle cx="400" cy="430" r="10" fill={c3} />
        {extra.towers.map((t, i) => (
          <rect key={i} x={t.x} y={1000 - t.h - 140} width={t.w} height={t.h + 140} fill="#050912" />
        ))}
        {extra.windows.map((w, i) =>
          w.on ? <rect key={i} x={w.x} y={w.y} width="6" height="9" fill={c3} opacity=".7" /> : null,
        )}
        <path d="M0 800 H800" stroke={c3} strokeOpacity=".3" />
      </>
    )
  } else if (motif === 'lighthouse') {
    art = (
      <>
        <Stars />
        <path d="M400 330 L1000 190 V470Z" fill={c3} opacity=".22" />
        <path d="M400 330 L-200 190 V470Z" fill={c3} opacity=".22" />
        <path d="M350 720 L372 400 H428 L450 720Z" fill="#05080d" />
        <rect x="360" y="460" width="80" height="28" fill={c3} opacity=".9" />
        <rect x="364" y="560" width="72" height="28" fill={c3} opacity=".9" />
        <rect x="350" y="380" width="100" height="22" fill="#05080d" />
        <rect x="372" y="322" width="56" height="58" fill={c3} />
        <path d="M366 322 L400 280 L434 322Z" fill="#05080d" />
        <path d="M0 740 Q100 720 200 740 T400 740 T600 740 T800 740 V1000 H0Z" fill="#050a12" />
        {[780, 830, 880, 930].map((y, i) => (
          <path
            key={y}
            d={`M0 ${y} Q100 ${y - 14} 200 ${y} T400 ${y} T600 ${y} T800 ${y}`}
            fill="none"
            stroke={c3}
            strokeOpacity={0.35 - i * 0.07}
            strokeWidth="2"
          />
        ))}
      </>
    )
  } else if (motif === 'dunes') {
    art = (
      <>
        <circle cx="400" cy="440" r="260" fill={c3} opacity=".18" />
        <circle cx="400" cy="440" r="170" fill={c3} />
        <path d="M0 600 Q200 520 400 590 T800 560 V1000 H0Z" fill="#5a1a14" />
        <path d="M0 700 Q220 610 430 690 T800 660 V1000 H0Z" fill="#3a0f0f" />
        <path d="M0 820 Q240 730 460 800 T800 780 V1000 H0Z" fill="#1d0709" />
        <path d="M110 700 l22 -48 l22 48z M520 760 l26 -60 l26 60z" fill="#0d0405" />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={120 + i * 70} cy={360 - (i % 3) * 36} r="2.4" fill="#fff" opacity=".5" />
        ))}
      </>
    )
  } else {
    art = (
      <>
        <Stars />
        <rect x="150" y="250" width="500" height="520" rx="250" fill="#06080f" stroke={c3} strokeOpacity=".7" strokeWidth="8" />
        <clipPath id={`win-${uid}`}>
          <rect x="166" y="266" width="468" height="488" rx="236" />
        </clipPath>
        <g clipPath={`url(#win-${uid})`}>
          <rect x="150" y="250" width="500" height="520" fill={c2} />
          <rect x="150" y="250" width="500" height="260" fill={c3} opacity=".55" />
          <ellipse cx="260" cy="620" rx="190" ry="60" fill="#fff" opacity=".85" />
          <ellipse cx="520" cy="660" rx="220" ry="70" fill="#fff" opacity=".7" />
          <ellipse cx="400" cy="720" rx="300" ry="70" fill="#fff" opacity=".95" />
        </g>
        <rect x="320" y="820" width="160" height="40" rx="10" fill="#0a0d16" stroke={c3} strokeOpacity=".5" />
        <text x="400" y="849" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="24" fill={c3}>
          14C
        </text>
      </>
    )
  }

  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset=".55" stopColor={c2} />
          <stop offset="1" stopColor={c1} />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill={`url(#bg-${uid})`} />
      {art}
    </svg>
  )
}
