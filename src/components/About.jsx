import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { site } from '../data'

function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const tick = (now) => {
      const k = Math.min((now - start) / 1400, 1)
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{n}</span>
}

function Clapper() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-25% 0px' })
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-sm select-none" aria-hidden>
      <motion.div
        animate={{ rotate: inView ? 0 : -24 }}
        transition={{ type: 'spring', stiffness: 260, damping: 10 }}
        style={{ transformOrigin: '0% 100%' }}
        className="relative h-10 overflow-hidden rounded-t-md border border-paper/40"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'repeating-linear-gradient(115deg,#efe9dd 0 28px,#070707 28px 56px)',
          }}
        />
      </motion.div>
      <div className="relative border border-t-0 border-paper/40 bg-[#0c0c0c] p-6">
        <div
          className="absolute inset-x-0 top-0 h-6"
          style={{
            background:
              'repeating-linear-gradient(115deg,#070707 0 28px,#efe9dd 28px 56px)',
          }}
        />
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
          <div className="col-span-2 border-b border-paper/20 pb-2">
            Prod. <span className="ml-2 text-paper">{site.name}</span>
          </div>
          <div className="border-b border-paper/20 pb-2">
            Roll <span className="ml-2 text-paper">A07</span>
          </div>
          <div className="border-b border-paper/20 pb-2">
            Scene <span className="ml-2 text-paper">01</span>
          </div>
          <div className="col-span-2 pb-1">
            Dir. <span className="ml-2 text-amber">your imagination</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bigX = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])
  const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-12% 0px' },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }

  return (
    <section ref={ref} id="about" className="relative overflow-hidden px-6 py-28 sm:px-12 sm:py-40">
      <motion.p
        aria-hidden
        style={{ x: bigX }}
        className="pointer-events-none absolute -top-4 left-0 whitespace-nowrap font-display text-[26vw] font-semibold italic leading-none text-paper/[0.035]"
      >
        Fade in &middot; Fade in &middot; Fade in
      </motion.p>

      <div className="relative mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <motion.div {...rise} className="lg:sticky lg:top-28 lg:self-start">
          <Clapper />
        </motion.div>

        <div>
          <motion.p {...rise} className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
            About the writer
          </motion.p>
          <motion.h2
            {...rise}
            className="mt-5 font-display text-[clamp(2.2rem,5.5vw,4.6rem)] font-light leading-[1.02] text-paper"
          >
            Small choices.
            <br />
            <span className="italic text-paper/60">Enormous consequences.</span>
          </motion.h2>

          <div className="mt-10 space-y-6 text-lg leading-relaxed text-paper/75">
            {site.bio.map((b) => (
              <motion.p key={b} {...rise}>
                {b}
              </motion.p>
            ))}
          </div>

          <motion.dl {...rise} className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {site.stats.map((s) => (
              <div key={s.label} className="border-t border-paper/20 pt-4">
                <dt className="font-display text-5xl font-light text-paper">
                  <CountUp to={s.value} />
                </dt>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.ul {...rise} className="mt-14 divide-y divide-paper/10 border-y border-paper/10">
            {site.laurels.map((l) => (
              <li
                key={l.name}
                className="flex items-baseline justify-between gap-4 py-4 transition-colors hover:bg-paper/[0.03]"
              >
                <span className="font-display text-xl italic text-paper sm:text-2xl">{l.place}</span>
                <span className="flex-1 text-right text-sm text-paper/60 sm:text-base">{l.name}</span>
                <span className="font-mono text-xs text-amber">{l.year}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
