export default function TrustBar() {
  const logos = ['NutraCare', 'HealthFirst', 'WellPath', 'FitLife Co.', 'MindBody', 'VitaPlus']

  return (
    <div className="bg-[#0F172A] py-[44px] px-8 text-center">
      <div className="max-w-[980px] mx-auto">
        <div
          className="text-[11.5px] font-semibold uppercase mb-7"
          style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '2.5px' }}
        >
          Trusted by nutrition professionals worldwide
        </div>
        <div className="flex items-center justify-center gap-[52px] flex-wrap">
          {logos.map((logo) => (
            <div
              key={logo}
              className="text-[18px] font-extrabold font-display transition-colors duration-200 cursor-default"
              style={{ letterSpacing: '-0.5px', color: 'rgba(255,255,255,0.3)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.65)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
