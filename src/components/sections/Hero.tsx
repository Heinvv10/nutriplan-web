'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center pt-[120px] pb-20 px-8 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#fff 0%,#F0FDF4 55%,#DCFCE7 100%)' }}
    >
      {/* blobs */}
      <div
        className="absolute pointer-events-none"
        style={{ top: '-120px', right: '-80px', width: '620px', height: '620px', background: 'radial-gradient(circle,rgba(34,197,94,.14) 0%,transparent 68%)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ bottom: '-60px', left: '-120px', width: '440px', height: '440px', background: 'radial-gradient(circle,rgba(22,163,74,.09) 0%,transparent 68%)' }}
      />

      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-center relative z-10">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-[14px] py-[6px] text-[12.5px] font-semibold text-[#16A34A] mb-[22px]"
            style={{ background: '#F0FDF4', border: '1px solid #DCFCE7' }}
          >
            <span
              className="w-[7px] h-[7px] rounded-full bg-[#22C55E]"
              style={{ animation: 'pulse 2s infinite' }}
            />
            Now with AI-powered meal generation
          </div>

          <h1
            className="font-display font-extrabold leading-[1.1] text-navy mb-[18px]"
            style={{ fontSize: 'clamp(36px,4.2vw,60px)', letterSpacing: '-1.5px' }}
          >
            Nutrition planning that{' '}
            <span
              style={{
                background: 'linear-gradient(135deg,#16A34A,#22C55E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              actually works
            </span>
          </h1>

          <p className="text-[17.5px] text-[#64748B] leading-[1.75] max-w-[460px] mb-[34px]">
            Build personalised meal plans in seconds, track client progress effortlessly, and grow your practice — all from one beautiful platform.
          </p>

          <div className="flex gap-3.5 items-center flex-wrap">
            <button
              className="px-7 py-3.5 bg-[#16A34A] text-white border-0 rounded-[10px] text-[15.5px] font-semibold cursor-pointer font-sans transition-all duration-200"
              style={{ boxShadow: '0 6px 22px rgba(22,163,74,.38)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#15803D'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#16A34A'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'
              }}
            >
              Start for Free — No credit card
            </button>
            <button
              className="px-[22px] py-3.5 bg-white text-navy border-[1.5px] border-[#E2E8F0] rounded-[10px] text-[15.5px] font-medium cursor-pointer font-sans transition-all duration-200 flex items-center gap-2"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#16A34A'
                e.currentTarget.style.color = '#16A34A'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2E8F0'
                e.currentTarget.style.color = '#0F172A'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <polygon points="10,8 16,12 10,16" fill="currentColor"/>
              </svg>
              Watch Demo
            </button>
          </div>

          <div className="mt-[46px] flex gap-9">
            {[
              { num: '12', suffix: 'K+', label: 'Active practitioners' },
              { num: '4.9', suffix: '★', label: 'Average rating' },
              { num: '98', suffix: '%', label: 'Client satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-display font-extrabold text-[30px] text-navy leading-none"
                >
                  {stat.num}
                  <em className="text-[#16A34A] not-italic">{stat.suffix}</em>
                </div>
                <div className="text-[12.5px] text-[#64748B] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — Dashboard card */}
        <motion.div
          className="relative flex justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div
            className="bg-white p-[26px] w-full max-w-[400px] relative"
            style={{
              borderRadius: '20px',
              boxShadow: '0 30px 80px rgba(0,0,0,.12)',
              border: '1px solid rgba(226,232,240,.6)',
            }}
          >
            {/* Card header */}
            <div className="flex items-center gap-3 mb-[18px]">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-[18px] flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#22C55E,#16A34A)' }}
              >
                👩‍⚕️
              </div>
              <div>
                <div className="font-bold text-[14px]">Sarah Johnson, RD</div>
                <div className="text-[12px] text-[#64748B]">Client · Week 3 Progress</div>
              </div>
            </div>

            <div className="font-bold text-[11px] mb-3 text-[#334155] uppercase tracking-[0.5px]">
              Today&apos;s Meal Plan
            </div>

            {[
              { emoji: '🥣', name: 'Greek Yoghurt Parfait', time: 'Breakfast · 08:00', cal: '320 kcal' },
              { emoji: '🥗', name: 'Grilled Chicken Salad', time: 'Lunch · 13:00', cal: '450 kcal' },
              { emoji: '🐟', name: 'Baked Salmon & Quinoa', time: 'Dinner · 19:00', cal: '580 kcal' },
            ].map((meal) => (
              <div
                key={meal.name}
                className="flex items-center gap-2.5 py-[9px] px-[11px] rounded-[10px] mb-[7px] bg-[#F8FAFC] transition-colors duration-200 hover:bg-[#F0FDF4]"
              >
                <div className="text-[20px] w-8 text-center flex-shrink-0">{meal.emoji}</div>
                <div className="flex-1">
                  <div className="text-[13px] font-semibold">{meal.name}</div>
                  <div className="text-[11.5px] text-[#64748B]">{meal.time}</div>
                </div>
                <div
                  className="text-[11.5px] font-bold text-[#16A34A] whitespace-nowrap px-[9px] py-[3px] rounded-full"
                  style={{ background: '#DCFCE7' }}
                >
                  {meal.cal}
                </div>
              </div>
            ))}

            {/* Progress bars */}
            <div className="mt-3.5">
              <div className="flex justify-between text-[11.5px] mb-[5px]">
                <span className="text-[#64748B] font-medium">Daily calories</span>
                <span className="text-[#16A34A] font-bold">1,350 / 1,800 kcal</span>
              </div>
              <div className="h-[7px] bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: '75%', background: 'linear-gradient(90deg,#16A34A,#22C55E)' }}
                />
              </div>
            </div>
            <div className="mt-2.5">
              <div className="flex justify-between text-[11.5px] mb-[5px]">
                <span className="text-[#64748B] font-medium">Protein</span>
                <span className="text-[#16A34A] font-bold">92g / 120g</span>
              </div>
              <div className="h-[7px] bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: '77%', background: 'linear-gradient(90deg,#0EA5E9,#38BDF8)' }}
                />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div
            className="absolute bg-white rounded-xl py-[9px] px-3.5 flex items-center gap-[7px] text-[12.5px] font-semibold whitespace-nowrap text-[#16A34A]"
            style={{
              top: '-18px',
              right: '-24px',
              boxShadow: '0 8px 28px rgba(0,0,0,.11)',
              border: '1px solid #E2E8F0',
            }}
          >
            ✅ Plan sent to client
          </div>
          <div
            className="absolute bg-white rounded-xl py-[9px] px-3.5 flex items-center gap-[7px] text-[11.5px] font-semibold whitespace-nowrap text-[#334155]"
            style={{
              bottom: '-18px',
              left: '-24px',
              boxShadow: '0 8px 28px rgba(0,0,0,.11)',
              border: '1px solid #E2E8F0',
            }}
          >
            ⚡ Generated in 8 seconds
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:.5; transform:scale(.75); }
        }
      `}</style>
    </section>
  )
}
