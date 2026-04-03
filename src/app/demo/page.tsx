'use client'

import { useState } from 'react'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { motion } from 'framer-motion'

type FormData = {
  name: string
  email: string
  practiceSize: string
  message: string
}

const practiceSizes = [
  '1 — Solo practitioner',
  '2–5 practitioners',
  '6–10 practitioners',
  '10+ practitioners / Clinic',
]

export default function DemoPage() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', practiceSize: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In a real app this would POST to an API route
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />
      <main className="pt-[70px]">
        <section
          className="min-h-screen py-24 px-8"
          style={{ background: 'linear-gradient(180deg,#fff 0%,#F0FDF4 60%,#DCFCE7 100%)' }}
        >
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div
                className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-5"
                style={{ background: '#F0FDF4', border: '1px solid #DCFCE7', color: '#16A34A', letterSpacing: '1px' }}
              >
                Book a demo
              </div>
              <h1
                className="font-display font-extrabold text-[#0F172A] leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(30px,4vw,50px)', letterSpacing: '-1.5px' }}
              >
                See NutriPlan in{' '}
                <span style={{ color: '#16A34A' }}>15 minutes</span>
              </h1>
              <p className="text-[16px] text-[#64748B] leading-[1.8] mb-8 max-w-[460px]">
                Book a personalised walkthrough with one of our team. We&apos;ll show you how NutriPlan fits your specific practice setup — no generic demo, just what matters to you.
              </p>

              <div className="space-y-5">
                {[
                  { icon: '⚡', title: 'Quick 15-minute session', desc: 'We respect your time. The demo is focused and to the point.' },
                  { icon: '🎯', title: 'Tailored to your practice', desc: 'Tell us your setup and we\'ll show you the features that matter most.' },
                  { icon: '🆓', title: 'Free trial immediately after', desc: 'Start your 14-day free trial the moment the demo ends.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-[11px] flex items-center justify-center text-[18px] flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', border: '1px solid #DCFCE7' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-bold text-[14px] text-[#0F172A] mb-0.5">{item.title}</div>
                      <div className="text-[13px] text-[#64748B]">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div
                className="bg-white p-9 rounded-[20px]"
                style={{ boxShadow: '0 24px 64px rgba(0,0,0,.1)', border: '1.5px solid #E2E8F0' }}
              >
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="text-[48px] mb-4">🎉</div>
                    <h2 className="font-display font-extrabold text-[#0F172A] text-[26px] mb-3" style={{ letterSpacing: '-0.8px' }}>
                      You&apos;re booked!
                    </h2>
                    <p className="text-[14.5px] text-[#64748B] leading-[1.75]">
                      We&apos;ll send a calendar invite to <strong>{form.email}</strong> shortly. See you soon!
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display font-extrabold text-[#0F172A] text-[22px] mb-1" style={{ letterSpacing: '-0.5px' }}>
                      Request your demo
                    </h2>
                    <p className="text-[13px] text-[#64748B] mb-7">We&apos;ll confirm within one business day.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#334155] mb-1.5" htmlFor="name">
                          Full name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Dr. Jane Smith"
                          value={form.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-[10px] text-[14px] text-[#0F172A] outline-none transition-all duration-200 font-sans"
                          style={{ border: '1.5px solid #E2E8F0', background: '#F8FAFC' }}
                          onFocus={(e) => { e.target.style.borderColor = '#16A34A'; e.target.style.background = '#fff' }}
                          onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.background = '#F8FAFC' }}
                        />
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#334155] mb-1.5" htmlFor="email">
                          Work email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="jane@yourpractice.co.za"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-[10px] text-[14px] text-[#0F172A] outline-none transition-all duration-200 font-sans"
                          style={{ border: '1.5px solid #E2E8F0', background: '#F8FAFC' }}
                          onFocus={(e) => { e.target.style.borderColor = '#16A34A'; e.target.style.background = '#fff' }}
                          onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.background = '#F8FAFC' }}
                        />
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#334155] mb-1.5" htmlFor="practiceSize">
                          Practice size
                        </label>
                        <select
                          id="practiceSize"
                          name="practiceSize"
                          required
                          value={form.practiceSize}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none transition-all duration-200 cursor-pointer font-sans"
                          style={{
                            border: '1.5px solid #E2E8F0',
                            background: '#F8FAFC',
                            color: form.practiceSize ? '#0F172A' : '#64748B',
                            appearance: 'none',
                          }}
                          onFocus={(e) => { e.target.style.borderColor = '#16A34A'; e.target.style.background = '#fff' }}
                          onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.background = '#F8FAFC' }}
                        >
                          <option value="" disabled>Select practice size</option>
                          {practiceSizes.map((size) => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#334155] mb-1.5" htmlFor="message">
                          Anything you&apos;d like us to focus on? (optional)
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="e.g. I'd love to see the AI meal builder and client mobile app..."
                          value={form.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-[10px] text-[14px] text-[#0F172A] outline-none transition-all duration-200 resize-none font-sans"
                          style={{ border: '1.5px solid #E2E8F0', background: '#F8FAFC' }}
                          onFocus={(e) => { e.target.style.borderColor = '#16A34A'; e.target.style.background = '#fff' }}
                          onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.background = '#F8FAFC' }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-[10px] border-0 font-semibold text-[15px] text-white cursor-pointer font-sans transition-all duration-200"
                        style={{ background: 'linear-gradient(135deg,#16A34A,#22C55E)', boxShadow: '0 6px 22px rgba(22,163,74,.38)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'; e.currentTarget.style.transform = 'translateY(0)' }}
                      >
                        Book My Demo →
                      </button>

                      <p className="text-[11.5px] text-center text-[#64748B]">
                        No spam. We&apos;ll only contact you about your demo request.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
