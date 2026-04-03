const LOGOS = [
  'HPCSA Certified',
  'ADSA Partner',
  'Discovery Health',
  'Momentum Wellness',
  'Netcare',
  'Life Healthcare',
]

export default function LogoBar() {
  return (
    <div
      className="py-10"
      style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p
          className="text-center text-xs font-semibold uppercase tracking-widest mb-6"
          style={{ color: '#94A3B8' }}
        >
          Trusted by nutrition professionals across South Africa
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {LOGOS.map(l => (
            <span key={l} className="text-sm font-bold" style={{ color: '#CBD5E1', letterSpacing: '-0.2px' }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
