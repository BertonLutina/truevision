import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

const STEPS = [
  { number: '01', icon: 'fa-comments',       titleKey: 'process.step1.title', descKey: 'process.step1.desc' },
  { number: '02', icon: 'fa-clipboard-list', titleKey: 'process.step2.title', descKey: 'process.step2.desc' },
  { number: '03', icon: 'fa-rocket',         titleKey: 'process.step3.title', descKey: 'process.step3.desc' },
  { number: '04', icon: 'fa-sync-alt',       titleKey: 'process.step4.title', descKey: 'process.step4.desc' },
]

export default function Process() {
  const { t } = useLanguage()
  const [leftRef,  leftIn]  = useInView()
  const [rightRef, rightIn] = useInView({ threshold: 0.05 })

  return (
    <section id="process" className="py-24 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div ref={leftRef}>
            <div className={`${leftIn ? 'animate-fade-left' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
              <i className="fas fa-route text-accent"></i>
              {t('process.badge')}
            </div>
            <h2 className={`${leftIn ? 'animate-fade-left delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-6`}>
              {t('process.title1')}<br />
              <span className="text-primary dark:text-accent">{t('process.title2')}</span>
            </h2>
            <p className={`${leftIn ? 'animate-fade-left delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg leading-relaxed mb-8`}>
              {t('process.subtitle')}
            </p>
            <a
              href="#contact"
              className={`${leftIn ? 'animate-fade-left delay-300' : 'opacity-0'} group inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-primary-dark transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]`}
            >
              {t('process.cta')}
              <i className="fas fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
            </a>
          </div>

          <div ref={rightRef} className="space-y-0">
            {STEPS.map((step, i) => (
              <div
                key={step.number}
                className={`relative flex gap-6 ${rightIn ? 'animate-fade-right' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="flex flex-col items-center">
                  <div className="relative w-14 h-14 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 z-10 transition-transform duration-300 hover:scale-110 hover:rotate-3">
                    <i className={`fas ${step.icon} text-accent`}></i>
                    {i === 0 && <span className="absolute inset-0 rounded-xl border-2 border-accent/30 animate-ping-slow" />}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`w-px flex-1 my-2 ${rightIn ? 'bg-accent/30 line-animate' : 'bg-transparent'}`} style={{ animationDelay: `${i * 0.12 + 0.4}s` }} />
                  )}
                </div>
                <div className={`pb-10 ${i === STEPS.length - 1 ? 'pb-0' : ''}`}>
                  <div className="text-accent text-xs font-bold tracking-widest uppercase mb-1">{step.number}</div>
                  <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-2">{t(step.titleKey)}</h3>
                  <p className="text-gray-text dark:text-gray-400 text-sm leading-relaxed">{t(step.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
