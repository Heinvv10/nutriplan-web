'use client'

const CLIENTS = [
  { initials: 'RD', color: '#15803D' },
  { initials: 'SN', color: '#0D9488' },
  { initials: 'NC', color: '#2563EB' },
  { initials: 'CD', color: '#7C3AED' },
  { initials: 'WC', color: '#DC2626' },
]

const STATS = [
  { label: 'Active Clients', val: '12', icon: '👥' },
  { label: 'Plans Due',      val: '3',  icon: '📋' },
  { label: 'Appointments',   val: '2',  icon: '📅' },
]

const RECENT_CLIENTS = [
  { name: 'Sarah Johnson',   goal: 'Weight Loss',  date: '2 Apr', status: 'On Track',  statusColor: '#15803D', statusBg: '#DCFCE7' },
  { name: 'Emma van Wyk',    goal: 'Sports Perf.', date: '1 Apr', status: 'Due Today', statusColor: '#D97706', statusBg: '#FEF3C7' },
  { name: 'Mark Thompson',   goal: 'Diabetes Mgmt',date: '30 Mar',status: 'Review',    statusColor: '#2563EB', statusBg: '#DBEAFE' },
]

const WEEK = [
  { day: 'Mon', booked: true  },
  { day: 'Tue', booked: false },
  { day: 'Wed', booked: true  },
  { day: 'Thu', booked: true  },
  { day: 'Fri', booked: false },
]

function DashboardCard() {
  return (
    <div
      className="w-full bg-white rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.10)', border: '1px solid #E2E8F0', maxWidth: '480px' }}
    >
      {/* Browser window bar */}
      <div className="px-4 py-3 flex items-center gap-2" style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
        <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
        <div className="flex-1 mx-3 h-6 rounded-md flex items-center px-3" style={{ background: '#E2E8F0' }}>
          <span className="text-[11px]" style={{ color: '#94A3B8' }}>app.nutriplan.co.za/dashboard</span>
        </div>
      </div>

      {/* App header */}
      <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #F1F5F9' }}>
        <div>
          <div className="text-sm font-bold" style={{ color: '#0F172A' }}>Good morning, Dr. Roberts 👋</div>
          <div className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>Friday, 3 April 2026</div>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#15803D,#22C55E)' }}
        >
          DR
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2.5 px-5 py-4" style={{ borderBottom: '1px solid #F1F5F9' }}>
        {STATS.map(s => (
          <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}>
            <div className="text-base mb-0.5">{s.icon}</div>
            <div className="text-xl font-bold" style={{ color: '#0F172A', letterSpacing: '-0.5px' }}>{s.val}</div>
            <div className="text-[10px] leading-tight mt-0.5" style={{ color: '#94A3B8' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent clients */}
      <div className="px-5 py-4" style={{ borderBottom: '1px solid #F1F5F9' }}>
        <div className="text-xs font-semibold mb-3" style={{ color: '#475569' }}>Recent Clients</div>
        <div className="space-y-2">
          {RECENT_CLIENTS.map(c => (
            <div
              key={c.name}
              className="flex items-center gap-2.5 p-2.5 rounded-lg"
              style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
                style={{ background: '#15803D' }}
              >
                {c.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold truncate" style={{ color: '#0F172A' }}>{c.name}</div>
                <div className="text-[10px]" style={{ color: '#94A3B8' }}>{c.goal} · {c.date}</div>
              </div>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{ background: c.statusBg, color: c.statusColor }}
              >
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mini calendar */}
      <div className="px-5 py-4">
        <div className="text-xs font-semibold mb-3" style={{ color: '#475569' }}>This Week</div>
        <div className="grid grid-cols-5 gap-1.5">
          {WEEK.map(d => (
            <div key={d.day} className="text-center">
              <div className="text-[10px] mb-1" style={{ color: '#94A3B8' }}>{d.day}</div>
              <div
                className="rounded-lg py-2"
                style={d.booked
                  ? { background: '#DCFCE7', border: '1px solid #BBF7D0' }
                  : { background: '#F8FAFC', border: '1px solid #F1F5F9' }}
              >
                <div
                  className="text-[11px] font-bold"
                  style={{ color: d.booked ? '#15803D' : '#CBD5E1' }}
                >
                  {d.booked ? '●' : '·'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="pt-24 pb-16 overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div className="py-8 md:py-16">
            {/* Trust badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: '#DCFCE7', color: '#15803D', border: '1px solid #BBF7D0' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: '#22C55E', animation: 'pulse-dot 2s infinite' }}
              />
              Trusted by 12,000+ South African practitioners
            </div>

            <h1
              className="font-bold mb-5 leading-tight"
              style={{ fontSize: 'clamp(34px,4.5vw,56px)', color: '#0F172A', letterSpacing: '-1.5px' }}
            >
              The nutrition platform<br />
              <span style={{ color: '#15803D' }}>built for dietitians.</span>
            </h1>

            <p className="mb-8 leading-relaxed" style={{ fontSize: '18px', color: '#475569', maxWidth: '440px' }}>
              Build personalised meal plans in seconds, manage clients effortlessly, and grow your
              practice — all in one platform designed for South African nutrition professionals.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="https://app.nutriplan.co.za/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white no-underline transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: '#15803D', boxShadow: '0 4px 16px rgba(21,128,61,0.3)' }}
              >
                Start Free Trial
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="/demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-medium no-underline transition-all hover:bg-slate-50"
                style={{ color: '#334155', border: '1.5px solid #E2E8F0', background: '#fff' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#15803D"><path d="M8 5v14l11-7z" /></svg>
                Watch 3-min Demo
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {CLIENTS.map(c => (
                  <div
                    key={c.initials}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ background: c.color }}
                  >
                    {c.initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>
                  <span style={{ color: '#F59E0B' }}>★★★★★</span> 4.9/5
                </div>
                <div className="text-xs" style={{ color: '#64748B' }}>from 2,400+ reviews</div>
              </div>
            </div>
          </div>

          {/* Right — dashboard product UI */}
          <div className="flex justify-center md:justify-end items-center animate-float">
            <DashboardCard />
          </div>
        </div>
      </div>
    </section>
  )
}
