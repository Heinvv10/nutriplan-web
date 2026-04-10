export default function LogoBar() {
  const logos = ["HPCSA Certified","ADSA Partner","Discovery Health","Momentum Wellness","Netcare","Life Healthcare"];
  return (
    <section style={{ background:"#F8FAFC",borderTop:"1px solid #E2E8F0",borderBottom:"1px solid #E2E8F0",padding:"28px 24px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",textAlign:"center" }}>
        <p style={{ fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:2,textTransform:"uppercase",marginBottom:20 }}>Trusted by nutrition professionals across South Africa</p>
        <div style={{ display:"flex",justifyContent:"center",flexWrap:"wrap",gap:40 }}>
          {logos.map(l=>(
            <span key={l} style={{ fontSize:14,fontWeight:700,color:"#CBD5E1",letterSpacing:0.5 }}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
