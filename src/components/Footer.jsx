import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'
import logoImg from '../assets/Favicon/logo1.png'


export default function Footer() {
  const { t } = useLanguage()
  const [ref, inView] = useInView({ threshold: 0.05 })

  const serviceLinks = ['footer.sl1','footer.sl2','footer.sl3','footer.sl4','footer.sl5','footer.sl6']
  const companyLinks = ['footer.cl1','footer.cl2','footer.cl3','footer.cl4','footer.cl5','footer.cl6']
  const legalLinks   = ['footer.privacy','footer.terms','footer.cookies']

  return (
    <footer className="bg-dark-text dark:bg-gray-950 text-white overflow-hidden transition-colors duration-300">
      <div ref={ref} className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div className={`lg:col-span-2 ${inView ? 'animate-fade-left' : 'opacity-0'}`}>
            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
              <div className="w-8 h-8 rounded-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <img src={logoImg} alt="True Vision" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-xl text-white">True Vision</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">{t('footer.desc')}</p>
            <div className="flex items-center gap-3">
              {['fa-linkedin','fa-twitter','fa-facebook','fa-instagram'].map((icon, i) => (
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
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('footer.services')}</h4>
            <ul className="space-y-2">
              {serviceLinks.map(key => (
                <li key={key}>
                  <a href="#services" className="text-white/50 text-sm hover:text-accent hover:translate-x-1 inline-flex transition-all duration-200">{t(key)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${inView ? 'animate-fade-up delay-300' : 'opacity-0'}`}>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('footer.company')}</h4>
            <ul className="space-y-2">
              {companyLinks.map(key => (
                <li key={key}>
                  <a href="#" className="text-white/50 text-sm hover:text-accent hover:translate-x-1 inline-flex transition-all duration-200">{t(key)}</a>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold text-white mt-8 mb-4 text-sm uppercase tracking-wider">{t('footer.contact')}</h4>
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
            {legalLinks.map(key => (
              <a key={key} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">{t(key)}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
