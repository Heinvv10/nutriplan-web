export default function Hero() {
  return (
    <section style={{ background:"#fff",padding:"80px 24px 96px",minHeight:"90vh",display:"flex",alignItems:"center" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"center",width:"100%" }}>
        {/* LEFT */}
        <div>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"#F0FDF4",border:"1px solid #BBF7D0",borderRadius:999,padding:"6px 14px",fontSize:13,color:"#15803D",fontWeight:600,marginBottom:24 }}>
            🌿 Trusted by 2,400+ dietitians
          </div>
          <h1 style={{ fontSize:52,fontWeight:800,lineHeight:1.1,color:"#0F172A",margin:"0 0 20px" }}>
            The smarter way to run your <span style={{ color:"#15803D" }}>nutrition practice</span>
          </h1>
          <p style={{ fontSize:18,color:"#475569",lineHeight:1.7,margin:"0 0 36px",maxWidth:480 }}>
            AI-powered meal plans, progress tracking, and client management — built for South African dietitians.
          </p>
          <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:36 }}>
            <a href="https://app.nutriplan.co.za/register" style={{ background:"#15803D",color:"#fff",padding:"14px 28px",borderRadius:8,fontWeight:700,fontSize:16,display:"inline-flex",alignItems:"center",gap:8 }}>Start Free Trial →</a>
            <a href="/demo" style={{ border:"1.5px solid #E2E8F0",color:"#0F172A",padding:"14px 28px",borderRadius:8,fontWeight:600,fontSize:16 }}>Watch Demo</a>
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:12 }}>
            <div style={{ display:"flex" }}>
              {["RD","SN","NC","CD","WC"].map((i,idx)=>(
                <div key={i} style={{ width:36,height:36,borderRadius:"50%",background:"#15803D",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,border:"2px solid #fff",marginLeft:idx>0?-8:0 }}>{i}</div>
              ))}
            </div>
            <span style={{ fontSize:14,color:"#475569" }}>⭐ 4.9/5 from 2,400+ reviews</span>
          </div>
        </div>

        {/* RIGHT — Fake browser/dashboard */}
        <div style={{ borderRadius:16,overflow:"hidden",boxShadow:"0 24px 64px rgba(0,0,0,0.12)",border:"1px solid #E2E8F0" }}>
          {/* Browser bar */}
          <div style={{ background:"#F1F5F9",padding:"10px 16px",display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ width:10,height:10,borderRadius:"50%",background:"#EF4444" }} />
            <div style={{ width:10,height:10,borderRadius:"50%",background:"#F59E0B" }} />
            <div style={{ width:10,height:10,borderRadius:"50%",background:"#22C55E" }} />
            <div style={{ flex:1,background:"#fff",borderRadius:6,padding:"4px 12px",fontSize:12,color:"#64748B",marginLeft:8 }}>app.nutriplan.co.za/dashboard</div>
          </div>
          {/* Dashboard content */}
          <div style={{ background:"#fff",padding:24 }}>
            <p style={{ fontSize:18,fontWeight:700,color:"#0F172A",marginBottom:4 }}>Good morning, Dr. Roberts 👋</p>
            <p style={{ fontSize:13,color:"#94A3B8",marginBottom:20 }}>Thursday, 3 April 2026</p>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:24 }}>
              {[["12","Active Clients"],["3","Plans Due"],["2","Appointments"]].map(([n,l])=>(
                <div key={l} style={{ background:"#F8FAFC",borderRadius:10,padding:"14px 12px",textAlign:"center",border:"1px solid #E2E8F0" }}>
                  <div style={{ fontSize:22,fontWeight:800,color:"#15803D" }}>{n}</div>
                  <div style={{ fontSize:11,color:"#64748B",marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize:12,fontWeight:700,color:"#94A3B8",textTransform:"uppercase",letterSpacing:1,marginBottom:12 }}>Recent Clients</p>
            {[
              {name:"Sarah Johnson",goal:"Weight Loss",status:"On Track",green:true},
              {name:"James Peters",goal:"Muscle Gain",status:"Review",green:false},
              {name:"Anele Khumalo",goal:"Diabetes Mgmt",status:"On Track",green:true},
            ].map(c=>(
              <div key={c.name} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #F1F5F9" }}>
                <div>
                  <div style={{ fontSize:13,fontWeight:600,color:"#0F172A" }}>{c.name}</div>
                  <div style={{ fontSize:11,color:"#94A3B8" }}>{c.goal}</div>
                </div>
                <span style={{ fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:999,background:c.green?"#F0FDF4":"#FEF9C3",color:c.green?"#15803D":"#92400E" }}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
