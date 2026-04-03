'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const NAV_LINKS = ['Features', 'Pricing', 'About', 'Resources'] as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-sm' : ''}`}
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline flex-shrink-0 mr-10">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #15803D, #22C55E)' }}
          >
            N
          </div>
          <span className="font-bold text-[17px]" style={{ color: '#0F172A', letterSpacing: '-0.3px' }}>
            Nutri<span style={{ color: '#15803D' }}>Plan</span>
          </span>
        </Link>

        {/* Desktop nav links — centered */}
        <ul className="hidden md:flex items-center gap-1 list-none flex-1">
          {NAV_LINKS.map(label => (
            <li key={label}>
              <Link
                href={`#${label.toLowerCase()}`}
                className="block px-3.5 py-2 text-sm font-medium no-underline rounded-lg transition-colors text-slate-500 hover:text-green-700 hover:bg-green-50"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <a
            href="https://app.nutriplan.co.za/login"
            className="px-4 py-2 text-sm font-medium no-underline rounded-lg transition-colors"
            style={{ color: '#475569' }}
          >
            Login
          </a>
          <a
            href="https://app.nutriplan.co.za/register"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
            style={{ background: '#15803D', boxShadow: '0 2px 8px rgba(21,128,61,0.3)' }}
          >
            Start Free Trial
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden ml-auto items-center gap-2">
          <a
            href="https://app.nutriplan.co.za/login"
            className="px-3.5 py-2 text-sm font-medium no-underline rounded-lg"
            style={{ color: '#475569', border: '1px solid #E2E8F0' }}
          >
            Login
          </a>
          <button
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="p-2 rounded-lg"
            style={{ border: '1px solid #E2E8F0' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round">
              {open
                ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white px-6 py-4 flex flex-col gap-1" style={{ borderTop: '1px solid #E2E8F0' }}>
          {NAV_LINKS.map(label => (
            <Link
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-600 no-underline rounded-lg transition-colors hover:bg-green-50 hover:text-green-700"
            >
              {label}
            </Link>
          ))}
          <div className="pt-3 mt-1" style={{ borderTop: '1px solid #E2E8F0' }}>
            <a
              href="https://app.nutriplan.co.za/register"
              className="block text-center py-3 rounded-xl text-sm font-semibold text-white no-underline"
              style={{ background: '#15803D' }}
            >
              Start Free Trial →
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
