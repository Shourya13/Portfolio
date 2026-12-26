import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'
import { MdEmail } from 'react-icons/md'
import { Container } from '@/components/Container'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { NetworkCanvas } from '@/components/ui/NetworkCanvas'
import { cn } from '@/lib/utils'
import { profile } from '@/data/profile'

const ease = [0.22, 1, 0.36, 1] as const
const rise = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.5 + i * 0.1, ease },
})

const [first, last] = profile.name.toUpperCase().split(' ')

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact', primary: true },
]

const socialClass =
  'grid size-11 place-items-center rounded-full border border-line-hi text-muted transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent'

export function Hero() {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  // Scroll parallax is not covered by MotionConfig, so switch it off explicitly for reduced motion.
  const wordY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120])

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      // --cw = content column width (same as <Container>); --wh = rendered height of the giant word.
      // The word's viewBox is 1160 x 460 (1 unit = 1px at desktop width), so its height is 0.397 x its width.
      style={{ '--cw': 'min(100vw - 2.5rem, 1160px)', '--wh': 'calc(min(100vw - 2.5rem, 1160px) * 0.397)' } as CSSProperties}
    >
      <NetworkCanvas />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_15%,rgba(62,0,0,0.9),transparent_70%),linear-gradient(to_bottom,transparent_75%,var(--color-bg))]"
      />

      {/* Giant background word: decorative only. Same left/right edges as the content column, so the
          "P" lines up with the name. Tall, narrow letters spread to the full width with SVG textLength. */}
      <motion.div
        aria-hidden
        style={{ y: wordY, width: 'var(--cw)' }}
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto select-none"
      >
        <div className="overflow-hidden">
          <motion.svg
            viewBox="0 0 1160 460"
            className="block h-auto w-full"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
          >
            <defs>
              <linearGradient id="portfolio-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7c0000" />
                <stop offset="1" stopColor="#3e0000" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="0"
              textLength="1160"
              lengthAdjust="spacing"
              transform="translate(0 456) scale(1 2)"
              fill="url(#portfolio-fill)"
              style={{ fontFamily: 'var(--font-giant)', fontSize: 305, textTransform: 'uppercase' }}
            >
              PORTFOLIO
            </text>
          </motion.svg>
        </div>
        {/* light blur, then a gradient into the page colour so the letters sink into darkness */}
        <div className="absolute inset-x-0 bottom-0 h-[60%] backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,transparent,#000_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[80%] bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.92)_80%,var(--color-bg))]" />
      </motion.div>

      {profile.photo && (
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="absolute bottom-0 left-1/2 z-[5] h-[78%] -translate-x-1/2 object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]"
        />
      )}

      <Container className="relative z-10 pb-20 pt-[calc(var(--wh)*0.5+3.5rem)]">
        <motion.p {...rise(0)} className="mb-5 -translate-y-3 -rotate-3 font-script text-[2.4rem] leading-[1.4] text-fg">
          Hello, I'm
        </motion.p>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.h1
            {...rise(1)}
            className="font-display text-[clamp(3.2rem,9vw,7.5rem)] uppercase leading-[0.92] tracking-[0.01em]"
          >
            {first}
            <br />
            {last}
          </motion.h1>

          <motion.nav {...rise(2)} aria-label="Primary" className="md:w-64 md:pb-3">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.8 + i * 0.08 }}
                >
                  <a
                    href={l.href}
                    className={cn(
                      'group relative flex min-h-12 items-center justify-between gap-3 overflow-hidden rounded-full border px-5 text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition duration-300 active:scale-[0.97]',
                      l.primary
                        ? 'border-brand bg-brand text-white hover:shadow-[0_10px_36px_-8px_rgba(124,0,0,0.9)]'
                        : 'border-line-hi text-muted hover:border-brand hover:text-white',
                    )}
                  >
                    {/* fill sweeps in from the left on hover / keyboard focus (transform only) */}
                    <span
                      aria-hidden
                      className={cn(
                        'absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100',
                        l.primary ? 'bg-white/20' : 'bg-brand',
                      )}
                    />
                    <span className="relative">{l.label}</span>
                    <span
                      aria-hidden
                      className="relative hidden size-7 shrink-0 place-items-center rounded-full border border-current/40 transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand sm:grid"
                    >
                      <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        </div>

        <motion.p {...rise(3)} className="mt-5 max-w-[28ch] text-sm font-bold uppercase leading-snug tracking-[0.12em] text-accent">
          {profile.title}
        </motion.p>

        <motion.p {...rise(4)} className="mt-5 max-w-[46ch] text-[0.98rem] text-muted">
          {profile.lead}
        </motion.p>

        <motion.ul {...rise(5)} className="mt-8 flex gap-3" aria-label="Social links">
          <li>
            <a className={socialClass} href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon className="size-5" />
            </a>
          </li>
          <li>
            <a className={socialClass} href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon className="size-5" />
            </a>
          </li>
          <li>
            <a className={socialClass} href={`mailto:${profile.email}`} aria-label="Email">
              <MdEmail aria-hidden className="size-5" />
            </a>
          </li>
        </motion.ul>
      </Container>
    </section>
  )
}
