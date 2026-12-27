import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { MdEmail } from 'react-icons/md'
import { Container } from '@/components/Container'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { GlowOrb } from '@/components/ui/GlowOrb'
import { NetworkCanvas } from '@/components/ui/NetworkCanvas'
import { cn } from '@/lib/utils'
import { profile } from '@/data/profile'

const ease = [0.22, 1, 0.36, 1] as const
const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

const [first, last] = profile.name.toUpperCase().split(' ')
const [roleA, roleB] = profile.title.split(' & ')
const monogram = profile.name
  .split(' ')
  .map((w) => w[0])
  .join('')

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact', primary: true },
]

const socialClass =
  'glass glass-rim grid size-11 place-items-center rounded-full text-muted transition duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white'

/** One line of the name, revealed upward from behind a mask. This is the page's single orchestrated moment. */
function NameLine({ children, delay, className }: { children: string; delay: number; className?: string }) {
  return (
    <span className={cn('block overflow-hidden', className)}>
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-dvh items-center overflow-hidden py-28">
      <NetworkCanvas />
      {/* something luminous behind the glass link buttons and icon circles */}
      <GlowOrb className="-right-16 bottom-[6vh] size-[420px] bg-brand/70" duration={26} />
      <GlowOrb className="-left-24 bottom-[-4rem] size-[320px] bg-brand/50" duration={30} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_20%_30%,rgba(62,0,0,0.85),transparent_70%),linear-gradient(to_bottom,transparent_80%,var(--color-bg))]"
      />

      {/* Initials, cropped by the viewport edge and set tone-on-tone so they read as a mark, not as content. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[5vw] top-[6vh] -z-10 select-none font-display text-[clamp(18rem,46vw,52rem)] uppercase leading-[0.8] text-bg-alt"
      >
        {monogram}
      </span>

      {profile.photo && (
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="absolute bottom-0 right-[8vw] z-[5] h-[78%] object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]"
        />
      )}

      <Container className="relative z-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h1 className="font-display text-[clamp(3.2rem,13vw,14rem)] uppercase leading-none tracking-[0.005em]">
            <NameLine delay={0.15}>{first}</NameLine>
            <NameLine delay={0.3} className="-mt-[0.1em]">{last}</NameLine>
          </h1>

          <motion.nav {...fadeIn(0.9)} aria-label="Primary" className="md:w-64 md:pb-[0.6em]">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={cn(
                      'glass-rim group relative flex min-h-12 items-center justify-between gap-3 overflow-hidden rounded-full px-5 text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition duration-300 active:scale-[0.97]',
                      l.primary
                        ? 'bg-brand text-white hover:shadow-[0_10px_36px_-8px_rgba(124,0,0,0.95)]'
                        : 'glass text-muted hover:text-white',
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
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>

        <motion.p
          {...fadeIn(0.7)}
          className="mt-8 flex max-w-[44ch] flex-wrap items-center gap-x-2.5 gap-y-2 text-[clamp(1.1rem,2vw,1.5rem)] font-semibold leading-snug"
        >
          <span>{roleA}</span>
          <span className="font-normal text-muted">&amp;</span>
          <span className="rounded-md bg-brand px-2.5 py-0.5">{roleB}</span>
        </motion.p>

        <motion.p {...fadeIn(0.8)} className="mt-4 max-w-[46ch] border-l-[3px] border-brand pl-4 text-[1.05rem] text-muted">
          {profile.lead}
        </motion.p>

        <motion.ul {...fadeIn(0.9)} className="mt-7 flex gap-3" aria-label="Social links">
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
