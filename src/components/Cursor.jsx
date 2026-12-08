import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/* A camera-viewfinder cursor. Only shown for mouse / trackpad users. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target.closest?.('[data-cursor]')
      setLabel(el ? el.getAttribute('data-cursor') : '')
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
      aria-hidden
    >
      <motion.div
        animate={{ scale: label ? 1.9 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="relative -ml-5 -mt-5 h-10 w-10"
      >
        <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-white" />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-white" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-white" />
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
      {label && (
        <span className="absolute left-7 top-7 font-mono text-[10px] uppercase tracking-[0.25em] text-white">
          {label}
        </span>
      )}
    </motion.div>
  )
}
