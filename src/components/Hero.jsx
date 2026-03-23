import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const [barsReady, setBarsReady] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const timer = setTimeout(() => setBarsReady(true), 900)
    return () => clearTimeout(timer)
  }, [])

  const bars = [
    { key: 'hero.barRevenue',  amount: '€ 24,850', pct: 90, color: 'bg-accent' },
    { key: 'hero.barExpenses', amount: '€ 8,420',  pct: 35, color: 'bg-white/30' },
    { key: 'hero.barVat',      amount: '€ 5,218',  pct: 22, color: 'bg-accent/60' },
    { key: 'hero.barProfit',   amount: '€ 16,430', pct: 65, color: 'bg-green-400/80' },
  ]

  return (
    <section className="relative min-h-screen bg-primary overflow-hidden flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="animate-orb1 absolute top-0 right-0 w-[700px] h-[700px] bg-accent rounded-full blur-3xl translate-x-1/3 -translate-y-1/4"></div>
        <div className="animate-orb2 absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/30 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4"></div>
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #C6B091 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="animate-spin-slow absolute -top-40 -right-40 w-[600px] h-[600px] border border-accent/10 rounded-full" />
        <div className="animate-spin-slow absolute -bottom-60 -left-60 w-[800px] h-[800px] border border-accent/5 rounded-full" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="animate-fade-up opacity-0 delay-100 inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent text-sm font-medium px-4 py-2 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              {t('hero.badge')}
            </div>

            <h1 className="animate-fade-up opacity-0 delay-200 font-heading text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t('hero.title1')}<br />
              {t('hero.title2')}{' '}
              <span className="relative inline-block">
                <span className="text-accent">{t('hero.titleAccent')}</span>
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-accent to-transparent" />
              </span>{' '}
              {t('hero.title3')}
            </h1>

            <p className="animate-fade-up opacity-0 delay-300 text-white/70 text-lg leading-relaxed mb-10 max-w-lg">
              {t('hero.subtitle')}
            </p>

            <div className="animate-fade-up opacity-0 delay-400 flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-shimmer bg-accent text-primary font-semibold px-8 py-4 rounded-lg hover:bg-accent2 transition-all duration-300 text-center hover:scale-[1.03] active:scale-[0.98]">
                {t('hero.ctaPrimary')}
              </a>
              <a href="#services" className="group border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-300 text-center flex items-center justify-center gap-2">
                {t('hero.ctaSecondary')}
                <i className="fas fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
              </a>
            </div>

            <div className="animate-fade-up opacity-0 delay-500 flex items-center gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { value: '500+', labelKey: 'hero.stat1Label' },
                { value: '98%',  labelKey: 'hero.stat2Label' },
                { value: '10+',  labelKey: 'hero.stat3Label' },
              ].map((stat, i) => (
                <div key={stat.labelKey} className="animate-fade-up opacity-0" style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                  <div className="text-2xl font-bold text-accent font-heading">{stat.value}</div>
                  <div className="text-white/50 text-sm mt-1">{t(stat.labelKey)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block animate-fade-right opacity-0 delay-300">
            <div className="animate-float-slow relative">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-white/60 text-sm">{t('hero.cashflow')}</span>
                  <span className="text-accent text-sm font-medium bg-accent/10 px-3 py-1 rounded-full">Q4 2024</span>
                </div>
                <div className="space-y-5">
                  {bars.map((bar, i) => (
                    <div key={bar.key}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-white/70">{t(bar.key)}</span>
                        <span className="text-white font-semibold">{bar.amount}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${bar.color} rounded-full`}
                          style={{ width: barsReady ? `${bar.pct}%` : '0%', transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 0.15}s` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-chart-line text-accent"></i>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{t('hero.growth')}</div>
                    <div className="text-white/40 text-xs">{t('hero.growing')}</div>
                  </div>
                </div>
              </div>

              <div className="animate-tilt absolute -bottom-5 -right-5 bg-accent text-primary rounded-xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <i className="fas fa-check-circle text-2xl"></i>
                  <div>
                    <div className="text-xs font-bold">{t('hero.vatFiling')}</div>
                    <div className="text-xs opacity-70">{t('hero.submitted')}</div>
                  </div>
                </div>
              </div>

              <div className="animate-float absolute -top-5 -left-5 bg-white rounded-xl p-4 shadow-2xl" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-star text-primary text-sm"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-dark-text">{t('hero.rating')}</div>
                    <div className="text-xs text-gray-text">{t('hero.ratingLabel')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-fade-in opacity-0 delay-1000 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">{t('hero.scroll')}</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-float" style={{ animationDuration: '2s' }}></div>
      </div>
    </section>
  )
}
