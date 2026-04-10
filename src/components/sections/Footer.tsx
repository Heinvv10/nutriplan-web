export default function Footer() {
  return (
    <footer style={{ background:"#0F172A",color:"#fff",padding:"64px 24px 32px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:40,marginBottom:40 }}>
          {/* Product */}
          <div>
            <div style={{ fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:16,color:"#E2E8F0" }}>Product</div>
            <div style={{ display:"flex",flexDirection:"column" as const,gap:10 }}>
              {["Features","Pricing","Security","Enterprise"].map(l=>(
                <a key={l} href="#" style={{ fontSize:14,color:"#CBD5E1",textDecoration:"none" }}>{l}</a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div style={{ fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:16,color:"#E2E8F0" }}>Company</div>
            <div style={{ display:"flex",flexDirection:"column" as const,gap:10 }}>
              {["About","Blog","Careers","Contact"].map(l=>(
                <a key={l} href="#" style={{ fontSize:14,color:"#CBD5E1",textDecoration:"none" }}>{l}</a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <div style={{ fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:16,color:"#E2E8F0" }}>Support</div>
            <div style={{ display:"flex",flexDirection:"column" as const,gap:10 }}>
              {["Help Center","Documentation","API Docs","Contact Support"].map(l=>(
                <a key={l} href="#" style={{ fontSize:14,color:"#CBD5E1",textDecoration:"none" }}>{l}</a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:16,color:"#E2E8F0" }}>Legal</div>
            <div style={{ display:"flex",flexDirection:"column" as const,gap:10 }}>
              {["Privacy","Terms","Security","Compliance"].map(l=>(
                <a key={l} href="#" style={{ fontSize:14,color:"#CBD5E1",textDecoration:"none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop:"1px solid #1E293B",paddingTop:24,textAlign:"center",fontSize:14,color:"#64748B" }}>
          © 2026 NutriPlan. All rights reserved. Built for South African dietitians.
        </div>
      </div>
    </footer>
  );
}
