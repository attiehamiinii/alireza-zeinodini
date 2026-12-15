import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { site } from '../data'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const scrollProgress = useSpring(scrollY, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  })
  const revealStart = window.innerHeight * 1.45
  const revealEnd = window.innerHeight * 2.35
  const nameOpacity = useTransform(scrollProgress, [0, revealStart, revealEnd], [0, 0, 1])
  const nameY = useTransform(scrollProgress, [revealStart, revealEnd], [-12, 0])
  const nameBlur = useTransform(scrollProgress, [revealStart, revealEnd], ['blur(8px)', 'blur(0px)'])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-5 mix-blend-difference sm:px-12">
      <motion.a
        href="#top"
        className="shrink-0 font-display text-base italic text-white sm:text-xl"
        data-cursor="Top"
        style={{ opacity: nameOpacity, y: nameY, filter: nameBlur }}
      >
        {site.name}
      </motion.a>
      <nav className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.15em] text-white sm:gap-9 sm:text-xs sm:tracking-[0.25em]">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:after:scale-x-100">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
