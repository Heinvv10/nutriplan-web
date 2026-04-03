'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tiers = [
  {
    name: 'Starter',
    price: 'R299',
    period: '/mo',
    desc: 'Perfect for solo practitioners just getting started.',
    features: [
      '15 active clients',
      'AI meal plan builder',
      '1M+ food database',
      'Branded mobile app',
      'Basic progress tracking',
      'Email support',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: 'R699',
    period: '/mo',
    desc: 'Everything you need to run a thriving nutrition practice.',
    features: [
      'Unlimited clients',
      'Advanced AI (GPT-4 powered)',
      'Fully branded client portal',
      'Smart scheduling & reminders',
      'Invoicing & online payments',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Clinic',
    price: 'R1,499',
    period: '/mo',
    desc: 'For multi-practitioner clinics and nutrition teams.',
    features: [
      'Up to 10 practitioners',
      'Team collaboration tools',
      'Custom branding & domain',
      'Advanced analytics & reports',
      'API access',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-8" style={{ background: '#F8FAFC' }} id="pricing">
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
            Pricing
          </div>
          <h2
            className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-3.5"
            style={{ fontSize: 'clamp(28px,3vw,44px)', letterSpacing: '-1px' }}
          >
            Simple, transparent pricing
          </h2>
          <p className="text-[16.5px] text-[#64748B] max-w-[460px] mx-auto leading-[1.75]">
            No hidden fees. Cancel any time. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative rounded-[16px] p-[32px] transition-all duration-300"
              style={
                tier.highlighted
                  ? {
                      background: '#0F172A',
                      border: '2px solid #16A34A',
                      boxShadow: '0 28px 72px rgba(0,0,0,.25)',
                      transform: 'scale(1.04)',
                      zIndex: 10,
                    }
                  : {
                      background: '#fff',
                      border: '1.5px solid #E2E8F0',
                    }
              }
            >
              {tier.badge && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 text-[12px] font-bold text-white px-4 py-[5px] rounded-full whitespace-nowrap"
                  style={{ background: 'linear-gradient(135deg,#16A34A,#22C55E)' }}
                >
                  {tier.badge}
                </div>
              )}

              <div
                className="text-[13px] font-bold mb-1"
                style={{ color: tier.highlighted ? 'rgba(255,255,255,0.55)' : '#64748B' }}
              >
                {tier.name}
              </div>

              <div className="flex items-end gap-1 mb-2">
                <span
                  className="font-display font-extrabold leading-none"
                  style={{
                    fontSize: '40px',
                    color: tier.highlighted ? '#fff' : '#0F172A',
                    letterSpacing: '-1.5px',
                  }}
                >
                  {tier.price}
                </span>
                <span
                  className="text-[14px] mb-[6px]"
                  style={{ color: tier.highlighted ? 'rgba(255,255,255,0.45)' : '#64748B' }}
                >
                  {tier.period}
                </span>
              </div>

              <p
                className="text-[13.5px] leading-[1.65] mb-6"
                style={{ color: tier.highlighted ? 'rgba(255,255,255,0.55)' : '#64748B' }}
              >
                {tier.desc}
              </p>

              <button
                className="w-full py-3 rounded-[10px] font-semibold text-[14.5px] cursor-pointer transition-all duration-200 border-0"
                style={
                  tier.highlighted
                    ? {
                        background: 'linear-gradient(135deg,#16A34A,#22C55E)',
                        color: '#fff',
                        boxShadow: '0 6px 22px rgba(22,163,74,.38)',
                      }
                    : {
                        background: '#F0FDF4',
                        color: '#16A34A',
                        border: '1.5px solid #DCFCE7',
                      }
                }
                onMouseEnter={(e) => {
                  if (tier.highlighted) {
                    e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  } else {
                    e.currentTarget.style.background = '#DCFCE7'
                  }
                }}
                onMouseLeave={(e) => {
                  if (tier.highlighted) {
                    e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  } else {
                    e.currentTarget.style.background = '#F0FDF4'
                  }
                }}
              >
                {tier.cta}
              </button>

              <div
                className="my-6"
                style={{ borderTop: `1px solid ${tier.highlighted ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}` }}
              />

              <ul className="space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[13.5px]">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                      style={
                        tier.highlighted
                          ? { background: 'rgba(22,163,74,0.2)', color: '#22C55E' }
                          : { background: '#DCFCE7', color: '#16A34A' }
                      }
                    >
                      ✓
                    </span>
                    <span style={{ color: tier.highlighted ? 'rgba(255,255,255,0.8)' : '#334155' }}>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
