import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { skills } from '../data/resume'

const categoryAccents: Record<string, { label: string; pill: string }> = {
  Languages: {
    label: 'text-sky-400',
    pill: 'hover:border-sky-500/50 hover:bg-sky-500/[0.08] hover:text-sky-300',
  },
  'Frameworks & Libraries': {
    label: 'text-emerald-400',
    pill: 'hover:border-emerald-500/50 hover:bg-emerald-500/[0.08] hover:text-emerald-300',
  },
  'Databases & Stores': {
    label: 'text-amber-400',
    pill: 'hover:border-amber-500/50 hover:bg-amber-500/[0.08] hover:text-amber-300',
  },
  'DevOps & Cloud': {
    label: 'text-rose-400',
    pill: 'hover:border-rose-500/50 hover:bg-rose-500/[0.08] hover:text-rose-300',
  },
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-section-title', {
        scrollTrigger: { trigger: '.skills-section-title', start: 'top 88%' },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.skill-category', {
        scrollTrigger: { trigger: '.skills-grid', start: 'top 82%' },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.13,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="py-20 px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-purple-600/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <div className="skills-section-title mb-16">
          <p className="text-purple-400 text-xs font-mono tracking-[0.2em] uppercase mb-2">
            03. skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Tech Stack</h2>
        </div>

        <div className="skills-grid grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items]) => {
            const accent = categoryAccents[category] ?? {
              label: 'text-purple-400',
              pill: 'hover:border-purple-500/50 hover:bg-purple-500/[0.08] hover:text-purple-300',
            }
            return (
              <div key={category} className="skill-category">
                <h3 className={`text-xs font-bold uppercase tracking-[0.2em] mb-4 ${accent.label}`}>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium border border-zinc-800/80 bg-zinc-900/40 text-zinc-400 cursor-default transition-all duration-300 ${accent.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
