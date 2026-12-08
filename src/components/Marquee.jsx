import { motion, useScroll, useTransform } from 'framer-motion'

const words = ['Thriller', 'Drama', 'Sci-Fi', 'Horror', 'Adventure', 'Comedy']

/* A strip of genres that slides sideways as you scroll past it. */
export default function Marquee() {
  const { scrollY } = useScroll()
  const x = useTransform(scrollY, (v) => `${-(v * 0.18) % 1800}px`)
  const row = [...words, ...words, ...words, ...words]

  return (
    <div className="relative overflow-hidden border-y border-paper/10 bg-ink py-6">
      <motion.div style={{ x }} className="flex w-max gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span
            key={i}
            className={`font-display text-5xl font-light italic sm:text-7xl ${
              i % 2 ? 'text-paper/15' : 'text-paper'
            }`}
          >
            {w} <span className="text-amber">&#10022;</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
