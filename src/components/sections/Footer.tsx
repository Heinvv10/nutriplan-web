const LINK_GROUPS = [
  { heading: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Roadmap'] },
  { heading: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Contact'] },
  { heading: 'Legal',   links: ['Privacy Policy', 'Terms of Service', 'POPIA', 'GDPR', 'Security'] },
] as const

export default function Footer() {
  return (
    <footer style={{ background: '#0F172A', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg,#15803D,#22C55E)' }}
              >
                N
              </div>
              <span className="font-bold text-white">NutriPlan</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)', maxWidth: '180px' }}>
              The all-in-one nutrition platform for modern South African practitioners.
            </p>
          </div>

          {/* Link groups */}
          {LINK_GROUPS.map(g => (
            <div key={g.heading}>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                {g.heading}
              </div>
              <ul className="space-y-3 list-none">
                {g.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm no-underline transition-colors text-white/45 hover:text-white/80"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © 2026 NutriPlan. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#22C55E', animation: 'pulse-dot 2s infinite' }}
            />
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
