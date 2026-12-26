import { Award, GraduationCap } from 'lucide-react'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/ui/Reveal'
import { profile } from '@/data/profile'

const label = 'font-display text-xl uppercase tracking-wide'

/** Three-column band: education | certification | industries (red panel). */
export function Education() {
  return (
    <section id="education" className="relative z-[1] border-y border-line">
      <Container className="grid lg:grid-cols-3">
        <Reveal className="border-line py-12 lg:border-r lg:py-14 lg:pr-10">
          <GraduationCap aria-hidden className="mb-4 size-6 text-accent" />
          <h2 className={label}>Education</h2>
          <p className="mt-5 font-semibold">B.E. in Computer Science</p>
          <p className="text-sm text-muted">Visvesvaraya Technological University, Bangalore</p>
          <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-accent">2017 — 2021</p>
        </Reveal>

        <Reveal delay={0.08} className="border-t border-line py-12 lg:border-r lg:border-t-0 lg:px-10 lg:py-14">
          <Award aria-hidden className="mb-4 size-6 text-accent" />
          <h2 className={label}>Certification</h2>
          <p className="mt-5 font-semibold">Microsoft Azure Fundamentals</p>
          <p className="text-sm text-muted">AZ-900</p>
        </Reveal>

        <Reveal delay={0.16} className="-mx-5 border-t border-line bg-brand px-5 py-12 lg:mx-0 lg:border-t-0 lg:px-8 lg:py-14">
          <h2 className={label}>Industries</h2>
          <ul className="mt-5 space-y-4">
            {profile.domains.map((d) => (
              <li key={d} className="border-b border-white/30 pb-3 font-display text-2xl uppercase leading-tight tracking-wide last:border-b-0">
                {d}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
