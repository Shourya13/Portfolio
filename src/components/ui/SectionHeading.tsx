import { Reveal } from './Reveal'

/** Display heading followed by a hairline rule that runs to the edge. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="flex items-center gap-6">
      <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.6rem)] uppercase leading-none tracking-wide">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
    </Reveal>
  )
}
