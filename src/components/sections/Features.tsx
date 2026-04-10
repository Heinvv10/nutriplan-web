/* Features.tsx — 4 alternating rows with inline UI mockups, pure inline styles */

function AIMealPlanMockup() {
  const meals = [
    { time:"08:00", label:"Breakfast", meal:"Greek Yoghurt Parfait", cal:320, icon:"🥣" },
    { time:"13:00", label:"Lunch",     meal:"Grilled Chicken Salad", cal:450, icon:"🥗" },
    { time:"19:00", label:"Dinner",    meal:"Baked Salmon & Quinoa", cal:580, icon:"🐟" },
    { time:"16:00", label:"Snack",     meal:"Apple & Almond Butter", cal:180, icon:"🍎" },
  ];
  const macros = [
    { label:"Calories", pct:85, color:"#15803D" },
    { label:"Protein",  pct:77, color:"#0D9488" },
    { label:"Carbs",    pct:60, color:"#2563EB" },
    { label:"Fat",      pct:55, color:"#7C3AED" },
  ];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return (
    <div style={{ background:"#fff",borderRadius:16,border:"1px solid #E2E8F0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",overflow:"hidden" }}>
      {/* Day tabs */}
      <div style={{ display:"flex",padding:"0 16px",borderBottom:"1px solid #F1F5F9" }}>
        {days.map((d,i)=>(
          <div key={d} style={{ padding:"10px 12px",fontSize:12,fontWeight:i===3?700:500,color:i===3?"#15803D":"#94A3B8",borderBottom:i===3?"2px solid #15803D":"2px solid transparent",cursor:"pointer" }}>{d}</div>
        ))}
      </div>
      {/* Meal rows */}
      <div style={{ padding:16,display:"flex",flexDirection:"column",gap:8 }}>
        {meals.map(m=>(
          <div key={m.meal} style={{ display:"flex",alignItems:"center",gap:12,padding:"10px 12px",background:"#F8FAFC",borderRadius:10,border:"1px solid #F1F5F9" }}>
            <span style={{ fontSize:20 }}>{m.icon}</span>
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ fontSize:11,color:"#94A3B8",marginBottom:2 }}>{m.time} · {m.label}</div>
              <div style={{ fontSize:13,fontWeight:600,color:"#0F172A",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{m.meal}</div>
            </div>
            <span style={{ fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:6,background:"#DCFCE7",color:"#15803D",whiteSpace:"nowrap" }}>{m.cal} kcal</span>
          </div>
        ))}
      </div>
      {/* Macro bars */}
      <div style={{ margin:"0 16px 16px",padding:12,borderRadius:10,background:"#F0FDF4",border:"1px solid #DCFCE7" }}>
        <div style={{ display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:10 }}>
          <span style={{ fontWeight:600,color:"#475569" }}>Daily Macros</span>
          <span style={{ fontWeight:700,color:"#15803D" }}>1,530 / 1,800 kcal</span>
        </div>
        {macros.map(b=>(
          <div key={b.label} style={{ marginBottom:6 }}>
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:10,marginBottom:3 }}>
              <span style={{ color:"#94A3B8" }}>{b.label}</span>
              <span style={{ color:"#475569" }}>{b.pct}%</span>
            </div>
            <div style={{ height:6,borderRadius:3,background:"#E2E8F0" }}>
              <div style={{ height:"100%",borderRadius:3,background:b.color,width:`${b.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressTrackingMockup() {
  const weeks = [68.0,67.5,67.0,66.2,65.8,65.1,64.5];
  const maxW = 68.0, minW = 64.5;
  const metrics = [
    { label:"Steps today",  val:"8,240", pct:82 },
    { label:"Water intake", val:"1.8L",  pct:72 },
    { label:"Protein goal", val:"118g",  pct:90 },
  ];
  return (
    <div style={{ background:"#fff",borderRadius:16,border:"1px solid #E2E8F0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",padding:20 }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16 }}>
        <div>
          <div style={{ fontSize:11,fontWeight:700,color:"#94A3B8",textTransform:"uppercase",letterSpacing:1,marginBottom:4 }}>Weight Progress</div>
          <div style={{ fontSize:18,fontWeight:800,color:"#0F172A" }}>Emma van Wyk</div>
        </div>
        <span style={{ fontSize:12,fontWeight:700,padding:"4px 10px",borderRadius:999,background:"#DCFCE7",color:"#15803D" }}>−3.5 kg ↓</span>
      </div>
      {/* Bar chart */}
      <div style={{ display:"flex",alignItems:"flex-end",gap:6,height:64,marginBottom:12 }}>
        {weeks.map((w,i)=>{
          const pct = ((w - minW) / (maxW - minW)) * 100;
          const isLast = i === weeks.length - 1;
          return (
            <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4 }}>
              <div style={{ width:"100%",borderRadius:"3px 3px 0 0",background:isLast?"#15803D":"#E2E8F0",height:`${Math.max(15,pct)}%`,minHeight:8 }} />
              <span style={{ fontSize:9,color:"#CBD5E1" }}>W{i+1}</span>
            </div>
          );
        })}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16 }}>
        {[["64.5 kg","Current"],["62 kg","Goal"],["21 days","Streak"]].map(([v,l])=>(
          <div key={l} style={{ padding:"10px 8px",borderRadius:8,background:"#F0FDF4",border:"1px solid #DCFCE7",textAlign:"center" }}>
            <div style={{ fontSize:12,fontWeight:700,color:"#15803D" }}>{v}</div>
            <div style={{ fontSize:10,color:"#94A3B8" }}>{l}</div>
          </div>
        ))}
      </div>
      {metrics.map(m=>(
        <div key={m.label} style={{ marginBottom:10 }}>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4 }}>
            <span style={{ color:"#475569" }}>{m.label}</span>
            <span style={{ color:"#15803D",fontWeight:600 }}>{m.val}</span>
          </div>
          <div style={{ height:6,borderRadius:3,background:"#E2E8F0" }}>
            <div style={{ height:"100%",borderRadius:3,background:"#15803D",width:`${m.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SchedulingMockup() {
  const days = ["Mon","Tue","Wed","Thu","Fri"];
  const slots = [
    { day:0,time:"09:00",name:"Sarah J.",type:"Initial consult" },
    { day:1,time:"11:00",name:"Mark T.", type:"Follow-up" },
    { day:2,time:"14:00",name:"Emma W.", type:"Review" },
    { day:3,time:"10:00",name:"James K.",type:"Initial consult" },
    { day:4,time:"15:00",name:"Leah M.", type:"Follow-up" },
  ];
  return (
    <div style={{ background:"#fff",borderRadius:16,border:"1px solid #E2E8F0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",padding:20 }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16 }}>
        <span style={{ fontSize:14,fontWeight:700,color:"#0F172A" }}>This Week</span>
        <span style={{ fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:999,background:"#DBEAFE",color:"#2563EB" }}>5 sessions</span>
      </div>
      {/* Day headers */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6,marginBottom:16 }}>
        {days.map((d,i)=>(
          <div key={d} style={{ textAlign:"center" }}>
            <div style={{ fontSize:10,color:"#94A3B8",marginBottom:4,fontWeight:500 }}>{d}</div>
            <div style={{ borderRadius:6,padding:"4px 2px",fontSize:10,fontWeight:700,background:"#DBEAFE",color:"#2563EB",border:"1px solid #BFDBFE" }}>{slots[i].time}</div>
          </div>
        ))}
      </div>
      {/* Appointment list */}
      <div style={{ display:"flex",flexDirection:"column",gap:8,marginBottom:12 }}>
        {slots.slice(0,3).map(s=>(
          <div key={s.name} style={{ display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:"#F8FAFC",borderRadius:10,border:"1px solid #F1F5F9" }}>
            <div style={{ width:28,height:28,borderRadius:"50%",background:"#2563EB",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,flexShrink:0 }}>
              {s.name.split(" ").map((n: string)=>n[0]).join("")}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12,fontWeight:600,color:"#0F172A" }}>{s.name}</div>
              <div style={{ fontSize:10,color:"#94A3B8" }}>{s.type}</div>
            </div>
            <span style={{ fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:6,background:"#DBEAFE",color:"#2563EB" }}>{s.time}</span>
          </div>
        ))}
      </div>
      {/* WhatsApp reminder */}
      <div style={{ display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:10,background:"#DCFCE7",border:"1px solid #BBF7D0" }}>
        <span style={{ fontSize:16 }}>💬</span>
        <span style={{ fontSize:11,fontWeight:600,color:"#15803D" }}>WhatsApp reminders sent to 2 clients for tomorrow</span>
      </div>
    </div>
  );
}

function BillingMockup() {
  const items = [
    { desc:"Initial consultation (60 min)", amount:"R850" },
    { desc:"Personalised meal plan × 4",   amount:"R1,200" },
    { desc:"Follow-up sessions × 2",        amount:"R1,100" },
  ];
  return (
    <div style={{ background:"#fff",borderRadius:16,border:"1px solid #E2E8F0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",padding:20 }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16 }}>
        <span style={{ fontSize:14,fontWeight:700,color:"#0F172A" }}>Invoice #NP-2024-041</span>
        <span style={{ fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:999,background:"#F0FDF4",color:"#15803D" }}>Paid ✓</span>
      </div>
      {/* Client */}
      <div style={{ display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:"#F8FAFC",borderRadius:10,border:"1px solid #F1F5F9",marginBottom:16 }}>
        <div style={{ width:32,height:32,borderRadius:"50%",background:"#7C3AED",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0 }}>CL</div>
        <div>
          <div style={{ fontSize:13,fontWeight:600,color:"#0F172A" }}>Claire Louw</div>
          <div style={{ fontSize:11,color:"#94A3B8" }}>3-month nutrition programme</div>
        </div>
      </div>
      {/* Line items */}
      <div style={{ display:"flex",flexDirection:"column",gap:8,marginBottom:16 }}>
        {items.map(item=>(
          <div key={item.desc} style={{ display:"flex",justifyContent:"space-between",fontSize:12 }}>
            <span style={{ color:"#475569" }}>{item.desc}</span>
            <span style={{ fontWeight:600,color:"#0F172A" }}>{item.amount}</span>
          </div>
        ))}
      </div>
      {/* Total */}
      <div style={{ display:"flex",justifyContent:"space-between",padding:"12px 0",borderTop:"1px solid #F1F5F9",marginBottom:16 }}>
        <span style={{ fontSize:14,fontWeight:700,color:"#0F172A" }}>Total</span>
        <span style={{ fontSize:18,fontWeight:800,color:"#7C3AED" }}>R3,150</span>
      </div>
      {/* Revenue tiles */}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8 }}>
        {[["R24,500","This month"],["R3,200","Outstanding"],["18","Clients billed"]].map(([v,l])=>(
          <div key={l} style={{ padding:"10px 8px",borderRadius:8,background:"#F5F3FF",border:"1px solid #DDD6FE",textAlign:"center" }}>
            <div style={{ fontSize:12,fontWeight:700,color:"#7C3AED" }}>{v}</div>
            <div style={{ fontSize:10,color:"#94A3B8" }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const FEATURES = [
  {
    tag:"AI Meal Plans",
    title:"Generate complete meal plans in 30 seconds",
    body:"AI trained on HPCSA guidelines generates personalised plans for each client. Review, tweak, and send — all in one click.",
    imageLeft:false,
    Mockup:AIMealPlanMockup,
  },
  {
    tag:"Progress Tracking",
    title:"Track every client's journey with precision",
    body:"Visual progress charts, streak tracking, and macro breakdowns in real time. Clients log from their phone — you see everything live.",
    imageLeft:true,
    Mockup:ProgressTrackingMockup,
  },
  {
    tag:"Smart Scheduling",
    title:"Never miss an appointment again",
    body:"Smart scheduling with automated WhatsApp reminders keeps clients showing up. Share your booking link and let NutriPlan handle the rest.",
    imageLeft:false,
    Mockup:SchedulingMockup,
  },
  {
    tag:"Billing & Invoicing",
    title:"Get paid faster with automated billing",
    body:"Professional invoices sent automatically. Clients pay online. You get notified. HPCSA-compliant invoicing built right in.",
    imageLeft:true,
    Mockup:BillingMockup,
  },
];

export default function Features() {
  return (
    <section id="features" style={{ background:"#fff",padding:"80px 24px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign:"center",marginBottom:64 }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"#F0FDF4",border:"1px solid #DCFCE7",borderRadius:999,padding:"6px 14px",fontSize:13,color:"#15803D",fontWeight:600,marginBottom:16 }}>Features</div>
          <h2 style={{ fontSize:40,fontWeight:800,color:"#0F172A",margin:"0 0 16px",lineHeight:1.1 }}>Everything you need to run<br />a world-class practice</h2>
          <p style={{ fontSize:17,color:"#475569",maxWidth:520,margin:"0 auto" }}>Built specifically for South African dietitians, nutritionists, and wellness coaches.</p>
        </div>

        {/* Feature rows */}
        <div style={{ display:"flex",flexDirection:"column",gap:32 }}>
          {FEATURES.map(({ tag,title,body,imageLeft,Mockup })=>(
            <div key={title} style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"center",padding:"80px 0",borderBottom:"1px solid #F1F5F9" }}>
              {/* Text */}
              <div style={{ order:imageLeft?2:1 }}>
                <div style={{ display:"inline-flex",alignItems:"center",fontSize:12,fontWeight:700,color:"#15803D",textTransform:"uppercase" as const,letterSpacing:2,marginBottom:16 }}>{tag}</div>
                <h3 style={{ fontSize:30,fontWeight:800,color:"#0F172A",margin:"0 0 16px",lineHeight:1.2 }}>{title}</h3>
                <p style={{ fontSize:16,color:"#475569",lineHeight:1.7,margin:0 }}>{body}</p>
              </div>
              {/* Mockup */}
              <div style={{ order:imageLeft?1:2 }}>
                <Mockup />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
