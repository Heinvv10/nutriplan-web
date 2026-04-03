'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      className="py-28 px-8 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0F172A 0%,#1e3a5f 100%)' }}
    >
      {/* Radial blob decorations */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-120px',
          right: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle,rgba(22,163,74,.18) 0%,transparent 68%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-80px',
          left: '-80px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle,rgba(34,197,94,.12) 0%,transparent 68%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '700px',
          height: '300px',
          background: 'radial-gradient(ellipse,rgba(22,163,74,.07) 0%,transparent 70%)',
        }}
      />

      <div className="max-w-[860px] mx-auto text-center relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <div
            className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-5"
            style={{
              background: 'rgba(22,163,74,0.15)',
              border: '1px solid rgba(22,163,74,0.3)',
              color: '#22C55E',
              letterSpacing: '1px',
            }}
          >
            Get started today
          </div>

          <h2
            className="font-display font-extrabold text-white leading-[1.12] mb-5"
            style={{ fontSize: 'clamp(30px,4vw,54px)', letterSpacing: '-1.5px' }}
          >
            Ready to transform your{' '}
            <span style={{ color: '#22C55E' }}>nutrition practice</span>?
          </h2>

          <p
            className="text-[17px] leading-[1.75] mb-10 max-w-[600px] mx-auto"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            Join 12,000+ nutrition professionals who use NutriPlan to deliver better client outcomes, save hours every week, and build the practice they always envisioned.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className="px-8 py-4 rounded-[10px] border-0 font-semibold text-[15.5px] text-white cursor-pointer font-sans transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg,#16A34A,#22C55E)',
                boxShadow: '0 6px 22px rgba(22,163,74,.38)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Start Free — No Credit Card Needed
            </button>

            <button
              className="px-8 py-4 rounded-[10px] font-semibold text-[15.5px] text-white cursor-pointer font-sans transition-all duration-200 flex items-center gap-2"
              style={{
                background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Book a Live Demo →
            </button>
          </div>

          <p className="mt-6 text-[12.5px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            14-day free trial · No credit card · Cancel any time
          </p>
        </motion.div>
      </div>
    </section>
  )
}
