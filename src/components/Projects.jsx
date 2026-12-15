import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { projects, site } from '../data'
import PosterArt from './PosterArt'

const N = projects.length

// a project's cover photo if it has one, otherwise the code-drawn poster art
function Art({ project, poster }) {
  if (project.cover) {
    return (
      <img
        src={project.cover}
        alt={poster ? `${project.title} cover` : ''}
        className={`absolute inset-0 h-full w-full object-cover ${
          poster ? project.posterPosition ?? 'object-[45%_center]' : 'object-center'
        }`}
      />
    )
  }
  return <PosterArt motif={project.motif} palette={project.palette} />
}

/* t: 0 .. N-1 — which project is "on screen" (float while transitioning).
   Each card scales up + blurs away as it leaves, and zooms out of the
   distance as it arrives. */
function Card({ project, i, t }) {
  const enterAt = i - 1
  const leaveAt = i + 1

  const scaleStops = []
  const scaleVals = []
  if (i > 0) { scaleStops.push(enterAt); scaleVals.push(0.55) }
  scaleStops.push(i); scaleVals.push(1)
  if (i < N - 1) { scaleStops.push(leaveAt); scaleVals.push(1.7) }

  const opStops = []
  const opVals = []
  if (i > 0) { opStops.push(enterAt, i - 0.55); opVals.push(0, 1) }
  opStops.push(i); opVals.push(1)
  if (i < N - 1) { opStops.push(i + 0.35, i + 0.9); opVals.push(1, 0) }
  // first card has no entering ramp: make sure stops are unique & ascending
  const opStopsClean = opStops.filter((v, idx) => idx === 0 || v > opStops[idx - 1])
  const opValsClean = opVals.slice(0, opStopsClean.length)

  const scale = useTransform(t, scaleStops, scaleVals)
  const opacity = useTransform(t, opStopsClean, opValsClean)
  const blur = useTransform(t, (v) => {
    const d = v - i
    const px = d > 0 ? Math.min(d, 1) * 14 : d < 0 ? Math.min(-d, 1) * 10 : 0
    return `blur(${px.toFixed(1)}px)`
  })
  const clipPath = useTransform(t, (v) => {
    const d = i - v // >0 : still to come
    const inset = d > 0 ? Math.min(d, 1) * 20 : 0
    return `inset(${inset.toFixed(2)}% ${inset.toFixed(2)}% round ${(inset * 1.2).toFixed(1)}px)`
  })
  const pointerEvents = useTransform(t, (v) => (Math.abs(v - i) < 0.45 ? 'auto' : 'none'))
  const artScale = useTransform(t, [i - 1, i, i + 1], [1.35, 1.06, 1.22])
  const textY = useTransform(t, [i - 0.8, i - 0.2, i], [60, 0, 0])
  const posterRot = useTransform(t, [i - 1, i, i + 1], [-9, 2.5, 8])
  const posterY = useTransform(t, [i - 1, i, i + 1], [120, 0, -160])

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Script request: ${project.title}`,
  )}`

  return (
    <motion.article
      style={{ scale, opacity, filter: blur, clipPath, pointerEvents, zIndex: i + 1 }}
      className="absolute inset-0 overflow-hidden bg-ink will-change-transform"
      aria-label={project.title}
    >
      <motion.div
        style={{ scale: artScale }}
        className={`absolute inset-0 ${project.cover ? 'opacity-70' : 'opacity-55'}`}
      >
        <Art project={project} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto grid h-full max-w-[1500px] grid-cols-1 items-end gap-10 px-6 pb-24 pt-28 sm:px-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:pb-12">
        <motion.div style={{ y: textY }} className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-xs">
            <span className="text-amber">
              {String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
            </span>
            <span className="h-px w-8 bg-paper/30" />
            {project.genre.map((g) => (
              <span key={g} className="rounded-full border border-paper/30 px-3 py-1 text-paper/80">
                {g}
              </span>
            ))}
            <span className="rounded-full bg-amber px-3 py-1 text-ink">{project.status}</span>
          </div>

          <h3 className="font-display text-[clamp(2.6rem,7.2vw,7rem)] font-light leading-[0.92] tracking-tight text-paper">
            {project.title}
          </h3>

          <p
            className={`mt-6 max-w-xl leading-relaxed text-paper/85 ${
              project.synopsis ? 'font-display text-xl italic sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {project.logline}
          </p>

          {project.synopsis && (
            <div className="mt-5 max-w-xl space-y-3 text-sm leading-relaxed text-paper/75 sm:text-[15px]">
              {project.synopsis.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          )}

          {project.themes ? (
            <div className="mt-6 max-w-xl font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-paper/40">Themes</span>
              <p className="mt-1 text-paper/90">{project.themes.join(' · ')}</p>
            </div>
          ) : (
            <dl className="mt-7 grid max-w-xl grid-cols-2 gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60 sm:grid-cols-4">
              <div><dt className="text-paper/40">Format</dt><dd className="mt-1 text-paper/90">{project.format}</dd></div>
              <div><dt className="text-paper/40">Pages</dt><dd className="mt-1 text-paper/90">{project.pages}</dd></div>
              <div><dt className="text-paper/40">Year</dt><dd className="mt-1 text-paper/90">{project.year}</dd></div>
              <div><dt className="text-paper/40">Comps</dt><dd className="mt-1 normal-case tracking-normal text-paper/90">{project.comps}</dd></div>
            </dl>
          )}

          <a
            href={mailto}
            data-cursor="Request"
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-paper/40 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Request the script
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </motion.div>

        <motion.div
          style={{ rotate: posterRot, y: posterY }}
          className="relative hidden justify-self-center lg:block"
        >
          <div className="relative aspect-[4/5] w-[min(26vw,380px)] overflow-hidden rounded-sm border border-paper/20 shadow-[0_40px_120px_-20px_rgba(0,0,0,.9)]">
            <Art project={project} poster />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-2xl italic text-paper">{project.title}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/70">
                A film by {site.name}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  )
}

function Counter({ t }) {
  const ref = useRef(null)
  useMotionValueEvent(t, 'change', (v) => {
    if (ref.current) ref.current.textContent = String(Math.round(v) + 1).padStart(2, '0')
  })
  return <span ref={ref}>01</span>
}

function Dot({ t, i }) {
  const opacity = useTransform(t, (v) => (Math.abs(v - i) < 0.5 ? 1 : 0.25))
  const scale = useTransform(t, (v) => (Math.abs(v - i) < 0.5 ? 1.6 : 1))
  return <motion.span style={{ opacity, scale }} className="block h-1.5 w-1.5 rounded-full bg-amber" />
}

// the pinned zoom slideshow needs a wide screen; below lg, projects stack
const DESKTOP = '(min-width: 1024px)'
function useIsDesktop() {
  const [desktop, setDesktop] = useState(() => window.matchMedia(DESKTOP).matches)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const onChange = () => setDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return desktop
}

function StackedCard({ project, i }) {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Script request: ${project.title}`,
  )}`
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl"
      aria-label={project.title}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-paper/15 bg-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
        <Art project={project} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.25em] text-amber sm:bottom-5 sm:left-6 sm:text-xs">
          {String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs">
        {project.genre.map((g) => (
          <span key={g} className="rounded-full border border-paper/30 px-3 py-1 text-paper/80">
            {g}
          </span>
        ))}
        <span className="rounded-full bg-amber px-3 py-1 text-ink">{project.status}</span>
      </div>

      <h3 className="mt-4 font-display text-[clamp(2.4rem,10vw,4.5rem)] font-light leading-[0.95] tracking-tight text-paper">
        {project.title}
      </h3>

      <p className="mt-4 font-display text-xl italic leading-snug text-paper/85 sm:text-2xl">
        {project.logline}
      </p>

      {project.synopsis && (
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-paper/75 sm:text-base">
          {project.synopsis.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      )}

      {project.themes && (
        <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="text-paper/40">Themes</span>
          <p className="mt-1 leading-relaxed text-paper/90">{project.themes.join(' · ')}</p>
        </div>
      )}

      <a
        href={mailto}
        className="group mt-7 inline-flex items-center gap-3 rounded-full border border-paper/40 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:bg-paper hover:text-ink"
      >
        Request the script
        <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </a>
    </motion.article>
  )
}

function StackedProjects() {
  return (
    <section id="work" className="relative bg-ink px-5 pb-12 pt-28 sm:px-10 sm:pt-32">
      <p className="mx-auto max-w-3xl font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60 sm:text-xs">
        Selected work
      </p>
      <div className="mt-8 space-y-24 sm:space-y-28">
        {projects.map((p, i) => (
          <StackedCard key={p.id} project={p} i={i} />
        ))}
      </div>
    </section>
  )
}

export default function Projects() {
  return useIsDesktop() ? <PinnedProjects /> : <StackedProjects />
}

function PinnedProjects() {
  const ref = useRef(null)
  const { scrollYProgress: g } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  // piecewise map: hold on each project (40%), then zoom to the next (60%)
  const s = 1 / (N - 1)
  const inputs = []
  const outputs = []
  for (let k = 0; k < N - 1; k++) {
    inputs.push(k * s, k * s + 0.4 * s)
    outputs.push(k, k)
  }
  inputs.push(1)
  outputs.push(N - 1)
  const t = useTransform(g, inputs, outputs)

  return (
    <section
      ref={ref}
      id="work"
      style={{ height: `${(N - 1) * 190 + 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        {projects.map((p, i) => (
          <Card key={p.id} project={p} i={i} t={t} />
        ))}

        {/* persistent chrome */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-20 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60 sm:px-12 sm:text-xs">
          <span>Selected work</span>
          <span>
            <Counter t={t} /> / {String(N).padStart(2, '0')}
          </span>
        </div>
        <div className="pointer-events-none absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-3 sm:right-7">
          {projects.map((p, i) => (
            <Dot key={p.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
