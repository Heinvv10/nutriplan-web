export default function CTASection() {
  return (
    <section
      className="py-20"
      style={{ background: 'linear-gradient(160deg,#0F172A 0%,#1a2636 50%,#0D5A3D 100%)' }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2
          className="font-bold mb-5 text-white"
          style={{ fontSize: 'clamp(32px,4vw,48px)', letterSpacing: '-1px' }}
        >
          Ready to transform your<br />nutrition practice?
        </h2>

        <p
          className="text-lg mb-10 leading-relaxed mx-auto"
          style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '440px' }}
        >
          Join 12,000+ South African dietitians, nutritionists, and wellness coaches.
          Start free. No credit card required.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://app.nutriplan.co.za/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-[15px] font-semibold text-white no-underline transition-all hover:opacity-90 hover:shadow-lg"
            style={{ background: '#22C55E', boxShadow: '0 8px 24px rgba(34,197,94,0.35)' }}
          >
            Start Free Trial — 14 Days
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="/demo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-[15px] font-medium text-white no-underline transition-all hover:bg-white/10"
            style={{ border: '1.5px solid rgba(255,255,255,0.25)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Demo →
          </a>
        </div>

        <p className="text-sm mt-8" style={{ color: 'rgba(255,255,255,0.5)' }}>
          No credit card · Cancel anytime · POPIA &amp; GDPR compliant
        </p>
      </div>
    </section>
  )
}
