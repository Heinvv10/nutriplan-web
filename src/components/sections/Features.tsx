'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: '🤖',
    title: 'AI Meal Plan Builder',
    desc: 'Generate fully personalised, macro-balanced meal plans in seconds. Our AI learns client preferences and dietary needs automatically.',
    tag: '⚡ Most popular',
  },
  {
    icon: '📊',
    title: 'Client Progress Dashboard',
    desc: 'Track weight, macros, measurements, and mood over time. Beautiful charts your clients will love to share on social.',
  },
  {
    icon: '📱',
    title: 'Branded Mobile App',
    desc: 'Your clients log meals, track water, and message you directly — within a beautifully branded app experience under your name.',
    tag: 'iOS & Android',
  },
  {
    icon: '🍽️',
    title: '1M+ Food Database',
    desc: 'Access over 1 million verified foods with full macro and micronutrient data. Add custom foods and recipes in seconds.',
  },
  {
    icon: '📅',
    title: 'Smart Scheduling',
    desc: 'Let clients book consultations directly. Automated reminders via WhatsApp & email eliminate back-and-forth.',
  },
  {
    icon: '💳',
    title: 'Invoicing & Payments',
    desc: 'Send professional invoices, collect payments online, and manage your entire billing workflow without leaving NutriPlan.',
  },
]

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-8 bg-white" id="features">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-block bg-[#F0FDF4] text-[#16A34A] text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-3.5"
            style={{ border: '1px solid #DCFCE7', letterSpacing: '1px' }}
          >
            Features
          </div>
          <h2
            className="font-display font-extrabold text-navy leading-[1.15] mb-3.5 max-w-[580px]"
            style={{ fontSize: 'clamp(28px,3vw,44px)', letterSpacing: '-1px' }}
          >
            Everything to run a world-class nutrition practice
          </h2>
          <p className="text-[16.5px] text-[#64748B] max-w-[560px] leading-[1.75] mb-[60px]">
            From AI meal planning to client management and billing — NutriPlan puts it all at your fingertips.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-[30px] rounded-[16px] border-[1.5px] border-[#E2E8F0] bg-white relative overflow-hidden transition-all duration-300 group cursor-default"
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = '#16A34A'
                el.style.transform = 'translateY(-4px)'
                el.style.boxShadow = '0 20px 60px rgba(0,0,0,.1)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = '#E2E8F0'
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-[50px] h-[50px] rounded-[13px] flex items-center justify-center text-[22px] mb-[18px] relative z-10"
                style={{
                  background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)',
                  border: '1px solid #DCFCE7',
                }}
              >
                {f.icon}
              </div>
              <div className="font-bold text-[16px] mb-[9px] text-navy relative z-10">{f.title}</div>
              <div className="text-[13.5px] text-[#64748B] leading-[1.7] relative z-10">{f.desc}</div>
              {f.tag && (
                <div className="inline-block mt-3 text-[11.5px] font-bold text-[#16A34A] bg-[#F0FDF4] px-2.5 py-[3px] rounded-full relative z-10">
                  {f.tag}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
