import { MotionConfig } from 'motion/react'
import { Footer } from '@/components/Footer'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

export default function App() {
  return (
    // reducedMotion="user" disables transform/layout animations when the OS asks for less motion.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-[-4rem] z-[1000] rounded-lg bg-brand px-4 py-2.5 font-semibold text-white transition-[top] focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
