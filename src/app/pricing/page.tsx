'use client'

import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import Pricing from '@/components/sections/Pricing'
import { motion } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    q: 'Can I switch plans at any time?',
    a: 'Yes. You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle, and we\'ll pro-rate any difference.',
  },
  {
    q: 'What happens after the 14-day trial?',
    a: 'At the end of your trial, you\'ll be prompted to choose a paid plan. If you don\'t add a payment method, your account moves to a read-only state — your data is safe and you can reactivate at any time.',
  },
  {
    q: 'Are there setup or onboarding fees?',
    a: 'None. No setup fees, no onboarding fees, no hidden costs. The price you see is the price you pay.',
  },
  {
    q: 'Do you offer discounts for annual billing?',
    a: 'Yes — pay annually and save 20% compared to monthly billing. Toggle to annual on the pricing cards above to see the discounted rates.',
  },
  {
    q: 'Is client data secure and POPIA compliant?',
    a: 'Absolutely. NutriPlan is fully POPIA and GDPR compliant. All data is encrypted at rest and in transit, stored on South African servers, and never used to train third-party AI models.',
  },
  {
    q: 'Can I add more practitioners to the Clinic plan?',
    a: 'The Clinic plan includes up to 10 practitioners. If you need more, contact our sales team for custom enterprise pricing.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="rounded-[12px] overflow-hidden transition-all duration-200"
      style={{ border: '1.5px solid #E2E8F0' }}
    >
      <button
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 bg-white cursor-pointer border-0 font-sans"
        onClick={() => setOpen(!open)}
        style={{ color: '#0F172A' }}
      >
        <span className="font-semibold text-[14.5px]">{q}</span>
        <span
          className="text-[#16A34A] text-[18px] font-bold flex-shrink-0 transition-transform duration-200"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 bg-white">
          <p className="text-[13.5px] text-[#64748B] leading-[1.75]">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[70px]">
        {/* Header */}
        <section
          className="py-20 px-8 text-center"
          style={{ background: 'linear-gradient(180deg,#fff 0%,#F8FAFC 100%)' }}
        >
          <div className="max-w-[640px] mx-auto">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div
                className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-4"
                style={{ background: '#F0FDF4', border: '1px solid #DCFCE7', color: '#16A34A', letterSpacing: '1px' }}
              >
                Pricing
              </div>
              <h1
                className="font-display font-extrabold text-[#0F172A] leading-[1.12] mb-4"
                style={{ fontSize: 'clamp(32px,4.5vw,56px)', letterSpacing: '-1.5px' }}
              >
                Pricing that grows{' '}
                <span style={{ color: '#16A34A' }}>with your practice</span>
              </h1>
              <p className="text-[17px] text-[#64748B] leading-[1.8]">
                All plans include a 14-day free trial. No credit card required to start.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing component */}
        <Pricing />

        {/* FAQ */}
        <section className="py-20 px-8 bg-white">
          <div className="max-w-[780px] mx-auto">
            <h2
              className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-10 text-center"
              style={{ fontSize: 'clamp(24px,2.8vw,38px)', letterSpacing: '-1px' }}
            >
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          className="py-20 px-8 text-center"
          style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}
        >
          <div className="max-w-[520px] mx-auto">
            <h2 className="font-display font-extrabold text-[#0F172A] text-[28px] mb-3" style={{ letterSpacing: '-0.8px' }}>
              Still have questions?
            </h2>
            <p className="text-[15px] text-[#64748B] mb-6">
              Our team is happy to help. Book a 15-minute demo and we&apos;ll walk you through everything.
            </p>
            <a
              href="/demo"
              className="inline-block px-8 py-4 rounded-[10px] font-semibold text-[14.5px] text-white no-underline transition-all duration-200"
              style={{ background: '#16A34A', boxShadow: '0 6px 22px rgba(22,163,74,.38)' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Book a Demo →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
