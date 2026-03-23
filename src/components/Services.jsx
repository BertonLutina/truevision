import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

const SERVICE_KEYS = [
  { icon: 'fa-building',     base: 'services.s1', features: ['f1','f2','f3'] },
  { icon: 'fa-file-invoice', base: 'services.s2', features: ['f1','f2','f3','f4'] },
  { icon: 'fa-chart-pie',    base: 'services.s3', features: ['f1','f2','f3','f4'] },
 /* { icon: 'fa-calculator',   base: 'services.s4', features: ['f1','f2','f3','f4'] },
  { icon: 'fa-handshake',    base: 'services.s5', features: ['f1','f2','f3','f4'] },
  { icon: 'fa-headset',      base: 'services.s6', features: ['f1','f2','f3','f4'] },*/
]

export default function Services() {
  const { t } = useLanguage()
  const [headRef, headIn] = useInView()
  const [gridRef, gridIn] = useInView({ threshold: 0.05 })

  return (
    <section id="services" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-briefcase text-accent"></i>
            {t('services.badge')}
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            {t('services.title1')}<br />
            <span className="text-primary dark:text-accent">{t('services.title2')}</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-2xl mx-auto`}>
            {t('services.subtitle')}
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_KEYS.map((svc, i) => (
            <div
              key={svc.base}
              className={`glow-ring bg-white dark:bg-gray-800 rounded-2xl p-8 border border-light-border dark:border-gray-700 transition-all duration-500 group cursor-default
                ${gridIn ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-14 h-14 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <i className={`fas ${svc.icon} text-primary dark:text-accent text-xl group-hover:text-accent transition-colors`}></i>
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors duration-300">
                {t(`${svc.base}.title`)}
              </h3>
              <p className="text-gray-text dark:text-gray-400 text-sm leading-relaxed mb-5">
                {t(`${svc.base}.desc`)}
              </p>
              <ul className="space-y-2">
                {svc.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-dark-text dark:text-gray-300">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></span>
                    {t(`${svc.base}.${f}`)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
