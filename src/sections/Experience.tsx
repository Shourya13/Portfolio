import { Container } from '@/components/Container'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { jobs } from '@/data/experience'

export function Experience() {
  return (
    <section id="experience" className="relative z-[1] border-t border-line py-24 max-md:py-16">
      <Container>
        <SectionHeading>Experience</SectionHeading>

        <ol className="mt-12">
          {jobs.map((job, i) => (
            <li key={job.org} className="border-t border-line first:border-t-0">
              <Reveal className="grid gap-6 py-10 md:grid-cols-[240px_1fr] md:gap-12">
                <div className="flex gap-5 md:block">
                  <span
                    aria-hidden
                    className="grid size-14 shrink-0 place-items-center rounded-full border border-brand font-display text-xl text-accent md:mb-5"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-2xl uppercase tracking-wide">{job.org}</p>
                    <p className="text-sm text-muted">{job.location}</p>
                    <time className="mt-2 block text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-accent">
                      {job.period}
                    </time>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-lg font-semibold">{job.role}</h3>
                  <ul className="space-y-3">
                    {job.points.map((p, k) => (
                      <li key={k} className="relative max-w-[78ch] pl-5 text-[0.95rem] text-muted">
                        <span aria-hidden className="absolute left-0 top-[0.72em] size-1.5 bg-brand" />
                        <RichText text={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
