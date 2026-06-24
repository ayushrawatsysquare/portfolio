import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { MapPin, Calendar } from 'lucide-react'
import { experience, education } from '../data/resume'

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-heading', {
        scrollTrigger: { trigger: '.exp-heading', start: 'top 88%' },
        y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
      })
      gsap.from('.timeline-row', {
        scrollTrigger: { trigger: '.timeline-body', start: 'top 82%' },
        y: 24, opacity: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out',
      })
      gsap.from('.edu-heading', {
        scrollTrigger: { trigger: '.edu-heading', start: 'top 88%' },
        y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
      })
      gsap.from('.edu-row', {
        scrollTrigger: { trigger: '.edu-row', start: 'top 88%' },
        y: 24, opacity: 0, duration: 0.6, ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">

        {/* ── Work Experience ── */}
        <div className="exp-heading mb-8">
          <p className="text-purple-400 text-xs font-mono tracking-[0.2em] uppercase mb-1.5">
            01. experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Where I've Worked</h2>
        </div>

        <div className="timeline-body">
          {experience.map((job) => (
            <div key={job.company}>
              {/* Company row */}
              <div className="timeline-row flex gap-5">
                <div className="flex flex-col items-center w-8 flex-shrink-0 pt-1">
                  <div className="relative z-10 w-3 h-3 rounded-full bg-purple-500 ring-4 ring-purple-500/20 flex-shrink-0" />
                  <div className="flex-1 w-px bg-zinc-800/70 mt-1 min-h-[16px]" />
                </div>
                <div className="pb-5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-0.5">
                    <h3 className="text-lg font-bold text-white">{job.company}</h3>
                    <span className="text-zinc-600 text-xs flex items-center gap-1 flex-shrink-0">
                      <Calendar className="w-3 h-3" />
                      {job.period}
                    </span>
                  </div>
                  <p className="text-sm">
                    <span className="text-purple-400">{job.role}</span>
                    <span className="text-zinc-700 mx-1.5">·</span>
                    <span className="text-zinc-500 inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {job.location}
                    </span>
                  </p>
                </div>
              </div>

              {/* Project rows */}
              {job.projects.map((project, i) => {
                const isLast = i === job.projects.length - 1
                return (
                  <div key={project.name} className="timeline-row flex gap-5">
                    <div className="flex flex-col items-center w-8 flex-shrink-0 pt-[15px]">
                      <div className="relative z-10 w-1.5 h-1.5 rounded-full bg-zinc-600 flex-shrink-0" />
                      {!isLast && <div className="flex-1 w-px bg-zinc-800/70 mt-1" />}
                    </div>
                    <div className={`flex-1 min-w-0 ${isLast ? 'pb-0' : 'pb-3'}`}>
                      <div className="group rounded-xl border border-zinc-800/40 bg-zinc-900/20 hover:bg-zinc-900/45 hover:border-purple-500/15 p-4 transition-all duration-300">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <h4 className="text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors duration-200">
                            {project.name}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-full text-[11px] bg-zinc-800/70 text-zinc-500 border border-zinc-700/30"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ul className="space-y-1.5">
                          {project.bullets.map((bullet, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-zinc-400 text-xs leading-relaxed"
                            >
                              <span className="mt-[5px] w-1 h-1 rounded-full bg-purple-500/50 flex-shrink-0" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* ── Education ── */}
        <div className="edu-heading mt-14 mb-8">
          <p className="text-purple-400 text-xs font-mono tracking-[0.2em] uppercase mb-1.5">
            02. education
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Academic Background</h2>
        </div>

        {education.map((edu) => (
          <div key={edu.institution} className="edu-row flex gap-5">
            <div className="flex flex-col items-center w-8 flex-shrink-0 pt-1">
              <div className="relative z-10 w-3 h-3 rounded-full bg-indigo-400/70 ring-4 ring-indigo-400/15 flex-shrink-0" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-0.5">
                <h3 className="text-lg font-bold text-white">{edu.institution}</h3>
                <span className="text-zinc-600 text-xs flex items-center gap-1 flex-shrink-0">
                  <Calendar className="w-3 h-3" />
                  {edu.period}
                </span>
              </div>
              <p className="text-sm">
                <span className="text-indigo-400">{edu.degree}</span>
                <span className="text-zinc-700 mx-1.5">·</span>
                <span className="text-zinc-300 font-semibold">{edu.gpa}</span>
                <span className="text-zinc-700 mx-1.5">·</span>
                <span className="text-zinc-500 inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {edu.location}
                </span>
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  )
}
