import { useInView } from '../hooks/useInView'

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.05 })

  return (
    <footer className="bg-dark-text dark:bg-gray-950 text-white overflow-hidden transition-colors duration-300">
      <div ref={ref} className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div className={`lg:col-span-2 ${inView ? 'animate-fade-left' : 'opacity-0'}`}>
            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <span className="text-accent font-bold text-sm">TV</span>
              </div>
              <span className="font-bold text-xl text-white">True Vision</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Financial clarity for Belgian entrepreneurs and freelancers. Expert accounting, VAT, and cashflow management so you can focus on growing your business.
            </p>
            <div className="flex items-center gap-3">
              {['fa-linkedin', 'fa-twitter', 'fa-facebook', 'fa-instagram'].map((icon, i) => (
                <a
                  key={icon}
                  href="#"
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary hover:scale-110 transition-all duration-300 text-white/60 text-sm"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <i className={`fab ${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className={`${inView ? 'animate-fade-up delay-200' : 'opacity-0'}`}>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {['Eenmanszaak Setup', 'VAT Registration', 'Cashflow Management', 'Tax Optimization', 'Business Advisory', 'Year-Round Support'].map(item => (
                <li key={item}>
                  <a href="#services" className="text-white/50 text-sm hover:text-accent hover:translate-x-1 inline-flex transition-all duration-200">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${inView ? 'animate-fade-up delay-300' : 'opacity-0'}`}>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'How It Works', 'Pricing', 'Testimonials', 'Blog', 'Contact'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/50 text-sm hover:text-accent hover:translate-x-1 inline-flex transition-all duration-200">{item}</a>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold text-white mt-8 mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 text-sm text-white/50">
              <p className="hover:text-accent transition-colors cursor-pointer">hello@truevision.be</p>
              <p className="hover:text-accent transition-colors cursor-pointer">+32 2 000 00 00</p>
              <p>Rue de la Loi 42<br />1000 Brussels, Belgium</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} True Vision BV. All rights reserved. BTW BE 0XXX.XXX.XXX
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <a key={link} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
