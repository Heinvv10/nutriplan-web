const PLANS = [
  {
    name: 'Starter',
    price: 'R299',
    per: '/month',
    desc: 'Perfect for solo practitioners getting started.',
    features: [
      'Up to 15 active clients',
      'AI meal plans',
      '1M+ food database',
      'Client app',
      'Basic tracking',
      'Email support',
    ],
    cta: 'Start Free Trial',
    href: 'https://app.nutriplan.co.za/register',
    highlight: false,
  },
  {
    name: 'Professional',
    price: 'R699',
    per: '/month',
    desc: 'For growing practices that need unlimited everything.',
    features: [
      'Unlimited clients',
      'Advanced AI + custom plans',
      'Branded portal',
      'Smart scheduling',
      'Invoicing & payments',
      'Priority support',
      'WhatsApp reminders',
    ],
    cta: 'Start Free Trial',
    href: 'https://app.nutriplan.co.za/register',
    highlight: true,
  },
  {
    name: 'Clinic',
    price: 'R1,499',
    per: '/month',
    desc: 'For teams and multi-practitioner clinics.',
    features: [
      'Up to 10 practitioners',
      'Team collaboration',
      'Custom domain',
      'Advanced analytics',
      'API access',
      'Account manager',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    href: '/demo',
    highlight: false,
  },
] as const

export default function Pricing() {
  return (
    <section className="py-24" style={{ background: '#F8FAFC' }} id="pricing">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #DCFCE7' }}
          >
            Pricing
          </div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: 'clamp(28px,3.5vw,44px)', color: '#0F172A', letterSpacing: '-1px' }}
          >
            Simple, transparent pricing
          </h2>
          <p className="text-lg" style={{ color: '#475569' }}>
            No hidden fees. Cancel anytime. 14-day free trial on all plans.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map(p => (
            <div
              key={p.name}
              className={`rounded-2xl bg-white transition-all ${p.highlight ? 'ring-2 ring-green-600 scale-105' : ''}`}
              style={p.highlight ? {} : { border: '1px solid #E2E8F0' }}
            >
              {p.highlight && (
                <div
                  className="px-6 py-2.5 text-center text-xs font-bold text-white"
                  style={{
                    background: 'linear-gradient(135deg,#15803D,#22C55E)',
                    borderTopLeftRadius: '16px',
                    borderTopRightRadius: '16px',
                  }}
                >
                  ⚡ Most Popular
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#94A3B8' }}>
                  {p.name}
                </div>
                <div className="font-bold mb-1" style={{ fontSize: '44px', color: '#0F172A', letterSpacing: '-2px' }}>
                  {p.price}
                </div>
                <div className="text-sm mb-4" style={{ color: '#64748B' }}>{p.per}</div>
                <p className="text-sm leading-relaxed mb-8" style={{ color: '#64748B' }}>{p.desc}</p>

                <a
                  href={p.href}
                  className={`block w-full text-center py-3 rounded-lg text-sm font-semibold no-underline mb-8 transition-all ${p.highlight ? 'text-white hover:opacity-90' : 'hover:bg-green-50'}`}
                  style={p.highlight
                    ? { background: '#15803D', color: '#FFFFFF' }
                    : { color: '#15803D', border: '1.5px solid #DCFCE7' }}
                >
                  {p.cta} →
                </a>

                <ul className="space-y-3">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: '#475569' }}>
                      <svg
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: '#15803D' }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
