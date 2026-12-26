import { motion } from 'motion/react'
import { Container } from '@/components/Container'
import { Chip } from '@/components/ui/Chip'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { skillGroups, type IconSkill } from '@/data/skills'

/** Grey logo + label; turns red and lifts on hover. Purely visual, so not focusable. */
function SkillTile({ skill, index }: { skill: IconSkill; index: number }) {
  const { Icon, name } = skill
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-[88px] flex-col items-center gap-2.5 text-center"
    >
      <span className="grid size-[68px] place-items-center rounded-2xl border border-line-hi/60 transition duration-300 group-hover:-translate-y-1.5 group-hover:border-white/50 group-hover:bg-brand group-hover:shadow-[0_14px_34px_-10px_rgba(124,0,0,0.95)]">
        <Icon aria-hidden className="size-9 text-white/65 transition-colors duration-300 group-hover:text-white" />
      </span>
      <span className="text-[0.78rem] leading-tight text-muted transition-colors duration-300 group-hover:text-fg">{name}</span>
    </motion.li>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative z-[1] border-t border-line py-24 max-md:py-16">
      <Container>
        <SectionHeading>Skills</SectionHeading>

        <div className="mt-12">
          {skillGroups.map((g) => (
            <Reveal key={g.title} className="grid gap-5 border-t border-line py-9 first:border-t-0 md:grid-cols-[240px_1fr] md:gap-12">
              <h3 className="font-display text-xl uppercase tracking-wide">{g.title}</h3>
              <div className="space-y-7">
                <ul className="flex flex-wrap gap-x-4 gap-y-6">
                  {g.icons.map((s, i) => <SkillTile key={s.name} skill={s} index={i} />)}
                </ul>
                {g.text.length > 0 && (
                  <ul className="flex flex-wrap gap-2" aria-label={`More ${g.title}`}>
                    {g.text.map((t) => <Chip key={t}>{t}</Chip>)}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
