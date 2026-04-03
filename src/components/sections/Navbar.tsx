'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[70px] flex items-center transition-shadow duration-200 ${
        scrolled ? 'shadow-soft' : ''
      }`}
      style={{
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(226,232,240,0.8)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-8 w-full flex items-center gap-9">
        <Link href="/" className="flex items-center gap-2.5 font-display font-bold text-[21px] text-navy no-underline flex-shrink-0">
          <div
            className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white text-[17px]"
            style={{
              background: 'linear-gradient(135deg,#16A34A,#22C55E)',
              boxShadow: '0 4px 14px rgba(22,163,74,.35)',
            }}
          >
            🥗
          </div>
          <span>
            Nutri<span className="text-[#16A34A]">Plan</span>
          </span>
        </Link>

        <ul className="flex items-center gap-0.5 list-none m-0 p-0">
          {[
            { label: 'About', href: '/about' },
            { label: 'Features', href: '/features' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Demo', href: '/demo' },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block px-[15px] py-[7px] rounded-lg text-[14.5px] font-medium text-[#334155] no-underline transition-all duration-200 hover:bg-[#F0FDF4] hover:text-[#16A34A]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2.5">
          <button className="px-[18px] py-2 rounded-lg border-0 text-[14.5px] font-medium cursor-pointer text-[#334155] bg-transparent transition-all duration-200 hover:bg-[#F8FAFC] hover:text-navy font-sans">
            Log In
          </button>
          <button
            className="px-5 py-[9px] rounded-[9px] border-0 bg-[#16A34A] text-white text-[14.5px] font-semibold cursor-pointer transition-all duration-200 font-sans"
            style={{ boxShadow: '0 4px 14px rgba(22,163,74,.32)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#15803D'
              e.currentTarget.style.boxShadow = '0 6px 22px rgba(22,163,74,.44)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#16A34A'
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(22,163,74,.32)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Start Free Trial →
          </button>
        </div>
      </div>
    </nav>
  )
}
