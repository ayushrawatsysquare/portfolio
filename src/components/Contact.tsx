import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Mail, ArrowUpRight } from 'lucide-react'
import { contact } from '../data/resume'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const socials = [
  {
    Icon: GithubIcon,
    label: 'GitHub',
    sub: '@ayushsrawat',
    href: contact.github,
    hover: 'hover:border-zinc-600/70 hover:bg-zinc-800/50',
    iconHover: 'group-hover:text-white',
  },
  {
    Icon: LinkedinIcon,
    label: 'LinkedIn',
    sub: 'in/theayushr',
    href: contact.linkedin,
    hover: 'hover:border-sky-500/40 hover:bg-sky-500/[0.07]',
    iconHover: 'group-hover:text-sky-400',
  },
  {
    Icon: Mail,
    label: 'Email',
    sub: 'ayushrawat3338@gmail.com',
    href: `mailto:${contact.email}`,
    hover: 'hover:border-purple-500/40 hover:bg-purple-500/[0.07]',
    iconHover: 'group-hover:text-purple-400',
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-heading', {
        scrollTrigger: { trigger: '.contact-heading', start: 'top 85%' },
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })

      gsap.from('.social-card', {
        scrollTrigger: { trigger: '.social-cards', start: 'top 85%' },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      })

      gsap.from('.footer-text', {
        scrollTrigger: { trigger: '.footer-text', start: 'top 95%' },
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="py-20 px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="contact-heading mb-14">
          <p className="text-purple-400 text-xs font-mono tracking-[0.2em] uppercase mb-4">
            04. contact
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-5 leading-none">
            Let's{' '}
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Connect
            </span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-md mx-auto leading-relaxed">
            Open to new opportunities, interesting collaborations, and great conversations.
          </p>
        </div>

        <div className="social-cards grid md:grid-cols-3 gap-4 mb-16">
          {socials.map(({ Icon, label, sub, href, hover, iconHover }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className={`social-card group flex items-center gap-4 p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/20 ${hover} transition-all duration-300 text-left`}
            >
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-700/80 transition-colors duration-300">
                <Icon className={`w-5 h-5 text-zinc-500 ${iconHover} transition-colors duration-300`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-zinc-200 group-hover:text-white transition-colors duration-300 text-sm">
                  {label}
                </p>
                <p className="text-zinc-600 text-xs truncate mt-0.5">{sub}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 flex-shrink-0" />
            </a>
          ))}
        </div>

        <div className="footer-text pt-8 border-t border-zinc-800/50">
          <p className="text-zinc-700 text-sm">
            © 2025 Ayush Rawat · Crafted with React, Tailwind & GSAP
          </p>
        </div>
      </div>
    </section>
  )
}
