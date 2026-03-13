import { useInView } from '../hooks/useInView'

const services = [
  { icon: 'fa-building',     title: 'Eenmanszaak Setup',        description: 'Complete registration of your sole proprietorship with the Crossroads Bank for Enterprises (KBO). We support you with all paperwork so you can start trading within days.', features: ['KBO Registration', 'Business Number (BTW)', 'Social Insurance Enrollment', ] },
  { icon: 'fa-file-invoice', title: 'VAT Registration & Filing', description: 'Monthly, quarterly, or annual VAT returns filed accurately and on time. Stay fully compliant with Belgian tax law without the stress.',                          features: ['VAT Number Application', 'Periodic VAT Returns', 'Intracom Declarations', 'VAT Reclaim Support'] },
  { icon: 'fa-chart-pie',    title: 'Cashflow Management',       description: 'Real-time visibility into your income, expenses, and profitability. We give you the dashboards and insights to make confident business decisions.',               features: ['Monthly Reporting', 'Expense Tracking', 'Invoice Reconciliation', 'Profit & Loss Statements'] },
  { icon: 'fa-calculator',   title: 'Tax Optimization',          description: 'Legally minimize your tax burden through smart structuring, deduction planning, and timely advance payments tailored to Belgian freelancers.',                    features: ['Advance Tax Payments', 'Deduction Planning', 'Personal Income Tax', 'Social Contributions'] },
  { icon: 'fa-handshake',    title: 'Business Advisory',         description: 'Beyond numbers — we act as your trusted financial partner, helping you price your services, plan growth, and navigate regulatory changes.',                         features: ['Pricing Strategy', 'Growth Planning', 'Contract Review', 'Regulatory Updates'] },
  { icon: 'fa-headset',      title: 'Year-Round Support',        description: 'Dedicated accountant available by phone, email, or video call. No ticket system, no waiting — real answers from real people who know your business.',              features: ['Dedicated Accountant', 'Quick Response Time', 'Belgian & EU Law', 'Multi-language Support'] },
]

export default function Services() {
  const [headRef, headIn] = useInView()
  const [gridRef, gridIn] = useInView({ threshold: 0.05 })

  return (
    <section id="services" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-briefcase text-accent"></i>
            Our Services
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            Everything You Need to Run<br />
            <span className="text-primary dark:text-accent">Your Business Smoothly</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-2xl mx-auto`}>
            From day one setup to ongoing financial management — we cover every aspect of your business finances in Belgium.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`glow-ring bg-white dark:bg-gray-800 rounded-2xl p-8 border border-light-border dark:border-gray-700 transition-all duration-500 group cursor-default
                ${gridIn ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-14 h-14 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <i className={`fas ${service.icon} text-primary dark:text-accent text-xl group-hover:text-accent transition-colors`}></i>
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-accent transition-colors duration-300">{service.title}</h3>
              <p className="text-gray-text dark:text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-dark-text dark:text-gray-300">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></span>
                    {f}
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
