import { Container } from '@/components/Container'
import { Chip } from '@/components/ui/Chip'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { projects } from '@/data/projects'
import { cn } from '@/lib/utils'

export function Projects() {
  return (
    <section id="projects" className="relative z-[1] border-t border-line bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(62,0,0,0.85),transparent_75%)] py-24 max-md:py-16">
      <Container>
        <SectionHeading>Projects</SectionHeading>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 2) * 0.08}
              className={cn(p.size === 'wide' && 'md:col-span-2')}
            >
              <SpotlightCard className="h-full border-brand bg-surface p-7 transition-colors duration-300 hover:border-white/40">
                <div className="flex h-full flex-col gap-3">
                  <span aria-hidden className="font-display text-4xl leading-none text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[1.55rem] uppercase leading-tight tracking-wide">{p.title}</h3>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-accent">{p.tag}</p>
                  <p className={cn('text-[0.92rem] text-muted', p.size === 'wide' && 'max-w-[72ch]')}>
                    <RichText text={p.description} />
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-3" aria-label={`${p.title} technologies`}>
                    {p.tech.map((t) => <Chip key={t}>{t}</Chip>)}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
