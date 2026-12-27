import { cn } from '@/lib/utils'

/** Soft drifting glow that gives glass surfaces something to blur. Decorative; motion is removed for reduced-motion users. */
export function GlowOrb({ className, duration = 24 }: { className?: string; duration?: number }) {
  return (
    <span
      aria-hidden
      className={cn('pointer-events-none absolute -z-10 rounded-full blur-[110px]', className)}
      style={{ animation: `drift ${duration}s ease-in-out infinite` }}
    />
  )
}
