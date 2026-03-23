import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import logoImg from '../assets/Favicon/logo1.png'

const LANGS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'nl', label: 'Nederlands', flag: '🇧🇪' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [active,     setActive]     = useState('')
  const [langOpen,   setLangOpen]   = useState(false)
  const langRef = useRef(null)

  const { dark, toggle } = useTheme()
  const { lang, switchLang, t } = useLanguage()

  const navLinks = [
    { label: t('nav.services'),     href: '#services' },
    { label: t('nav.howItWorks'),   href: '#process' },
    { label: t('nav.about'),        href: '#about' },
    { label: t('nav.testimonials'), href: '#testimonials' },
    { label: t('nav.contact'),      href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const anchors = ['#services', '#process', '#about', '#testimonials', '#contact']
      for (let i = anchors.length - 1; i >= 0; i--) {
        const el = document.querySelector(anchors[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(anchors[i])
          return
        }
      }
      setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const currentLang = LANGS.find(l => l.code === lang)
  const scrolledBg  = 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md dark:shadow-black/30'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? `${scrolledBg} py-3` : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-sm flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <img src={logoImg} alt="True Vision" className="w-full h-full object-contain" />
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-primary dark:text-white' : 'text-white'}`}>
            True Vision
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors duration-300 group
                ${scrolled
                  ? active === link.href ? 'text-primary dark:text-accent' : 'text-dark-text dark:text-gray-300 hover:text-primary dark:hover:text-accent'
                  : active === link.href ? 'text-accent' : 'text-white/80 hover:text-white'}`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${active === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden md:flex items-center gap-2">

          {/* Language switcher */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen(o => !o)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105
                ${scrolled
                  ? 'bg-bg-light dark:bg-gray-800 text-dark-text dark:text-gray-300 hover:bg-bg-medium dark:hover:bg-gray-700'
                  : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              <span>{currentLang.flag}</span>
              <span className="uppercase text-xs font-bold tracking-wide">{lang}</span>
              <i className={`fas fa-chevron-down text-xs transition-transform duration-300 ${langOpen ? 'rotate-180' : ''}`}></i>
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-gray-800 border border-light-border dark:border-gray-700 rounded-xl shadow-xl overflow-hidden animate-scale-in z-50">
                {LANGS.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { switchLang(l.code); setLangOpen(false) }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150
                      ${lang === l.code
                        ? 'bg-primary/5 dark:bg-primary/20 text-primary dark:text-accent font-semibold'
                        : 'text-dark-text dark:text-gray-300 hover:bg-bg-light dark:hover:bg-gray-700'}`}
                  >
                    <span className="text-base">{l.flag}</span>
                    <span>{l.label}</span>
                    {lang === l.code && <i className="fas fa-check text-xs ml-auto text-accent"></i>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark mode toggle */}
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
            {t('nav.getStarted')}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          {/* Mobile language quick-cycle */}
          <button
            onClick={() => {
              const idx = LANGS.findIndex(l => l.code === lang)
              switchLang(LANGS[(idx + 1) % LANGS.length].code)
            }}
            className={`px-2 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${scrolled ? 'text-dark-text dark:text-gray-300' : 'text-white'}`}
          >
            {currentLang.flag} {lang.toUpperCase()}
          </button>
          <button
            onClick={toggle}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${scrolled ? 'text-dark-text dark:text-gray-300' : 'text-white'}`}
          >
            <i className={`fas ${dark ? 'fa-sun' : 'fa-moon'} text-sm`}></i>
          </button>
          <button
            className={`p-2 transition-colors ${scrolled ? 'text-primary dark:text-white' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="relative w-6 h-5">
              <span className={`absolute left-0 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'top-2 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-2 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'opacity-0 translate-x-2' : 'opacity-100'}`} />
              <span className={`absolute left-0 w-full h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'top-2 -rotate-45' : 'top-4'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${menuOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-light-border dark:border-gray-700 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-dark-text dark:text-gray-200 font-medium py-3 px-3 rounded-lg hover:bg-bg-light dark:hover:bg-gray-800 hover:text-primary dark:hover:text-accent transition-all duration-200 ${menuOpen ? 'animate-fade-left' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.label}
            </a>
          ))}

          {/* Mobile lang selector */}
          <div className="flex gap-2 mt-2 px-3">
            {LANGS.map(l => (
              <button
                key={l.code}
                onClick={() => switchLang(l.code)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wide border transition-all duration-200
                  ${lang === l.code
                    ? 'bg-primary text-white border-primary'
                    : 'border-light-border dark:border-gray-700 text-gray-text dark:text-gray-400 hover:border-accent hover:text-primary dark:hover:text-accent'}`}
              >
                {l.flag} {l.code.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-shimmer bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg text-center mt-2"
          >
            {t('nav.getStarted')}
          </a>
        </div>
      </div>
    </header>
  )
}
