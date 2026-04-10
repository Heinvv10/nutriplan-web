const PLANS = [
  {
    name:"Starter",
    price:"R499",
    period:"/mo",
    features:["20 clients","AI meal plans","Progress tracking","Email support"],
    cta:"Get Started",
    highlighted:false,
  },
  {
    name:"Professional",
    price:"R999",
    period:"/mo",
    features:["Unlimited clients","Everything in Starter","Smart scheduling","WhatsApp reminders","Billing & invoicing","Priority support"],
    cta:"Start Free Trial",
    highlighted:true,
  },
  {
    name:"Enterprise",
    price:"Custom",
    period:"",
    features:["Everything in Professional","Multi-practitioner","Custom branding","Dedicated success manager"],
    cta:"Contact Sales",
    highlighted:false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ background:"#fff",padding:"96px 24px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ textAlign:"center",marginBottom:56 }}>
          <div style={{ display:"inline-flex",alignItems:"center",background:"#F0FDF4",border:"1px solid #DCFCE7",borderRadius:999,padding:"6px 14px",fontSize:13,color:"#15803D",fontWeight:600,marginBottom:16 }}>Pricing</div>
          <h2 style={{ fontSize:36,fontWeight:800,color:"#0F172A",margin:"0 0 12px" }}>Simple, transparent pricing</h2>
          <p style={{ fontSize:16,color:"#475569",margin:0 }}>Start free. Upgrade when you're ready.</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:24,alignItems:"center" }}>
          {PLANS.map(plan=>(
            <div
              key={plan.name}
              style={{
                background:"#fff",
                borderRadius:20,
                border:plan.highlighted?"2px solid #15803D":"1px solid #E2E8F0",
                padding:"32px 28px",
                boxShadow:plan.highlighted?"0 8px 32px rgba(21,128,61,0.15)":"0 2px 8px rgba(0,0,0,0.04)",
                transform:plan.highlighted?"scale(1.05)":"scale(1)",
                position:"relative" as const,
              }}
            >
              {plan.highlighted && (
                <div style={{ position:"absolute" as const,top:-14,left:"50%",transform:"translateX(-50%)",background:"#15803D",color:"#fff",fontSize:12,fontWeight:700,padding:"4px 16px",borderRadius:999,whiteSpace:"nowrap" as const }}>
                  Most Popular
                </div>
              )}
              <div style={{ fontSize:16,fontWeight:700,color:"#0F172A",marginBottom:8 }}>{plan.name}</div>
              <div style={{ display:"flex",alignItems:"baseline",gap:4,marginBottom:24 }}>
                <span style={{ fontSize:36,fontWeight:800,color:plan.highlighted?"#15803D":"#0F172A" }}>{plan.price}</span>
                {plan.period && <span style={{ fontSize:14,color:"#94A3B8" }}>{plan.period}</span>}
              </div>
              <div style={{ display:"flex",flexDirection:"column" as const,gap:10,marginBottom:28 }}>
                {plan.features.map(f=>(
                  <div key={f} style={{ display:"flex",alignItems:"center",gap:8,fontSize:14,color:"#475569" }}>
                    <span style={{ color:"#15803D",fontWeight:700 }}>✓</span> {f}
                  </div>
                ))}
              </div>
              <a
                href={plan.highlighted?"https://app.nutriplan.co.za/register":"#"}
                style={{
                  display:"block",
                  textAlign:"center" as const,
                  padding:"12px 20px",
                  borderRadius:10,
                  fontWeight:700,
                  fontSize:15,
                  background:plan.highlighted?"#15803D":"transparent",
                  color:plan.highlighted?"#fff":"#15803D",
                  border:plan.highlighted?"none":"2px solid #15803D",
                  cursor:"pointer",
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
