import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

const PLANS = [
  { base: 'pricing.p1', price: '89',  highlighted: false, features: ['f1','f2','f3','f4','f5'] },
  { base: 'pricing.p2', price: '189', highlighted: true,  features: ['f1','f2','f3','f4','f5','f6'] },
  { base: 'pricing.p3', price: '349', highlighted: false, features: ['f1','f2','f3','f4','f5','f6'] },
]

export default function Pricing() {
  const { t } = useLanguage()
  const [headRef,  headIn]  = useInView()
  const [cardsRef, cardsIn] = useInView({ threshold: 0.1 })

  return (
    <section id="pricing" className="py-24 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-tag text-accent"></i>
            {t('pricing.badge')}
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            {t('pricing.title1')}<br />
            <span className="text-primary dark:text-accent">{t('pricing.title2')}</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-xl mx-auto`}>
            {t('pricing.subtitle')}
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <div
              key={plan.base}
              className={`rounded-2xl p-8 border flex flex-col transition-all duration-500
                ${plan.highlighted
                  ? 'bg-primary border-primary shadow-2xl scale-105 hover:scale-[1.07]'
                  : 'bg-white dark:bg-gray-800 border-light-border dark:border-gray-700 hover:border-accent2 hover:shadow-xl dark:hover:shadow-black/30 hover:-translate-y-1'}
                ${cardsIn ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {plan.highlighted && (
                <div className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full self-start mb-4 animate-pulse">
                  {t('pricing.mostPopular')}
                </div>
              )}
              <div className={`text-sm font-semibold mb-2 ${plan.highlighted ? 'text-accent' : 'text-gray-text dark:text-gray-400'}`}>
                {t(`${plan.base}.name`)}
              </div>
             {/*  <div className="flex items-end gap-1 mb-2">
                <span className={`text-4xl font-bold font-heading ${plan.highlighted ? 'text-white' : 'text-dark-text dark:text-white'}`}>€{plan.price}</span>
                <span className={`text-sm mb-1 ${plan.highlighted ? 'text-white/60' : 'text-gray-text dark:text-gray-500'}`}>{t('pricing.perMonth')}</span>
              </div> */}
              <p className={`text-sm mb-6 leading-relaxed ${plan.highlighted ? 'text-white/60' : 'text-gray-text dark:text-gray-400'}`}>
                {t(`${plan.base}.desc`)}
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className={`flex items-start gap-3 text-sm ${plan.highlighted ? 'text-white/80' : 'text-dark-text dark:text-gray-300'}`}>
                    <i className={`fas fa-check text-xs mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-accent' : 'text-primary dark:text-accent'}`}></i>
                    {t(`${plan.base}.${f}`)}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn-shimmer text-center font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-sm hover:scale-[1.03] active:scale-[0.98]
                  ${plan.highlighted ? 'bg-accent text-primary hover:bg-accent2' : 'bg-primary text-white hover:bg-primary-dark'}`}
              >
                {t(`${plan.base}.cta`)}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-text dark:text-gray-400 text-sm mt-8">
          {t('pricing.custom')}{' '}
          <a href="#contact" className="text-primary dark:text-accent font-semibold hover:underline">{t('pricing.customCta')}</a>
        </p>
      </div>
    </section>
  )
}
