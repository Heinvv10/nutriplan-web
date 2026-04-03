'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Create your account',
    desc: 'Sign up in 30 seconds. Set your branding, preferences, and practice details to make NutriPlan fully yours.',
  },
  {
    number: '02',
    title: 'Add your clients',
    desc: 'Invite clients via email or a shareable link. They complete a detailed intake form so you have everything you need upfront.',
  },
  {
    number: '03',
    title: 'Build & deliver plans',
    desc: 'Use AI or manual tools to craft personalised plans. Send with one click and track client engagement in real time.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-8" style={{ background: '#F8FAFC' }} id="how-it-works">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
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
            How it works
          </div>
          <h2
            className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-3.5"
            style={{ fontSize: 'clamp(28px,3vw,44px)', letterSpacing: '-1px' }}
          >
            Up and running in minutes
          </h2>
          <p className="text-[16.5px] text-[#64748B] max-w-[500px] mx-auto leading-[1.75]">
            No onboarding calls. No lengthy setup. Just a simple three-step flow that gets you delivering results fast.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div
            className="absolute top-[34px] left-[calc(16.67%-16px)] right-[calc(16.67%-16px)] hidden lg:block"
            style={{
              height: '2px',
              background: 'linear-gradient(90deg,#DCFCE7,#16A34A,#DCFCE7)',
              zIndex: 0,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.15 }}
              >
                <div
                  className="w-[68px] h-[68px] rounded-[18px] flex items-center justify-center text-white font-display font-extrabold text-[22px] mb-6 flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg,#16A34A,#22C55E)',
                    boxShadow: '0 8px 24px rgba(22,163,74,.35)',
                  }}
                >
                  {step.number}
                </div>
                <h3
                  className="font-display font-bold text-[#0F172A] mb-3"
                  style={{ fontSize: '19px', letterSpacing: '-0.4px' }}
                >
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-[#64748B] leading-[1.75] max-w-[280px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
