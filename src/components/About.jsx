import { useInView, useCounter } from '../hooks/useInView'

const stats = [
  { icon: 'fa-award',          value: 10,   suffix: '+', label: 'Years of Experience', dark: false },
  { icon: 'fa-users',          value: 500,  suffix: '+', label: 'Happy Clients',       dark: true  },
  { icon: 'fa-map-marker-alt', value: null, suffix: '',  label: 'Serving all of Belgium', dark: false, text: 'Brussels & Beyond' },
  { icon: 'fa-language',       value: null, suffix: '',  label: 'Multilingual Service', dark: false, text: 'NL / FR / EN' },
]

function StatCard({ icon, value, suffix, label, dark, text, inView, delay }) {
  const count = useCounter(value ?? 0, 1600, inView && value !== null)
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-500 hover:scale-105 hover:-translate-y-1
        ${dark ? 'bg-accent' : 'bg-white/10 border border-white/10'}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <i className={`fas ${icon} text-3xl mb-4 block ${dark ? 'text-primary' : 'text-accent'}`}></i>
      <div className={`font-bold text-2xl mb-1 ${dark ? 'text-primary' : 'text-white'}`}>
        {value !== null ? `${count}${suffix}` : text}
      </div>
      <div className={`text-sm ${dark ? 'text-primary/70' : 'text-white/60'}`}>{label}</div>
    </div>
  )
}

export default function About() {
  const [leftRef, leftIn]   = useInView()
  const [rightRef, rightIn] = useInView()

  return (
    <section id="about" className="py-24 bg-primary overflow-hidden relative transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #C6B091 1px, transparent 0)', backgroundSize: '48px 48px' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div ref={leftRef} className="relative">
            <div className={`grid grid-cols-2 gap-4 ${leftIn ? '' : 'opacity-0'}`}>
              {stats.map((s, i) => (
                <div
                  key={s.label}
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
              About True Vision
            </div>
            <h2 className={`${rightIn ? 'animate-fade-right delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-white mb-6`}>
              Your Trusted Financial<br />
              <span className="text-accent">Partner in Belgium</span>
            </h2>
            <p className={`${rightIn ? 'animate-fade-right delay-200' : 'opacity-0'} text-white/70 text-lg leading-relaxed mb-6`}>
              True Vision was founded with one mission: to remove the financial complexity that holds Belgian entrepreneurs back. We believe every freelancer deserves the same quality of financial guidance as a large corporation.
            </p>
            <p className={`${rightIn ? 'animate-fade-right delay-300' : 'opacity-0'} text-white/60 leading-relaxed mb-8`}>
              Our team of certified Belgian accountants and tax advisors specializes exclusively in sole proprietors and small businesses. We speak your language — literally and figuratively — offering services in Dutch, French, and English.
            </p>
            <div className="space-y-3">
              {[
                'Certified by the Institute of Accountants (IAB/IEC)',
                'Authorized tax representative for Belgian authorities',
                'Fully GDPR-compliant client data handling',
                'No long-term contracts — cancel anytime',
              ].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-3 text-white/80 text-sm ${rightIn ? 'animate-fade-right' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.4 + i * 0.08}s` }}
                >
                  <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:bg-accent hover:scale-110">
                    <i className="fas fa-check text-accent text-xs"></i>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
