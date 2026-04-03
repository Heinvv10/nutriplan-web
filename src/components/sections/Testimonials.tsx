const TESTIMONIALS = [
  {
    quote: "NutriPlan cut my admin time in half. My clients love the app. It's genuinely changed how I work.",
    name: 'Dr. Amelia Roberts',
    role: 'Registered Dietitian',
    location: 'Cape Town',
    initials: 'AR',
    color: '#15803D',
  },
  {
    quote: 'The AI meal builder is precise. My elite athletes get perfectly balanced macros every single time.',
    name: 'Marcus Thompson',
    role: 'Sports Nutritionist',
    location: 'Johannesburg',
    initials: 'MT',
    color: '#0D9488',
  },
  {
    quote: "Professional, clean, premium. My clients' first impression is always wow.",
    name: 'Priya Naidoo',
    role: 'Nutrition Coach',
    location: 'Durban',
    initials: 'PN',
    color: '#2563EB',
  },
  {
    quote: "Scheduling + billing alone saved me hours per week. Can't imagine going back to spreadsheets.",
    name: 'Anché du Plessis',
    role: 'Clinical Dietitian',
    location: 'Pretoria',
    initials: 'AP',
    color: '#7C3AED',
  },
  {
    quote: 'Running 4 practitioners in one clinic — NutriPlan keeps everything in sync perfectly.',
    name: 'Dr. Sipho Mthembu',
    role: 'Clinic Director',
    location: 'Sandton',
    initials: 'SM',
    color: '#DC2626',
  },
  {
    quote: 'Client engagement up 40%. They log meals, track water, message me in-app. It drives outcomes.',
    name: 'Leigh-Ann Botha',
    role: 'Weight Management Specialist',
    location: 'Stellenbosch',
    initials: 'LB',
    color: '#D97706',
  },
] as const

export default function Testimonials() {
  return (
    <section className="py-24" id="testimonials" style={{ background: '#ffffff' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #DCFCE7' }}
          >
            Testimonials
          </div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: 'clamp(28px,3.5vw,44px)', color: '#0F172A', letterSpacing: '-1px' }}
          >
            Trusted by 12,000+ practitioners
          </h2>
          <p className="text-lg" style={{ color: '#475569' }}>
            From solo dietitians to multi-practitioner clinics across South Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6"
              style={{ border: '1px solid #E2E8F0', boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-4 h-4" style={{ color: '#F59E0B' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm leading-relaxed mb-5" style={{ color: '#475569' }}>
                &quot;{t.quote}&quot;
              </p>

              <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid #E2E8F0' }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: '#94A3B8' }}>{t.role} · {t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
