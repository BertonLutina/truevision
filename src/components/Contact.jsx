import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

const EMAIL = 'rachel@truevision.be'

const CONTACT_ITEMS = [
  { icon: 'fa-phone',          labelKey: 'contact.callUs', value: '+32 471 043 138', href: 'tel:+32471043138' },
  { icon: 'fa-envelope',       labelKey: 'contact.email',  value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: 'fa-globe',          labelKey: 'contact.website', value: 'www.truevision.be', href: 'https://www.truevision.be' },
  { icon: 'fa-clock',          labelKey: 'contact.hours',  value: 'Mon – Fri, 9:00 – 17:30' },
  { icon: 'fa-receipt',        labelKey: 'contact.vat',    value: 'BE1008.319.651' },
]

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: '' })
  const [submitted, setSubmitted] = useState(false)
  const [showMailHint, setShowMailHint] = useState(false)
  const [leftRef,  leftIn]  = useInView()
  const [rightRef, rightIn] = useInView()

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowMailHint(true)
  }

  const inputCls = 'w-full px-4 py-3 border border-light-border dark:border-gray-700 rounded-lg text-sm text-dark-text dark:text-gray-200 bg-white dark:bg-gray-900 placeholder-gray-text/60 dark:placeholder-gray-500 focus:outline-none focus:border-primary dark:focus:border-accent focus:ring-2 focus:ring-primary/10 dark:focus:ring-accent/10 transition-all'

  return (
    <section id="contact" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div ref={leftRef}>
            <div className={`${leftIn ? 'animate-fade-left' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
              <i className="fas fa-envelope text-accent"></i>
              {t('contact.badge')}
            </div>
            <h2 className={`${leftIn ? 'animate-fade-left delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-6`}>
              {t('contact.title1')}<br />
              <span className="text-primary dark:text-accent">{t('contact.title2')}</span>
            </h2>
            <p className={`${leftIn ? 'animate-fade-left delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg leading-relaxed mb-8`}>
              {t('contact.subtitle')}
            </p>
            <div className="space-y-4 mb-8">
              {CONTACT_ITEMS.map((item, i) => (
                <div
                  key={item.labelKey}
                  className={`flex items-center gap-4 group ${leftIn ? 'animate-fade-left' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.3 + i * 0.08}s` }}
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <i className={`fas ${item.icon} text-accent`}></i>
                  </div>
                  <div>
                    <div className="text-xs text-gray-text dark:text-gray-500 font-medium">{t(item.labelKey)}</div>
                    {item.href ? (
                      <a href={item.href} className="text-dark-text dark:text-gray-200 font-semibold text-sm hover:text-primary dark:hover:text-accent transition-colors underline underline-offset-2">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-dark-text dark:text-gray-200 font-semibold text-sm">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={rightRef}
            className={`bg-white dark:bg-gray-800 rounded-2xl p-8 border border-light-border dark:border-gray-700 shadow-sm dark:shadow-black/20 transition-all duration-500 ${rightIn ? 'animate-fade-right' : 'opacity-0'}`}
          >
            {submitted ? (
              <div className="text-center py-12 animate-scale-in">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check-circle text-primary dark:text-accent text-3xl animate-bounce"></i>
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark-text dark:text-white mb-2">{t('contact.successTitle')}</h3>
                <p className="text-gray-text dark:text-gray-400">{t('contact.successText')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {showMailHint && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-accent/20 text-sm">
                    <i className="fas fa-envelope text-primary dark:text-accent flex-shrink-0" />
                    <span className="text-dark-text dark:text-gray-200">
                      Please send a mail to{' '}
                      <a href={`mailto:${EMAIL}`} className="text-primary dark:text-accent font-semibold hover:underline">
                        {EMAIL}
                      </a>
                    </span>
                  </div>
                )}
                <div>
                  <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-1">{t('contact.formTitle')}</h3>
                  <p className="text-gray-text dark:text-gray-400 text-sm">{t('contact.formSubtitle')}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">{t('contact.fullName')}</label>
                    <input required type="text" placeholder="Jan Peeters" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">{t('contact.emailField')}</label>
                    <input required type="email" placeholder="jan@email.be" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">{t('contact.phone')}</label>
                  <input type="tel" placeholder="+32 4XX XXX XXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">{t('contact.serviceField')}</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputCls}>
                    <option value="">{t('contact.selectService')}</option>
                    <option>{t('contact.opt1')}</option>
                    <option>{t('contact.opt2')}</option>
                    <option>{t('contact.opt3')}</option>
                    <option>{t('contact.opt4')}</option>
                    <option>{t('contact.opt5')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">{t('contact.message')}</label>
                  <textarea rows={4} placeholder={t('contact.placeholder')} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} />
                </div>
                <button
                  type="submit"
                  className="btn-shimmer group w-full bg-primary text-white font-semibold py-4 rounded-lg hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {t('contact.submit')}
                  <i className="fas fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
                </button>
                <p className="text-gray-text dark:text-gray-500 text-xs text-center">
                  {t('contact.privacyPre')}{' '}
                  <a href="#" className="text-primary dark:text-accent hover:underline">{t('contact.privacyLink')}</a>
                  {t('contact.privacyPost')}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
