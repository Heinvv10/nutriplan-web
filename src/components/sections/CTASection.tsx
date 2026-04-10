export default function CTASection() {
  return (
    <section style={{ background:"linear-gradient(135deg, #0F172A 0%, #14532D 100%)",padding:"96px 24px",textAlign:"center" }}>
      <div style={{ maxWidth:680,margin:"0 auto" }}>
        <h2 style={{ fontSize:40,fontWeight:800,color:"#fff",margin:"0 0 16px",lineHeight:1.1 }}>
          Ready to transform your practice?
        </h2>
        <p style={{ fontSize:18,color:"rgba(255,255,255,0.70)",margin:"0 0 40px",lineHeight:1.6 }}>
          Join 2,400+ South African dietitians who save hours every week with NutriPlan.
        </p>
        <div style={{ display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap" }}>
          <a
            href="https://app.nutriplan.co.za/register"
            style={{ background:"#22C55E",color:"#fff",padding:"14px 32px",borderRadius:10,fontWeight:700,fontSize:16,display:"inline-flex",alignItems:"center",gap:8 }}
          >
            Start Free Trial →
          </a>
          <a
            href="/demo"
            style={{ background:"rgba(255,255,255,0.10)",color:"#fff",padding:"14px 32px",borderRadius:10,fontWeight:600,fontSize:16,border:"1px solid rgba(255,255,255,0.20)" }}
          >
            Watch Demo
          </a>
        </div>
        <p style={{ fontSize:13,color:"rgba(255,255,255,0.45)",marginTop:24 }}>
          No credit card required · Free 14-day trial · Cancel anytime
        </p>
      </div>
    </section>
  );
}
