import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════ */
const T = {
  red:"#E8192C", redD:"#B5121F", redG:"rgba(232,25,44,0.25)",
  gold:"#F5A623", goldL:"#FFD166", goldG:"rgba(245,166,35,0.2)",
  navy:"#090F1A", navyM:"#0D1826", navyL:"#132236",
  teal:"#00C2CB", green:"#22D45A", blue:"#4B9EFF",
  white:"#F4F7FF", text:"#B8CBDF", muted:"#5A7190",
  card:"rgba(13,24,38,0.95)", border:"rgba(232,25,44,0.15)",
  glassB:"rgba(255,255,255,0.04)",
};
const font = { display:"'Syne',sans-serif", body:"'DM Sans',sans-serif" };

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const COURSES = [
  { id:1,icon:"📬",title:"GDS to MTS",cat:"Full Course",price:1299,mrp:1599,enrolled:12400,color:T.red,lectures:42,rating:4.9,topics:["DOP Rules","Arithmetic","General English","Current Affairs"] },
  { id:2,icon:"📮",title:"Postman & Mail Guard",cat:"Full Course",price:1399,mrp:1799,enrolled:9800,color:T.gold,lectures:38,rating:4.8,topics:["Postal Manual","Accounts","Act & Rules","Aptitude"] },
  { id:3,icon:"🧾",title:"PA & SA",cat:"Full Course",price:1799,mrp:2299,enrolled:8200,color:T.blue,lectures:55,rating:4.9,topics:["Computer Basics","English","Maths","DOP Acts"] },
  { id:4,icon:"🏅",title:"Inspector (Post)",cat:"Full Course",price:5999,mrp:9999,enrolled:3100,color:T.teal,lectures:80,rating:5.0,topics:["Service Rules","Financial Rules","Leadership","Case Studies"] },
  { id:5,icon:"📐",title:"DOP Maths",cat:"Subject Course",price:499,mrp:799,enrolled:15000,color:T.green,lectures:24,rating:4.7,topics:["Number System","Algebra","Percentage","Speed & Distance"] },
  { id:6,icon:"🎁",title:"COMBO: MTS + PM/MG",cat:"Combo",price:1999,mrp:2599,enrolled:6700,color:T.gold,lectures:80,rating:4.9,topics:["All MTS Topics","All Postman Topics","Bonus PYQs","Mock Tests"] },
];

const QUIZ_BANK = [
  { id:1,q:"Which article of the Indian Constitution guarantees equality before law?",opts:["Article 12","Article 14","Article 19","Article 21"],ans:1,exp:"Article 14 guarantees equality before the law and equal protection of the laws within the territory of India.",topic:"General Awareness",difficulty:"Easy" },
  { id:2,q:"LDCE stands for which examination system in India Post?",opts:["Limited Departmental Competitive Exam","Lower Division Clerk Exam","Limited Direct Competitive Entry","Large Department Competitive Evaluation"],ans:0,exp:"LDCE (Limited Departmental Competitive Examination) is conducted for promotions within India Post departments.",topic:"DOP Rules",difficulty:"Medium" },
  { id:3,q:"GDS (Gramin Dak Sevak) is supervised under which ministry?",opts:["Ministry of Finance","Ministry of Home Affairs","Ministry of Communications","Ministry of Railways"],ans:2,exp:"India Post falls under the Department of Posts, Ministry of Communications, Government of India.",topic:"DOP Structure",difficulty:"Easy" },
  { id:4,q:"The Head of a Circle in India Post is called?",opts:["Postmaster General","Chief Postmaster","Director General","Superintendent of Post Offices"],ans:0,exp:"The Postmaster General (PMG) heads each postal circle in India Post.",topic:"DOP Structure",difficulty:"Medium" },
  { id:5,q:"Which of the following is NOT a valid speed post category?",opts:["Express Parcel Post","Speed Post National","Speed Post International","Speed Post Premium Plus"],ans:3,exp:"'Speed Post Premium Plus' is not a real India Post service category. The main ones are Speed Post National and International.",topic:"Postal Services",difficulty:"Hard" },
  { id:6,q:"As per DOP rules, what is the minimum qualifying service for GDS to MTS promotion?",opts:["3 years","5 years","2 years","4 years"],ans:0,exp:"GDS employees with minimum 3 years of qualifying service are eligible to appear for GDS to MTS LDCE.",topic:"Promotion Rules",difficulty:"Medium" },
  { id:7,q:"Which payment system was launched by India Post for digital transactions?",opts:["BHIM Post","India Post Payments Bank","Post Pay","PostCash"],ans:1,exp:"India Post Payments Bank (IPPB) was launched in 2018 to provide banking services through post office network.",topic:"Current Affairs",difficulty:"Easy" },
  { id:8,q:"Postal Index Number (PIN code) in India consists of how many digits?",opts:["4","5","6","7"],ans:2,exp:"PIN (Postal Index Number) code in India consists of 6 digits. The first digit represents the postal zone.",topic:"Postal Services",difficulty:"Easy" },
];

const STUDENTS_DATA = [
  { id:1,name:"Raju Kumar",email:"raju@example.com",circle:"UP Circle",course:"GDS to MTS",progress:68,streak:12,score:74,status:"Active",joined:"Jan 2025",rank:142 },
  { id:2,name:"Priya Sharma",email:"priya@example.com",circle:"Punjab Circle",course:"PA & SA",progress:45,streak:7,score:82,status:"Active",joined:"Feb 2025",rank:89 },
  { id:3,name:"Suresh Yadav",email:"suresh@example.com",circle:"Maharashtra",course:"Inspector Post",progress:82,streak:28,score:91,status:"Active",joined:"Dec 2024",rank:12 },
  { id:4,name:"Meena Devi",email:"meena@example.com",circle:"Bengal Circle",course:"Postman & MG",progress:30,streak:3,score:65,status:"Inactive",joined:"Mar 2025",rank:521 },
  { id:5,name:"Amit Patel",email:"amit@example.com",circle:"Gujarat",course:"DOP Maths",progress:95,streak:45,score:97,status:"Active",joined:"Nov 2024",rank:3 },
  { id:6,name:"Kavita Singh",email:"kavita@example.com",circle:"Rajasthan",course:"GDS to MTS",progress:57,streak:9,score:78,status:"Active",joined:"Feb 2025",rank:198 },
];

const LEADERBOARD = [
  { rank:1,name:"Amit Patel",circle:"Gujarat",score:9840,streak:45,badge:"👑" },
  { rank:2,name:"Suresh Yadav",circle:"Maharashtra",score:9210,streak:28,badge:"🥈" },
  { rank:3,name:"Rekha Devi",circle:"Rajasthan",score:8970,streak:22,badge:"🥉" },
  { rank:4,name:"Vikram Singh",circle:"UP",score:8340,streak:18,badge:"🏅" },
  { rank:5,name:"You (Raju)",circle:"UP",score:7640,streak:12,badge:"⭐",isMe:true },
  { rank:6,name:"Priya Sharma",circle:"Punjab",score:7200,streak:7,badge:"" },
  { rank:7,name:"Deepak Rao",circle:"Karnataka",score:6980,streak:5,badge:"" },
];

const TOPPERS = [
  { name:"Vikram Singh",score:"100/100",exam:"GDS → MTS",circle:"UP",year:"2024",img:"V" },
  { name:"Anita Rao",score:"98/100",exam:"PA & SA",circle:"AP",year:"2024",img:"A" },
  { name:"Rajesh Kumar",score:"97/100",exam:"Postman",circle:"MH",year:"2024",img:"R" },
  { name:"Sunita Devi",score:"96/100",exam:"Inspector",circle:"Delhi",year:"2023",img:"S" },
];

const ANNOUNCEMENTS = [
  { type:"🔴",title:"GDS to MTS Exam 2025 — Date Announced",time:"2h ago",desc:"Department has announced exam dates. Check circular for your circle." },
  { type:"🟡",title:"New Batch: PA/SA Live Classes starting Monday",time:"5h ago",desc:"Limited seats for interactive live session with faculty." },
  { type:"🟢",title:"Result: MTS Exam 2024 Circle-wise cutoffs out",time:"1d ago",desc:"UP Circle cutoff: 74. Maharashtra: 71. Punjab: 69." },
  { type:"🔵",title:"DOP Rule Amendment — SB Account Changes",time:"2d ago",desc:"New savings bank rules applicable from April 2025. Updated notes uploaded." },
];

/* ═══════════════════════════════════════════════════════
   SHARED UI ATOMS
═══════════════════════════════════════════════════════ */
const GlowBtn = ({ children, onClick, style={}, variant="primary", size="md" }) => {
  const pad = size==="sm" ? "7px 16px" : size==="lg" ? "16px 36px" : "11px 24px";
  const fs = size==="sm" ? 12 : size==="lg" ? 16 : 13;
  const base = variant==="primary"
    ? { background:`linear-gradient(135deg,${T.red},${T.redD})`, color:"#fff", boxShadow:`0 6px 28px ${T.redG}` }
    : variant==="gold"
    ? { background:`linear-gradient(135deg,${T.gold},#e09000)`, color:"#000", boxShadow:`0 6px 28px ${T.goldG}` }
    : { background:T.glassB, color:T.text, border:`1px solid ${T.border}` };
  return (
    <button onClick={onClick} style={{ border:"none", borderRadius:10, padding:pad, fontSize:fs, fontWeight:700, cursor:"pointer", fontFamily:font.body, transition:"all 0.2s", ...base, ...style }}>
      {children}
    </button>
  );
};

const Pill = ({ children, color=T.red }) => (
  <span style={{ display:"inline-block", background:color+"22", color, border:`1px solid ${color}44`, borderRadius:100, padding:"3px 12px", fontSize:11, fontWeight:700, letterSpacing:"0.06em", textTransform:"uppercase" }}>
    {children}
  </span>
);

const Bar = ({ value, color=T.red, height=6 }) => (
  <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:100, height, overflow:"hidden" }}>
    <div style={{ width:`${Math.min(value,100)}%`, height:"100%", background:`linear-gradient(90deg,${color},${color}bb)`, borderRadius:100, transition:"width 1.2s cubic-bezier(.4,0,.2,1)" }} />
  </div>
);

const Ring = ({ value, size=64, color=T.red, children }) => {
  const r = (size-8)/2, circ = 2*Math.PI*r;
  return (
    <div style={{ position:"relative", width:size, height:size, flexShrink:0 }}>
      <svg width={size} height={size} style={{ transform:"rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={6}
          strokeDasharray={circ} strokeDashoffset={circ*(1-value/100)} strokeLinecap="round"
          style={{ transition:"stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>{children}</div>
    </div>
  );
};

const StatTile = ({ icon, label, value, color=T.red, sub }) => (
  <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"20px 18px", position:"relative", overflow:"hidden" }}>
    <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:`radial-gradient(circle,${color}18,transparent 70%)` }} />
    <div style={{ fontSize:22, marginBottom:8 }}>{icon}</div>
    <div style={{ fontFamily:font.display, fontSize:26, fontWeight:800, color, lineHeight:1 }}>{value}</div>
    <div style={{ fontSize:11, color:T.muted, textTransform:"uppercase", letterSpacing:"0.1em", marginTop:4 }}>{label}</div>
    {sub && <div style={{ fontSize:12, color:T.green, marginTop:3 }}>{sub}</div>}
  </div>
);

const SectionHeader = ({ num, label, title, sub }) => (
  <div style={{ marginBottom:36 }}>
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
      <div style={{ width:28, height:2, background:T.red }} />
      <span style={{ fontSize:11, color:T.red, fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase" }}>{num && `${num} — `}{label}</span>
    </div>
    <h2 style={{ fontFamily:font.display, fontWeight:800, fontSize:"clamp(1.8rem,3.5vw,2.6rem)", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:sub?12:0 }}>
      {title}
    </h2>
    {sub && <p style={{ color:T.text, fontSize:15, lineHeight:1.8, maxWidth:600 }}>{sub}</p>}
  </div>
);

/* Card with 3D mouse tilt */
const TiltCard = ({ children, style={} }) => {
  const ref = useRef();
  const onMove = e => {
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX-b.left)/b.width-0.5, y = (e.clientY-b.top)/b.height-0.5;
    ref.current.style.transform = `perspective(700px) rotateX(${-y*9}deg) rotateY(${x*9}deg) translateY(-6px)`;
    ref.current.style.boxShadow = `0 20px 50px rgba(0,0,0,.5),0 0 40px ${T.redG}`;
  };
  const onLeave = () => { ref.current.style.transform=""; ref.current.style.boxShadow=""; };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:24, transition:"transform .4s ease, box-shadow .4s ease", cursor:"default", position:"relative", overflow:"hidden", backdropFilter:"blur(12px)", ...style }}>
      {children}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════════ */
const NAV_STUDENT = [["home","🏠 Home"],["courses","📚 Courses"],["learn","🎬 Learn"],["quiz","🧠 Quiz"],["leaderboard","🏆 Ranks"],["community","💬 Community"]];
const NAV_ADMIN   = [["adash","📊 Dashboard"],["astudents","👥 Students"],["acourses","📹 Courses"],["arevenue","💰 Revenue"],["aanalytics","📈 Analytics"]];

const Nav = ({ page, setPage, isAdmin, setIsAdmin }) => {
  const tabs = isAdmin ? NAV_ADMIN : NAV_STUDENT;
  return (
    <nav style={{ position:"sticky", top:0, zIndex:200, background:"rgba(9,15,26,0.96)", backdropFilter:"blur(24px)", borderBottom:`1px solid ${T.border}`, height:58, display:"flex", alignItems:"center", padding:"0 24px", gap:4, justifyContent:"space-between" }}>
      <div onClick={()=>setPage(isAdmin?"adash":"home")} style={{ fontFamily:font.display, fontWeight:800, fontSize:20, color:T.white, letterSpacing:-1, cursor:"pointer", flexShrink:0, marginRight:8 }}>
        e<span style={{ color:T.red }}>Postal</span>
        {isAdmin && <span style={{ background:T.gold, color:"#000", fontSize:9, fontWeight:800, padding:"2px 6px", borderRadius:4, marginLeft:6, verticalAlign:"middle" }}>ADMIN</span>}
        <span style={{ fontSize:10, color:T.muted, fontWeight:400, marginLeft:6, display:"none" }} className="hide-sm">2.0</span>
      </div>
      <div style={{ display:"flex", gap:2, alignItems:"center", overflow:"auto", flexShrink:1 }}>
        {tabs.map(([k,l])=>(
          <button key={k} onClick={()=>setPage(k)} style={{ background:page===k?`${T.red}22`:"transparent", color:page===k?T.red:T.muted, border:page===k?`1px solid ${T.border}`:"1px solid transparent", borderRadius:8, padding:"5px 12px", fontSize:12, fontWeight:600, cursor:"pointer", transition:"all .2s", whiteSpace:"nowrap" }}>
            {l}
          </button>
        ))}
      </div>
      <button onClick={()=>{setIsAdmin(p=>!p);setPage(isAdmin?"home":"adash");}}
        style={{ flexShrink:0, background:isAdmin?`${T.gold}22`:`${T.red}22`, color:isAdmin?T.gold:T.red, border:`1px solid ${isAdmin?T.gold:T.red}44`, borderRadius:8, padding:"5px 12px", fontSize:11, fontWeight:700, cursor:"pointer", marginLeft:6 }}>
        {isAdmin?"👤 Student View":"⚙️ Admin"}
      </button>
    </nav>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: HOME
═══════════════════════════════════════════════════════ */
const HomePage = ({ setPage }) => {
  const [count, setCount] = useState({ s:0, e:0, c:0 });
  useEffect(()=>{
    const targets = { s:50000, e:200000, c:100 };
    const dur = 2000, steps = 60, interval = dur/steps;
    let step = 0;
    const t = setInterval(()=>{
      step++;
      const p = step/steps;
      setCount({ s:Math.floor(targets.s*p), e:Math.floor(targets.e*p), c:Math.floor(targets.c*p) });
      if(step>=steps) clearInterval(t);
    }, interval);
    return ()=>clearInterval(t);
  },[]);

  return (
    <div>
      {/* HERO */}
      <div style={{ minHeight:"92vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:"80px 24px 60px", position:"relative", overflow:"hidden" }}>
        {/* BG particles */}
        {[...Array(20)].map((_,i)=>(
          <div key={i} style={{ position:"absolute", width:2, height:2, borderRadius:"50%", background:T.red, opacity:0.3+(Math.random()*0.4), top:`${Math.random()*100}%`, left:`${Math.random()*100}%`, animation:`float${i%3} ${3+Math.random()*4}s ease-in-out infinite`, animationDelay:`${Math.random()*4}s` }} />
        ))}
        <style>{`
          @keyframes float0{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
          @keyframes float1{0%,100%{transform:translateY(0)}50%{transform:translateY(-30px)}}
          @keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-15px)}}
          @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
          @keyframes slideIn{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
          @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
          @keyframes scaleIn{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
          @keyframes bounceIn{0%{transform:scale(.3)}50%{transform:scale(1.05)}70%{transform:scale(.9)}100%{transform:scale(1)}}
          @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
          @keyframes correctPop{0%{transform:scale(1)}50%{transform:scale(1.04)}100%{transform:scale(1)}}
          @keyframes fillBar{from{width:0}to{width:100%}}
          @keyframes countUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
          @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
          @keyframes confettiFall{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(80px) rotate(720deg);opacity:0}}
          @keyframes glowPulse{0%,100%{box-shadow:0 0 20px rgba(232,25,44,.3)}50%{box-shadow:0 0 40px rgba(232,25,44,.7)}}
          @keyframes timerWarn{0%,100%{color:#E8192C}50%{color:#FF6B6B}}
        `}</style>
        <div style={{ animation:"slideIn .8s ease forwards", background:`${T.red}18`, border:`1px solid ${T.border}`, borderRadius:100, padding:"6px 20px", fontSize:11, fontWeight:700, letterSpacing:"0.2em", color:T.red, textTransform:"uppercase", marginBottom:28, display:"inline-block" }}>
          🏆 India's #1 India Post Exam Platform · DPIIT Recognized
        </div>
        <h1 style={{ animation:"slideIn .9s .1s ease both", fontFamily:font.display, fontWeight:800, fontSize:"clamp(2.8rem,8vw,6rem)", lineHeight:1.02, letterSpacing:"-0.04em", marginBottom:0 }}>
          <span style={{ color:T.white }}>Crack Your</span><br/>
          <span style={{ WebkitTextStroke:`1.5px ${T.red}99`, color:"transparent" }}>DOP Exam</span><br/>
          <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>With Confidence</span>
        </h1>
        <p style={{ animation:"slideIn 1s .2s ease both", color:T.text, fontSize:17, maxWidth:560, margin:"28px auto 40px", lineHeight:1.85, fontWeight:300 }}>
          Structured video courses, 30 PYQ sets, AI-powered adaptive quizzes &amp; live doubt sessions — built exclusively for India Post departmental promotions.
        </p>
        <div style={{ animation:"slideIn 1.1s .3s ease both", display:"flex", gap:12, flexWrap:"wrap", justifyContent:"center" }}>
          <GlowBtn onClick={()=>setPage("courses")} size="lg">Explore Courses →</GlowBtn>
          <GlowBtn onClick={()=>setPage("quiz")} size="lg" variant="ghost">Try Free Quiz 🧠</GlowBtn>
        </div>

        {/* Live counter strip */}
        <div style={{ animation:"slideIn 1.2s .5s ease both", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:1, background:T.border, borderRadius:18, overflow:"hidden", border:`1px solid ${T.border}`, margin:"64px auto 0", maxWidth:820, width:"100%" }}>
          {[
            [count.s.toLocaleString()+"+","Enrolled Students","👥"],
            [count.e.toLocaleString()+"+","Govt. Employees Served","🏛️"],
            [count.c+"/100","Topper Score","🏆"],
            ["8","Exam Categories","📚"],
            ["99.2%","Selection Rate","✅"],
            ["3","Govt. Recognitions","🎖️"],
          ].map(([n,l,ic])=>(
            <div key={l} style={{ background:T.navyM, padding:"22px 16px", textAlign:"center" }}>
              <div style={{ fontSize:18, marginBottom:4 }}>{ic}</div>
              <div style={{ fontFamily:font.display, fontSize:20, fontWeight:800, color:T.red, animation:"countUp .6s ease" }}>{n}</div>
              <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:"0.1em", marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* COURSES PREVIEW */}
      <div style={{ padding:"60px 28px", maxWidth:1240, margin:"0 auto" }}>
        <SectionHeader label="Popular Courses" title={<>Built for <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Every Rank</span></>} sub="From GDS to Inspector — structured courses for every level of departmental promotion exam." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:20 }}>
          {COURSES.map((c,i)=>(
            <TiltCard key={c.id} style={{ animationDelay:`${i*0.1}s` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <span style={{ fontSize:34 }}>{c.icon}</span>
                <Pill color={c.color}>{c.cat}</Pill>
              </div>
              <h3 style={{ fontFamily:font.display, fontSize:17, fontWeight:700, color:T.white, marginBottom:6 }}>{c.title}</h3>
              <div style={{ display:"flex", gap:12, fontSize:12, color:T.muted, marginBottom:12 }}>
                <span>🎬 {c.lectures} lectures</span>
                <span>⭐ {c.rating}</span>
                <span>👥 {c.enrolled.toLocaleString()}</span>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:16 }}>
                {c.topics.map(t=><span key={t} style={{ fontSize:10, background:T.glassB, border:`1px solid ${T.border}`, borderRadius:6, padding:"2px 8px", color:T.muted }}>{t}</span>)}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:14, borderTop:`1px solid ${T.border}` }}>
                <div>
                  <span style={{ fontFamily:font.display, fontSize:22, fontWeight:800, color:T.gold }}>₹{c.price}</span>
                  <span style={{ fontSize:12, color:T.muted, textDecoration:"line-through", marginLeft:8 }}>₹{c.mrp}</span>
                  <span style={{ fontSize:11, color:T.green, fontWeight:700, marginLeft:8 }}>{Math.round((1-c.price/c.mrp)*100)}% off</span>
                </div>
                <GlowBtn size="sm" onClick={()=>setPage("courses")}>Enroll</GlowBtn>
              </div>
              <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${c.color},${T.gold})`, borderRadius:"0 0 16px 16px" }} />
            </TiltCard>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:32 }}>
          <GlowBtn onClick={()=>setPage("courses")} size="lg">View All Courses →</GlowBtn>
        </div>
      </div>

      {/* TOPPERS */}
      <div style={{ padding:"60px 28px", maxWidth:1240, margin:"0 auto" }}>
        <SectionHeader label="Success Stories" title={<>Our <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Toppers</span></>} />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16 }}>
          {TOPPERS.map((t,i)=>(
            <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:22, textAlign:"center", transition:"transform .3s", cursor:"default" }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-6px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}>
              <div style={{ width:64, height:64, borderRadius:"50%", background:`linear-gradient(135deg,${T.red},${T.gold})`, margin:"0 auto 14px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, fontWeight:800, color:"#fff", fontFamily:font.display }}>
                {t.img}
              </div>
              <div style={{ fontFamily:font.display, fontWeight:700, fontSize:14, color:T.white, marginBottom:4 }}>{t.name}</div>
              <div style={{ fontFamily:font.display, fontSize:26, fontWeight:800, color:T.gold, lineHeight:1 }}>{t.score}</div>
              <div style={{ fontSize:12, color:T.muted, marginTop:5 }}>{t.exam} · {t.circle}</div>
              <div style={{ fontSize:11, color:T.teal, marginTop:3 }}>Batch {t.year}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ margin:"0 28px 80px", background:`linear-gradient(135deg,${T.navyL},${T.navyM})`, border:`1px solid ${T.border}`, borderRadius:24, padding:"60px 40px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, background:`radial-gradient(ellipse 70% 60% at 50% 0%,${T.red}18,transparent)`, pointerEvents:"none" }} />
        <h2 style={{ fontFamily:font.display, fontWeight:800, fontSize:"clamp(1.8rem,4vw,2.8rem)", marginBottom:12, position:"relative" }}>
          Start Your Journey Today
        </h2>
        <p style={{ color:T.text, fontSize:16, maxWidth:500, margin:"0 auto 32px", position:"relative" }}>
          Join 50,000+ postal employees who cracked their exams with ePostal.
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", position:"relative" }}>
          <GlowBtn onClick={()=>setPage("courses")} size="lg">Browse Courses</GlowBtn>
          <GlowBtn onClick={()=>setPage("quiz")} size="lg" variant="gold">Free Demo Quiz</GlowBtn>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: COURSES
═══════════════════════════════════════════════════════ */
const CoursesPage = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const cats = ["All","Full Course","Subject Course","Combo"];
  const filtered = filter==="All" ? COURSES : COURSES.filter(c=>c.cat===filter);

  if(selected) return (
    <div style={{ padding:"40px 28px", maxWidth:1000, margin:"0 auto" }}>
      <button onClick={()=>setSelected(null)} style={{ background:"transparent", color:T.muted, border:"none", cursor:"pointer", fontSize:14, marginBottom:24, fontFamily:font.body }}>← Back to Courses</button>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:28, alignItems:"start" }}>
        <div>
          <div style={{ fontSize:48, marginBottom:12 }}>{selected.icon}</div>
          <Pill color={selected.color}>{selected.cat}</Pill>
          <h1 style={{ fontFamily:font.display, fontWeight:800, fontSize:34, marginTop:10, marginBottom:6 }}>{selected.title}</h1>
          <div style={{ display:"flex", gap:20, fontSize:13, color:T.muted, marginBottom:24 }}>
            <span>⭐ {selected.rating} rating</span>
            <span>🎬 {selected.lectures} lectures</span>
            <span>👥 {selected.enrolled.toLocaleString()} enrolled</span>
          </div>
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:20, marginBottom:20 }}>
            <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:16, marginBottom:14 }}>📋 What You'll Learn</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {[...selected.topics,"Practice PYQs","Mock Tests","PDF Notes","Doubt Support"].map(t=>(
                <div key={t} style={{ display:"flex", gap:8, alignItems:"center", fontSize:13, color:T.text }}>
                  <span style={{ color:T.green }}>✓</span>{t}
                </div>
              ))}
            </div>
          </div>
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:20 }}>
            <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:16, marginBottom:14 }}>📚 Curriculum Preview</h3>
            {["Module 1: Foundation & DOP Structure","Module 2: Rules & Regulations","Module 3: Arithmetic & Reasoning","Module 4: English & Communication","Module 5: Mock Tests & PYQs"].map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${T.border}11`, fontSize:13, color:T.text }}>
                <span>{m}</span><span style={{ color:T.muted }}>8 lectures</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:24, position:"sticky", top:72 }}>
          <div style={{ fontSize:13, color:T.muted, textDecoration:"line-through", marginBottom:2 }}>₹{selected.mrp}</div>
          <div style={{ fontFamily:font.display, fontSize:40, fontWeight:800, color:T.gold, marginBottom:4 }}>₹{selected.price}</div>
          <div style={{ background:`${T.green}22`, color:T.green, border:`1px solid ${T.green}44`, borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:700, display:"inline-block", marginBottom:20 }}>
            🔥 {Math.round((1-selected.price/selected.mrp)*100)}% OFF — Limited time
          </div>
          <GlowBtn style={{ width:"100%", display:"block", textAlign:"center", marginBottom:10 }}>Buy Now — ₹{selected.price}</GlowBtn>
          <GlowBtn variant="ghost" style={{ width:"100%", display:"block", textAlign:"center" }}>Add to Cart</GlowBtn>
          <div style={{ marginTop:20, fontSize:12, color:T.muted, lineHeight:1.8 }}>
            ✅ Lifetime access<br/>✅ Mobile &amp; Desktop<br/>✅ Certificate on completion<br/>✅ 7-day money back
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ padding:"48px 28px", maxWidth:1240, margin:"0 auto" }}>
      <SectionHeader label="Course Catalog" title={<>All <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Courses</span></>} sub="Choose your exam level and start learning today." />
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:32 }}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setFilter(c)} style={{ background:filter===c?T.red:`${T.red}11`, color:filter===c?"#fff":T.muted, border:`1px solid ${filter===c?T.red:T.border}`, borderRadius:100, padding:"7px 18px", fontSize:12, fontWeight:600, cursor:"pointer", transition:"all .2s" }}>
            {c}
          </button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
        {filtered.map(c=>(
          <TiltCard key={c.id}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <span style={{ fontSize:36 }}>{c.icon}</span>
              <Pill color={c.color}>{c.cat}</Pill>
            </div>
            <h3 style={{ fontFamily:font.display, fontSize:17, fontWeight:700, color:T.white, marginBottom:6 }}>{c.title}</h3>
            <div style={{ fontSize:12, color:T.muted, marginBottom:10 }}>🎬 {c.lectures} lectures · ⭐ {c.rating} · 👥 {c.enrolled.toLocaleString()}</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:16 }}>
              {c.topics.map(t=><span key={t} style={{ fontSize:10, background:T.glassB, border:`1px solid ${T.border}`, borderRadius:6, padding:"2px 8px", color:T.muted }}>{t}</span>)}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:12, borderTop:`1px solid ${T.border}` }}>
              <div>
                <span style={{ fontFamily:font.display, fontSize:22, fontWeight:800, color:T.gold }}>₹{c.price}</span>
                <span style={{ fontSize:12, color:T.muted, textDecoration:"line-through", marginLeft:8 }}>₹{c.mrp}</span>
              </div>
              <GlowBtn size="sm" onClick={()=>setSelected(c)}>View Details</GlowBtn>
            </div>
            <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${c.color},${T.gold})`, borderRadius:"0 0 16px 16px" }} />
          </TiltCard>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: LEARN (STUDENT DASHBOARD)
═══════════════════════════════════════════════════════ */
const LearnPage = ({ setPage }) => {
  const myCourses = [{ ...COURSES[0],progress:68 },{ ...COURSES[2],progress:34 }];
  const badges = [
    { icon:"🔥",name:"7-Day Streak",unlocked:true },{ icon:"📚",name:"First Lecture",unlocked:true },
    { icon:"🧠",name:"First Mock",unlocked:true },{ icon:"⚡",name:"Speed Learner",unlocked:true },
    { icon:"🏆",name:"Circle Topper",unlocked:false },{ icon:"💯",name:"Perfect Score",unlocked:false },
  ];
  const schedule = [
    { day:"Mon",done:true },{ day:"Tue",done:true },{ day:"Wed",done:true },
    { day:"Thu",done:false,today:true },{ day:"Fri",done:false },{ day:"Sat",done:false },{ day:"Sun",done:false },
  ];

  return (
    <div style={{ padding:"40px 28px", maxWidth:1240, margin:"0 auto" }}>
      {/* Greeting */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:16, marginBottom:32 }}>
        <div>
          <h2 style={{ fontFamily:font.display, fontWeight:800, fontSize:30, marginBottom:4 }}>
            Welcome back, <span style={{ color:T.gold }}>Raju 👋</span>
          </h2>
          <p style={{ color:T.muted, fontSize:14 }}>UP Circle · GDS to MTS · Exam in <strong style={{ color:T.red }}>203 days</strong></p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:`${T.red}22`, border:`1px solid ${T.border}`, borderRadius:12, padding:"12px 20px", textAlign:"center" }}>
            <div style={{ fontFamily:font.display, fontSize:24, fontWeight:800, color:T.red }}>🔥 12</div>
            <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:"0.1em" }}>Day Streak</div>
          </div>
          <div style={{ background:`${T.gold}22`, border:`1px solid ${T.gold}44`, borderRadius:12, padding:"12px 20px", textAlign:"center" }}>
            <div style={{ fontFamily:font.display, fontSize:24, fontWeight:800, color:T.gold }}>203</div>
            <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:"0.1em" }}>Days Left</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:14, marginBottom:32 }}>
        <StatTile icon="🎬" label="Lectures Done" value="48" sub="↑ 6 this week" />
        <StatTile icon="🧠" label="Quizzes Taken" value="12" color={T.gold} sub="Avg 74%" />
        <StatTile icon="⏱" label="Study Hours" value="36h" color={T.blue} sub="This month" />
        <StatTile icon="📈" label="Rank" value="#142" color={T.teal} sub="UP Circle" />
      </div>

      {/* Weekly streak */}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:24, marginBottom:24 }}>
        <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:16, marginBottom:16 }}>📅 This Week's Study Streak</h3>
        <div style={{ display:"flex", gap:8 }}>
          {schedule.map((d,i)=>(
            <div key={i} style={{ flex:1, textAlign:"center" }}>
              <div style={{ width:"100%", aspectRatio:"1", borderRadius:10, background:d.done?`${T.green}33`:d.today?`${T.gold}22`:`${T.glassB}`, border:`2px solid ${d.done?T.green:d.today?T.gold:T.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, marginBottom:5, animation:d.today?"glowPulse 2s infinite":"" }}>
                {d.done?"✅":d.today?"📖":""}
              </div>
              <span style={{ fontSize:10, color:d.today?T.gold:T.muted, fontWeight:d.today?700:400 }}>{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* My Courses */}
      <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:18, marginBottom:16 }}>📚 My Courses</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16, marginBottom:32 }}>
        {myCourses.map(c=>(
          <div key={c.id} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:22 }}>
            <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:14 }}>
              <Ring value={c.progress} size={60} color={c.color}>
                <span style={{ fontSize:10, fontWeight:800, color:c.color }}>{c.progress}%</span>
              </Ring>
              <div>
                <div style={{ fontSize:18, marginBottom:2 }}>{c.icon}</div>
                <div style={{ fontFamily:font.display, fontWeight:700, color:T.white, fontSize:14 }}>{c.title}</div>
                <div style={{ fontSize:11, color:T.muted }}>🎬 {c.lectures} lectures</div>
              </div>
            </div>
            <Bar value={c.progress} color={c.color} height={5} />
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, marginBottom:14, fontSize:12, color:T.muted }}>
              <span>{Math.floor(c.lectures*c.progress/100)} / {c.lectures} done</span>
              <span style={{ color:c.color, fontWeight:700 }}>{c.progress}% complete</span>
            </div>
            <GlowBtn style={{ width:"100%", textAlign:"center" }}>▶ Continue Learning</GlowBtn>
          </div>
        ))}
        <div style={{ background:T.card, border:`2px dashed ${T.border}`, borderRadius:14, padding:22, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer", opacity:.7 }} onClick={()=>setPage("courses")}>
          <span style={{ fontSize:32 }}>➕</span>
          <span style={{ color:T.muted, fontSize:14, fontWeight:600 }}>Add a Course</span>
        </div>
      </div>

      {/* Badges */}
      <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:18, marginBottom:16 }}>🏅 Achievements</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))", gap:12, marginBottom:32 }}>
        {badges.map((b,i)=>(
          <div key={i} style={{ background:b.unlocked?`${T.gold}12`:T.card, border:`1px solid ${b.unlocked?T.gold+"44":T.border}`, borderRadius:12, padding:"16px 8px", textAlign:"center", opacity:b.unlocked?1:.4, transition:"transform .2s" }}
            onMouseEnter={e=>b.unlocked&&(e.currentTarget.style.transform="scale(1.06)")} onMouseLeave={e=>e.currentTarget.style.transform=""}>
            <div style={{ fontSize:26, marginBottom:6 }}>{b.icon}</div>
            <div style={{ fontSize:10, fontWeight:700, color:b.unlocked?T.gold:T.muted, lineHeight:1.3 }}>{b.name}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
        {[["🧠 Daily Quiz","quiz"],["🏆 Leaderboard","leaderboard"],["💬 Community","community"]].map(([l,p])=>(
          <button key={p} onClick={()=>setPage(p)} style={{ background:T.card, color:T.text, border:`1px solid ${T.border}`, borderRadius:10, padding:"10px 20px", fontSize:13, fontWeight:600, cursor:"pointer", transition:"all .2s" }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=T.red} onMouseLeave={e=>e.currentTarget.style.borderColor=T.border}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: QUIZ — FULL FEATURE
═══════════════════════════════════════════════════════ */
const QuizPage = () => {
  const [mode, setMode] = useState("lobby"); // lobby | countdown | quiz | result
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showExp, setShowExp] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [countdown, setCountdown] = useState(3);
  const [totalTime, setTotalTime] = useState(0);
  const [quizType, setQuizType] = useState("daily");
  const [shake, setShake] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const q = QUIZ_BANK[qIndex];
  const totalQ = QUIZ_BANK.length;
  const TIMER_LIMIT = 20;

  // Countdown timer
  useEffect(()=>{
    if(mode!=="countdown") return;
    if(countdown<=0){ setMode("quiz"); setTimeLeft(TIMER_LIMIT); return; }
    const t = setTimeout(()=>setCountdown(p=>p-1), 1000);
    return ()=>clearTimeout(t);
  },[mode,countdown]);

  // Quiz timer
  useEffect(()=>{
    if(mode!=="quiz"||showExp) return;
    if(timeLeft<=0){ handleTimeout(); return; }
    const t = setInterval(()=>{ setTimeLeft(p=>p-1); setTotalTime(p=>p+1); },1000);
    return ()=>clearInterval(t);
  },[mode,timeLeft,showExp]);

  const handleTimeout = () => {
    setShake(true);
    setTimeout(()=>setShake(false),600);
    setShowExp(true);
    setAnswers(p=>[...p,{ q:qIndex, picked:-1, correct:q.ans, isCorrect:false, time:TIMER_LIMIT }]);
  };

  const handleSelect = (i) => {
    if(selected!==null||showExp) return;
    setSelected(i);
    const isCorrect = i===q.ans;
    setAnswers(p=>[...p,{ q:qIndex, picked:i, correct:q.ans, isCorrect, time:TIMER_LIMIT-timeLeft }]);
    if(!isCorrect){ setShake(true); setTimeout(()=>setShake(false),600); }
    setTimeout(()=>setShowExp(true), isCorrect?400:200);
  };

  const nextQ = () => {
    if(qIndex+1>=totalQ){ finishQuiz(); return; }
    setQIndex(p=>p+1); setSelected(null); setShowExp(false); setTimeLeft(TIMER_LIMIT);
  };

  const finishQuiz = () => {
    setMode("result");
    const correct = answers.filter(a=>a.isCorrect).length;
    if(correct/totalQ>=0.8){
      const c = [...Array(30)].map((_,i)=>({
        id:i, x:Math.random()*100, color:[T.red,T.gold,T.green,T.blue,T.teal][i%5],
        dur:1+Math.random()*1.5, del:Math.random()*0.5
      }));
      setConfetti(c);
      setTimeout(()=>setConfetti([]),3000);
    }
  };

  const reset = () => {
    setQIndex(0); setSelected(null); setAnswers([]); setShowExp(false);
    setTimeLeft(TIMER_LIMIT); setCountdown(3); setMode("lobby"); setTotalTime(0);
  };

  const score = answers.filter(a=>a.isCorrect).length;
  const pct = mode==="result" ? Math.round((score/totalQ)*100) : 0;
  const timerPct = (timeLeft/TIMER_LIMIT)*100;
  const timerColor = timeLeft>10?T.green:timeLeft>5?T.gold:T.red;

  // LOBBY
  if(mode==="lobby") return (
    <div style={{ padding:"60px 28px", maxWidth:720, margin:"0 auto", textAlign:"center" }}>
      <div style={{ fontSize:64, marginBottom:16 }}>🧠</div>
      <h2 style={{ fontFamily:font.display, fontWeight:800, fontSize:34, marginBottom:8 }}>
        Quiz <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Arena</span>
      </h2>
      <p style={{ color:T.text, fontSize:15, marginBottom:40, lineHeight:1.8 }}>Test your DOP knowledge with {totalQ} carefully crafted questions. 20 seconds per question. Are you ready?</p>
      
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, maxWidth:480, margin:"0 auto 36px", textAlign:"left" }}>
        {[["📚 Topics","DOP Rules, Acts, Services, GK"],["⏱ Timer","20 seconds per question"],["🏆 Scoring","10 pts correct, -2 pts wrong"],["🧩 Questions",`${totalQ} MCQs with explanations`]].map(([l,v])=>(
          <div key={l} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:12, padding:16 }}>
            <div style={{ fontWeight:700, color:T.white, fontSize:13, marginBottom:4 }}>{l}</div>
            <div style={{ color:T.muted, fontSize:12 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:10, justifyContent:"center", marginBottom:20, flexWrap:"wrap" }}>
        {[["daily","🔥 Daily Quiz"],["pyq","📜 PYQs"],["mock","🎯 Mock Test"]].map(([k,l])=>(
          <button key={k} onClick={()=>setQuizType(k)} style={{ background:quizType===k?T.red:`${T.red}15`, color:quizType===k?"#fff":T.muted, border:`1px solid ${quizType===k?T.red:T.border}`, borderRadius:8, padding:"8px 18px", fontSize:13, fontWeight:700, cursor:"pointer", transition:"all .2s" }}>{l}</button>
        ))}
      </div>
      <GlowBtn onClick={()=>setMode("countdown")} size="lg">Start Quiz →</GlowBtn>
    </div>
  );

  // COUNTDOWN
  if(mode==="countdown") return (
    <div style={{ minHeight:"80vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20 }}>
      <p style={{ color:T.muted, fontSize:16, letterSpacing:"0.2em", textTransform:"uppercase" }}>Get Ready!</p>
      <div style={{ fontFamily:font.display, fontWeight:800, fontSize:140, color:T.red, lineHeight:1, animation:"bounceIn .4s ease", animationFillMode:"both" }} key={countdown}>
        {countdown===0?"GO!":countdown}
      </div>
      <p style={{ color:T.text }}>{countdown>0?"Quiz starts in...":"GO! GO! GO!"}</p>
    </div>
  );

  // RESULT
  if(mode==="result") return (
    <div style={{ padding:"60px 28px", maxWidth:760, margin:"0 auto", position:"relative" }}>
      {/* Confetti */}
      {confetti.map(c=>(
        <div key={c.id} style={{ position:"fixed", top:0, left:`${c.x}%`, width:8, height:8, background:c.color, borderRadius:2, animation:`confettiFall ${c.dur}s ${c.del}s ease forwards`, zIndex:999 }} />
      ))}
      <div style={{ textAlign:"center", marginBottom:40 }}>
        <div style={{ fontSize:72, marginBottom:12 }}>{pct>=80?"🎉":pct>=50?"👍":"📚"}</div>
        <h2 style={{ fontFamily:font.display, fontWeight:800, fontSize:36, marginBottom:4 }}>Quiz Complete!</h2>
        <p style={{ color:T.muted }}>{pct>=80?"Outstanding! You're exam ready! 🚀":pct>=50?"Good effort! Keep practicing!":"Don't worry, review and try again!"}</p>
      </div>

      {/* Score circle */}
      <div style={{ display:"flex", justifyContent:"center", marginBottom:36 }}>
        <Ring value={pct} size={160} color={pct>=80?T.green:pct>=50?T.gold:T.red}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontFamily:font.display, fontWeight:800, fontSize:32, color:pct>=80?T.green:pct>=50?T.gold:T.red }}>{pct}%</div>
            <div style={{ fontSize:11, color:T.muted }}>{score}/{totalQ}</div>
          </div>
        </Ring>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:32 }}>
        {[["✅ Correct",score,T.green],["❌ Wrong",answers.filter(a=>!a.isCorrect).length,T.red],["⏱ Avg Time",`${Math.round(totalTime/totalQ)}s`,T.gold],["🏅 Points",score*10-(answers.filter(a=>!a.isCorrect).length*2),T.blue]].map(([l,v,c])=>(
          <div key={l} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 10px", textAlign:"center" }}>
            <div style={{ fontFamily:font.display, fontWeight:800, fontSize:24, color:c }}>{v}</div>
            <div style={{ fontSize:11, color:T.muted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Question review */}
      <h3 style={{ fontFamily:font.display, fontWeight:700, fontSize:18, marginBottom:16 }}>📋 Question Review</h3>
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:32 }}>
        {answers.map((a,i)=>{
          const qd = QUIZ_BANK[a.q];
          return (
            <div key={i} style={{ background:T.card, border:`1px solid ${a.isCorrect?T.green+"44":T.red+"44"}`, borderRadius:12, padding:16 }}>
              <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                <span style={{ fontSize:18, flexShrink:0 }}>{a.isCorrect?"✅":"❌"}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, color:T.text, marginBottom:6, lineHeight:1.6 }}>{qd.q}</div>
                  <div style={{ fontSize:12, color:a.isCorrect?T.green:T.red, marginBottom:4 }}>
                    Your answer: {a.picked===-1?"⏰ Time out":qd.opts[a.picked]}
                  </div>
                  {!a.isCorrect && <div style={{ fontSize:12, color:T.green }}>Correct: {qd.opts[a.correct]}</div>}
                  <div style={{ fontSize:11, color:T.muted, marginTop:6, background:T.glassB, borderRadius:6, padding:"6px 8px" }}>💡 {qd.exp}</div>
                </div>
                <span style={{ fontSize:11, color:T.muted, flexShrink:0 }}>{a.time}s</span>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
        <GlowBtn onClick={reset} size="lg">Try Again 🔄</GlowBtn>
        <GlowBtn variant="ghost" size="lg">Share Result 📤</GlowBtn>
      </div>
    </div>
  );

  // QUIZ ACTIVE
  const optionColor = (i) => {
    if(!showExp) return selected===i ? `${T.red}22` : T.navyL;
    if(i===q.ans) return `${T.green}22`;
    if(i===selected && i!==q.ans) return `${T.red}22`;
    return T.navyL;
  };
  const optionBorder = (i) => {
    if(!showExp) return selected===i ? T.red : T.border;
    if(i===q.ans) return T.green;
    if(i===selected && i!==q.ans) return T.red;
    return T.border;
  };

  return (
    <div style={{ padding:"32px 28px", maxWidth:700, margin:"0 auto" }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <Pill color={T.blue}>{q.topic}</Pill>
          <Pill color={q.difficulty==="Easy"?T.green:q.difficulty==="Medium"?T.gold:T.red}>{q.difficulty}</Pill>
        </div>
        <div style={{ fontFamily:font.display, fontWeight:700, fontSize:14, color:T.muted }}>
          {qIndex+1} / {totalQ}
        </div>
      </div>

      {/* Progress */}
      <Bar value={(qIndex/totalQ)*100} height={4} />

      {/* Timer */}
      <div style={{ margin:"20px 0 24px", display:"flex", alignItems:"center", gap:14 }}>
        <div style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:100, height:10, overflow:"hidden", position:"relative" }}>
          <div style={{ height:"100%", borderRadius:100, background:`linear-gradient(90deg,${timerColor},${timerColor}88)`, width:`${timerPct}%`, transition:"width 1s linear", boxShadow:`0 0 10px ${timerColor}66` }} />
        </div>
        <div style={{ fontFamily:font.display, fontWeight:800, fontSize:22, color:timerColor, minWidth:36, textAlign:"right", animation:timeLeft<=5?"timerWarn 0.5s infinite":"" }}>
          {timeLeft}
        </div>
      </div>

      {/* Question */}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:26, marginBottom:20, animation:shake?"shake 0.4s ease":""  }}>
        <p style={{ fontSize:17, color:T.white, lineHeight:1.75, fontWeight:500, margin:0 }}>{q.q}</p>
      </div>

      {/* Options */}
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:20 }}>
        {q.opts.map((opt,i)=>(
          <button key={i} onClick={()=>handleSelect(i)} disabled={showExp}
            style={{ background:optionColor(i), color:T.text, border:`1.5px solid ${optionBorder(i)}`, borderRadius:12, padding:"14px 18px", textAlign:"left", fontSize:14, fontWeight:500, cursor:showExp?"default":"pointer", transition:"all .25s", display:"flex", gap:14, alignItems:"center", fontFamily:font.body,
              animation:showExp&&i===q.ans?"correctPop .4s ease":""
            }}>
            <span style={{ fontFamily:font.display, fontWeight:800, fontSize:13, color:T.muted, minWidth:20 }}>{["A","B","C","D"][i]}</span>
            <span style={{ flex:1 }}>{opt}</span>
            {showExp && i===q.ans && <span style={{ fontSize:18 }}>✅</span>}
            {showExp && i===selected && i!==q.ans && <span style={{ fontSize:18 }}>❌</span>}
          </button>
        ))}
      </div>

      {/* Explanation */}
      {showExp && (
        <div style={{ background:`${T.blue}15`, border:`1px solid ${T.blue}44`, borderRadius:12, padding:16, marginBottom:20, animation:"slideIn .4s ease" }}>
          <div style={{ fontWeight:700, color:T.blue, fontSize:13, marginBottom:6 }}>💡 Explanation</div>
          <p style={{ color:T.text, fontSize:13, lineHeight:1.7, margin:0 }}>{q.exp}</p>
        </div>
      )}

      {/* Next */}
      {showExp && (
        <GlowBtn onClick={nextQ} style={{ width:"100%", textAlign:"center" }} size="lg">
          {qIndex+1===totalQ ? "🏁 See Results" : "Next Question →"}
        </GlowBtn>
      )}

      {/* Not shown exp yet */}
      {!showExp && (
        <div style={{ textAlign:"center", color:T.muted, fontSize:13 }}>
          {selected===null ? "Select an option above" : "✓ Locked in! Revealing answer..."}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: LEADERBOARD
═══════════════════════════════════════════════════════ */
const LeaderboardPage = () => {
  const [circle, setCircle] = useState("All");
  const circles = ["All","UP","Maharashtra","Punjab","Gujarat","Bengal","Delhi","Rajasthan"];
  return (
    <div style={{ padding:"48px 28px", maxWidth:900, margin:"0 auto" }}>
      <SectionHeader label="Rankings" title={<>Circle <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Leaderboard</span></>} sub="See how you rank among postal employees across India." />

      {/* Top 3 Podium */}
      <div style={{ display:"flex", justifyContent:"center", alignItems:"flex-end", gap:16, marginBottom:40 }}>
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((s,pi)=>{
          const heights = [140, 170, 120];
          const colors = [T.muted, T.gold, "#cd7f32"];
          const pos = [2,1,3];
          return (
            <div key={s.rank} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:0, width:140 }}>
              <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${colors[pi]},${colors[pi]}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:800, color:"#000", fontFamily:font.display, marginBottom:8 }}>
                {s.name[0]}
              </div>
              <div style={{ fontFamily:font.display, fontWeight:700, fontSize:13, color:T.white, marginBottom:2, textAlign:"center" }}>{s.name}</div>
              <div style={{ fontSize:11, color:T.muted, marginBottom:6 }}>{s.circle}</div>
              <div style={{ fontFamily:font.display, fontSize:18, fontWeight:800, color:colors[pi], marginBottom:8 }}>{s.score.toLocaleString()}</div>
              <div style={{ width:"100%", height:heights[pi], background:`linear-gradient(180deg,${colors[pi]}44,${colors[pi]}22)`, border:`1px solid ${colors[pi]}44`, borderRadius:"8px 8px 0 0", display:"flex", alignItems:"flex-start", justifyContent:"center", paddingTop:10 }}>
                <span style={{ fontFamily:font.display, fontWeight:800, fontSize:28, color:colors[pi] }}>#{pos[pi]}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
        {circles.map(c=>(
          <button key={c} onClick={()=>setCircle(c)} style={{ background:circle===c?T.red:`${T.red}11`, color:circle===c?"#fff":T.muted, border:`1px solid ${circle===c?T.red:T.border}`, borderRadius:100, padding:"5px 14px", fontSize:11, fontWeight:600, cursor:"pointer" }}>{c}</button>
        ))}
      </div>

      {/* Full list */}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, overflow:"hidden" }}>
        {LEADERBOARD.map((s,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"16px 20px", borderBottom:i<LEADERBOARD.length-1?`1px solid ${T.border}11`:"none", background:s.isMe?`${T.red}0d`:i===0?`${T.gold}08`:"transparent", transition:"background .2s" }}>
            <div style={{ minWidth:32, fontFamily:font.display, fontWeight:800, fontSize:18, color:i===0?T.gold:i===1?T.muted:i===2?"#cd7f32":T.muted, textAlign:"center" }}>
              {i===0?"🥇":i===1?"🥈":i===2?"🥉":s.rank}
            </div>
            <div style={{ width:38, height:38, borderRadius:"50%", background:`linear-gradient(135deg,${T.red},${T.gold})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:800, color:"#fff", fontFamily:font.display, flexShrink:0 }}>
              {s.name[0]}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, color:s.isMe?T.red:T.white, fontSize:14 }}>{s.name} {s.isMe&&"(You)"}</div>
              <div style={{ fontSize:11, color:T.muted }}>{s.circle} · 🔥 {s.streak} streak</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontFamily:font.display, fontWeight:800, fontSize:18, color:T.gold }}>{s.score.toLocaleString()}</div>
              <div style={{ fontSize:10, color:T.muted }}>points</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGE: COMMUNITY
═══════════════════════════════════════════════════════ */
const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("discussions");
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState([
    { id:1,user:"Priya S.",circle:"UP",time:"2h ago",text:"Can anyone explain the difference between Postman Gr-A and Gr-B promotions under LDCE?",replies:8,likes:14,liked:false },
    { id:2,user:"Suresh K.",circle:"MH",time:"5h ago",text:"The DOP Maths course really helped me score 95+ in the arithmetic section! Highly recommend the practice sets. 🙌",replies:12,likes:31,liked:false },
    { id:3,user:"Amit R.",circle:"Delhi",time:"1d ago",text:"Anyone from Delhi circle giving Inspector Post exam this year? Let's form a study group! DM me.",replies:5,likes:9,liked:false },
    { id:4,user:"Meena D.",circle:"Bengal",time:"2d ago",text:"Just completed the PA/SA course! Feeling confident for the exam. Thanks ePostal! 🎉",replies:3,likes:22,liked:false },
  ]);

  const toggleLike = (id) => setPosts(p=>p.map(post=>post.id===id?{...post,likes:post.liked?post.likes-1:post.likes+1,liked:!post.liked}:post));
  const addPost = () => {
    if(!newPost.trim()) return;
    setPosts(p=>[{ id:Date.now(),user:"Raju K.",circle:"UP",time:"Just now",text:newPost,replies:0,likes:0,liked:false },...p]);
    setNewPost("");
  };

  return (
    <div style={{ padding:"48px 28px", maxWidth:1100, margin:"0 auto" }}>
      <SectionHeader label="Community" title={<>Connect & <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Learn Together</span></>} />
      
      <div style={{ display:"flex", gap:8, marginBottom:28 }}>
        {[["discussions","💬 Discussions"],["announcements","📢 Announcements"],["groups","👥 Study Groups"]].map(([k,l])=>(
          <button key={k} onClick={()=>setActiveTab(k)} style={{ background:activeTab===k?T.red:`${T.red}11`, color:activeTab===k?"#fff":T.muted, border:`1px solid ${activeTab===k?T.red:T.border}`, borderRadius:8, padding:"8px 18px", fontSize:13, fontWeight:600, cursor:"pointer" }}>{l}</button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:24, alignItems:"start" }}>
        <div>
          {activeTab==="discussions" && (
            <>
              <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:18, marginBottom:16 }}>
                <textarea value={newPost} onChange={e=>setNewPost(e.target.value)} placeholder="Share a question or insight with the community..."
                  style={{ width:"100%", background:"transparent", border:"none", outline:"none", color:T.text, fontSize:14, resize:"none", fontFamily:font.body, lineHeight:1.7, minHeight:70 }} />
                <div style={{ display:"flex", justifyContent:"flex-end", borderTop:`1px solid ${T.border}`, paddingTop:10, marginTop:6 }}>
                  <GlowBtn onClick={addPost} size="sm">Post →</GlowBtn>
                </div>
              </div>
              {posts.map(p=>(
                <div key={p.id} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:20, marginBottom:12 }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:12 }}>
                    <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${T.red},${T.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:"#fff",fontFamily:font.display }}>
                      {p.user[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight:700,color:T.white,fontSize:13 }}>{p.user}</div>
                      <div style={{ fontSize:11,color:T.muted }}>{p.circle} · {p.time}</div>
                    </div>
                  </div>
                  <p style={{ color:T.text,fontSize:14,lineHeight:1.75,marginBottom:14 }}>{p.text}</p>
                  <div style={{ display:"flex",gap:16 }}>
                    <button onClick={()=>toggleLike(p.id)} style={{ background:"transparent",color:p.liked?T.red:T.muted,border:"none",fontSize:13,cursor:"pointer",transition:"color .2s" }}>
                      {p.liked?"❤️":"🤍"} {p.likes}
                    </button>
                    <button style={{ background:"transparent",color:T.muted,border:"none",fontSize:13,cursor:"pointer" }}>💬 {p.replies}</button>
                    <button style={{ background:"transparent",color:T.muted,border:"none",fontSize:13,cursor:"pointer" }}>↗️ Share</button>
                  </div>
                </div>
              ))}
            </>
          )}
          {activeTab==="announcements" && (
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {ANNOUNCEMENTS.map((a,i)=>(
                <div key={i} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:20 }}>
                  <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
                    <span style={{ fontSize:20,flexShrink:0 }}>{a.type}</span>
                    <div>
                      <div style={{ fontWeight:700,color:T.white,fontSize:14,marginBottom:4 }}>{a.title}</div>
                      <div style={{ fontSize:12,color:T.muted,marginBottom:8 }}>{a.time}</div>
                      <div style={{ fontSize:13,color:T.text,lineHeight:1.6 }}>{a.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeTab==="groups" && (
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
              {[["UP Circle Study Group","142 members","GDS to MTS","🟢"],["PA/SA Crack Squad","89 members","PA & SA","🟢"],["Inspector Post Aspirants","34 members","Inspector","🟡"],["Maths Doubt Group","201 members","All Exams","🟢"]].map(([name,mem,exam,status])=>(
                <div key={name} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:18 }}>
                  <div style={{ fontFamily:font.display,fontWeight:700,fontSize:14,color:T.white,marginBottom:6 }}>{name}</div>
                  <div style={{ fontSize:12,color:T.muted,marginBottom:4 }}>👥 {mem} · 📚 {exam}</div>
                  <div style={{ fontSize:12,color:T.muted,marginBottom:14 }}>{status} Active now</div>
                  <GlowBtn size="sm">Join Group</GlowBtn>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
          <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:18 }}>
            <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:15,marginBottom:14 }}>📢 Latest Updates</h3>
            {ANNOUNCEMENTS.slice(0,3).map((a,i)=>(
              <div key={i} style={{ display:"flex",gap:8,alignItems:"flex-start",marginBottom:10,paddingBottom:10,borderBottom:i<2?`1px solid ${T.border}11`:"none" }}>
                <span style={{ fontSize:14 }}>{a.type}</span>
                <div>
                  <div style={{ fontSize:12,color:T.text,lineHeight:1.5 }}>{a.title}</div>
                  <div style={{ fontSize:10,color:T.muted,marginTop:2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:18 }}>
            <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:15,marginBottom:14 }}>🏆 Top Contributors</h3>
            {[["Suresh K.","MH","1.2K pts"],["Amit P.","Gujarat","980 pts"],["Rekha D.","Raj","840 pts"]].map(([n,c,p])=>(
              <div key={n} style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10 }}>
                <div style={{ width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${T.red},${T.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff" }}>{n[0]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12,fontWeight:700,color:T.white }}>{n}</div>
                  <div style={{ fontSize:10,color:T.muted }}>{c}</div>
                </div>
                <span style={{ fontSize:11,color:T.gold,fontWeight:700 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   ADMIN PAGES
═══════════════════════════════════════════════════════ */
const AdminDash = () => {
  const weeks = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const dau = [2800,3200,2900,3600,3100,3900,3248];
  const maxD = Math.max(...dau);
  return (
    <div style={{ padding:"40px 28px", maxWidth:1240, margin:"0 auto" }}>
      <SectionHeader num="01" label="Admin" title={<>Platform <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Overview</span></>} sub="DreamBIG EdTech Pvt. Ltd. — Real-time metrics" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:14, marginBottom:32 }}>
        <StatTile icon="👥" label="Total Students" value="52,401" sub="↑ 847 this week" />
        <StatTile icon="📈" label="Active Today" value="3,248" color={T.gold} sub="↑ 12% vs yesterday" />
        <StatTile icon="💰" label="Revenue MTD" value="₹8.4L" color={T.green} sub="₹4.2L last month" />
        <StatTile icon="🛒" label="New Orders" value="147" color={T.blue} sub="Today" />
        <StatTile icon="⭐" label="Avg Rating" value="4.8" color={T.gold} />
        <StatTile icon="📹" label="Courses Live" value="13" color={T.teal} />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginBottom:24 }}>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:22 }}>📊 Daily Active Users (This Week)</h3>
          <div style={{ display:"flex",alignItems:"flex-end",gap:10,height:140 }}>
            {dau.map((v,i)=>(
              <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5 }}>
                <span style={{ fontSize:10,color:i===6?T.gold:T.muted,fontWeight:i===6?700:400 }}>{(v/1000).toFixed(1)}k</span>
                <div style={{ width:"100%",height:`${(v/maxD)*120}px`,background:i===6?`linear-gradient(180deg,${T.gold},${T.red})`:`linear-gradient(180deg,${T.red},${T.redD})`,borderRadius:"5px 5px 0 0",transition:"height .6s ease",boxShadow:i===6?`0 0 20px ${T.redG}`:"" }} />
                <span style={{ fontSize:10,color:i===6?T.gold:T.muted,fontWeight:i===6?700:400 }}>{weeks[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:20 }}>🏆 Revenue by Course</h3>
          {[["PA & SA",34,T.blue],["GDS to MTS",28,T.red],["Inspector Post",20,T.teal],["DOP Maths",11,T.green],["COMBO",7,T.gold]].map(([n,p,c])=>(
            <div key={n} style={{ marginBottom:12 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                <span style={{ fontSize:13,color:T.text }}>{n}</span>
                <span style={{ fontSize:13,fontWeight:700,color:c }}>{p}%</span>
              </div>
              <Bar value={p*2.85} color={c} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:15,marginBottom:16 }}>⚡ Recent Activity</h3>
          {[["Raju K. enrolled in GDS to MTS","2m ago","🟢"],["New blog post published","15m ago","🔵"],["Priya S. completed Module 3","32m ago","🟡"],["3 new doubts submitted","1h ago","🔴"],["Mock test batch updated","2h ago","🟢"]].map(([t,time,dot])=>(
            <div key={t} style={{ display:"flex",gap:10,alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${T.border}11` }}>
              <span style={{ fontSize:12 }}>{dot}</span>
              <span style={{ flex:1,fontSize:12,color:T.text }}>{t}</span>
              <span style={{ fontSize:11,color:T.muted }}>{time}</span>
            </div>
          ))}
        </div>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:15,marginBottom:16 }}>📱 Device Split</h3>
          {[["📱 Mobile",72,T.red],["💻 Desktop/Laptop",20,T.gold],["📟 Tablet",8,T.blue]].map(([n,p,c])=>(
            <div key={n} style={{ marginBottom:16 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <span style={{ fontSize:13,color:T.text }}>{n}</span>
                <span style={{ fontFamily:font.display,fontWeight:800,fontSize:20,color:c }}>{p}%</span>
              </div>
              <Bar value={p} color={c} height={8} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminStudents = () => {
  const [search,setSearch]=useState("");
  const [sortBy,setSortBy]=useState("streak");
  const filtered = STUDENTS_DATA.filter(s=>s.name.toLowerCase().includes(search.toLowerCase())||s.circle.toLowerCase().includes(search.toLowerCase()));
  const sorted = [...filtered].sort((a,b)=>sortBy==="streak"?b.streak-a.streak:sortBy==="progress"?b.progress-a.progress:b.score-a.score);
  return (
    <div style={{ padding:"40px 28px",maxWidth:1200,margin:"0 auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16,marginBottom:28 }}>
        <SectionHeader num="02" label="Admin" title={<>Student <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Management</span></>} />
        <div style={{ display:"flex",gap:10 }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search student..."
            style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"9px 14px",color:T.white,fontSize:13,outline:"none",width:220,fontFamily:font.body }} />
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"9px 14px",color:T.text,fontSize:13,outline:"none",cursor:"pointer",fontFamily:font.body }}>
            <option value="streak">Sort: Streak</option>
            <option value="progress">Sort: Progress</option>
            <option value="score">Sort: Score</option>
          </select>
        </div>
      </div>
      <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,overflow:"hidden" }}>
        <table style={{ width:"100%",borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:`${T.red}10` }}>
              {["Student","Circle","Course","Progress","Quiz Score","Streak","Status",""].map(h=>(
                <th key={h} style={{ padding:"12px 14px",textAlign:"left",fontSize:10,fontWeight:700,color:T.gold,textTransform:"uppercase",letterSpacing:"0.1em",borderBottom:`1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(s=>(
              <tr key={s.id} style={{ borderBottom:`1px solid ${T.border}11`,transition:"background .15s" }}
                onMouseEnter={e=>e.currentTarget.style.background=`${T.red}06`} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"13px 14px" }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                    <div style={{ width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${T.red},${T.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff",flexShrink:0 }}>{s.name[0]}</div>
                    <div>
                      <div style={{ fontWeight:700,color:T.white,fontSize:13 }}>{s.name}</div>
                      <div style={{ fontSize:10,color:T.muted }}>{s.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding:"13px 14px",fontSize:12,color:T.text }}>{s.circle}</td>
                <td style={{ padding:"13px 14px",fontSize:12,color:T.text }}>{s.course}</td>
                <td style={{ padding:"13px 14px",minWidth:130 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                    <div style={{ flex:1 }}><Bar value={s.progress} /></div>
                    <span style={{ fontSize:11,fontWeight:700,color:T.gold,minWidth:32 }}>{s.progress}%</span>
                  </div>
                </td>
                <td style={{ padding:"13px 14px" }}>
                  <span style={{ fontFamily:font.display,fontWeight:700,color:s.score>=80?T.green:s.score>=60?T.gold:T.red,fontSize:15 }}>{s.score}%</span>
                </td>
                <td style={{ padding:"13px 14px" }}><span style={{ color:T.red,fontWeight:700 }}>🔥 {s.streak}</span></td>
                <td style={{ padding:"13px 14px" }}><Pill color={s.status==="Active"?T.green:T.muted}>{s.status}</Pill></td>
                <td style={{ padding:"13px 14px" }}>
                  <div style={{ display:"flex",gap:6 }}>
                    <button style={{ background:`${T.blue}22`,color:T.blue,border:`1px solid ${T.blue}44`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer" }}>View</button>
                    <button style={{ background:`${T.gold}22`,color:T.gold,border:`1px solid ${T.gold}44`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer" }}>Msg</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminCourses = () => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({ title:"",cat:"Full Course",price:"",mrp:"" });
  return (
    <div style={{ padding:"40px 28px",maxWidth:1200,margin:"0 auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28 }}>
        <SectionHeader num="03" label="Admin" title={<>Course <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Management</span></>} />
        <GlowBtn onClick={()=>setModal(true)}>+ New Course</GlowBtn>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:18 }}>
        {COURSES.map(c=>(
          <div key={c.id} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12 }}>
              <span style={{ fontSize:30 }}>{c.icon}</span>
              <div style={{ display:"flex",gap:6 }}>
                <button style={{ background:`${T.gold}22`,color:T.gold,border:`1px solid ${T.gold}44`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer" }}>✏️ Edit</button>
                <button style={{ background:`${T.red}22`,color:T.red,border:`1px solid ${T.border}`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer" }}>🗑</button>
              </div>
            </div>
            <div style={{ fontFamily:font.display,fontWeight:700,color:T.white,fontSize:15,marginBottom:4 }}>{c.title}</div>
            <div style={{ fontSize:12,color:T.muted,marginBottom:10 }}>🎬 {c.lectures} lectures</div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,fontSize:12 }}>
              <div style={{ background:T.navyL,borderRadius:8,padding:"8px 10px" }}>
                <div style={{ color:T.muted,fontSize:10 }}>SELLING PRICE</div>
                <div style={{ color:T.gold,fontWeight:700,fontFamily:font.display }}>₹{c.price}</div>
              </div>
              <div style={{ background:T.navyL,borderRadius:8,padding:"8px 10px" }}>
                <div style={{ color:T.muted,fontSize:10 }}>ENROLLED</div>
                <div style={{ color:T.green,fontWeight:700,fontFamily:font.display }}>{c.enrolled.toLocaleString()}</div>
              </div>
            </div>
            <div style={{ marginTop:12 }}><Bar value={70+Math.random()*25} color={c.color} /></div>
            <div style={{ fontSize:11,color:T.muted,marginTop:4 }}>Course completion rate</div>
          </div>
        ))}
      </div>
      {modal && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999,backdropFilter:"blur(8px)" }}>
          <div style={{ background:T.navyM,border:`1px solid ${T.border}`,borderRadius:18,padding:32,width:440,maxWidth:"90vw",animation:"scaleIn .3s ease" }}>
            <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:20,marginBottom:20 }}>➕ Add New Course</h3>
            {[["Course Title","title","text"],["Category","cat","select"],["Selling Price (₹)","price","number"],["MRP (₹)","mrp","number"]].map(([ph,key,type])=>(
              type==="select" ? (
                <select key={key} value={form[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}
                  style={{ width:"100%",background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"10px 14px",color:T.white,fontSize:13,outline:"none",marginBottom:12,fontFamily:font.body }}>
                  {["Full Course","Subject Course","Combo","Mock Tests","PDF Notes"].map(o=><option key={o}>{o}</option>)}
                </select>
              ) : (
                <input key={key} type={type} placeholder={ph} value={form[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))}
                  style={{ width:"100%",background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"10px 14px",color:T.white,fontSize:13,outline:"none",marginBottom:12,display:"block",fontFamily:font.body,boxSizing:"border-box" }} />
              )
            ))}
            <div style={{ display:"flex",gap:10,marginTop:8 }}>
              <GlowBtn style={{ flex:1,textAlign:"center" }} onClick={()=>setModal(false)}>Save Course ✓</GlowBtn>
              <GlowBtn variant="ghost" style={{ flex:1,textAlign:"center" }} onClick={()=>setModal(false)}>Cancel</GlowBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminRevenue = () => {
  const months = ["Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr"];
  const vals = [1.6,2.1,2.8,3.4,4.1,5.2,6.8,7.4,8.4];
  return (
    <div style={{ padding:"40px 28px",maxWidth:1200,margin:"0 auto" }}>
      <SectionHeader num="04" label="Admin" title={<>Revenue <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Dashboard</span></>} />
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:14,marginBottom:28 }}>
        <StatTile icon="📅" label="Revenue MTD" value="₹8.4L" color={T.gold} sub="↑ 13% MoM" />
        <StatTile icon="📆" label="Revenue YTD" value="₹48L" color={T.green} sub="Fiscal 2025" />
        <StatTile icon="🛒" label="Total Orders" value="4,201" sub="This year" />
        <StatTile icon="↩️" label="Refunds" value="₹12K" color={T.red} sub="0.25% rate" />
        <StatTile icon="🎟" label="Coupons Used" value="312" color={T.blue} />
      </div>
      <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:28,marginBottom:24 }}>
        <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:24 }}>📈 Monthly Revenue (₹ Lakhs)</h3>
        <div style={{ display:"flex",alignItems:"flex-end",gap:14,height:180 }}>
          {vals.map((v,i)=>(
            <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
              <span style={{ fontSize:10,color:i===vals.length-1?T.gold:T.muted,fontWeight:700 }}>₹{v}L</span>
              <div style={{ width:"100%",height:`${(v/8.4)*160}px`,background:i===vals.length-1?`linear-gradient(180deg,${T.gold},${T.red})`:`linear-gradient(180deg,${T.red},${T.redD})`,borderRadius:"6px 6px 0 0",transition:"height .8s ease",boxShadow:i===vals.length-1?`0 0 24px ${T.redG}`:""}} />
              <span style={{ fontSize:10,color:i===vals.length-1?T.gold:T.muted }}>{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,overflow:"hidden" }}>
        <div style={{ padding:"16px 20px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:15 }}>Recent Transactions</h3>
          <GlowBtn size="sm" variant="ghost">Export CSV</GlowBtn>
        </div>
        <table style={{ width:"100%",borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:`${T.red}08` }}>
              {["Student","Course","Amount","Date","Method","Status"].map(h=>(
                <th key={h} style={{ padding:"10px 14px",textAlign:"left",fontSize:10,fontWeight:700,color:T.gold,textTransform:"uppercase",letterSpacing:"0.08em",borderBottom:`1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[["Raju Kumar","GDS to MTS","₹1,299","22 Apr","UPI","✅ Paid"],["Priya S.","PA & SA","₹1,799","21 Apr","Card","✅ Paid"],["Suresh Y.","COMBO","₹1,999","20 Apr","UPI","✅ Paid"],["Meena D.","DOP Maths","₹499","19 Apr","Net Banking","↩️ Refunded"],["Kavita S.","GDS to MTS","₹1,299","18 Apr","UPI","✅ Paid"]].map(([a,b,c,d,e,f],i)=>(
              <tr key={i} style={{ borderBottom:`1px solid ${T.border}11`,transition:"background .15s" }}
                onMouseEnter={ev=>ev.currentTarget.style.background=`${T.red}06`} onMouseLeave={ev=>ev.currentTarget.style.background="transparent"}>
                {[a,b,c,d,e].map((v,j)=><td key={j} style={{ padding:"12px 14px",fontSize:12,color:T.text }}>{v}</td>)}
                <td style={{ padding:"12px 14px",fontSize:12 }}><Pill color={f.includes("Paid")?T.green:T.red}>{f}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminAnalytics = () => {
  const circleData = [["UP",24,T.red],["Maharashtra",18,T.blue],["Punjab",14,T.gold],["Bengal",12,T.teal],["Gujarat",10,T.green],["Delhi",9,T.muted],["Others",13,T.muted]];
  return (
    <div style={{ padding:"40px 28px",maxWidth:1200,margin:"0 auto" }}>
      <SectionHeader num="05" label="Admin" title={<>Platform <span style={{ background:`linear-gradient(90deg,${T.red},${T.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Analytics</span></>} />
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:24 }}>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:20 }}>🌐 Students by Circle</h3>
          {circleData.map(([n,p,c])=>(
            <div key={n} style={{ marginBottom:12 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                <span style={{ fontSize:13,color:T.text }}>{n}</span>
                <span style={{ fontSize:12,fontWeight:700,color:c }}>{p}%</span>
              </div>
              <Bar value={p*3.6} color={c} />
            </div>
          ))}
        </div>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:20 }}>🎯 Conversion Funnel</h3>
          {[["👀 Visitors",100,T.muted],["📩 Sign Ups",38,T.blue],["🛒 Cart Add",22,T.gold],["💳 Purchase",12,T.red]].map(([l,p,c])=>(
            <div key={l} style={{ marginBottom:14 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                <span style={{ fontSize:13,color:T.text }}>{l}</span>
                <span style={{ fontFamily:font.display,fontWeight:800,fontSize:16,color:c }}>{p}%</span>
              </div>
              <div style={{ background:"rgba(255,255,255,0.05)",borderRadius:100,height:16,overflow:"hidden" }}>
                <div style={{ width:`${p}%`,height:"100%",background:`linear-gradient(90deg,${c},${c}88)`,borderRadius:100,display:"flex",alignItems:"center",paddingLeft:8 }}>
                  {p>15&&<span style={{ fontSize:9,fontWeight:700,color:"#fff" }}>{p}%</span>}
                </div>
              </div>
            </div>
          ))}
          <div style={{ marginTop:16,padding:12,background:`${T.teal}12`,border:`1px solid ${T.teal}33`,borderRadius:10 }}>
            <p style={{ fontSize:12,color:T.text,lineHeight:1.7 }}>💡 <strong style={{ color:T.teal }}>Insight:</strong> Cart-to-purchase rate at 55% — above industry average of 40% for EdTech.</p>
          </div>
        </div>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24 }}>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:20 }}>📊 Quiz Performance Avg</h3>
          {[["GDS to MTS",74],["PA & SA",68],["Postman & MG",71],["DOP Maths",82],["Inspector Post",61]].map(([n,v])=>(
            <div key={n} style={{ marginBottom:12 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                <span style={{ fontSize:12,color:T.text }}>{n}</span>
                <span style={{ fontSize:12,fontWeight:700,color:v>=75?T.green:v>=65?T.gold:T.red }}>{v}%</span>
              </div>
              <Bar value={v} color={v>=75?T.green:v>=65?T.gold:T.red} />
            </div>
          ))}
        </div>
        <div style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:24 }}>
          <h3 style={{ fontFamily:font.display,fontWeight:700,fontSize:16,marginBottom:20 }}>📱 Platform KPIs</h3>
          {[["Course Completion Rate","67%",T.green,"↑ 8%"],["Daily Streak Retention","43%",T.gold,"↑ 5%"],["Quiz Attempt Rate","78%",T.blue,"↑ 12%"],["Support Ticket Rate","2.1%",T.red,"↓ 0.4%"],["NPS Score","72",T.teal,"↑ 4"],].map(([l,v,c,delta])=>(
            <div key={l} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${T.border}11` }}>
              <span style={{ fontSize:12,color:T.text }}>{l}</span>
              <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                <span style={{ fontFamily:font.display,fontWeight:800,fontSize:16,color:c }}>{v}</span>
                <span style={{ fontSize:11,color:delta.startsWith("↑")?T.green:T.red }}>{delta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════ */
export default function App() {
  const [page,setPage]=useState("home");
  const [isAdmin,setIsAdmin]=useState(false);

  const render = () => {
    if(isAdmin){
      if(page==="adash") return <AdminDash />;
      if(page==="astudents") return <AdminStudents />;
      if(page==="acourses") return <AdminCourses />;
      if(page==="arevenue") return <AdminRevenue />;
      if(page==="aanalytics") return <AdminAnalytics />;
      return <AdminDash />;
    }
    if(page==="home") return <HomePage setPage={setPage} />;
    if(page==="courses") return <CoursesPage />;
    if(page==="learn") return <LearnPage setPage={setPage} />;
    if(page==="quiz") return <QuizPage />;
    if(page==="leaderboard") return <LeaderboardPage />;
    if(page==="community") return <CommunityPage />;
    return <HomePage setPage={setPage} />;
  };

  return (
    <div style={{ minHeight:"100vh",background:T.navy,color:T.white,fontFamily:font.body,fontSize:15 }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet" />
      {/* Deep background glow */}
      <div style={{ position:"fixed",inset:0,background:`radial-gradient(ellipse 90% 70% at 10% 5%,${T.red}0e,transparent 55%),radial-gradient(ellipse 70% 50% at 90% 90%,${T.gold}08,transparent 50%)`,pointerEvents:"none",zIndex:0 }} />
      <div style={{ position:"relative",zIndex:1 }}>
        <Nav page={page} setPage={setPage} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        {render()}
        <footer style={{ borderTop:`1px solid ${T.border}`,padding:"28px 32px",textAlign:"center",marginTop:20 }}>
          <p style={{ fontFamily:font.display,fontWeight:700,color:T.white,marginBottom:4,fontSize:16 }}>
            e<span style={{ color:T.red }}>Postal</span> 2.0
          </p>
          <p style={{ fontSize:12,color:T.muted }}>DreamBIG EdTech Pvt. Ltd. · CGC Landran, Chandigarh, Punjab 140307 · DPIIT Recognized · Govt. of Punjab Awarded</p>
        </footer>
      </div>
    </div>
  );
}
