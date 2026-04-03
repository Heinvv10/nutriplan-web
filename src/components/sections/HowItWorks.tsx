const STEPS = [
  {
    n: '01',
    icon: '🚀',
    title: 'Create your account',
    desc: 'Sign up in 30 seconds. Set your practice branding, intake forms, and pricing. NutriPlan handles the setup.',
    detail: 'Free 14-day trial. No credit card.',
  },
  {
    n: '02',
    icon: '👥',
    title: 'Add your clients',
    desc: "Invite clients via email or a shareable link. They complete your custom intake form and you're ready to start.",
    detail: 'Unlimited client invites.',
  },
  {
    n: '03',
    icon: '🥗',
    title: 'Build & deliver meal plans',
    desc: 'Use AI or manual tools to build personalised plans. Send with one click — clients get notified on their app instantly.',
    detail: 'Average plan time: 28 seconds.',
  },
  {
    n: '04',
    icon: '📈',
    title: 'Track and grow',
    desc: 'Monitor client progress, manage bookings, collect payments, and grow your practice — all from one dashboard.',
    detail: 'Automated billing & reminders.',
  },
] as const

export default function HowItWorks() {
  return (
    <section className="py-24" style={{ background: '#F8FAFC' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #DCFCE7' }}
          >
            How it works
          </div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: 'clamp(28px,3.5vw,44px)', color: '#0F172A', letterSpacing: '-1px' }}
          >
            Up and running in under 5 minutes
          </h2>
          <p className="text-lg mx-auto" style={{ color: '#475569', maxWidth: '440px' }}>
            No technical setup required. Just sign up and start serving clients.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div
                  className="hidden md:block absolute top-7 h-px z-0"
                  style={{
                    background: 'linear-gradient(90deg,#DCFCE7,#E2E8F0)',
                    left: '56px',
                    right: '-24px',
                  }}
                />
              )}

              <div
                className="bg-white rounded-2xl p-6 relative z-10 h-full"
                style={{ border: '1px solid #E2E8F0', boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: '#F0FDF4', border: '1px solid #DCFCE7' }}
                  >
                    {s.icon}
                  </div>
                  <span className="font-bold text-2xl" style={{ color: '#E2E8F0', letterSpacing: '-1px' }}>
                    {s.n}
                  </span>
                </div>
                <h3 className="font-bold mb-2 text-base" style={{ color: '#0F172A' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#64748B' }}>{s.desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#15803D' }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#22C55E' }} />
                  {s.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
