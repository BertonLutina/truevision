import { useInView } from '../hooks/useInView'

const testimonials = [
  { name: 'Sarah Devos',         role: 'Freelance Graphic Designer, Ghent',  avatar: 'SD', rating: 5, text: 'True Vision made starting my eenmanszaak completely stress-free. They handled everything — KBO registration, VAT setup, the works. I was up and running in 3 days and finally feel confident about my finances.' },
  { name: 'Tom Martens',         role: 'IT Consultant, Brussels',             avatar: 'TM', rating: 5, text: 'As a contractor switching from employment, I had no idea about Belgian tax. True Vision explained everything clearly and saved me thousands in the first year through proper advance tax planning.' },
  { name: 'Amira Bouafia',       role: 'Marketing Freelancer, Antwerp',       avatar: 'AB', rating: 5, text: 'The cashflow dashboard they set up for me is incredible. I always know exactly where my money is and when my VAT is due. Worth every cent for the peace of mind alone.' },
  { name: 'Pieter Van den Berg', role: 'Architecture Firm Owner, Leuven',     avatar: 'PV', rating: 5, text: "I've had three accountants before True Vision. None of them were this proactive. They alerted me to a regulatory change that would have cost me €8,000 if I'd missed it." },
  { name: 'Julie Hermans',       role: 'Life Coach & Trainer, Liège',         avatar: 'JH', rating: 5, text: 'Running my business in French and English, I was worried about finding an accountant who could handle both. True Vision is fully bilingual and absolutely on top of everything. 10/10.' },
  { name: 'Nico Claes',          role: 'Photographer, Bruges',                avatar: 'NC', rating: 5, text: 'Their pricing is transparent and fair. No surprise invoices, no hidden fees. Just honest, expert service. I tell every freelancer I meet to get in touch with True Vision.' },
]

function Card({ t }) {
  return (
    <div className="glow-ring bg-white dark:bg-gray-800 rounded-2xl p-8 border border-light-border dark:border-gray-700 w-[360px] flex-shrink-0 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <i key={i} className="fas fa-star text-accent text-sm"></i>
        ))}
      </div>
      <p className="text-dark-text dark:text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
      <div className="flex items-center gap-3 pt-4 border-t border-light-border dark:border-gray-700">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-accent text-xs font-bold">{t.avatar}</span>
        </div>
        <div>
          <div className="text-sm font-bold text-dark-text dark:text-white">{t.name}</div>
          <div className="text-xs text-gray-text dark:text-gray-400">{t.role}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [headRef, headIn]   = useInView()
  const [badgeRef, badgeIn] = useInView()

  const doubled = [...testimonials, ...testimonials]

  return (
    <section id="testimonials" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-16">
          <div className={`${headIn ? 'animate-fade-up' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
            <i className="fas fa-star text-accent"></i>
            Client Testimonials
          </div>
          <h2 className={`${headIn ? 'animate-fade-up delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-4`}>
            Trusted by Entrepreneurs<br />
            <span className="text-primary dark:text-accent">Across Belgium</span>
          </h2>
          <p className={`${headIn ? 'animate-fade-up delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg max-w-xl mx-auto`}>
            Real stories from real business owners who chose True Vision to manage their financial journey.
          </p>
        </div>
      </div>

      {/* marquee — full bleed */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-light dark:from-gray-900 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-light dark:from-gray-900 to-transparent z-10" />
        <div className="flex gap-6 animate-marquee marquee-track py-4 px-6">
          {doubled.map((t, i) => <Card key={i} t={t} />)}
        </div>
      </div>

      <div ref={badgeRef} className="max-w-7xl mx-auto px-6 mt-12 flex flex-wrap justify-center items-center gap-8 py-8 border-y border-light-border dark:border-gray-700">
        {[
          { label: 'Average Rating', value: '5.0', icon: 'fa-star' },
          { label: 'Google Reviews', value: '127', icon: 'fa-google' },
          { label: 'Trustpilot Score', value: '4.9', icon: 'fa-shield-alt' },
          { label: 'Years Active', value: '10+', icon: 'fa-calendar' },
        ].map((badge, i) => (
          <div
            key={badge.label}
            className={`flex items-center gap-3 ${badgeIn ? 'animate-fade-up' : 'opacity-0'}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <i className={`fas ${badge.icon} text-accent text-xl`}></i>
            <div>
              <div className="font-bold text-dark-text dark:text-white text-lg leading-none">{badge.value}</div>
              <div className="text-gray-text dark:text-gray-400 text-xs">{badge.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
