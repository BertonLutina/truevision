import { useInView } from '../hooks/useInView'

const plans = [
  {
    name: 'Starter', price: '89', description: 'Perfect for new freelancers just getting started.', highlighted: false, cta: 'Get Started',
    features: ['Eenmanszaak registration', 'VAT number application', 'Quarterly VAT returns', 'Annual income tax filing', 'Email support'],
  },
  {
    name: 'Growth', price: '189', description: 'For established freelancers who need full financial management.', highlighted: true, cta: 'Most Popular',
    features: ['Everything in Starter', 'Monthly cashflow reports', 'Expense tracking & reconciliation', 'Tax optimization planning', 'Priority phone & video support', 'Dedicated accountant'],
  },
  {
    name: 'Business', price: '349', description: 'Complete package for growing businesses with complex needs.', highlighted: false, cta: 'Get Started',
    features: ['Everything in Growth', 'Weekly financial dashboard', 'Intracom VAT declarations', 'Payroll for 1 employee', 'Business advisory sessions', 'Same-day response SLA'],
  },
]

export default function Pricing() {
  const [headRef, headIn]   = useInView()
  const [cardsRef, cardsIn] = useInView({ threshold: 0.1 })

  return (
    <section id="pricing" className="py-24 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-tag text-accent"></i>
            Transparent Pricing
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            Simple, Honest Pricing<br />
            <span className="text-primary dark:text-accent">No Surprises</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-xl mx-auto`}>
            All plans are billed monthly, excl. VAT. Cancel anytime. Price includes one legal entity.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border flex flex-col transition-all duration-500
                ${plan.highlighted
                  ? 'bg-primary border-primary shadow-2xl scale-105 hover:scale-[1.07]'
                  : 'bg-white dark:bg-gray-800 border-light-border dark:border-gray-700 hover:border-accent2 hover:shadow-xl dark:hover:shadow-black/30 hover:-translate-y-1'}
                ${cardsIn ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {plan.highlighted && (
                <div className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full self-start mb-4 animate-pulse">
                  MOST POPULAR
                </div>
              )}
              <div className={`text-sm font-semibold mb-2 ${plan.highlighted ? 'text-accent' : 'text-gray-text dark:text-gray-400'}`}>{plan.name}</div>
              <div className="flex items-end gap-1 mb-2">
                <span className={`text-4xl font-bold font-heading ${plan.highlighted ? 'text-white' : 'text-dark-text dark:text-white'}`}>€{plan.price}</span>
                <span className={`text-sm mb-1 ${plan.highlighted ? 'text-white/60' : 'text-gray-text dark:text-gray-500'}`}>/month</span>
              </div>
              <p className={`text-sm mb-6 leading-relaxed ${plan.highlighted ? 'text-white/60' : 'text-gray-text dark:text-gray-400'}`}>{plan.description}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className={`flex items-start gap-3 text-sm ${plan.highlighted ? 'text-white/80' : 'text-dark-text dark:text-gray-300'}`}>
                    <i className={`fas fa-check text-xs mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-accent' : 'text-primary dark:text-accent'}`}></i>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`btn-shimmer text-center font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-sm hover:scale-[1.03] active:scale-[0.98]
                  ${plan.highlighted ? 'bg-accent text-primary hover:bg-accent2' : 'bg-primary text-white hover:bg-primary-dark'}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-text dark:text-gray-400 text-sm mt-8">
          Need something custom?{' '}
          <a href="#contact" className="text-primary dark:text-accent font-semibold hover:underline">Contact us for a tailored quote</a>
        </p>
      </div>
    </section>
  )
}
