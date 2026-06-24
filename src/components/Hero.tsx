import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-badge', { y: 30, opacity: 0 })
      gsap.set('.hero-greeting', { y: 25, opacity: 0 })
      gsap.set('.hero-name-char', { y: 90, opacity: 0, rotateX: -90 })
      gsap.set('.hero-role', { y: 25, opacity: 0 })
      gsap.set('.hero-bio', { y: 20, opacity: 0 })
      gsap.set('.hero-cta', { y: 20, opacity: 0 })
      gsap.set('.hero-scroll', { opacity: 0 })

      const tl = gsap.timeline({ delay: 0.25 })

      tl.to('.hero-badge', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
        .to('.hero-greeting', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .to(
          '.hero-name-char',
          { y: 0, opacity: 1, rotateX: 0, duration: 0.75, stagger: 0.035, ease: 'power4.out' },
          '-=0.35',
        )
        .to('.hero-role', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.35')
        .to('.hero-bio', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.35')
        .to('.hero-cta', { y: 0, opacity: 1, duration: 0.55, stagger: 0.12, ease: 'power3.out' }, '-=0.4')
        .to('.hero-scroll', { opacity: 1, duration: 0.5 }, '-=0.1')

      gsap.to('.orb-1', { x: 50, y: -35, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.orb-2', { x: -40, y: 50, duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const name = 'Ayush Rawat'

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950"
      style={{ perspective: '1200px' }}
    >
      <div className="orb-1 absolute -top-20 -left-40 w-[700px] h-[700px] rounded-full bg-purple-700/[0.12] blur-[140px] pointer-events-none" />
      <div className="orb-2 absolute -bottom-20 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-700/[0.10] blur-[130px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-400 text-sm font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Open to new opportunities
        </div>

        <p className="hero-greeting text-zinc-600 text-xs tracking-[0.4em] uppercase mb-4 font-medium">
          Hi, I'm
        </p>

        <h1 className="mb-6 leading-none" style={{ transformStyle: 'preserve-3d' }}>
          {name.split('').map((char, i) => (
            <span
              key={i}
              className="hero-name-char inline-block text-[clamp(56px,10vw,108px)] font-black tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #ede9fe 40%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                transformStyle: 'preserve-3d',
              }}
            >
              {char === ' ' ? ' ' : char}
            </span>
          ))}
        </h1>

        <div className="hero-role flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-purple-500/50" />
          <span className="text-purple-400 text-lg md:text-xl font-medium tracking-wide">
            Software Engineer
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-purple-500/50" />
        </div>

        <p className="hero-bio max-w-xl mx-auto text-zinc-400 text-base md:text-lg leading-relaxed mb-10">
          Building high-performance backend systems, search infrastructure, and intelligent data
          pipelines. Currently at{' '}
          <span className="text-zinc-200 font-medium">Sysquare Technologies</span>, Jaipur.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="#experience"
            className="hero-cta px-8 py-3.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_45px_rgba(168,85,247,0.5)] active:scale-95"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="hero-cta px-8 py-3.5 rounded-full border border-zinc-700 hover:border-purple-500/50 text-zinc-300 hover:text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-purple-500/[0.07] active:scale-95"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-zinc-700 text-[10px] tracking-[0.35em] uppercase font-medium">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-zinc-700 to-transparent" />
      </div>
    </section>
  )
}
