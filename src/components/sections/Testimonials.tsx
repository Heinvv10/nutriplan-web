'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    name: 'Dr. Amelia Roberts',
    role: 'RD, Cape Town',
    quote:
      'NutriPlan has completely transformed how I manage my clients. What used to take me 2–3 hours per week per client now takes minutes. The AI builder actually understands food culture here in South Africa — it\'s not just generic Western plans.',
    avatar: '👩‍⚕️',
    stars: 5,
  },
  {
    name: 'Marcus Thompson',
    role: 'Sports Nutritionist, Johannesburg',
    quote:
      'The AI meal builder is genuinely magic. I was sceptical at first, but it nailed the macro targets for my high-performance athletes without me tweaking a single thing. My clients love the mobile app — they actually log their meals now.',
    avatar: '🧑‍💼',
    stars: 5,
  },
  {
    name: 'Priya Naidoo',
    role: 'Nutrition Coach, Durban',
    quote:
      'Finally, a platform that looks as professional as the service I deliver. My clients remark on how polished the branded portal is. The invoicing alone has saved me hours every month — I\'d never go back to spreadsheets.',
    avatar: '👩‍💻',
    stars: 5,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-8 bg-white" id="testimonials">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-3.5"
            style={{
              background: '#F0FDF4',
              border: '1px solid #DCFCE7',
              color: '#16A34A',
              letterSpacing: '1px',
            }}
          >
            Testimonials
          </div>
          <h2
            className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-3.5"
            style={{ fontSize: 'clamp(28px,3vw,44px)', letterSpacing: '-1px' }}
          >
            Loved by nutrition professionals
          </h2>
          <p className="text-[16.5px] text-[#64748B] max-w-[480px] mx-auto leading-[1.75]">
            Join thousands of dietitians and coaches who&apos;ve transformed their practice with NutriPlan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="p-[30px] rounded-[16px] border-[1.5px] border-[#E2E8F0] bg-white transition-all duration-300 cursor-default"
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(-6px)'
                el.style.boxShadow = '0 24px 64px rgba(0,0,0,.11)'
                el.style.borderColor = '#DCFCE7'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = '#E2E8F0'
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-[#FBBF24] text-[16px]">★</span>
                ))}
              </div>

              <p className="text-[14px] text-[#334155] leading-[1.8] mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-[20px] flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', border: '1px solid #DCFCE7' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-[13.5px] text-[#0F172A]">{t.name}</div>
                  <div className="text-[12px] text-[#64748B]">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
