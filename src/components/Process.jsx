import { useInView } from '../hooks/useInView'

const steps = [
  { number: '01', icon: 'fa-comments',       title: 'Free Consultation', description: "We start with a 30-minute call to understand your business, goals, and current financial situation. No obligation, just clarity." },
  { number: '02', icon: 'fa-clipboard-list', title: 'Tailored Plan',      description: 'Based on your needs, we craft a personalized service package. You receive a clear proposal with transparent pricing — no hidden fees.' },
  { number: '03', icon: 'fa-rocket',         title: 'Onboarding & Setup', description: "We handle all registrations, set up your accounting tools, and connect your banking data. You're fully operational within the week." },
  { number: '04', icon: 'fa-sync-alt',       title: 'Ongoing Management', description: "Monthly check-ins, real-time dashboards, and proactive alerts keep you ahead of deadlines and surprises. We've got your back year-round." },
]

export default function Process() {
  const [leftRef, leftIn]   = useInView()
  const [rightRef, rightIn] = useInView({ threshold: 0.05 })

  return (
    <section id="process" className="py-24 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div ref={leftRef}>
            <div className={`${leftIn ? 'animate-fade-left' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
              <i className="fas fa-route text-accent"></i>
              How It Works
            </div>
            <h2 className={`${leftIn ? 'animate-fade-left delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-6`}>
              From Idea to Running<br />
              <span className="text-primary dark:text-accent">Business in 4 Steps</span>
            </h2>
            <p className={`${leftIn ? 'animate-fade-left delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg leading-relaxed mb-8`}>
              Our streamlined onboarding process ensures you spend less time on admin and more time building your business.
            </p>
            <a
              href="#contact"
              className={`${leftIn ? 'animate-fade-left delay-300' : 'opacity-0'} group inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-primary-dark transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]`}
            >
              Book Free Consultation
              <i className="fas fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
            </a>
          </div>

          <div ref={rightRef} className="space-y-0">
            {steps.map((step, i) => (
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
                  {i < steps.length - 1 && (
                    <div className={`w-px flex-1 my-2 ${rightIn ? 'bg-accent/30 line-animate' : 'bg-transparent'}`} style={{ animationDelay: `${i * 0.12 + 0.4}s` }} />
                  )}
                </div>
                <div className={`pb-10 ${i === steps.length - 1 ? 'pb-0' : ''}`}>
                  <div className="text-accent text-xs font-bold tracking-widest uppercase mb-1">{step.number}</div>
                  <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-2">{step.title}</h3>
                  <p className="text-gray-text dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
