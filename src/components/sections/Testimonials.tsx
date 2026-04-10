const TESTIMONIALS = [
  {
    quote:"I used to spend 3 hours creating meal plans manually. NutriPlan does it in seconds — my clients love the WhatsApp updates.",
    name:"Dr. Anele Khumalo",
    credential:"RD, Cape Town",
    initials:"AK",
  },
  {
    quote:"The billing module alone saved me 5 hours a month. Everything is in one place and my clients pay faster.",
    name:"Samantha Nel",
    credential:"Sports Nutritionist, Johannesburg",
    initials:"SN",
  },
  {
    quote:"Finally a platform designed for SA dietitians. The HPCSA-compliant templates are a game-changer.",
    name:"Nicolette van der Merwe",
    credential:"Dietitian, Pretoria",
    initials:"NV",
  },
];

export default function Testimonials() {
  return (
    <section style={{ background:"#F8FAFC",padding:"96px 24px",borderTop:"1px solid #E2E8F0" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ textAlign:"center",marginBottom:56 }}>
          <div style={{ display:"inline-flex",alignItems:"center",background:"#F0FDF4",border:"1px solid #DCFCE7",borderRadius:999,padding:"6px 14px",fontSize:13,color:"#15803D",fontWeight:600,marginBottom:16 }}>What practitioners say</div>
          <h2 style={{ fontSize:36,fontWeight:800,color:"#0F172A",margin:0 }}>Loved by SA dietitians</h2>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24 }}>
          {TESTIMONIALS.map(t=>(
            <div key={t.name} style={{ background:"#fff",borderRadius:20,border:"1px solid #E2E8F0",padding:28,boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize:20,marginBottom:12 }}>⭐⭐⭐⭐⭐</div>
              <p style={{ fontSize:15,color:"#475569",lineHeight:1.7,fontStyle:"italic",margin:"0 0 20px" }}>"{t.quote}"</p>
              <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                <div style={{ width:40,height:40,borderRadius:"50%",background:"#15803D",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,flexShrink:0 }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize:14,fontWeight:700,color:"#0F172A" }}>{t.name}</div>
                  <div style={{ fontSize:12,color:"#94A3B8" }}>{t.credential}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
