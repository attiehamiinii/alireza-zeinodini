import { useRef } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { site } from '../data'
import cameraPortrait from '../assets/cinematic-monochrome-camera.png'
import notebookVideo from '../assets/hand-writing-notebook.mp4'

function Aperture() {
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full">
      <circle r="96" fill="none" stroke="#efe9dd" strokeOpacity=".5" strokeWidth=".6" />
      <circle r="88" fill="none" stroke="#efe9dd" strokeOpacity=".25" strokeWidth=".4" />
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

  // footage
  const irisR = useTransform(p, [0, 0.5], [2, 140])
  const clipPath = useTransform(irisR, (v) => `circle(${v}% at 51% 56%)`)
  const initialShotOpacity = useTransform(p, [0, 0.08], [1, 0])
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
          {/* initial camera-focused hero shot */}
          <motion.div
            style={{ opacity: initialShotOpacity }}
            className="absolute inset-0"
          >
            <img
              src={cameraPortrait}
              alt="A cinematic videographer holding a massive camera lens"
              className="absolute inset-0 h-full w-full scale-[1.35] object-cover opacity-90 blur-[2px]"
              style={{ transform: 'translateY(-8.2vh)' }}
            />
          </motion.div>

          {/* full-cover scene revealed by the opening lens */}
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <video
              src={notebookVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>

          {/* aperture ring */}
          <motion.div
            style={{ scale: ringScale, opacity: ringOpacity, rotate: ringRotate }}
            className="pointer-events-none absolute left-[51%] top-[56%] h-[min(38vh,38vw)] w-[min(38vh,38vw)] -translate-x-1/2 -translate-y-1/2"
          >
            <Aperture />
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff5a36] mix-blend-screen" />
          </motion.div>

          {/* split title */}
          <motion.div
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute left-[51%] top-[56%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center mix-blend-difference"
          >
            <div className="w-fit text-left">
              <motion.div style={{ x: leftX }} className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="font-display text-[8.987rem] font-medium leading-[0.85] tracking-tight text-paper"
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
                  className="font-display text-[2.995rem] font-normal italic leading-[0.85] tracking-tight text-paper"
                >
                  {site.last}
                </motion.h1>
              </motion.div>
            </div>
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
