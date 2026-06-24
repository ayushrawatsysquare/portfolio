import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.1,
    })

    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 backdrop-blur-xl bg-zinc-950/80 border-b border-white/[0.06]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          className="text-white font-bold text-lg tracking-tight hover:text-purple-400 transition-colors duration-300"
        >
          <span className="text-purple-400">A</span>yush
          <span className="text-zinc-500 font-normal"> Rawat</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-zinc-400 hover:text-white text-sm font-medium transition-colors duration-300 relative group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-purple-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="mailto:ayushrawat3338@gmail.com"
            className="px-4 py-2 rounded-full border border-purple-500/40 text-purple-400 text-sm font-medium hover:bg-purple-500/10 hover:border-purple-400/70 transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  )
}
