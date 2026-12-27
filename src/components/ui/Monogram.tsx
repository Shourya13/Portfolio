import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Large initials behind the hero name. Decorative only (aria-hidden), tablet and up.
 *  - enters by rising out of a mask, in step with the name reveal
 *  - a soft maroon light sweeps across the letters on a long loop (CSS, see `monogram-sheen`)
 *  - a small mouse parallax; all motion is removed for prefers-reduced-motion
 */
export function Monogram({ text }: { text: string }) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 50, damping: 18, mass: 0.6 })
  const y = useSpring(py, { stiffness: 50, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * -26)
      py.set((e.clientY / window.innerHeight - 0.5) * -18)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, px, py])

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none absolute -right-[5vw] top-[6vh] -z-10 select-none max-md:hidden"
    >
      <motion.span
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)', y: 48 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
        transition={{ duration: 1.5, delay: 0.55, ease }}
        className="block bg-clip-text py-[0.04em] font-display text-[clamp(18rem,46vw,52rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(124,0,0,0.6)] [animation:monogram-sheen_14s_cubic-bezier(0.4,0,0.2,1)_infinite] [background-image:linear-gradient(105deg,#3e0000_38%,#5d0000_45%,#7c0000_50%,#5d0000_55%,#3e0000_62%)] [background-size:250%_100%] [mask-image:linear-gradient(to_bottom,#000_50%,transparent_100%)]"
      >
        {text}
      </motion.span>
    </motion.div>
  )
}
