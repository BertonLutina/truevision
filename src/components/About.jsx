import { useInView, useCounter } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

function StatCard({ icon, value, suffix, labelKey, dark, textKey, inView, delay }) {
  const { t } = useLanguage()
  const count = useCounter(value ?? 0, 1600, inView && value !== null)
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-500 hover:scale-105 hover:-translate-y-1
        ${dark ? 'bg-accent' : 'bg-white/10 border border-white/10'}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <i className={`fas ${icon} text-3xl mb-4 block ${dark ? 'text-primary' : 'text-accent'}`}></i>
      <div className={`font-bold text-2xl mb-1 ${dark ? 'text-primary' : 'text-white'}`}>
        {value !== null ? `${count}${suffix}` : t(textKey)}
      </div>
      <div className={`text-sm ${dark ? 'text-primary/70' : 'text-white/60'}`}>{t(labelKey)}</div>
    </div>
  )
}

const STATS = [
  { icon: 'fa-award',          value: 10,   suffix: '+', labelKey: 'about.stat1Label', dark: false, textKey: null },
  { icon: 'fa-users',          value: 500,  suffix: '+', labelKey: 'about.stat2Label', dark: true,  textKey: null },
  { icon: 'fa-map-marker-alt', value: null, suffix: '',  labelKey: 'about.stat3Label', dark: false, textKey: 'about.stat3Text' },
  { icon: 'fa-language',       value: null, suffix: '',  labelKey: 'about.stat4Label', dark: false, textKey: null },
]

export default function About() {
  const { t } = useLanguage()
  const [leftRef,  leftIn]  = useInView()
  const [rightRef, rightIn] = useInView()

  const CERTS = ['about.cert1', 'about.cert2', 'about.cert3', 'about.cert4']

  return (
    <section id="about" className="py-24 bg-primary overflow-hidden relative transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #C6B091 1px, transparent 0)', backgroundSize: '48px 48px' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div ref={leftRef} className="relative">
            <div className={`grid grid-cols-2 gap-4 ${leftIn ? '' : 'opacity-0'}`}>
              {STATS.map((s, i) => (
                <div
                  key={s.labelKey}
                  className={`${leftIn ? 'animate-scale-in' : 'opacity-0'} ${i === 1 ? 'mt-8' : ''} ${i === 3 ? 'mt-4' : ''}`}
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <StatCard {...s} inView={leftIn} delay={i * 0.12} />
                </div>
              ))}
            </div>
            <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-orb2" />
          </div>

          <div ref={rightRef}>
            <div className={`${rightIn ? 'animate-fade-right' : 'opacity-0'} inline-flex items-center gap-2 bg-white/10 border border-white/20 text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
              <i className="fas fa-info-circle"></i>
              {t('about.badge')}
            </div>
            <h2 className={`${rightIn ? 'animate-fade-right delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-white mb-6`}>
              {t('about.title1')}<br />
              <span className="text-accent">{t('about.title2')}</span>
            </h2>
            <p className={`${rightIn ? 'animate-fade-right delay-200' : 'opacity-0'} text-white/70 text-lg leading-relaxed mb-6`}>
              {t('about.p1')}
            </p>
            <p className={`${rightIn ? 'animate-fade-right delay-300' : 'opacity-0'} text-white/60 leading-relaxed mb-8`}>
              {t('about.p2')}
            </p>
            <div className="space-y-3">
              {CERTS.map((key, i) => (
                <div
                  key={key}
                  className={`flex items-center gap-3 text-white/80 text-sm ${rightIn ? 'animate-fade-right' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.4 + i * 0.08}s` }}
                >
                  <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:bg-accent hover:scale-110">
                    <i className="fas fa-check text-accent text-xs"></i>
                  </div>
                  {t(key)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
