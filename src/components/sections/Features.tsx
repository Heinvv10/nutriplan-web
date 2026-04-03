/* ─────────────────────────────────────────────
   Features section — 4 alternating rows
   Backgrounds: white / #F8FAFC / white / #F8FAFC
   Each row contains real embedded UI mockup
   ───────────────────────────────────────────── */

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

const AI_MEALS = [
  { time: '08:00', label: 'Breakfast', meal: 'Greek Yoghurt Parfait',   cal: 320, icon: '🥣' },
  { time: '13:00', label: 'Lunch',     meal: 'Grilled Chicken Salad',   cal: 450, icon: '🥗' },
  { time: '19:00', label: 'Dinner',    meal: 'Baked Salmon & Quinoa',   cal: 580, icon: '🐟' },
  { time: '16:00', label: 'Snack',     meal: 'Apple & Almond Butter',   cal: 180, icon: '🍎' },
] as const

const WEIGHT_WEEKS = [68.0, 67.5, 67.0, 66.2, 65.8, 65.1, 64.5] as const

const SCHEDULE_SLOTS = [
  { day: 0, time: '09:00', name: 'Sarah J.', type: 'Initial consult' },
  { day: 1, time: '11:00', name: 'Mark T.',  type: 'Follow-up' },
  { day: 2, time: '14:00', name: 'Emma W.',  type: 'Review' },
  { day: 3, time: '10:00', name: 'James K.', type: 'Initial consult' },
  { day: 4, time: '15:00', name: 'Leah M.',  type: 'Follow-up' },
] as const

/* ── Mockup 1: AI Meal Plans ── */
function AIMockup() {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: '1px solid #E2E8F0' }}>
      {/* Day tabs */}
      <div className="flex gap-0 px-4 pt-3" style={{ borderBottom: '1px solid #F1F5F9' }}>
        {DAYS.map((d, i) => (
          <button
            key={d}
            className="px-3 py-2 text-xs font-medium flex-shrink-0"
            style={i === 3
              ? { color: '#15803D', borderBottom: '2px solid #15803D', background: 'transparent' }
              : { color: '#94A3B8', borderBottom: '2px solid transparent' }}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Meal rows */}
      <div className="p-4 space-y-2">
        {AI_MEALS.map(m => (
          <div
            key={m.meal}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}
          >
            <span className="text-xl flex-shrink-0">{m.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-medium mb-0.5" style={{ color: '#94A3B8' }}>
                {m.time} · {m.label}
              </div>
              <div className="text-sm font-medium truncate" style={{ color: '#0F172A' }}>{m.meal}</div>
            </div>
            <span
              className="text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0"
              style={{ background: '#DCFCE7', color: '#15803D' }}
            >
              {m.cal} kcal
            </span>
          </div>
        ))}
      </div>

      {/* Macro progress */}
      <div className="mx-4 mb-4 p-3 rounded-xl" style={{ background: '#F0FDF4', border: '1px solid #DCFCE7' }}>
        <div className="flex justify-between text-xs mb-2.5">
          <span className="font-medium" style={{ color: '#475569' }}>Daily Macros</span>
          <span className="font-semibold" style={{ color: '#15803D' }}>1,530 / 1,800 kcal</span>
        </div>
        {[
          { label: 'Calories', pct: 85, color: '#15803D' },
          { label: 'Protein',  pct: 77, color: '#0D9488' },
          { label: 'Carbs',    pct: 60, color: '#2563EB' },
          { label: 'Fat',      pct: 55, color: '#7C3AED' },
        ].map(b => (
          <div key={b.label} className="mb-1.5">
            <div className="flex justify-between text-[10px] mb-0.5">
              <span style={{ color: '#94A3B8' }}>{b.label}</span>
              <span style={{ color: '#475569' }}>{b.pct}%</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: '#E2E8F0' }}>
              <div className="h-full rounded-full" style={{ width: `${b.pct}%`, background: b.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Mockup 2: Progress Tracking ── */
function ProgressMockup() {
  const maxW = 68.0
  const minW = 64.5

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#94A3B8' }}>Weight Progress</div>
          <div className="text-xl font-bold" style={{ color: '#0F172A', letterSpacing: '-0.5px' }}>Emma van Wyk</div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#DCFCE7', color: '#15803D' }}>
          −3.5 kg ↓
        </span>
      </div>

      {/* Bar chart — bars go DOWN (lower = better) */}
      <div className="flex items-end gap-1.5 h-16 mb-3">
        {WEIGHT_WEEKS.map((w, i) => {
          const pct = ((w - minW) / (maxW - minW)) * 100
          const isLast = i === WEIGHT_WEEKS.length - 1
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md"
                style={{ height: `${Math.max(15, pct)}%`, background: isLast ? '#15803D' : '#E2E8F0', minHeight: '8px' }}
              />
              <span className="text-[9px]" style={{ color: '#CBD5E1' }}>W{i + 1}</span>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3">
        {[
          { label: 'Current', val: '64.5 kg' },
          { label: 'Goal',    val: '62 kg'   },
          { label: 'Streak',  val: '21 days' },
        ].map(s => (
          <div key={s.label} className="p-2.5 rounded-lg" style={{ background: '#F0FDF4', border: '1px solid #DCFCE7' }}>
            <div className="text-xs font-bold" style={{ color: '#15803D' }}>{s.val}</div>
            <div className="text-[10px]" style={{ color: '#94A3B8' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {[
          { label: 'Steps today',  val: '8,240', pct: 82 },
          { label: 'Water intake', val: '1.8L',  pct: 72 },
          { label: 'Protein goal', val: '118g',  pct: 90 },
        ].map(m => (
          <div key={m.label}>
            <div className="flex justify-between text-[11px] mb-1">
              <span style={{ color: '#475569' }}>{m.label}</span>
              <span style={{ color: '#15803D' }}>{m.val}</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: '#E2E8F0' }}>
              <div className="h-full rounded-full" style={{ width: `${m.pct}%`, background: '#15803D' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Mockup 3: Smart Scheduling ── */
function SchedulingMockup() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold" style={{ color: '#0F172A' }}>This Week</span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#DBEAFE', color: '#2563EB' }}>
          5 sessions
        </span>
      </div>

      {/* Weekly calendar grid */}
      <div className="grid grid-cols-5 gap-1 mb-4">
        {days.map((d, i) => {
          const slot = SCHEDULE_SLOTS[i]
          return (
            <div key={d} className="text-center">
              <div className="text-[10px] font-medium mb-1" style={{ color: '#94A3B8' }}>{d}</div>
              <div
                className="rounded-lg py-1 text-[10px] font-semibold"
                style={slot
                  ? { background: '#DBEAFE', color: '#2563EB', border: '1px solid #BFDBFE' }
                  : { background: '#F8FAFC', color: '#CBD5E1', border: '1px solid #F1F5F9' }}
              >
                {slot ? slot.time : '—'}
              </div>
            </div>
          )
        })}
      </div>

      {/* Appointment list */}
      <div className="space-y-2 mb-3">
        {SCHEDULE_SLOTS.slice(0, 3).map(s => (
          <div
            key={s.name}
            className="flex items-center gap-3 p-2.5 rounded-lg"
            style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
              style={{ background: '#2563EB' }}
            >
              {s.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold" style={{ color: '#0F172A' }}>{s.name}</div>
              <div className="text-[10px]" style={{ color: '#94A3B8' }}>{s.type}</div>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md" style={{ background: '#DBEAFE', color: '#2563EB' }}>
              {s.time}
            </span>
          </div>
        ))}
      </div>

      {/* WhatsApp reminder notification */}
      <div
        className="p-2.5 rounded-lg flex items-center gap-2"
        style={{ background: '#DCFCE7', border: '1px solid #BBF7D0' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#15803D">
          <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .103 5.363.1 11.949c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.444h.005c6.585 0 11.946-5.365 11.949-11.951.002-3.196-1.242-6.2-3.479-8.392z"/>
        </svg>
        <span className="text-[11px] font-medium" style={{ color: '#15803D' }}>
          WhatsApp reminders sent to 2 clients for tomorrow
        </span>
      </div>
    </div>
  )
}

/* ── Mockup 4: Billing ── */
function BillingMockup() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm" style={{ border: '1px solid #E2E8F0' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold" style={{ color: '#0F172A' }}>Invoice #NP-2024-041</span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#F0FDF4', color: '#15803D' }}>
          Paid ✓
        </span>
      </div>

      {/* Client row */}
      <div className="flex items-center gap-3 mb-4 p-3 rounded-lg" style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ background: '#7C3AED' }}
        >
          CL
        </div>
        <div>
          <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>Claire Louw</div>
          <div className="text-xs" style={{ color: '#94A3B8' }}>3-month nutrition programme</div>
        </div>
      </div>

      {/* Line items */}
      <div className="space-y-2 mb-4">
        {[
          { desc: 'Initial consultation (60 min)', amount: 'R850'   },
          { desc: 'Personalised meal plan × 4',   amount: 'R1,200' },
          { desc: 'Follow-up sessions × 2',        amount: 'R1,100' },
        ].map(item => (
          <div key={item.desc} className="flex justify-between text-xs">
            <span style={{ color: '#475569' }}>{item.desc}</span>
            <span className="font-semibold" style={{ color: '#0F172A' }}>{item.amount}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="flex justify-between pt-3 mb-4" style={{ borderTop: '1px solid #F1F5F9' }}>
        <span className="text-sm font-semibold" style={{ color: '#0F172A' }}>Total</span>
        <span className="text-lg font-bold" style={{ color: '#7C3AED', letterSpacing: '-0.5px' }}>R3,150</span>
      </div>

      {/* Revenue metric tiles */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'This month',    val: 'R24,500' },
          { label: 'Outstanding',   val: 'R3,200'  },
          { label: 'Clients billed',val: '18'      },
        ].map(s => (
          <div key={s.label} className="p-2.5 rounded-lg text-center" style={{ background: '#F5F3FF', border: '1px solid #DDD6FE' }}>
            <div className="text-xs font-bold" style={{ color: '#7C3AED' }}>{s.val}</div>
            <div className="text-[10px]" style={{ color: '#94A3B8' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Feature rows data ── */
const FEATURES = [
  {
    tag: 'AI-Powered',
    title: 'Meal plans in under 30 seconds',
    desc: "Tell our AI your client's goals, preferences, and allergies. It generates a fully personalised, macro-balanced meal plan instantly. Review, tweak, and send — all in one click.",
    cta: 'See how it works →',
    bg: '#FFFFFF',
    Mockup: AIMockup,
  },
  {
    tag: 'Progress Tracking',
    title: 'Beautiful progress dashboards clients love',
    desc: 'Weight, measurements, macros, and mood — all tracked automatically. Clients log meals from their phone and you see everything live in your dashboard.',
    cta: 'View dashboard demo →',
    bg: '#F8FAFC',
    Mockup: ProgressMockup,
  },
  {
    tag: 'Smart Scheduling',
    title: 'Smart booking that eliminates no-shows',
    desc: 'Share your booking link. Clients pick a time. Automated WhatsApp and email reminders send 24h and 1h before — cutting no-shows by up to 60%.',
    cta: 'Learn more →',
    bg: '#FFFFFF',
    Mockup: SchedulingMockup,
  },
  {
    tag: 'Billing',
    title: 'HPCSA-compliant invoicing built in',
    desc: "Create professional invoices, accept card payments online, and track what's outstanding — without ever leaving NutriPlan.",
    cta: 'See billing features →',
    bg: '#F8FAFC',
    Mockup: BillingMockup,
  },
] as const

export default function Features() {
  return (
    <section className="py-24" id="features" style={{ background: '#ffffff' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #DCFCE7' }}
          >
            Features
          </div>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: 'clamp(28px,3.5vw,44px)', color: '#0F172A', letterSpacing: '-1px' }}
          >
            Everything you need to run<br />a world-class practice
          </h2>
          <p className="text-lg mx-auto" style={{ color: '#475569', maxWidth: '520px' }}>
            Built specifically for South African dietitians, nutritionists, and wellness coaches.
          </p>
        </div>

        {/* Alternating rows */}
        <div className="space-y-4">
          {FEATURES.map(({ tag, title, desc, cta, bg, Mockup }, i) => {
            const reversed = i % 2 === 1
            return (
              <div
                key={title}
                className="grid md:grid-cols-2 gap-12 items-center px-8 md:px-12 py-12 rounded-2xl"
                style={{ background: bg, border: '1px solid #E2E8F0' }}
              >
                {/* Text column */}
                <div className={reversed ? 'md:order-2' : ''}>
                  <div
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4"
                    style={{ color: '#15803D' }}
                  >
                    {tag}
                  </div>
                  <h3
                    className="font-bold mb-4"
                    style={{ fontSize: 'clamp(22px,2.5vw,28px)', color: '#0F172A', letterSpacing: '-0.5px' }}
                  >
                    {title}
                  </h3>
                  <p className="leading-relaxed mb-6" style={{ color: '#475569', fontSize: '16px' }}>
                    {desc}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold no-underline transition-all hover:gap-2.5"
                    style={{ color: '#15803D' }}
                  >
                    {cta}
                  </a>
                </div>

                {/* UI mockup column */}
                <div className={reversed ? 'md:order-1' : ''}>
                  <Mockup />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
