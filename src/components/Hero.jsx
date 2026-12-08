import { useMemo, useRef } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { site } from '../data'

/* tiny deterministic random so SSR / re-renders never shuffle the scene */
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Footage() {
  const { buildings, dust } = useMemo(() => {
    const r = rng(42)
    const make = (count, minH, maxH, minW, maxW) => {
      const out = []
      let x = -20
      for (let i = 0; i < count; i++) {
        const w = minW + r() * (maxW - minW)
        const h = minH + r() * (maxH - minH)
        out.push({ x, w, h, lit: r() })
        x += w + r() * 6
      }
      return out
    }
    return {
      buildings: {
        far: make(42, 60, 200, 24, 56),
        near: make(24, 90, 290, 44, 96),
      },
      dust: Array.from({ length: 34 }, () => ({
        left: r() * 100,
        top: 30 + r() * 70,
        size: 1 + r() * 3,
        dur: 6 + r() * 9,
        delay: -r() * 12,
        dx: -40 + r() * 80,
      })),
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* dusk sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,#070b1e 0%,#1a1740 34%,#5b2a5e 58%,#d4553f 80%,#ffb36b 100%)',
        }}
      />
      {/* drifting colour */}
      <div className="blob" style={{ width: '55vw', height: '55vw', left: '-10%', top: '-10%', background: 'rgba(110,70,255,.45)' }} />
      <div className="blob" style={{ width: '45vw', height: '45vw', right: '-8%', top: '10%', background: 'rgba(255,90,54,.35)', animationDelay: '-5s' }} />
      <div className="blob" style={{ width: '40vw', height: '40vw', left: '30%', bottom: '-12%', background: 'rgba(255,178,62,.4)', animationDelay: '-9s' }} />

      {/* moon */}
      <div
        className="absolute rounded-full"
        style={{
          width: 'min(16vw,180px)',
          height: 'min(16vw,180px)',
          right: '18%',
          top: '16%',
          background: 'radial-gradient(circle at 35% 35%,#fff7e0,#ffd9a0 60%,#f0a65a)',
          boxShadow: '0 0 90px 30px rgba(255,200,130,.35)',
        }}
      />

      {/* projector beam */}
      <div
        className="beam absolute left-1/2 top-0 h-[85%] w-[70%] -translate-x-1/2"
        style={{
          clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)',
          background:
            'linear-gradient(180deg,rgba(255,236,200,.55),rgba(255,236,200,.05) 80%)',
        }}
      />

      {/* skyline */}
      {['far', 'near'].map((layer) => (
        <svg
          key={layer}
          className="absolute bottom-0 left-0 w-full"
          style={{ height: layer === 'far' ? '34%' : '30%' }}
          viewBox="0 0 1600 320"
          preserveAspectRatio="none"
        >
          {buildings[layer].map((b, i) => (
            <g key={i}>
              <rect
                x={b.x}
                y={320 - b.h}
                width={b.w}
                height={b.h}
                fill={layer === 'far' ? '#1b1230' : '#08060f'}
              />
              {layer === 'near' && b.lit > 0.35 &&
                Array.from({ length: Math.floor(b.h / 38) }).map((_, j) => (
                  <rect
                    key={j}
                    x={b.x + 8 + (j % 3) * 22}
                    y={320 - b.h + 12 + j * 26}
                    width="8"
                    height="10"
                    fill="#ffd28a"
                    opacity={(j * 7 + i * 3) % 5 === 0 ? 0.9 : 0.25}
                  />
                ))}
            </g>
          ))}
        </svg>
      ))}

      {/* dust in the beam */}
      {dust.map((d, i) => (
        <span
          key={i}
          className="dust"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            '--dx': `${d.dx}px`,
          }}
        />
      ))}

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.65) 100%)',
        }}
      />
    </div>
  )
}

function Aperture() {
  const blades = Array.from({ length: 8 })
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full">
      <defs>
        <radialGradient id="lens" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="70%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffb23e" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <circle r="96" fill="none" stroke="#efe9dd" strokeOpacity=".5" strokeWidth=".6" />
      <circle r="88" fill="url(#lens)" stroke="#efe9dd" strokeOpacity=".25" strokeWidth=".4" />
      {Array.from({ length: 48 }).map((_, i) => (
        <line
          key={i}
          x1="0"
          y1="-96"
          x2="0"
          y2={i % 4 === 0 ? -90 : -93}
          stroke="#efe9dd"
          strokeOpacity=".55"
          strokeWidth=".5"
          transform={`rotate(${i * 7.5})`}
        />
      ))}
      {blades.map((_, i) => (
        <path
          key={i}
          d="M 0 -62 L 52 -34 L 30 -4 Z"
          fill="#0a0a0a"
          fillOpacity=".35"
          stroke="#efe9dd"
          strokeOpacity=".18"
          strokeWidth=".5"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="6" fill="none" stroke="#ffb23e" strokeWidth=".8" />
    </svg>
  )
}

function Bracket({ className }) {
  return (
    <span
      className={`pointer-events-none absolute h-6 w-6 border-paper/70 sm:h-9 sm:w-9 ${className}`}
    />
  )
}

export default function Hero() {
  const ref = useRef(null)
  const tcRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const p = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.5,
    restDelta: 0.0005,
  })

  // iris + footage
  const irisR = useTransform(p, [0, 0.5], [2, 140])
  const clipPath = useTransform(irisR, (v) => `circle(${v}% at 50% 50%)`)
  const footScale = useTransform(p, [0, 0.55, 1], [2.1, 1.1, 1])
  const ringScale = useTransform(p, [0, 0.5], [1, 14])
  const ringOpacity = useTransform(p, [0, 0.36, 0.5], [1, 1, 0])
  const ringRotate = useTransform(p, [0, 0.5], [0, 140])

  // title splitting apart
  const leftX = useTransform(p, [0.04, 0.4], ['0vw', '-75vw'])
  const rightX = useTransform(p, [0.04, 0.4], ['0vw', '75vw'])
  const titleOpacity = useTransform(p, [0.28, 0.42], [1, 0])
  const hintOpacity = useTransform(p, [0, 0.1], [1, 0])

  // letterbox + final line
  const barH = useTransform(p, [0.5, 0.66], ['0vh', '11vh'])
  const lineOpacity = useTransform(p, [0.58, 0.7, 0.86, 0.96], [0, 1, 1, 0])
  const lineScale = useTransform(p, [0.58, 0.72, 0.86, 1], [0.88, 1, 1.05, 1.9])
  const lineBlur = useTransform(p, [0.86, 1], ['blur(0px)', 'blur(16px)'])
  const stageOpacity = useTransform(p, [0.93, 1], [1, 0])

  // sprockets roll with scroll
  const sprocketY = useTransform(p, [0, 1], ['0px', '-2400px'])

  // timecode (written straight to the DOM, no re-render)
  useMotionValueEvent(p, 'change', (v) => {
    if (!tcRef.current) return
    const frames = Math.round(v * 90 * 24)
    const f = frames % 24
    const s = Math.floor(frames / 24) % 60
    const m = Math.floor(frames / 24 / 60)
    const pad = (n) => String(n).padStart(2, '0')
    tcRef.current.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`
  })

  return (
    <section ref={ref} id="top" className="relative h-[520vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        <motion.div style={{ opacity: stageOpacity }} className="absolute inset-0">
          {/* footage seen through the opening iris */}
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <motion.div style={{ scale: footScale }} className="absolute inset-0">
              <Footage />
            </motion.div>
          </motion.div>

          {/* aperture ring */}
          <motion.div
            style={{ scale: ringScale, opacity: ringOpacity, rotate: ringRotate }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[min(78vh,78vw)] w-[min(78vh,78vw)] -translate-x-1/2 -translate-y-1/2"
          >
            <Aperture />
          </motion.div>

          {/* split title */}
          <motion.div
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center mix-blend-difference"
          >
            <motion.div style={{ x: leftX }} className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="font-display text-[clamp(3.8rem,17vw,16rem)] font-light leading-[0.85] tracking-tight text-paper"
              >
                {site.first}
              </motion.h1>
            </motion.div>
            <motion.div style={{ x: rightX }} className="overflow-hidden">
              <motion.h1
                aria-hidden
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                className="font-display text-[clamp(3.8rem,17vw,16rem)] font-semibold italic leading-[0.85] tracking-tight text-paper"
              >
                {site.last}
              </motion.h1>
            </motion.div>
          </motion.div>

          {/* letterbox bars */}
          <motion.div style={{ height: barH }} className="absolute inset-x-0 top-0 bg-black" />
          <motion.div style={{ height: barH }} className="absolute inset-x-0 bottom-0 bg-black" />

          {/* closing line */}
          <motion.div
            style={{ opacity: lineOpacity, scale: lineScale, filter: lineBlur }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.35em] text-amber sm:text-xs">
              {site.role} &middot; {site.location}
            </p>
            <h2 className="font-display text-[clamp(2.4rem,8.5vw,8rem)] font-light italic leading-[0.95] text-paper drop-shadow-[0_6px_40px_rgba(0,0,0,.6)]">
              {site.heroLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </motion.div>

          {/* sprocket edges */}
          {['left-0', 'right-0'].map((side) => (
            <motion.div
              key={side}
              style={{ backgroundPositionY: sprocketY }}
              className={`sprockets absolute top-0 hidden h-full w-7 opacity-80 sm:block ${side}`}
            />
          ))}

          {/* viewfinder HUD */}
          <div className="pointer-events-none absolute inset-4 sm:inset-12">
            <Bracket className="left-0 top-0 border-l border-t" />
            <Bracket className="right-0 top-0 border-r border-t" />
            <Bracket className="bottom-0 left-0 border-b border-l" />
            <Bracket className="bottom-0 right-0 border-b border-r" />
            <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 sm:left-6 sm:top-6 sm:text-xs">
              <span className="rec-dot h-2 w-2 rounded-full bg-ember" /> REC
            </div>
            <div
              ref={tcRef}
              className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.15em] text-paper/80 sm:right-6 sm:top-6 sm:text-xs"
            >
              00:00:00:00
            </div>
            <div className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60 sm:bottom-6 sm:left-6 sm:text-xs">
              24 fps &middot; 2.39:1 &middot; ISO 800
            </div>
            <div className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60 sm:bottom-6 sm:right-6 sm:text-xs">
              Sc. 01 &middot; Tk. 03
            </div>
          </div>

          {/* scroll hint */}
          <motion.div
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/70 sm:bottom-20"
          >
            Scroll to roll film
            <span className="relative block h-10 w-px overflow-hidden bg-paper/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-4 bg-amber"
                animate={{ y: ['-100%', '260%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
