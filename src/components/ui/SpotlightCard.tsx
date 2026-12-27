import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { children: ReactNode; className?: string; glass?: boolean }

/** Card with a cursor-following spotlight and a subtle lift on hover (Aceternity / Magic UI pattern). */
export function SpotlightCard({ children, className, glass = false }: Props) {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(124,0,0,0.55), transparent 62%)`
  const edge = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(255,255,255,0.55), transparent 70%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={cn(
        'group relative overflow-hidden',
        glass ? 'glass glass-rim rounded-3xl' : 'rounded-lg border border-line bg-surface',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: edge,
          padding: 1,
          mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
        }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}
