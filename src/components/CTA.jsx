import { useInView } from '../hooks/useInView'

export default function CTA() {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`bg-primary rounded-3xl px-8 py-16 lg:px-16 relative overflow-hidden transition-all duration-700
            ${inView ? 'animate-scale-in' : 'opacity-0'}`}
        >
          {/* animated orbs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="animate-orb1 absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <div className="animate-orb2 absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
            <div className="animate-spin-slow absolute -bottom-20 right-20 w-64 h-64 border border-accent/10 rounded-full" />
            <div className="animate-spin-slow absolute -top-10 left-10 w-40 h-40 border border-accent/10 rounded-full" style={{ animationDirection: 'reverse' }} />
          </div>

          <div className="relative text-center max-w-3xl mx-auto">
            <div className={`${inView ? 'animate-fade-up delay-100' : 'opacity-0'} inline-flex items-center gap-2 bg-white/10 border border-white/20 text-accent text-sm font-semibold px-4 py-2 rounded-full mb-8`}>
              <i className="fas fa-bolt text-accent animate-pulse"></i>
              Start Today
            </div>
            <h2 className={`${inView ? 'animate-fade-up delay-200' : 'opacity-0'} font-heading text-4xl lg:text-5xl font-bold text-white mb-6`}>
              Ready to Take Control of<br />
              Your Business Finances?
            </h2>
            <p className={`${inView ? 'animate-fade-up delay-300' : 'opacity-0'} text-white/70 text-lg mb-10 leading-relaxed`}>
              Join over 500 Belgian entrepreneurs who trust True Vision to keep their finances clean, compliant, and clear. Your first consultation is completely free.
            </p>
            <div className={`${inView ? 'animate-fade-up delay-400' : 'opacity-0'} flex flex-col sm:flex-row gap-4 justify-center`}>
              <a
                href="#contact"
                className="btn-shimmer bg-accent text-primary font-semibold px-10 py-4 rounded-lg hover:bg-accent2 transition-all duration-300 hover:scale-[1.04] active:scale-[0.98]"
              >
                Book Free Consultation
              </a>
              <a
                href="tel:+3220000000"
                className="group border border-white/30 text-white font-semibold px-10 py-4 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <i className="fas fa-phone text-sm transition-transform duration-300 group-hover:rotate-12"></i>
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
