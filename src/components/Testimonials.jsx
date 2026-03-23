import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

const PEOPLE = [
  { name: 'Sarah Devos',         avatar: 'SD', rating: 5, roleKey: 'testimonials.t1.role', textKey: 'testimonials.t1.text' },
  { name: 'Tom Martens',         avatar: 'TM', rating: 5, roleKey: 'testimonials.t2.role', textKey: 'testimonials.t2.text' },
  { name: 'Amira Bouafia',       avatar: 'AB', rating: 5, roleKey: 'testimonials.t3.role', textKey: 'testimonials.t3.text' },
  { name: 'Pieter Van den Berg', avatar: 'PV', rating: 5, roleKey: 'testimonials.t4.role', textKey: 'testimonials.t4.text' },
  { name: 'Julie Hermans',       avatar: 'JH', rating: 5, roleKey: 'testimonials.t5.role', textKey: 'testimonials.t5.text' },
  { name: 'Nico Claes',          avatar: 'NC', rating: 5, roleKey: 'testimonials.t6.role', textKey: 'testimonials.t6.text' },
]

function Card({ person }) {
  const { t } = useLanguage()
  return (
    <div className="glow-ring bg-white dark:bg-gray-800 rounded-2xl p-8 border border-light-border dark:border-gray-700 w-[360px] flex-shrink-0 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: person.rating }).map((_, i) => (
          <i key={i} className="fas fa-star text-accent text-sm"></i>
        ))}
      </div>
      <p className="text-dark-text dark:text-gray-300 text-sm leading-relaxed mb-6">"{t(person.textKey)}"</p>
      <div className="flex items-center gap-3 pt-4 border-t border-light-border dark:border-gray-700">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-accent text-xs font-bold">{person.avatar}</span>
        </div>
        <div>
          <div className="text-sm font-bold text-dark-text dark:text-white">{person.name}</div>
          <div className="text-xs text-gray-text dark:text-gray-400">{t(person.roleKey)}</div>
        </div>
      </div>
    </div>
  )
}

const BADGES = [
  { value: '5.0', icon: 'fa-star',       labelKey: 'testimonials.b1Label' },
  { value: '127', icon: 'fa-google',     labelKey: 'testimonials.b2Label' },
  { value: '4.9', icon: 'fa-shield-alt', labelKey: 'testimonials.b3Label' },
  { value: '10+', icon: 'fa-calendar',   labelKey: 'testimonials.b4Label' },
]

export default function Testimonials() {
  const { t } = useLanguage()
  const [headRef,  headIn]  = useInView()
  const [badgeRef, badgeIn] = useInView()

  const doubled = [...PEOPLE, ...PEOPLE]

  return (
    <section id="testimonials" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-star text-accent"></i>
            {t('testimonials.badge')}
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            {t('testimonials.title1')}<br />
            <span className="text-primary dark:text-accent">{t('testimonials.title2')}</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-xl mx-auto`}>
            {t('testimonials.subtitle')}
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-light dark:from-gray-900 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-light dark:from-gray-900 to-transparent z-10" />
        <div className="flex gap-6 animate-marquee marquee-track py-4 px-6">
          {doubled.map((person, i) => <Card key={i} person={person} />)}
        </div>
      </div>

      <div ref={badgeRef} className="max-w-7xl mx-auto px-6 mt-12 flex flex-wrap justify-center items-center gap-8 py-8 border-y border-light-border dark:border-gray-700">
        {BADGES.map((badge, i) => (
          <div
            key={badge.labelKey}
            className={`flex items-center gap-3 ${badgeIn ? 'animate-fade-up' : 'opacity-0'}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <i className={`fas ${badge.icon} text-accent text-xl`}></i>
            <div>
              <div className="font-bold text-dark-text dark:text-white text-lg leading-none">{badge.value}</div>
              <div className="text-gray-text dark:text-gray-400 text-xs">{t(badge.labelKey)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
