"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{ position:"sticky",top:0,zIndex:50,background:"#fff",borderBottom:"1px solid #E2E8F0",padding:"0 24px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:64 }}>
        <a href="/" style={{ fontWeight:800,fontSize:20,color:"#15803D" }}>🌿 NutriPlan</a>
        <div style={{ display:"flex",gap:32,alignItems:"center" }}>
          {["Features","Pricing","About"].map(l=>(
            <a key={l} href={`/${l.toLowerCase()}`} style={{ fontSize:15,color:"#475569",fontWeight:500 }}>{l}</a>
          ))}
        </div>
        <div style={{ display:"flex",gap:12,alignItems:"center" }}>
          <a href="https://app.nutriplan.co.za/login" style={{ fontSize:15,color:"#475569",fontWeight:500 }}>Log in</a>
          <a href="https://app.nutriplan.co.za/register" style={{ background:"#15803D",color:"#fff",padding:"8px 18px",borderRadius:8,fontWeight:600,fontSize:15 }}>Start Free Trial</a>
        </div>
      </div>
    </nav>
  );
}
