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

// one screen of the intro, faded in/out over its slice of the scroll
function Phase({ p, start, end, paragraphs, hasLead }) {
  const fade = (end - start) * 0.2
  const opacity = useTransform(p, [start, start + fade, end - fade, end], [0, 1, 1, 0])
  const y = useTransform(p, [start, end], ['3vh', '-3vh'])
  const filter = useTransform(
    p,
    [start, start + fade, end - fade, end],
    ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'],
  )
  return (
    <motion.div
      style={{ opacity, y, filter }}
      className="absolute flex max-w-3xl flex-col gap-5 px-8 text-center font-display font-light text-paper drop-shadow-[0_4px_30px_rgba(0,0,0,.8)] sm:gap-6"
    >
      {paragraphs.map((text, i) =>
        hasLead && i === 0 ? (
          <p key={i} className="mb-2 text-[clamp(2rem,5vw,4.5rem)] italic leading-[1.05]">
            {text}
          </p>
        ) : (
          <p key={i} className="text-[clamp(1rem,1.7vw,1.5rem)] leading-[1.45]">
            {text}
          </p>
        ),
      )}
    </motion.div>
  )
}

const INTRO_START = 0.44
const INTRO_END = 0.97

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
  const irisR = useTransform(p, [0, 0.35], [2, 140])
  const clipPath = useTransform(irisR, (v) => `circle(${v}% at 51% 56%)`)
  const initialShotOpacity = useTransform(p, [0, 0.056], [1, 0])
  const ringScale = useTransform(p, [0, 0.35], [1, 14])
  const ringOpacity = useTransform(p, [0, 0.25, 0.35], [1, 1, 0])
  const ringRotate = useTransform(p, [0, 0.35], [0, 140])
  // title splitting apart
  const leftX = useTransform(p, [0.028, 0.28], ['0vw', '-75vw'])
  const rightX = useTransform(p, [0.028, 0.28], ['0vw', '75vw'])
  const titleOpacity = useTransform(p, [0.196, 0.294], [1, 0])
  const hintOpacity = useTransform(p, [0, 0.07], [1, 0])
  // REC shows on load, then clears out of the way of the nav name
  const recOpacity = useTransform(p, [0, 0.03], [1, 0])

  // letterbox + intro text
  const barH = useTransform(p, [0.35, 0.45], ['0vh', '11vh'])
  // darken the footage so the intro text stays readable
  const dimOpacity = useTransform(p, [0.38, 0.46], [0, 0.6])
  const stageOpacity = useTransform(p, [0.96, 1], [1, 0])
  const slice = (INTRO_END - INTRO_START) / site.intro.length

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
    <section ref={ref} id="top" className="relative h-[700vh]">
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
                  className="font-display text-[clamp(4.25rem,23vw,8.987rem)] font-medium leading-[0.85] tracking-tight text-paper"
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
                  className="font-display text-[clamp(1.42rem,7.67vw,2.995rem)] font-normal italic leading-[0.85] tracking-tight text-paper"
                >
                  {site.last}
                </motion.h1>
              </motion.div>
            </div>
          </motion.div>

          {/* dim layer over the footage */}
          <motion.div
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />

          {/* intro passages over the footage */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {site.intro.map((paragraphs, i) => (
              <Phase
                key={i}
                p={p}
                paragraphs={paragraphs}
                hasLead={i === 0}
                start={INTRO_START + i * slice}
                end={INTRO_START + (i + 1) * slice}
              />
            ))}
          </div>

          {/* letterbox bars */}
          <motion.div style={{ height: barH }} className="absolute inset-x-0 top-0 bg-black" />
          <motion.div style={{ height: barH }} className="absolute inset-x-0 bottom-0 bg-black" />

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
            <motion.div
              style={{ opacity: recOpacity }}
              className="absolute left-3 top-14 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 sm:left-6 sm:top-6 sm:text-xs"
            >
              <span className="rec-dot h-2 w-2 rounded-full bg-ember" /> REC
            </motion.div>
            <div
              ref={tcRef}
              className="absolute right-3 top-14 font-mono text-[10px] tracking-[0.15em] text-paper/80 sm:right-6 sm:top-6 sm:text-xs"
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
