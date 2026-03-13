import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'Services',     href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'About',        href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [active,    setActive]    = useState('')
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = navLinks.map(l => document.querySelector(l.href))
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= 120) {
          setActive(navLinks[i].href)
          return
        }
      }
      setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrolledBg = 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md dark:shadow-black/30'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? `${scrolledBg} py-3` : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <span className="text-accent font-bold text-sm">TV</span>
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-primary dark:text-white' : 'text-white'}`}>
            True Vision
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={`relative text-sm font-medium transition-colors duration-300 group
                ${scrolled
                  ? active === link.href
                    ? 'text-primary dark:text-accent'
                    : 'text-dark-text dark:text-gray-300 hover:text-primary dark:hover:text-accent'
                  : active === link.href
                    ? 'text-accent'
                    : 'text-white/80 hover:text-white'}`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${active === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* dark mode toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110
              ${scrolled
                ? 'bg-bg-light dark:bg-gray-800 text-dark-text dark:text-gray-300 hover:bg-bg-medium dark:hover:bg-gray-700'
                : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            <i className={`fas ${dark ? 'fa-sun' : 'fa-moon'} text-sm transition-transform duration-500 ${dark ? 'rotate-0' : 'rotate-12'}`}></i>
          </button>

          <a
            href="#contact"
            className="btn-shimmer bg-accent text-primary text-sm font-semibold px-6 py-3 rounded-lg hover:bg-accent2 transition-all duration-300 hover:scale-[1.04] active:scale-[0.97]"
          >
            Get Started
          </a>
        </div>

        {/* hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300
              ${scrolled ? 'text-dark-text dark:text-gray-300' : 'text-white'}`}
          >
            <i className={`fas ${dark ? 'fa-sun' : 'fa-moon'} text-sm`}></i>
          </button>
          <button
            className={`p-2 transition-colors ${scrolled ? 'text-primary dark:text-white' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5">
              <span className={`absolute left-0 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'top-2 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-2 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'opacity-0 translate-x-2' : 'opacity-100'}`} />
              <span className={`absolute left-0 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'top-2 -rotate-45' : 'top-4'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-light-border dark:border-gray-700 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-dark-text dark:text-gray-200 font-medium py-3 px-3 rounded-lg hover:bg-bg-light dark:hover:bg-gray-800 hover:text-primary dark:hover:text-accent transition-all duration-200
                ${menuOpen ? 'animate-fade-left' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-shimmer bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg text-center mt-2"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  )
}
