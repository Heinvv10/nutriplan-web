'use client'

import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { motion } from 'framer-motion'

const featureGroups = [
  {
    heading: 'AI-Powered Planning',
    icon: '🤖',
    color: '#16A34A',
    features: [
      { title: 'AI Meal Plan Generator', desc: 'Describe your client\'s goals, restrictions, and preferences. NutriPlan\'s AI generates a complete weekly plan in under 10 seconds, balanced to exact macro targets.' },
      { title: 'Smart Food Substitutions', desc: 'AI automatically suggests culturally appropriate swaps when clients dislike or can\'t access a specific ingredient — no more manual reworking.' },
      { title: 'Recipe Intelligence', desc: 'Over 50,000 recipes with full macro breakdowns. The AI selects recipes that match your client\'s taste profile and nutritional goals simultaneously.' },
    ],
  },
  {
    heading: 'Client Management',
    icon: '👥',
    color: '#0EA5E9',
    features: [
      { title: 'Intake Forms & Onboarding', desc: 'Fully customisable intake forms capture allergies, goals, lifestyle, and dietary history before the first session. No more repeated questioning.' },
      { title: 'Progress Tracking Dashboard', desc: 'Weight, measurements, energy levels, and adherence scores displayed in beautiful charts your clients can share on social media.' },
      { title: 'In-App Messaging', desc: 'Secure HIPAA-compliant messaging between you and your clients, with read receipts and automatic follow-up reminders.' },
    ],
  },
  {
    heading: 'Practice Operations',
    icon: '⚙️',
    color: '#8B5CF6',
    features: [
      { title: 'Scheduling & Appointments', desc: 'Integrated calendar with client self-booking, automated reminders via WhatsApp and email, and no-show tracking.' },
      { title: 'Invoicing & Payments', desc: 'Professional PDF invoices, online payment collection, automated recurring billing, and full financial reporting.' },
      { title: 'Branded Client Portal', desc: 'Your clients see your logo, your colours, your domain — a fully white-labelled experience that reinforces your brand.' },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[70px]">
        {/* Hero */}
        <section
          className="py-24 px-8 text-center"
          style={{ background: 'linear-gradient(180deg,#fff 0%,#F0FDF4 100%)' }}
        >
          <div className="max-w-[720px] mx-auto">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div
                className="inline-block text-[12px] font-bold uppercase px-[13px] py-[5px] rounded-full mb-4"
                style={{ background: '#F0FDF4', border: '1px solid #DCFCE7', color: '#16A34A', letterSpacing: '1px' }}
              >
                Features
              </div>
              <h1
                className="font-display font-extrabold text-[#0F172A] leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(32px,4.5vw,56px)', letterSpacing: '-1.5px' }}
              >
                Everything your practice needs,{' '}
                <span style={{ color: '#16A34A' }}>nothing it doesn&apos;t</span>
              </h1>
              <p className="text-[17px] text-[#64748B] leading-[1.8] max-w-[560px] mx-auto">
                A deep dive into every feature NutriPlan offers — built by nutritionists, for nutritionists.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Feature groups */}
        {featureGroups.map((group, gi) => (
          <section
            key={group.heading}
            className="py-20 px-8"
            style={{ background: gi % 2 === 0 ? '#fff' : '#F8FAFC' }}
          >
            <div className="max-w-[1100px] mx-auto">
              <motion.div
                className="flex items-center gap-3 mb-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div
                  className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[22px]"
                  style={{ background: `${group.color}18`, border: `1.5px solid ${group.color}30` }}
                >
                  {group.icon}
                </div>
                <h2
                  className="font-display font-extrabold text-[#0F172A]"
                  style={{ fontSize: 'clamp(22px,2.5vw,34px)', letterSpacing: '-0.8px' }}
                >
                  {group.heading}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    className="p-7 rounded-[16px] transition-all duration-300 cursor-default"
                    style={{ background: gi % 2 === 0 ? '#F8FAFC' : '#fff', border: '1.5px solid #E2E8F0' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = group.color
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,.09)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#E2E8F0'
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div
                      className="inline-block w-2 h-2 rounded-full mb-4"
                      style={{ background: group.color }}
                    />
                    <h3 className="font-bold text-[15.5px] text-[#0F172A] mb-2">{f.title}</h3>
                    <p className="text-[13.5px] text-[#64748B] leading-[1.75]">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA strip */}
        <section
          className="py-20 px-8 text-center"
          style={{ background: '#0F172A' }}
        >
          <div className="max-w-[600px] mx-auto">
            <h2
              className="font-display font-extrabold text-white leading-[1.15] mb-4"
              style={{ fontSize: 'clamp(26px,3vw,40px)', letterSpacing: '-1px' }}
            >
              Ready to experience it for yourself?
            </h2>
            <p className="text-[15.5px] mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Start a free 14-day trial. No credit card required.
            </p>
            <button
              className="px-8 py-4 rounded-[10px] border-0 font-semibold text-[15px] text-white cursor-pointer font-sans transition-all duration-200"
              style={{ background: 'linear-gradient(135deg,#16A34A,#22C55E)', boxShadow: '0 6px 22px rgba(22,163,74,.38)' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 10px 32px rgba(22,163,74,.5)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.38)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Start Free Trial →
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
