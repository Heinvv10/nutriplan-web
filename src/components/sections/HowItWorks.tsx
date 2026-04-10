const STEPS = [
  { num:"1", title:"Sign up in 2 minutes", desc:"Create your account and connect your first client." },
  { num:"2", title:"Build AI meal plans", desc:"Tell our AI your client's goals. Get a personalised plan in seconds." },
  { num:"3", title:"Share and track", desc:"Send the plan via WhatsApp. Watch your client's progress in real time." },
  { num:"4", title:"Get paid", desc:"Invoice automatically. Clients pay online. You get notified." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background:"#F8FAFC",padding:"96px 24px",borderTop:"1px solid #E2E8F0" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ textAlign:"center",marginBottom:56 }}>
          <div style={{ display:"inline-flex",alignItems:"center",background:"#F0FDF4",border:"1px solid #DCFCE7",borderRadius:999,padding:"6px 14px",fontSize:13,color:"#15803D",fontWeight:600,marginBottom:16 }}>How It Works</div>
          <h2 style={{ fontSize:36,fontWeight:800,color:"#0F172A",margin:"0 0 12px" }}>Get started in 4 easy steps</h2>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24 }}>
          {STEPS.map(step=>(
            <div key={step.num} style={{ textAlign:"center" }}>
              <div style={{ width:60,height:60,borderRadius:"50%",background:"#15803D",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:800,margin:"0 auto 16px" }}>{step.num}</div>
              <h3 style={{ fontSize:16,fontWeight:700,color:"#0F172A",margin:"0 0 8px" }}>{step.title}</h3>
              <p style={{ fontSize:14,color:"#475569",margin:0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
