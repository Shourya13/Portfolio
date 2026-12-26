import { ArrowUpRight } from 'lucide-react'
import { MdEmail } from 'react-icons/md'
import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { Reveal } from '@/components/ui/Reveal'
import { profile } from '@/data/profile'

type Row = { icon: ReactNode; label: string; value: string; href: string; external?: boolean }

export function Contact() {
  const rows: Row[] = [
    { icon: <MdEmail aria-hidden className="size-5" />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <GithubIcon className="size-5" />, label: 'GitHub', value: profile.github.replace(/^https?:\/\/(www\.)?/, ''), href: profile.github, external: true },
    ...(profile.linkedin
      ? [{ icon: <LinkedinIcon className="size-5" />, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin, external: true }]
      : []),
  ]

  return (
    <section id="contact" className="relative z-[1] border-t border-line bg-bg-alt py-24 max-md:py-16">
      <Container className="grid items-end gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <h2 className="font-display text-[clamp(4rem,13vw,10rem)] uppercase leading-[0.85] text-white">Contact</h2>
        </Reveal>

        <ul>
          {rows.map((r, i) => (
            <Reveal as="li" key={r.label} delay={0.1 + i * 0.08} className="border-b border-line first:border-t">
              <a
                href={r.href}
                {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex min-h-[72px] items-center gap-4 py-3"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand text-accent transition duration-300 group-hover:border-white group-hover:bg-brand group-hover:text-white">
                  {r.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted">{r.label}</span>
                  <span className="block truncate font-medium">{r.value}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-5 text-line-hi transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
