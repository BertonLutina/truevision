import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const contactItems = [
  { icon: 'fa-phone',          label: 'Call Us', value: '+32 2 000 00 00' },
  { icon: 'fa-envelope',       label: 'Email',   value: 'hello@truevision.be' },
  { icon: 'fa-map-marker-alt', label: 'Office',  value: 'Rue de la Loi 42, 1000 Brussels' },
  { icon: 'fa-clock',          label: 'Hours',   value: 'Mon – Fri, 9:00 – 17:30' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: '' })
  const [submitted, setSubmitted] = useState(false)
  const [leftRef, leftIn]   = useInView()
  const [rightRef, rightIn] = useInView()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputCls = 'w-full px-4 py-3 border border-light-border dark:border-gray-700 rounded-lg text-sm text-dark-text dark:text-gray-200 bg-white dark:bg-gray-900 placeholder-gray-text/60 dark:placeholder-gray-500 focus:outline-none focus:border-primary dark:focus:border-accent focus:ring-2 focus:ring-primary/10 dark:focus:ring-accent/10 transition-all'

  return (
    <section id="contact" className="py-24 bg-bg-light dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div ref={leftRef}>
            <div className={`${leftIn ? 'animate-fade-left' : 'opacity-0'} inline-flex items-center gap-2 bg-accent4 dark:bg-accent/10 border border-accent3 dark:border-accent/20 text-primary dark:text-accent text-sm font-semibold px-4 py-2 rounded-full mb-6`}>
              <i className="fas fa-envelope text-accent"></i>
              Get In Touch
            </div>
            <h2 className={`${leftIn ? 'animate-fade-left delay-100' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-dark-text dark:text-white mb-6`}>
              Let's Build Your<br />
              <span className="text-primary dark:text-accent">Financial Foundation</span>
            </h2>
            <p className={`${leftIn ? 'animate-fade-left delay-200' : 'opacity-0'} text-gray-text dark:text-gray-400 text-lg leading-relaxed mb-8`}>
              Book a free 30-minute consultation. We'll review your current situation and show you exactly how True Vision can save you time, money, and stress.
            </p>

            <div className="space-y-4 mb-8">
              {contactItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 group ${leftIn ? 'animate-fade-left' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.3 + i * 0.08}s` }}
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <i className={`fas ${item.icon} text-accent`}></i>
                  </div>
                  <div>
                    <div className="text-xs text-gray-text dark:text-gray-500 font-medium">{item.label}</div>
                    <div className="text-dark-text dark:text-gray-200 font-semibold text-sm">{item.value}</div>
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
                <h3 className="font-heading text-2xl font-bold text-dark-text dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-text dark:text-gray-400">We'll get back to you within 1 business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-1">Free Consultation</h3>
                  <p className="text-gray-text dark:text-gray-400 text-sm">Fill in your details and we'll reach out to schedule a call.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">Full Name *</label>
                    <input required type="text" placeholder="Jan Peeters" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">Email Address *</label>
                    <input required type="email" placeholder="jan@email.be" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">Phone Number</label>
                  <input type="tel" placeholder="+32 4XX XXX XXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">Service Interested In</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputCls}>
                    <option value="">Select a service...</option>
                    <option>Eenmanszaak Setup</option>
                    <option>VAT Registration & Filing</option>
                    <option>Cashflow Management</option>
                    <option>Tax Optimization</option>
                    <option>Full Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-text dark:text-gray-300 mb-1.5">Message</label>
                  <textarea rows={4} placeholder="Tell us a bit about your business..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} />
                </div>

                <button
                  type="submit"
                  className="btn-shimmer group w-full bg-primary text-white font-semibold py-4 rounded-lg hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Book Free Consultation
                  <i className="fas fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
                </button>

                <p className="text-gray-text dark:text-gray-500 text-xs text-center">
                  By submitting you agree to our{' '}
                  <a href="#" className="text-primary dark:text-accent hover:underline">Privacy Policy</a>.{' '}
                  We never share your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
