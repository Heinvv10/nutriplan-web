'use client'

import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { motion } from 'framer-motion'

const team = [
  { name: 'Lena Müller', role: 'CEO & Co-Founder', emoji: '👩‍💼', bio: 'Former dietitian with 10+ years in clinical nutrition. Built NutriPlan to solve her own admin nightmare.' },
  { name: 'James Okafor', role: 'CTO & Co-Founder', emoji: '👨‍💻', bio: 'Ex-Google engineer obsessed with building tools that practitioners actually love to use.' },
  { name: 'Fatima Al-Hassan', role: 'Head of Product', emoji: '👩‍🎨', bio: 'Spent 8 years designing health platforms. Believes great UX is the foundation of client compliance.' },
  { name: 'Sipho Dlamini', role: 'Head of Growth', emoji: '🚀', bio: 'Grew two health-tech startups from zero to 50K users. Passionate about Africa-first digital health.' },
]

const values = [
  { icon: '🌍', title: 'Built for Africa, ready for the world', desc: 'We started in South Africa because we understood the unique challenges here — food culture, currency, regulations — and built a platform that works everywhere.' },
  { icon: '🤝', title: 'Practitioners first', desc: 'Every feature we build is validated with real dietitians and coaches. We don\'t ship what sounds good in a boardroom — we ship what works in the clinic.' },
  { icon: '🔒', title: 'Privacy by design', desc: 'POPIA and GDPR compliant from day one. Your client data is encrypted, yours to control, and never sold or used to train third-party AI models.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[70px]">
        {/* Hero */}
        <section
          className="py-24 px-8 text-center"
          style={{ background: 'linear-gradient(180deg,#fff 0%,#F0FDF4 100%)' }}
        >
          <div className="max-w-[760px] mx-auto">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div
                className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-4"
                style={{ background: '#F0FDF4', border: '1px solid #DCFCE7', color: '#16A34A', letterSpacing: '1px' }}
              >
                Our story
              </div>
              <h1
                className="font-display font-extrabold text-[#0F172A] leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(32px,4.5vw,58px)', letterSpacing: '-1.5px' }}
              >
                We&apos;re on a mission to make{' '}
                <span style={{ color: '#16A34A' }}>nutrition care accessible</span>
              </h1>
              <p className="text-[17px] text-[#64748B] leading-[1.8] max-w-[600px] mx-auto">
                NutriPlan was born in 2022 when our co-founder — a practising dietitian — spent six hours on a Sunday building meal plans in spreadsheets. There had to be a better way.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 px-8 bg-white">
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2
                className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-5"
                style={{ fontSize: 'clamp(26px,3vw,40px)', letterSpacing: '-1px' }}
              >
                Turning admin time into client time
              </h2>
              <p className="text-[15.5px] text-[#64748B] leading-[1.8] mb-4">
                The average nutrition professional spends 40% of their working week on admin — creating plans, sending follow-ups, chasing invoices. That&apos;s time stolen from clients who need them.
              </p>
              <p className="text-[15.5px] text-[#64748B] leading-[1.8]">
                NutriPlan automates the busywork so practitioners can do what they trained years to do: change lives through better nutrition.
              </p>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-5"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {[
                { num: '2022', label: 'Founded in Cape Town' },
                { num: '12K+', label: 'Active practitioners' },
                { num: '180K+', label: 'Clients served' },
                { num: '4.9★', label: 'App Store rating' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="p-6 rounded-[16px] text-center"
                  style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <div
                    className="font-display font-extrabold text-[32px] mb-1"
                    style={{ color: '#16A34A', letterSpacing: '-1px' }}
                  >
                    {s.num}
                  </div>
                  <div className="text-[12.5px] text-[#64748B]">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-8" style={{ background: '#F8FAFC' }}>
          <div className="max-w-[1100px] mx-auto">
            <h2
              className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-12 text-center"
              style={{ fontSize: 'clamp(26px,3vw,40px)', letterSpacing: '-1px' }}
            >
              What we stand for
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  className="p-8 rounded-[16px] bg-white"
                  style={{ border: '1.5px solid #E2E8F0' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="text-[36px] mb-4">{v.icon}</div>
                  <h3 className="font-bold text-[16px] text-[#0F172A] mb-2">{v.title}</h3>
                  <p className="text-[13.5px] text-[#64748B] leading-[1.75]">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-8 bg-white">
          <div className="max-w-[1100px] mx-auto">
            <h2
              className="font-display font-extrabold text-[#0F172A] leading-[1.15] mb-12 text-center"
              style={{ fontSize: 'clamp(26px,3vw,40px)', letterSpacing: '-1px' }}
            >
              Meet the team
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  className="p-7 rounded-[16px] text-center"
                  style={{ background: '#F8FAFC', border: '1.5px solid #E2E8F0' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-[30px] mx-auto mb-4"
                    style={{ background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', border: '1px solid #DCFCE7' }}
                  >
                    {member.emoji}
                  </div>
                  <div className="font-bold text-[15px] text-[#0F172A] mb-1">{member.name}</div>
                  <div className="text-[12px] text-[#16A34A] font-semibold mb-3">{member.role}</div>
                  <p className="text-[13px] text-[#64748B] leading-[1.7]">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
