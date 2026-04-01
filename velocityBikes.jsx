import { useState, useEffect, useRef, useCallback, useMemo } from "react";

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS — Light Green Theme
═══════════════════════════════════════════════════════════ */
const C = {
  /* Greens */
  g50:  "#f0fdf4", g100: "#dcfce7", g200: "#bbf7d0",
  g300: "#86efac", g400: "#4ade80", g500: "#22c55e",
  g600: "#16a34a", g700: "#15803d", g800: "#166534", g900: "#14532d",
  /* Neutrals */
  n50:  "#fafafa", n100: "#f4f4f5", n200: "#e4e4e7",
  n300: "#d4d4d8", n400: "#a1a1aa", n500: "#71717a",
  n600: "#52525b", n700: "#3f3f46", n800: "#27272a", n900: "#18181b",
  /* Semantic */
  blue: "#2563eb", blueL: "#eff6ff", blueMid: "#93c5fd",
  red:  "#dc2626", redL:  "#fef2f2", redMid: "#fca5a5",
  gold: "#d97706", goldL: "#fffbeb", goldMid: "#fcd34d",
  /* Surface */
  white: "#ffffff",
  bg:    "#f0fdf4",
  bg2:   "#dcfce7",
  card:  "#ffffff",
};

const SHADOW = {
  sm: "0 1px 3px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.06)",
  md: "0 4px 16px rgba(0,0,0,.08),0 2px 6px rgba(0,0,0,.05)",
  lg: "0 12px 40px rgba(0,0,0,.10),0 4px 12px rgba(0,0,0,.06)",
  xl: "0 24px 60px rgba(0,0,0,.12),0 8px 20px rgba(0,0,0,.07)",
  green: "0 4px 20px rgba(22,163,74,.25)",
  greenLg: "0 8px 32px rgba(22,163,74,.35)",
};

/* ═══════════════════════════════════════════════════════════
   CITIES & STATIONS DATA
═══════════════════════════════════════════════════════════ */
const CITIES = {
  chandigarh: {
    name:"Chandigarh", emoji:"🏛️", tagline:"The City Beautiful", color:C.g600,
    bounds:{minLat:30.690,maxLat:30.775,minLng:76.755,maxLng:76.832},
    stations:[
      {id:"ch1", name:"Sector 17 Plaza",       area:"Sector 17",    bikes:14,ebikes:5, docks:4, total:20,lat:30.7414,lng:76.7682,h24:true },
      {id:"ch2", name:"Rock Garden Entry",      area:"Sector 1",     bikes:9, ebikes:3, docks:9, total:20,lat:30.7521,lng:76.8082,h24:false},
      {id:"ch3", name:"PGI Hospital Gate",      area:"Sector 12",    bikes:6, ebikes:2, docks:12,total:20,lat:30.7650,lng:76.7780,h24:true },
      {id:"ch4", name:"Sukhna Lake Front",      area:"Sector 1",     bikes:15,ebikes:6, docks:3, total:20,lat:30.7427,lng:76.8185,h24:true },
      {id:"ch5", name:"Elante Mall Hub",        area:"Industrial",   bikes:11,ebikes:4, docks:7, total:20,lat:30.7046,lng:76.8020,h24:true },
      {id:"ch6", name:"ISBT Sector 43",         area:"Sector 43",    bikes:4, ebikes:1, docks:14,total:20,lat:30.6952,lng:76.7872,h24:true },
      {id:"ch7", name:"Capitol Complex",        area:"Sector 1",     bikes:0, ebikes:0, docks:18,total:20,lat:30.7600,lng:76.7980,h24:false},
      {id:"ch8", name:"Rose Garden Station",    area:"Sector 16",    bikes:7, ebikes:2, docks:11,total:20,lat:30.7388,lng:76.7860,h24:true },
      {id:"ch9", name:"Tribune Chowk",          area:"Sector 29",    bikes:12,ebikes:5, docks:6, total:20,lat:30.7200,lng:76.7780,h24:true },
      {id:"ch10",name:"Chandigarh Railway Stn", area:"Sector 17",    bikes:8, ebikes:3, docks:10,total:20,lat:30.7315,lng:76.7790,h24:true },
      {id:"ch11",name:"Sector 22 Bazaar",       area:"Sector 22",    bikes:3, ebikes:1, docks:15,total:20,lat:30.7350,lng:76.7700,h24:false},
      {id:"ch12",name:"Leisure Valley Park",    area:"Sector 10",    bikes:16,ebikes:7, docks:2, total:20,lat:30.7460,lng:76.7820,h24:true },
      {id:"ch13",name:"Sector 35 Market",       area:"Sector 35",    bikes:5, ebikes:2, docks:13,total:20,lat:30.7280,lng:76.7720,h24:false},
      {id:"ch14",name:"Jan Marg Terminal",      area:"Sector 9",     bikes:10,ebikes:4, docks:8, total:20,lat:30.7490,lng:76.7810,h24:true },
    ],
  },
  panchkula: {
    name:"Panchkula", emoji:"🌿", tagline:"Garden City of Haryana", color:C.g700,
    bounds:{minLat:30.675,maxLat:30.860,minLng:76.840,maxLng:76.960},
    stations:[
      {id:"pk1", name:"Sector 5 Market",        area:"Sector 5",     bikes:10,ebikes:3, docks:8, total:18,lat:30.6942,lng:76.8606,h24:true },
      {id:"pk2", name:"Mansa Devi Mandir",       area:"Mansa Devi",   bikes:8, ebikes:2, docks:10,total:18,lat:30.7156,lng:76.8519,h24:false},
      {id:"pk3", name:"Morni Hills Foothills",   area:"Sector 14",    bikes:3, ebikes:1, docks:15,total:18,lat:30.7902,lng:76.9300,h24:false},
      {id:"pk4", name:"Sector 11 Hub",           area:"Sector 11",    bikes:12,ebikes:5, docks:6, total:18,lat:30.7050,lng:76.8710,h24:true },
      {id:"pk5", name:"Pinjore Heritage Garden", area:"Pinjore",      bikes:5, ebikes:2, docks:13,total:18,lat:30.7969,lng:76.9060,h24:false},
      {id:"pk6", name:"MDC Sector 5",            area:"MDC",          bikes:0, ebikes:0, docks:18,total:18,lat:30.6870,lng:76.8560,h24:true },
      {id:"pk7", name:"HUDA City Centre",        area:"Sector 20",    bikes:9, ebikes:3, docks:9, total:18,lat:30.6980,lng:76.8640,h24:true },
      {id:"pk8", name:"Sector 15 Park",          area:"Sector 15",    bikes:6, ebikes:2, docks:10,total:18,lat:30.7100,lng:76.8580,h24:false},
      {id:"pk9", name:"Kalka Bus Stand",         area:"Kalka",        bikes:11,ebikes:4, docks:7, total:18,lat:30.8464,lng:76.9445,h24:true },
      {id:"pk10",name:"Panchkula Railway Stn",   area:"Sector 1",     bikes:4, ebikes:1, docks:14,total:18,lat:30.6900,lng:76.8500,h24:true },
      {id:"pk11",name:"Sector 8 Community Ctr",  area:"Sector 8",     bikes:7, ebikes:2, docks:11,total:18,lat:30.7010,lng:76.8670,h24:false},
      {id:"pk12",name:"Raipur Rani Junction",    area:"Raipur Rani",  bikes:2, ebikes:0, docks:16,total:18,lat:30.7500,lng:76.8900,h24:false},
    ],
  },
  mohali: {
    name:"Mohali", emoji:"🏗️", tagline:"Smart City Rising", color:C.g800,
    bounds:{minLat:30.655,maxLat:30.760,minLng:76.635,maxLng:76.800},
    stations:[
      {id:"mo1", name:"Phase 7 Sector Hub",      area:"Phase 7",      bikes:13,ebikes:6, docks:5, total:20,lat:30.7046,lng:76.7179,h24:true },
      {id:"mo2", name:"PCA Stadium Gate",        area:"Phase 9",      bikes:9, ebikes:3, docks:9, total:20,lat:30.6895,lng:76.7389,h24:true },
      {id:"mo3", name:"ISBT Mohali",             area:"Phase 10",     bikes:7, ebikes:2, docks:11,total:20,lat:30.6740,lng:76.7281,h24:true },
      {id:"mo4", name:"Aerocity Metro Point",    area:"Aerocity",     bikes:0, ebikes:0, docks:18,total:20,lat:30.6700,lng:76.7900,h24:true },
      {id:"mo5", name:"IT Park Sector 67",       area:"Sector 67",    bikes:16,ebikes:7, docks:2, total:20,lat:30.7236,lng:76.7425,h24:false},
      {id:"mo6", name:"Quark City Office Hub",   area:"Phase 8A",     bikes:4, ebikes:1, docks:14,total:20,lat:30.7088,lng:76.6970,h24:true },
      {id:"mo7", name:"Fortis Hospital",         area:"Phase 8",      bikes:11,ebikes:4, docks:7, total:20,lat:30.7153,lng:76.7260,h24:true },
      {id:"mo8", name:"Mohali Cricket Stadium",  area:"Phase 3",      bikes:5, ebikes:2, docks:13,total:20,lat:30.7000,lng:76.7300,h24:false},
      {id:"mo9", name:"Phase 3B2 Chowk",        area:"Phase 3B",     bikes:8, ebikes:3, docks:10,total:20,lat:30.7080,lng:76.7150,h24:true },
      {id:"mo10",name:"Mohali Railway Station",  area:"Phase 7",      bikes:2, ebikes:1, docks:16,total:20,lat:30.7120,lng:76.7100,h24:true },
      {id:"mo11",name:"Kharar Bus Terminal",     area:"Kharar",       bikes:10,ebikes:4, docks:8, total:20,lat:30.7460,lng:76.6450,h24:true },
      {id:"mo12",name:"Sector 70 Market",        area:"Sector 70",    bikes:7, ebikes:2, docks:11,total:20,lat:30.7190,lng:76.7360,h24:false},
      {id:"mo13",name:"GMCH Sector 20",          area:"Sector 20",    bikes:6, ebikes:2, docks:12,total:20,lat:30.7000,lng:76.7490,h24:true },
      {id:"mo14",name:"Bestech Park View",       area:"Sector 66",    bikes:9, ebikes:4, docks:9, total:20,lat:30.7260,lng:76.7550,h24:false},
    ],
  },
};

const CITY_KEYS = Object.keys(CITIES);

/* ═══════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════ */
const getBikeStatus = (bikes, total) => {
  if (bikes === 0) return { label: "Empty",     color: C.red,    bg: C.redL,   ring: C.redMid  };
  if (bikes / total < 0.35) return { label: "Limited", color: C.gold,   bg: C.goldL,  ring: C.goldMid };
  return                          { label: "Available",color: C.g600,   bg: C.g50,    ring: C.g300    };
};
const pad2 = n => String(Math.floor(n)).padStart(2, "0");
const formatTime = s => `${pad2(s / 3600)}:${pad2((s % 3600) / 60)}:${pad2(s % 60)}`;
const fmtDist = km => km < 1 ? `${(km * 1000).toFixed(0)}m` : `${km.toFixed(2)}km`;

/* ═══════════════════════════════════════════════════════════
   GLOBAL CSS INJECTION
═══════════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;font-size:16px}
body{background:${C.bg};color:${C.n800};font-family:'Plus Jakarta Sans',sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:${C.g100}}
::-webkit-scrollbar-thumb{background:${C.g500};border-radius:4px}
input,select,button,textarea{font-family:'Plus Jakarta Sans',sans-serif}
select option{background:white;color:${C.n800}}
input[type=range]{-webkit-appearance:none;height:4px;border-radius:2px;background:${C.g200};cursor:pointer;width:100%;outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:${C.g600};cursor:pointer;border:2px solid white;box-shadow:0 2px 8px rgba(22,163,74,.4)}
input:focus,select:focus,textarea:focus{outline:2px solid ${C.g400};outline-offset:1px}

/* ── Keyframes ── */
@keyframes fadeUp   {from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn   {from{opacity:0}to{opacity:1}}
@keyframes scaleIn  {from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes slideRight{from{transform:translateX(-100%)}to{transform:translateX(0)}}
@keyframes blink    {0%,100%{opacity:1}50%{opacity:.2}}
@keyframes pulse    {0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.5}50%{transform:translate(-50%,-50%) scale(1.8);opacity:0}}
@keyframes spin     {to{transform:rotate(360deg)}}
@keyframes float    {0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes toastSlide{from{opacity:0;transform:translateX(110%)}to{opacity:1;transform:translateX(0)}}
@keyframes shimmer  {0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes countUp  {from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes ripple   {to{transform:scale(4);opacity:0}}
@keyframes gradient {0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes roadAnim {to{stroke-dashoffset:-20}}
@keyframes bikeDot  {0%{left:5%;opacity:1}85%{opacity:1}100%{left:90%;opacity:0}}

/* ── Utilities ── */
.fadeUp{animation:fadeUp .7s ease both}
.fadeIn{animation:fadeIn .5s ease both}
.scaleIn{animation:scaleIn .4s cubic-bezier(.34,1.56,.64,1) both}
.float{animation:float 5s ease-in-out infinite}
.reveal{opacity:0;transform:translateY(24px);transition:opacity .65s ease,transform .65s ease}
.reveal.vis{opacity:1;transform:translateY(0)}
.shimmer{background:linear-gradient(90deg,${C.g100} 25%,${C.g50} 50%,${C.g100} 75%);background-size:200% 100%;animation:shimmer 1.5s infinite}

/* ── Hover effects ── */
.hover-lift{transition:transform .2s ease,box-shadow .2s ease}
.hover-lift:hover{transform:translateY(-4px);box-shadow:${SHADOW.lg}}
.hover-scale{transition:transform .15s ease}
.hover-scale:hover{transform:scale(1.03)}
.ripple-btn{position:relative;overflow:hidden}
.ripple-btn::after{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,.4);width:100px;height:100px;margin-top:-50px;margin-left:-50px;top:var(--y,50%);left:var(--x,50%);animation:ripple .6s linear;transform:scale(0)}
.ripple-btn:active::after{animation:ripple .6s linear}

/* ── Responsive ── */
@media(max-width:900px){.hide-900{display:none!important}}
@media(max-width:640px){
  .hide-640{display:none!important}
  .full-640{width:100%!important;max-width:100%!important}
  .col-640{flex-direction:column!important}
  .p-640{padding-left:16px!important;padding-right:16px!important}
  .grid1-640{grid-template-columns:1fr!important}
  .text-mob{font-size:clamp(36px,10vw,56px)!important;letter-spacing:-2px!important}
}
@media(max-width:400px){
  .hide-400{display:none!important}
  .p-400{padding:14px!important}
}
`;

/* ═══════════════════════════════════════════════════════════
   REUSABLE ATOM COMPONENTS
═══════════════════════════════════════════════════════════ */

function Badge({ children, color = C.g600, bg = C.g50, size = "sm" }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: size === "sm" ? "3px 10px" : "5px 14px",
      borderRadius: 40, fontSize: size === "sm" ? 11 : 13,
      fontWeight: 700, background: bg, color, letterSpacing: .3,
      border: `1px solid ${color}30`,
    }}>{children}</span>
  );
}

function LiveDot({ color = C.g500 }) {
  return (
    <span style={{
      display: "inline-block", width: 8, height: 8,
      borderRadius: "50%", background: color,
      animation: "blink 1.2s infinite",
    }} />
  );
}

function Spinner({ size = 20, color = C.g600 }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: "50%",
      border: `2px solid ${color}30`, borderTopColor: color,
      animation: "spin .8s linear infinite", display: "inline-block", flexShrink: 0
    }} />
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      fontSize: 11, fontWeight: 700, color: C.g600,
      letterSpacing: 2, textTransform: "uppercase", marginBottom: 12
    }}>
      <span style={{ width: 24, height: 2, background: C.g400, borderRadius: 1, display: "inline-block" }} />
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{
        fontFamily: "'Syne',sans-serif",
        fontSize: "clamp(26px,4.5vw,48px)",
        fontWeight: 800, letterSpacing: -1.5, color: C.n900, lineHeight: 1.1,
        marginBottom: sub ? 14 : 0
      }}>{children}</h2>
      {sub && <p style={{ color: C.n500, fontSize: 15, maxWidth: 520, lineHeight: 1.75 }}>{sub}</p>}
    </div>
  );
}

function PrimaryBtn({ children, onClick, loading, disabled, icon, style = {}, danger }) {
  const bg = danger ? C.red : C.g600;
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className="ripple-btn"
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: 8, padding: "12px 26px", borderRadius: 12, border: "none",
        background: loading || disabled ? C.n200 : bg,
        color: loading || disabled ? C.n400 : C.white,
        fontSize: 14, fontWeight: 700, cursor: loading || disabled ? "not-allowed" : "pointer",
        boxShadow: loading || disabled ? "none" : danger ? "0 4px 16px rgba(220,38,38,.3)" : SHADOW.green,
        transition: "all .2s", ...style,
      }}
      onMouseEnter={e => { if (!loading && !disabled) e.currentTarget.style.filter = "brightness(1.08)"; }}
      onMouseLeave={e => { e.currentTarget.style.filter = "none"; }}
    >
      {loading ? <Spinner size={16} color={C.white} /> : icon}
      {children}
    </button>
  );
}

function OutlineBtn({ children, onClick, style = {}, color = C.g600 }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      padding: "12px 26px", borderRadius: 12,
      border: `1.5px solid ${color}`, background: C.white,
      color, fontSize: 14, fontWeight: 600, cursor: "pointer",
      transition: "all .2s", ...style
    }}
      onMouseEnter={e => { e.currentTarget.style.background = C.g50; }}
      onMouseLeave={e => { e.currentTarget.style.background = C.white; }}
    >{children}</button>
  );
}

function Card({ children, style = {}, className = "", hover = false }) {
  return (
    <div
      className={`${hover ? "hover-lift" : ""} ${className}`}
      style={{
        background: C.card, borderRadius: 16,
        border: `1.5px solid ${C.g200}`,
        boxShadow: SHADOW.sm,
        ...style
      }}
    >{children}</div>
  );
}

function Input({ label, type = "text", value, onChange, placeholder, icon }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.n500, marginBottom: 6, letterSpacing: .5 }}>{label}</label>}
      <div style={{
        display: "flex", alignItems: "center",
        border: `1.5px solid ${focused ? C.g400 : C.g200}`,
        borderRadius: 10, background: focused ? C.g50 : C.white,
        transition: "all .2s", overflow: "hidden",
        boxShadow: focused ? `0 0 0 3px ${C.g200}` : "none"
      }}>
        {icon && <span style={{ padding: "0 12px", fontSize: 16 }}>{icon}</span>}
        <input
          type={type} value={value} onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, padding: "11px 14px", border: "none",
            background: "transparent", fontSize: 14, color: C.n800, outline: "none"
          }}
        />
      </div>
    </div>
  );
}

function ProgressBar({ value, max, color = C.g500, height = 6, animated = false }) {
  const pct = Math.min(100, (value / max) * 100);
  const barColor = value === 0 ? C.red : pct < 35 ? C.gold : color;
  return (
    <div style={{ height, background: C.g100, borderRadius: height, overflow: "hidden" }}>
      <div style={{
        width: `${pct}%`, height: "100%",
        background: `linear-gradient(90deg,${barColor},${barColor}dd)`,
        borderRadius: height,
        transition: animated ? "width .8s cubic-bezier(.4,0,.2,1)" : "width .3s ease"
      }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TOAST SYSTEM
═══════════════════════════════════════════════════════════ */
function ToastContainer({ toasts }) {
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 1000,
      display: "flex", flexDirection: "column", gap: 10, pointerEvents: "none"
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: C.white, borderRadius: 14, padding: "13px 18px",
          display: "flex", alignItems: "center", gap: 12, minWidth: 280, maxWidth: 360,
          boxShadow: SHADOW.xl,
          animation: "toastSlide .4s cubic-bezier(.34,1.56,.64,1) both",
          borderLeft: `4px solid ${t.type === "error" ? C.red : t.type === "warn" ? C.gold : C.g500}`,
          pointerEvents: "all"
        }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>{t.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: C.n800, marginBottom: 2 }}>{t.title}</div>
            <div style={{ fontSize: 12, color: C.n500 }}>{t.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AUTH MODAL
═══════════════════════════════════════════════════════════ */
function AuthModal({ open, mode: initMode, onClose, onAuth }) {
  const [mode, setMode] = useState(initMode || "login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  useEffect(() => { setMode(initMode || "login"); setErrors({}); }, [initMode, open]);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (mode === "register") {
      if (!form.name.trim()) e.name = "Name is required";
      if (!form.phone.match(/^\d{10}$/)) e.phone = "Enter valid 10-digit phone";
      if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    }
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
    if (form.password.length < 6) e.password = "Min 6 characters";
    return e;
  };

  const submit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    onAuth({ name: form.name || form.email.split("@")[0], email: form.email, phone: form.phone || "9XXXXXXXXX" });
  };

  if (!open) return null;

  const fields = mode === "register"
    ? [
        { key: "name",     label: "FULL NAME",    type: "text",     ph: "Arjun Sharma",          icon: "👤" },
        { key: "email",    label: "EMAIL",         type: "email",    ph: "you@example.com",       icon: "📧" },
        { key: "phone",    label: "PHONE (10 DIG)",type: "tel",      ph: "9876543210",            icon: "📱" },
        { key: "password", label: "PASSWORD",      type: showPwd?"text":"password", ph: "Min 6 characters", icon: "🔒" },
        { key: "confirm",  label: "CONFIRM PWD",   type: "password", ph: "Repeat password",       icon: "🔒" },
      ]
    : [
        { key: "email",    label: "EMAIL",    type: "email",    ph: "you@example.com",  icon: "📧" },
        { key: "password", label: "PASSWORD", type: showPwd?"text":"password", ph: "Your password", icon: "🔒" },
      ];

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed", inset: 0, zIndex: 800,
        background: "rgba(0,0,0,.5)", backdropFilter: "blur(10px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 16
      }}
    >
      <div style={{
        background: C.white, borderRadius: 24, padding: "clamp(24px,4vw,40px)",
        width: "100%", maxWidth: 460,
        animation: "scaleIn .35s cubic-bezier(.34,1.56,.64,1) both",
        boxShadow: SHADOW.xl, maxHeight: "92vh", overflowY: "auto", position: "relative"
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16, width: 32, height: 32,
          borderRadius: "50%", background: C.g50, border: `1px solid ${C.g200}`,
          fontSize: 14, cursor: "pointer", color: C.n500, display: "flex", alignItems: "center", justifyContent: "center"
        }}>✕</button>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 18,
            background: `linear-gradient(135deg,${C.g500},${C.g700})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 14px", boxShadow: SHADOW.green, fontSize: 28
          }}>🚲</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, color: C.n900, marginBottom: 4 }}>
            {mode === "login" ? "Welcome Back" : "Join VeloCity"}
          </div>
          <div style={{ fontSize: 14, color: C.n500 }}>
            {mode === "login" ? "Sign in to book & track rides" : "Create your free account today"}
          </div>
        </div>

        {/* Mode toggle */}
        <div style={{ display: "flex", background: C.g50, borderRadius: 50, padding: 4, marginBottom: 28, border: `1px solid ${C.g200}` }}>
          {["login", "register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setErrors({}); }} style={{
              flex: 1, padding: "10px", borderRadius: 50, fontSize: 14, fontWeight: 700, cursor: "pointer",
              background: mode === m ? C.white : "transparent", color: mode === m ? C.g700 : C.n400,
              border: "none", boxShadow: mode === m ? SHADOW.sm : "none", transition: "all .25s"
            }}>{m === "login" ? "Log In" : "Sign Up"}</button>
          ))}
        </div>

        {/* Fields */}
        <div>
          {fields.map(f => (
            <div key={f.key} style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: C.n400, marginBottom: 6, letterSpacing: .8 }}>{f.label}</label>
              <div style={{
                display: "flex", alignItems: "center",
                border: `1.5px solid ${errors[f.key] ? C.red : C.g200}`,
                borderRadius: 10, background: errors[f.key] ? C.redL : C.g50,
                transition: "all .2s", overflow: "hidden"
              }}>
                <span style={{ padding: "0 12px", fontSize: 15 }}>{f.icon}</span>
                <input
                  value={form[f.key]} onChange={set(f.key)}
                  type={f.type} placeholder={f.ph}
                  onKeyDown={e => e.key === "Enter" && submit()}
                  style={{ flex: 1, padding: "11px 12px", border: "none", background: "transparent", fontSize: 14, color: C.n800, outline: "none" }}
                />
                {f.key === "password" && (
                  <button onClick={() => setShowPwd(p => !p)} style={{ padding: "0 12px", background: "none", border: "none", cursor: "pointer", fontSize: 14 }}>
                    {showPwd ? "🙈" : "👁️"}
                  </button>
                )}
              </div>
              {errors[f.key] && <div style={{ fontSize: 12, color: C.red, marginTop: 4 }}>⚠ {errors[f.key]}</div>}
            </div>
          ))}
        </div>

        <PrimaryBtn onClick={submit} loading={loading} style={{ width: "100%", padding: "14px", marginTop: 8, fontSize: 15 }}>
          {mode === "login" ? "Log In →" : "Create Account →"}
        </PrimaryBtn>

        <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: C.n500 }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setErrors({}); }} style={{ background: "none", border: "none", color: C.g600, fontWeight: 700, cursor: "pointer", fontSize: 13 }}>
            {mode === "login" ? "Sign Up Free" : "Log In"}
          </button>
        </div>

        {mode === "login" && (
          <div style={{ marginTop: 20, paddingTop: 18, borderTop: `1px solid ${C.g100}`, textAlign: "center" }}>
            <div style={{ fontSize: 12, color: C.n400, marginBottom: 10 }}>Quick demo — no email needed</div>
            <OutlineBtn onClick={() => onAuth({ name: "Demo Rider", email: "demo@velocity.in", phone: "9876543210" })} style={{ width: "100%", borderColor: C.g300 }}>
              🚀 Try as Demo User
            </OutlineBtn>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
function Navbar({ user, onLogin, onLogout, onBook, hasActiveRide, scrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Find Bikes", id: "find" },
    { label: "How It Works", id: "how" },
    { label: "Pricing", id: "pricing" },
    { label: "Dashboard", id: "dashboard" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: `${scrolled ? "10px" : "14px"} clamp(14px,4vw,40px)`,
        background: scrolled ? "rgba(240,253,244,.96)" : "rgba(240,253,244,.85)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? C.g300 : C.g200}`,
        boxShadow: scrolled ? SHADOW.md : "none",
        transition: "all .3s ease",
      }}>
        {/* Logo */}
        <div onClick={() => scrollTo("hero")} style={{
          fontFamily: "'Syne',sans-serif", fontSize: "clamp(18px,2.5vw,22px)",
          fontWeight: 800, letterSpacing: -0.5, color: C.n900, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 8
        }}>
          <span style={{
            width: 34, height: 34, borderRadius: 10,
            background: `linear-gradient(135deg,${C.g500},${C.g700})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, boxShadow: SHADOW.green
          }}>🚲</span>
          Velo<span style={{ color: C.g600 }}>City</span>
        </div>

        {/* Desktop nav */}
        <ul className="hide-900" style={{ display: "flex", gap: 36, listStyle: "none" }}>
          {links.map(({ label, id }) => (
            <li key={id}>
              <button onClick={() => scrollTo(id)} style={{
                background: "none", border: "none", cursor: "pointer",
                color: C.n600, fontSize: 14, fontWeight: 600,
                padding: "4px 0", borderBottom: `2px solid transparent`,
                transition: "all .2s"
              }}
                onMouseEnter={e => { e.currentTarget.style.color = C.g700; e.currentTarget.style.borderBottomColor = C.g500; }}
                onMouseLeave={e => { e.currentTarget.style.color = C.n600; e.currentTarget.style.borderBottomColor = "transparent"; }}
              >{label}</button>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {hasActiveRide && (
            <div className="hide-640" style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "6px 14px", borderRadius: 40,
              background: C.g100, border: `1px solid ${C.g300}`,
              fontSize: 12, fontWeight: 700, color: C.g700
            }}>
              <LiveDot /> Ride Active
            </div>
          )}
          {user ? (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div className="hide-640" style={{
                width: 36, height: 36, borderRadius: "50%",
                background: `linear-gradient(135deg,${C.g400},${C.g600})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: C.white, fontWeight: 800, fontSize: 14
              }}>{user.name[0].toUpperCase()}</div>
              <span className="hide-640" style={{ fontSize: 14, fontWeight: 600, color: C.n700 }}>
                {user.name.split(" ")[0]}
              </span>
              <button onClick={onLogout} style={{
                padding: "8px 16px", borderRadius: 40, background: C.n100,
                border: `1px solid ${C.n200}`, color: C.n600, fontSize: 12, fontWeight: 600, cursor: "pointer"
              }}>Log Out</button>
            </div>
          ) : (
            <>
              <OutlineBtn onClick={() => onLogin("login")} className="hide-640" style={{ padding: "8px 18px", fontSize: 13 }}>Log In</OutlineBtn>
              <PrimaryBtn onClick={() => onLogin("register")} style={{ padding: "8px 18px", fontSize: 13 }}>Sign Up</PrimaryBtn>
            </>
          )}
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{
              display: "none", padding: "8px 10px", background: C.g100,
              border: `1px solid ${C.g200}`, borderRadius: 8,
              cursor: "pointer", fontSize: 16, color: C.n700
            }}
            className="nav-hamburger"
          >{menuOpen ? "✕" : "☰"}</button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 58, left: 0, right: 0, zIndex: 499,
          background: C.white, borderBottom: `1px solid ${C.g200}`,
          padding: "12px 20px 20px",
          boxShadow: SHADOW.lg, animation: "slideRight .25s ease"
        }}>
          {links.map(({ label, id }) => (
            <button key={id} onClick={() => { scrollTo(id); setMenuOpen(false); }} style={{
              display: "block", width: "100%", padding: "13px 8px",
              background: "none", border: "none", borderBottom: `1px solid ${C.g100}`,
              textAlign: "left", fontSize: 15, fontWeight: 600, color: C.n700, cursor: "pointer"
            }}>{label}</button>
          ))}
          {!user && (
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <OutlineBtn onClick={() => { onLogin("login"); setMenuOpen(false); }} style={{ flex: 1 }}>Log In</OutlineBtn>
              <PrimaryBtn onClick={() => { onLogin("register"); setMenuOpen(false); }} style={{ flex: 1 }}>Sign Up</PrimaryBtn>
            </div>
          )}
        </div>
      )}
      <style>{`.nav-hamburger{display:none!important}@media(max-width:900px){.nav-hamburger{display:flex!important}}`}</style>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO SECTION
═══════════════════════════════════════════════════════════ */
function Hero({ user, onBook, onLogin, scrollTo }) {
  const stats = [
    { n: "3", s: " Cities", l: "Tri-City Coverage" },
    { n: "40+", s: "", l: "Active Stations" },
    { n: "1,400+", s: "", l: "Bikes Available" },
    { n: "2.1M+", s: "", l: "Rides Completed" },
  ];

  const [count, setCount] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCount(c => (c + 1) % 3), 3000);
    return () => clearInterval(t);
  }, []);

  const cityNames = ["Chandigarh", "Panchkula", "Mohali"];

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "clamp(100px,14vh,140px) clamp(16px,5vw,64px) clamp(60px,8vh,80px)",
      position: "relative", overflow: "hidden",
      background: `linear-gradient(160deg,${C.g50} 0%,${C.g100} 45%,${C.bg2} 100%)`,
    }}>
      {/* Animated BG shapes */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{
          position: "absolute", width: "50vw", height: "50vw", maxWidth: 700, maxHeight: 700,
          borderRadius: "50%", background: `radial-gradient(circle,${C.g200}80 0%,transparent 70%)`,
          top: "-20%", right: "-10%", animation: "float 8s ease-in-out infinite"
        }} />
        <div style={{
          position: "absolute", width: "30vw", height: "30vw", maxWidth: 400, maxHeight: 400,
          borderRadius: "50%", background: `radial-gradient(circle,${C.g300}50 0%,transparent 70%)`,
          bottom: "10%", left: "-5%", animation: "float 6s ease-in-out infinite reverse"
        }} />
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${C.g300}60 1px,transparent 1px),linear-gradient(90deg,${C.g300}60 1px,transparent 1px)`,
          backgroundSize: "48px 48px", opacity: .35
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "clamp(24px,4vw,60px)", alignItems: "center" }} className="grid1-640">
          <div>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "7px 16px", borderRadius: 40,
              background: C.white, border: `1.5px solid ${C.g300}`,
              fontSize: 12, fontWeight: 700, color: C.g700,
              marginBottom: 24, boxShadow: SHADOW.sm
            }} className="fadeUp">
              <LiveDot />
              Live in{" "}
              <span style={{
                color: C.g600, transition: "all .4s",
                animation: "countUp .4s ease"
              }} key={count}>
                {cityNames[count]}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-mob fadeUp" style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "clamp(44px,7.5vw,100px)",
              fontWeight: 800, lineHeight: 1.0, letterSpacing: -3.5,
              color: C.n900, marginBottom: 20,
              animationDelay: ".05s"
            }}>
              Ride{" "}<span style={{
                color: C.g600,
                background: `linear-gradient(135deg,${C.g500},${C.g700})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>Smart.</span>
              <br />
              <span style={{
                fontStyle: "italic", fontWeight: 400,
                fontSize: ".78em", color: C.n400,
                WebkitTextFillColor: C.n400
              }}>Go Green.</span>
            </h1>

            <p className="fadeUp" style={{
              color: C.n500, fontSize: "clamp(14px,1.8vw,17px)",
              lineHeight: 1.8, maxWidth: 520, marginBottom: 36,
              animationDelay: ".1s"
            }}>
              Real-time bike availability across Chandigarh, Panchkula & Mohali. Find, book, and ride — all in one seamless platform.
            </p>

            <div className="fadeUp" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56, animationDelay: ".15s" }}>
              <PrimaryBtn
                onClick={() => user ? scrollTo("find") : onLogin("register")}
                icon="🗺"
                style={{ padding: "14px 30px", fontSize: 15, borderRadius: 14 }}
              >Find Bikes Near Me</PrimaryBtn>
              <OutlineBtn
                onClick={() => user ? onBook(null) : onLogin("login")}
                style={{ padding: "14px 30px", fontSize: 15, borderRadius: 14 }}
              >Book a Ride →</OutlineBtn>
            </div>

            {/* Stats */}
            <div className="fadeUp" style={{
              display: "flex", gap: "clamp(20px,4vw,52px)", flexWrap: "wrap",
              animationDelay: ".2s"
            }}>
              {stats.map((s, i) => (
                <div key={s.l} style={{ animationDelay: `${.2 + i * .05}s` }}>
                  <div style={{
                    fontFamily: "'Syne',sans-serif",
                    fontSize: "clamp(22px,2.8vw,34px)", fontWeight: 800, color: C.n900
                  }}>
                    {s.n}<span style={{ color: C.g600 }}>{s.s}</span>
                  </div>
                  <div style={{ fontSize: 12, color: C.n400, marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bike SVG */}
          <div className="hide-640 float" style={{ animation: "float 5s ease-in-out infinite" }}>
            <svg viewBox="0 0 400 300" fill="none" style={{ width: "clamp(280px,32vw,420px)" }}>
              <defs>
                <linearGradient id="wg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={C.g400} />
                  <stop offset="100%" stopColor={C.g600} />
                </linearGradient>
              </defs>
              {/* Shadow */}
              <ellipse cx="200" cy="288" rx="150" ry="12" fill={C.g200} opacity=".6" />
              {/* Wheels */}
              {[90, 310].map((cx, i) => (
                <g key={i}>
                  <circle cx={cx} cy="200" r="74" stroke={C.g200} strokeWidth="2" />
                  <circle cx={cx} cy="200" r="74" stroke="url(#wg)" strokeWidth="3" strokeDasharray="10 8" opacity=".7" />
                  <circle cx={cx} cy="200" r="56" stroke={C.g300} strokeWidth="1" />
                  <circle cx={cx} cy="200" r="10" fill={C.g500} />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a, j) => (
                    <line key={j} x1={cx} y1={200}
                      x2={cx + 56 * Math.cos(a * Math.PI / 180)}
                      y2={200 + 56 * Math.sin(a * Math.PI / 180)}
                      stroke={C.g300} strokeWidth="1.4" />
                  ))}
                </g>
              ))}
              {/* Frame */}
              <path d="M90 200 L200 108 L310 200" stroke="url(#wg)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d="M200 108 L200 200 L90 200" stroke={C.g400} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
              <path d="M310 200 L255 108 L200 108" stroke={C.g500} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".7" />
              {/* Seat post */}
              <line x1="200" y1="108" x2="174" y2="68" stroke={C.g400} strokeWidth="3" strokeLinecap="round" />
              <rect x="153" y="61" width="46" height="9" rx="4.5" fill={C.g500} />
              {/* Handlebar */}
              <line x1="255" y1="108" x2="274" y2="76" stroke={C.g400} strokeWidth="3" strokeLinecap="round" />
              <path d="M260 68 Q272 64 282 72" stroke={C.g600} strokeWidth="4" strokeLinecap="round" fill="none" />
              {/* Chainring */}
              <circle cx="200" cy="200" r="19" stroke={C.g400} strokeWidth="2.5" />
              <circle cx="200" cy="200" r="7" fill={C.g400} opacity=".5" />
              {/* Available badge */}
              <circle cx="310" cy="108" r="9" fill={C.g500} />
              <circle cx="310" cy="108" r="15" stroke={C.g400} strokeWidth="1.5" opacity=".4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        animation: "float 2s ease-in-out infinite", cursor: "pointer"
      }} onClick={() => scrollTo("find")}>
        <span style={{ fontSize: 12, color: C.n400, fontWeight: 600 }}>Scroll to explore</span>
        <div style={{ width: 24, height: 38, border: `2px solid ${C.g300}`, borderRadius: 12, display: "flex", justifyContent: "center", paddingTop: 6 }}>
          <div style={{ width: 4, height: 8, background: C.g500, borderRadius: 2, animation: "float 1.5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   LIVE MAP COMPONENT
═══════════════════════════════════════════════════════════ */
function LiveMap({ cityKey, stations, onBook, user, onLogin }) {
  const cityData = CITIES[cityKey];
  const b = cityData.bounds;
  const toXY = (lat, lng) => ({
    x: ((lng - b.minLng) / (b.maxLng - b.minLng)) * 88 + 6,
    y: 94 - ((lat - b.minLat) / (b.maxLat - b.minLat)) * 88,
  });

  const [hov, setHov] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(0);
  const [animPins, setAnimPins] = useState(false);

  useEffect(() => {
    setAnimPins(false);
    const t = setTimeout(() => setAnimPins(true), 50);
    return () => clearTimeout(t);
  }, [cityKey]);

  useEffect(() => {
    const t = setInterval(() => setLastUpdate(s => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const totalBikes = stations.reduce((a, s) => a + s.bikes, 0);

  return (
    <div style={{
      position: "relative", borderRadius: 20, overflow: "hidden",
      background: C.g50, border: `1.5px solid ${C.g300}`,
      height: "clamp(380px,52vw,520px)", boxShadow: SHADOW.md
    }}>
      {/* Styled map background */}
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(160deg,${C.g50} 0%,#ecfdf5 60%,${C.g100} 100%)`
      }} />
      {/* Grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${C.g200}88 1px,transparent 1px),linear-gradient(90deg,${C.g200}88 1px,transparent 1px)`,
        backgroundSize: "64px 64px"
      }} />
      {/* Roads (SVG) */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <line x1="0" y1="44%" x2="100%" y2="44%" stroke={C.g200} strokeWidth="3" strokeDasharray="8 4" style={{ animation: "roadAnim 1s linear infinite" }} />
        <line x1="0" y1="67%" x2="100%" y2="67%" stroke={C.g200} strokeWidth="2" />
        <line x1="33%" y1="0" x2="33%" y2="100%" stroke={C.g200} strokeWidth="3" strokeDasharray="8 4" />
        <line x1="62%" y1="0" x2="62%" y2="100%" stroke={C.g200} strokeWidth="2" />
        <line x1="80%" y1="0" x2="80%" y2="100%" stroke={C.g100} strokeWidth="2" />
        <line x1="20%" y1="20%" x2="50%" y2="55%" stroke={C.g200} strokeWidth="2" strokeDasharray="6 3" />
      </svg>

      {/* Animated bike */}
      <div style={{
        position: "absolute", bottom: "38%", zIndex: 2,
        animation: "bikeDot 6s linear infinite", fontSize: 16
      }}>🚲</div>

      {/* City badge */}
      <Card style={{
        position: "absolute", top: 14, left: 14, zIndex: 20,
        padding: "10px 14px", borderRadius: 12, display: "flex", alignItems: "center", gap: 8
      }}>
        <span style={{ fontSize: 20 }}>{cityData.emoji}</span>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13, color: C.n900 }}>{cityData.name}</div>
          <div style={{ fontSize: 10, color: C.n400 }}>{cityData.tagline}</div>
        </div>
        <div style={{ marginLeft: 8, padding: "3px 10px", background: C.g100, borderRadius: 20, fontSize: 11, fontWeight: 700, color: C.g700 }}>
          {totalBikes} bikes
        </div>
      </Card>

      {/* Live badge */}
      <div style={{
        position: "absolute", top: 14, right: 14, zIndex: 20,
        background: C.white, border: `1px solid ${C.g200}`, borderRadius: 40,
        padding: "7px 14px", display: "flex", alignItems: "center", gap: 7,
        fontSize: 11, fontWeight: 600, color: C.n700, boxShadow: SHADOW.sm
      }}>
        <LiveDot />
        Live · {lastUpdate < 60 ? `${lastUpdate}s ago` : `${Math.floor(lastUpdate / 60)}m ago`}
      </div>

      {/* Station Pins */}
      {stations.map((st, idx) => {
        const pos = toXY(st.lat, st.lng);
        const status = getBikeStatus(st.bikes, st.total);
        const isH = hov === st.id;
        return (
          <div key={st.id} style={{
            position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`, zIndex: isH ? 30 : 15,
            opacity: animPins ? 1 : 0, transform: animPins ? "none" : "scale(0)",
            transition: `opacity .4s ease ${idx * 0.04}s, transform .4s cubic-bezier(.34,1.56,.64,1) ${idx * 0.04}s`
          }}
            onMouseEnter={() => setHov(st.id)}
            onMouseLeave={() => setHov(null)}
          >
            {/* Pulse ring */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: 50, height: 50, borderRadius: "50%",
              border: `2px solid ${status.color}`,
              opacity: .4, animation: "pulse 2.5s ease-in-out infinite",
              pointerEvents: "none",
              animationDelay: `${idx * 0.15}s`
            }} />
            {/* Pin */}
            <div style={{
              width: 42, height: 42, borderRadius: "50%",
              background: status.bg, border: `2.5px solid ${status.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13, color: status.color,
              cursor: "pointer", position: "relative", zIndex: 2,
              transform: isH ? "scale(1.25)" : "scale(1)",
              transition: "transform .2s cubic-bezier(.34,1.56,.64,1)",
              boxShadow: isH ? `0 6px 24px ${status.color}55` : SHADOW.sm
            }}>{st.bikes}</div>

            {/* Name tag */}
            <div style={{
              marginTop: 4, background: C.white, border: `1px solid ${C.g200}`,
              borderRadius: 7, padding: "2px 8px", fontSize: 10, fontWeight: 600,
              whiteSpace: "nowrap", textAlign: "center", color: C.n700, boxShadow: SHADOW.sm
            }}>{st.name.split(" ").slice(0, 2).join(" ")}</div>

            {/* Tooltip */}
            {isH && (
              <div style={{
                position: "absolute", bottom: "115%", left: "50%", transform: "translateX(-50%)",
                background: C.white, border: `1.5px solid ${C.g300}`, borderRadius: 16,
                padding: "14px 16px", minWidth: 210, boxShadow: SHADOW.xl,
                animation: "scaleIn .2s ease", zIndex: 40
              }}>
                {/* Arrow */}
                <div style={{
                  position: "absolute", bottom: -7, left: "50%", transform: "translateX(-50%)",
                  width: 12, height: 12, background: C.white,
                  border: `1.5px solid ${C.g300}`, borderTop: "none", borderLeft: "none",
                  transform: "translateX(-50%) rotate(45deg)"
                }} />
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13, color: C.n900, marginBottom: 10 }}>{st.name}</div>
                {[
                  ["🚲 Bikes", st.bikes, status.color],
                  ["⚡ E-Bikes", st.ebikes, C.blue],
                  ["🅿 Free Docks", st.docks, C.n500],
                  ["🕐 24/7 Open", st.h24 ? "Yes" : "No", C.n500],
                ].map(([l, v, c]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5, color: C.n500 }}>
                    <span>{l}</span><span style={{ fontWeight: 700, color: c }}>{v}</span>
                  </div>
                ))}
                <div style={{ height: 1, background: C.g100, margin: "10px 0 10px" }} />
                <PrimaryBtn onClick={() => user ? onBook(st) : onLogin("login")} style={{ width: "100%", padding: "8px 12px", fontSize: 12, borderRadius: 8 }}>
                  {st.bikes > 0 ? "Reserve Now →" : "Notify When Available"}
                </PrimaryBtn>
              </div>
            )}
          </div>
        );
      })}

      {/* Legend */}
      <Card style={{
        position: "absolute", bottom: 14, left: 14, zIndex: 20,
        padding: "8px 14px", borderRadius: 10, display: "flex", gap: 12
      }}>
        {[[C.g600, "High (8+)"], [C.gold, "Limited"], [C.red, "Empty"]].map(([c, l]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: C.n500 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />{l}
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FIND BIKES SECTION
═══════════════════════════════════════════════════════════ */
function FindBikesSection({ onBook, user, onLogin }) {
  const [city, setCity] = useState("chandigarh");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("map");

  const cityData = CITIES[city];
  const filters = ["All", "Available", "E-Bikes", "24/7 Open", "Empty"];

  const filtered = useMemo(() => {
    return cityData.stations.filter(s => {
      const ms = s.name.toLowerCase().includes(search.toLowerCase()) || s.area.toLowerCase().includes(search.toLowerCase());
      if (filter === "Available") return ms && s.bikes > 0;
      if (filter === "E-Bikes") return ms && s.ebikes > 0;
      if (filter === "24/7 Open") return ms && s.h24;
      if (filter === "Empty") return ms && s.bikes === 0;
      return ms;
    });
  }, [city, filter, search]);

  return (
    <section id="find" style={{
      padding: "clamp(60px,10vh,100px) clamp(16px,5vw,60px)",
      background: C.bg, scrollMarginTop: 70
    }}>
      <div className="reveal" style={{ marginBottom: 40 }}>
        <SectionLabel>Live Availability</SectionLabel>
        <SectionTitle
          children="Find Bikes Near You"
          sub="Real-time station data across all three cities. Updated live every few seconds."
        />
      </div>

      {/* City selector */}
      <div className="reveal" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {CITY_KEYS.map(k => {
          const c = CITIES[k];
          const active = city === k;
          const total = c.stations.reduce((a, s) => a + s.bikes, 0);
          return (
            <button key={k} onClick={() => setCity(k)} style={{
              padding: "10px 20px", borderRadius: 40, cursor: "pointer",
              border: `1.5px solid ${active ? c.color : C.g200}`,
              background: active ? c.color : C.white,
              color: active ? C.white : C.n500, fontWeight: 700, fontSize: 14,
              transition: "all .25s", display: "flex", alignItems: "center", gap: 8,
              boxShadow: active ? SHADOW.green : SHADOW.sm
            }}>
              <span style={{ fontSize: 16 }}>{c.emoji}</span>
              {c.name}
              {active && <span style={{ background: "rgba(255,255,255,.3)", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{total} bikes</span>}
            </button>
          );
        })}
      </div>

      {/* Search + Filters */}
      <div className="reveal" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 24 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: C.white, border: `1.5px solid ${C.g200}`, borderRadius: 40,
          padding: "8px 14px 8px 18px", flex: "1 1 240px", boxShadow: SHADOW.sm
        }}>
          <span>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder={`Search stations in ${cityData.name}...`}
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.n800, fontSize: 14 }} />
          {search && <button onClick={() => setSearch("")} style={{ background: "none", border: "none", cursor: "pointer", color: C.n400, fontSize: 14 }}>✕</button>}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "8px 16px", borderRadius: 40, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: `1.5px solid ${filter === f ? C.g500 : C.g200}`,
              background: filter === f ? C.g600 : C.white,
              color: filter === f ? C.white : C.n500, transition: "all .2s"
            }}>{f}</button>
          ))}
        </div>
        {/* View toggle */}
        <div style={{ display: "flex", background: C.g100, borderRadius: 10, padding: 3, border: `1px solid ${C.g200}` }}>
          {[["🗺", "map"], ["📋", "cards"]].map(([icon, v]) => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: "7px 12px", borderRadius: 8, border: "none", fontSize: 14, cursor: "pointer",
              background: view === v ? C.white : "transparent",
              boxShadow: view === v ? SHADOW.sm : "none", transition: "all .2s"
            }}>{icon}</button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="reveal" style={{ marginBottom: 24 }}>
        <Card style={{ padding: "14px 20px", display: "flex", gap: "clamp(14px,3vw,32px)", flexWrap: "wrap", alignItems: "center" }}>
          {[
            ["🚲", filtered.reduce((a, s) => a + s.bikes, 0), "Bikes"],
            ["⚡", filtered.reduce((a, s) => a + s.ebikes, 0), "E-Bikes"],
            ["🅿", filtered.reduce((a, s) => a + s.docks, 0), "Free Docks"],
            ["📍", filtered.length, "Stations"],
          ].map(([icon, val, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>{icon}</span>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: C.n900 }}>{val}</div>
                <div style={{ fontSize: 11, color: C.n400 }}>{label}</div>
              </div>
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.g600, fontWeight: 600 }}>
            <LiveDot /> Updating live
          </div>
        </Card>
      </div>

      {/* Map or Cards */}
      {view === "map" ? (
        <div className="reveal">
          <LiveMap cityKey={city} stations={filtered} onBook={onBook} user={user} onLogin={onLogin} />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,270px),1fr))", gap: 14 }}>
          {filtered.length === 0 ? (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: C.n800, marginBottom: 8 }}>No stations found</div>
              <div style={{ fontSize: 14, color: C.n400 }}>Try adjusting your search or filter</div>
            </div>
          ) : filtered.map((s, i) => {
            const status = getBikeStatus(s.bikes, s.total);
            const pct = Math.round((s.bikes / s.total) * 100);
            return (
              <Card key={s.id} hover className="reveal" style={{ padding: 20, animationDelay: `${i * .05}s`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${status.color}50,${status.color},${status.color}50)` }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.n900, marginBottom: 3 }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: C.n400 }}>📍 {s.area}{s.h24 ? " · 🕐 24/7" : ""}</div>
                  </div>
                  <Badge color={status.color} bg={status.bg}>{status.label}</Badge>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12 }}>
                  {[["🚲", s.bikes, "Bikes"], ["⚡", s.ebikes, "E-Bikes"], ["🅿", s.docks, "Docks"]].map(([icon, val, lbl]) => (
                    <div key={lbl} style={{ background: C.g50, borderRadius: 10, padding: "10px 6px", textAlign: "center", border: `1px solid ${C.g100}` }}>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: C.n900 }}>{val}</div>
                      <div style={{ fontSize: 10, color: C.n400, marginTop: 2 }}>{icon} {lbl}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.n400, marginBottom: 5 }}>
                    <span>Availability</span>
                    <span style={{ fontWeight: 700, color: status.color }}>{pct}%</span>
                  </div>
                  <ProgressBar value={s.bikes} max={s.total} color={status.color} animated />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <PrimaryBtn onClick={() => user ? onBook(s) : onLogin("login")} style={{ flex: 1, padding: "9px 12px", fontSize: 12, borderRadius: 8 }}>
                    {s.bikes > 0 ? "Reserve" : "Notify"}
                  </PrimaryBtn>
                  <OutlineBtn style={{ flex: 1, padding: "9px 12px", fontSize: 12, borderRadius: 8 }}>
                    Directions
                  </OutlineBtn>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOW IT WORKS
═══════════════════════════════════════════════════════════ */
function HowItWorksSection() {
  const steps = [
    { n: "01", icon: "📍", title: "Find a Station", desc: "Browse the live map across Chandigarh, Panchkula & Mohali. See real-time bike counts and filter by distance, type, or availability." },
    { n: "02", icon: "🔐", title: "Login & Book", desc: "Create a free account or sign in. Reserve your preferred bike instantly — it's held for 10 minutes so you're never rushed." },
    { n: "03", icon: "🚲", title: "Unlock & Ride", desc: "Scan the QR code at the dock to unlock. Live tracking starts automatically — monitoring distance, speed, and calories in real time." },
    { n: "04", icon: "🔒", title: "Dock & Pay", desc: "Return the bike to any Tri-City station and lock it in. Payment processes automatically. Cancel anytime with one tap." },
  ];
  return (
    <section id="how" style={{
      padding: "clamp(60px,10vh,100px) clamp(16px,5vw,60px)",
      background: C.bg2, scrollMarginTop: 70
    }}>
      <div className="reveal" style={{ marginBottom: 48 }}>
        <SectionLabel>Simple Process</SectionLabel>
        <SectionTitle children="Ride in 4 Easy Steps" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 2 }}>
        {steps.map((s, i) => (
          <div key={s.n} className="reveal" style={{
            background: C.white, padding: "28px 22px",
            borderRadius: i === 0 ? "16px 0 0 16px" : i === steps.length - 1 ? "0 16px 16px 0" : 0,
            border: `1px solid ${C.g200}`,
            position: "relative", transition: "all .3s", animationDelay: `${i * .1}s`
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.g50; e.currentTarget.style.zIndex = 2; e.currentTarget.style.boxShadow = SHADOW.md; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.zIndex = 1; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 48, fontWeight: 800, color: `${C.g200}`, lineHeight: 1, marginBottom: 14 }}>{s.n}</div>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: C.g100, border: `1px solid ${C.g300}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 14 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: C.n900, marginBottom: 10 }}>{s.title}</div>
            <p style={{ fontSize: 13, color: C.n400, lineHeight: 1.75 }}>{s.desc}</p>
            {i < steps.length - 1 && (
              <div style={{
                position: "absolute", right: -14, top: "50%", transform: "translateY(-50%)", zIndex: 3,
                width: 28, height: 28, borderRadius: "50%", background: C.white,
                border: `1.5px solid ${C.g300}`, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 12, color: C.g600, boxShadow: SHADOW.sm
              }} className="hide-640">→</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   LIVE RIDE TRACKER (TRUE REAL-TIME)
═══════════════════════════════════════════════════════════ */
function LiveRideTracker({ activeRide, onEnd, onCancel }) {
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(14.5);
  const [paused, setPaused] = useState(false);
  const [pathPct, setPathPct] = useState(0);
  const intervalRef = useRef(null);
  const startRef = useRef(Date.now());
  const pausedAtRef = useRef(0);

  useEffect(() => {
    if (!activeRide) return;
    setElapsed(0); setSpeed(14.5); setPaused(false); setPathPct(0);
    startRef.current = Date.now();
    pausedAtRef.current = 0;
    return () => clearInterval(intervalRef.current);
  }, [activeRide?.id]);

  useEffect(() => {
    clearInterval(intervalRef.current);
    if (!activeRide || paused) return;
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const real = Math.floor((now - startRef.current - pausedAtRef.current) / 1000);
      setElapsed(real);
      setSpeed(sp => {
        const delta = (Math.random() - 0.48) * 0.5;
        return Math.max(6, Math.min(28, sp + delta));
      });
      setPathPct(p => Math.min(99, p + 0.018));
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [paused, activeRide]);

  const togglePause = () => {
    if (!paused) pausedAtRef.current -= Date.now(); // start tracking pause time
    else pausedAtRef.current += Date.now(); // end of pause, get duration
    setPaused(p => !p);
  };

  if (!activeRide) return null;

  const dist = (elapsed * speed / 3600);
  const cal = Math.floor(elapsed / 60 * 9);
  const co2 = (dist * 0.21).toFixed(2);
  const fare = Math.max(10, Math.ceil(elapsed / 1800) * (activeRide.bikeRate || 10));
  const h = Math.floor(elapsed / 3600);
  const m = Math.floor((elapsed % 3600) / 60);
  const s = elapsed % 60;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      zIndex: 600, width: "min(560px,100vw)",
      background: C.white, borderRadius: "20px 20px 0 0",
      boxShadow: "0 -8px 40px rgba(0,0,0,.15)",
      border: `1.5px solid ${C.g300}`, borderBottom: "none",
      overflow: "hidden", animation: "fadeUp .4s ease both"
    }}>
      {/* Header bar */}
      <div style={{
        background: `linear-gradient(135deg,${C.g600},${C.g800})`,
        padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LiveDot color={C.white} />
          <span style={{ color: C.white, fontWeight: 700, fontSize: 14, fontFamily: "'Syne',sans-serif" }}>
            🚲 Active Ride — {activeRide.bikeName}
          </span>
          {paused && <Badge color={C.white} bg="rgba(255,255,255,.2)" size="sm">PAUSED</Badge>}
        </div>
        <div style={{ color: "rgba(255,255,255,.8)", fontSize: 12 }}>📍 {activeRide.from}</div>
      </div>

      <div style={{ padding: "16px 20px 20px" }}>
        {/* Timer + Fare */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 6 }}>
          <div>
            <span style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "clamp(36px,8vw,56px)", fontWeight: 800,
              color: paused ? C.n400 : C.g700, letterSpacing: -2, lineHeight: 1,
              transition: "color .3s"
            }}>
              {`${pad2(h)}:${pad2(m)}:${pad2(s)}`}
            </span>
            <span style={{ fontSize: 13, color: C.n400, marginLeft: 8 }}>elapsed</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, color: C.n900 }}>₹{fare}</div>
            <div style={{ fontSize: 11, color: C.n400 }}>current fare</div>
          </div>
        </div>

        {/* Animated path */}
        <div style={{ position: "relative", height: 10, background: C.g100, borderRadius: 6, marginBottom: 16, overflow: "visible" }}>
          <div style={{
            width: `${pathPct}%`, height: "100%",
            background: `linear-gradient(90deg,${C.g400},${C.g600})`,
            borderRadius: 6, transition: "width .8s linear"
          }} />
          <div style={{
            position: "absolute", top: "50%",
            left: `${Math.max(2, pathPct)}%`,
            transform: "translate(-50%,-50%)",
            width: 20, height: 20, borderRadius: "50%",
            background: C.g600, border: `3px solid ${C.white}`,
            boxShadow: `0 0 12px ${C.g400}`,
            transition: "left .8s linear",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9
          }}>🚲</div>
          <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🏁</div>
        </div>

        {/* Metric grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 14 }}>
          {[
            { icon: "📍", val: fmtDist(dist), unit: "distance", color: C.g600 },
            { icon: "⚡", val: `${speed.toFixed(1)}`, unit: "km/h speed", color: C.blue },
            { icon: "🔥", val: cal, unit: "kcal burned", color: C.gold },
            { icon: "🌱", val: `${co2}`, unit: "kg CO₂ saved", color: C.g500 },
          ].map(m => (
            <div key={m.unit} style={{
              background: C.g50, borderRadius: 12, padding: "10px 6px",
              textAlign: "center", border: `1px solid ${C.g100}`
            }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>{m.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 800, color: m.color }}>{m.val}</div>
              <div style={{ fontSize: 9, color: C.n400, marginTop: 2, lineHeight: 1.3 }}>{m.unit}</div>
            </div>
          ))}
        </div>

        {/* Speed bar */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.n400, marginBottom: 4 }}>
            <span>Real-time speed</span>
            <span style={{ fontWeight: 700, color: C.g600 }}>{speed.toFixed(1)} km/h</span>
          </div>
          <ProgressBar value={speed} max={28} color={C.g500} animated />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <OutlineBtn onClick={togglePause} style={{ flex: 1, padding: "10px 12px", fontSize: 13, borderRadius: 10 }}>
            {paused ? "▶ Resume" : "⏸ Pause"}
          </OutlineBtn>
          <PrimaryBtn onClick={onCancel} danger style={{ flex: 1, padding: "10px 12px", fontSize: 13, borderRadius: 10 }}>
            ✕ Cancel
          </PrimaryBtn>
          <PrimaryBtn onClick={() => onEnd({ dist: dist.toFixed(2), cal, fare, co2, elapsed })} style={{ flex: 1.5, padding: "10px 12px", fontSize: 13, borderRadius: 10 }}>
            🏁 End Ride
          </PrimaryBtn>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CANCEL CONFIRM DIALOG
═══════════════════════════════════════════════════════════ */
function CancelDialog({ open, onConfirm, onClose, ride, type = "ride" }) {
  if (!open) return null;
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, zIndex: 900,
      background: "rgba(0,0,0,.5)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }}>
      <Card style={{
        padding: "clamp(24px,4vw,36px)", maxWidth: 420, width: "100%",
        animation: "scaleIn .3s ease both", boxShadow: SHADOW.xl
      }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.redL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28, border: `1px solid ${C.redMid}` }}>⚠️</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: C.n900, marginBottom: 10 }}>
            {type === "ride" ? "Cancel Active Ride?" : "Cancel Booking?"}
          </div>
          <p style={{ color: C.n500, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            {type === "ride"
              ? "Your ride will be stopped and a ₹10 cancellation fee will apply."
              : "This booking will be cancelled. No fee if cancelled before unlocking."}
          </p>
          {ride && (
            <div style={{ background: C.g50, borderRadius: 12, padding: "12px 16px", marginBottom: 20, border: `1px solid ${C.g200}`, textAlign: "left" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.n800, marginBottom: 4 }}>📍 {ride.from}</div>
              <div style={{ fontSize: 12, color: C.n400 }}>Bike: {ride.bikeName}</div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <OutlineBtn onClick={onClose} style={{ flex: 1 }}>Keep {type === "ride" ? "Riding" : "Booking"}</OutlineBtn>
          <PrimaryBtn onClick={onConfirm} danger style={{ flex: 1 }}>Yes, Cancel</PrimaryBtn>
        </div>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BOOKING MODAL
═══════════════════════════════════════════════════════════ */
function BookingModal({ open, onClose, station, user, onConfirm, onLogin }) {
  const [step, setStep] = useState(1);
  const [city, setCity] = useState("chandigarh");
  const [bikeType, setBikeType] = useState(0);
  const [duration, setDuration] = useState(3);
  const [selStation, setSelStation] = useState(null);
  const [loading, setLoading] = useState(false);

  const bikes = [
    { icon: "🚲", label: "Standard", rate: 10, desc: "Perfect for city rides" },
    { icon: "⚡", label: "E-Bike", rate: 18, desc: "Assisted electric motor" },
    { icon: "🚴", label: "Sport", rate: 14, desc: "Lightweight & fast" },
  ];
  const total = bikes[bikeType].rate * duration;
  const steps = ["Select", "Station", "Confirm"];

  useEffect(() => {
    if (open) { setStep(1); setSelStation(station); }
  }, [open, station]);

  if (!open) return null;

  // Not logged in
  if (!user) return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, zIndex: 700, background: "rgba(0,0,0,.5)",
      backdropFilter: "blur(10px)", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 16
    }}>
      <Card style={{ padding: 36, maxWidth: 380, width: "100%", textAlign: "center", animation: "scaleIn .3s ease both", boxShadow: SHADOW.xl }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🔒</div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 10, color: C.n900 }}>Login Required</div>
        <p style={{ color: C.n500, fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
          You must be signed in to book a bike. Create a free account or sign in to continue.
        </p>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <OutlineBtn onClick={() => { onClose(); onLogin("login"); }} style={{ flex: 1 }}>Log In</OutlineBtn>
          <PrimaryBtn onClick={() => { onClose(); onLogin("register"); }} style={{ flex: 1 }}>Sign Up Free</PrimaryBtn>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: C.n400, cursor: "pointer", fontSize: 13 }}>Maybe Later</button>
      </Card>
    </div>
  );

  const handleNext = async () => {
    if (step < 3) { setStep(s => s + 1); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    const st = selStation || CITIES[city].stations.find(s => s.bikes > 0);
    onConfirm({
      id: Date.now(),
      from: st?.name || "Auto-assigned",
      stationId: st?.id,
      bikeName: bikes[bikeType].label,
      bikeType: bikeType,
      bikeRate: bikes[bikeType].rate,
      city, duration, total,
      bookedAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
    });
    onClose();
  };

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, zIndex: 700, background: "rgba(0,0,0,.5)",
      backdropFilter: "blur(10px)", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 16
    }}>
      <Card style={{
        padding: "clamp(22px,4vw,36px)", width: "100%", maxWidth: 520,
        animation: "scaleIn .35s cubic-bezier(.34,1.56,.64,1) both",
        boxShadow: SHADOW.xl, position: "relative", maxHeight: "92vh", overflowY: "auto"
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16, width: 32, height: 32,
          borderRadius: "50%", background: C.g50, border: `1px solid ${C.g200}`,
          fontSize: 14, cursor: "pointer", color: C.n500, display: "flex", alignItems: "center", justifyContent: "center"
        }}>✕</button>

        {/* Step progress */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 24, gap: 4 }}>
          {steps.map((label, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 4, flex: i < steps.length - 1 ? 1 : "none" }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 800,
                background: step > i + 1 ? C.g600 : step === i + 1 ? C.g600 : C.g100,
                color: step >= i + 1 ? C.white : C.n400,
                border: `2px solid ${step >= i + 1 ? C.g600 : C.g200}`,
                transition: "all .3s"
              }}>{step > i + 1 ? "✓" : i + 1}</div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 2, background: step > i + 1 ? C.g600 : C.g100, transition: "background .4s" }} />
              )}
            </div>
          ))}
          <span style={{ fontSize: 12, color: C.n400, marginLeft: 8 }}>{steps[step - 1]}</span>
        </div>

        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: C.n900, marginBottom: 4 }}>Book Your Ride</div>
        <div style={{ fontSize: 13, color: C.n500, marginBottom: 24 }}>
          Booking for <strong style={{ color: C.g700 }}>{user.name}</strong> · Held 10 mins after confirmation
        </div>

        {/* Step 1: Bike selection */}
        {step === 1 && <>
          {/* City */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.n400, letterSpacing: .8, marginBottom: 10 }}>SELECT CITY</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CITY_KEYS.map(k => (
                <button key={k} onClick={() => { setCity(k); setSelStation(null); }} style={{
                  padding: "8px 16px", borderRadius: 40, fontSize: 13, fontWeight: 700, cursor: "pointer",
                  border: `1.5px solid ${city === k ? CITIES[k].color : C.g200}`,
                  background: city === k ? CITIES[k].color : C.white,
                  color: city === k ? C.white : C.n500, transition: "all .2s"
                }}>{CITIES[k].emoji} {CITIES[k].name}</button>
              ))}
            </div>
          </div>
          {/* Bike types */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.n400, letterSpacing: .8, marginBottom: 10 }}>BIKE TYPE</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
              {bikes.map((b, i) => (
                <div key={b.label} onClick={() => setBikeType(i)} style={{
                  padding: "16px 10px", borderRadius: 14, textAlign: "center",
                  border: `2px solid ${bikeType === i ? C.g600 : C.g200}`,
                  background: bikeType === i ? C.g50 : C.white,
                  cursor: "pointer", transition: "all .25s"
                }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{b.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.n900 }}>{b.label}</div>
                  <div style={{ fontSize: 11, color: C.g600, fontWeight: 700, marginTop: 3 }}>₹{b.rate}/30min</div>
                  <div style={{ fontSize: 10, color: C.n400, marginTop: 3 }}>{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Duration */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, color: C.n400, letterSpacing: .8, marginBottom: 10 }}>
              <span>DURATION</span>
              <span style={{ color: C.n800, fontWeight: 800, fontSize: 13 }}>{duration * 30} minutes</span>
            </div>
            <input type="range" min={1} max={12} value={duration} onChange={e => setDuration(+e.target.value)} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.n400, marginTop: 6 }}>
              <span>30 min</span><span>3 hrs</span><span>6 hrs</span>
            </div>
          </div>
        </>}

        {/* Step 2: Station */}
        {step === 2 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.n400, letterSpacing: .8, marginBottom: 10 }}>
              PICKUP STATION · {CITIES[city].name}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 300, overflowY: "auto" }}>
              {CITIES[city].stations.filter(s => s.bikes > 0).map(s => {
                const active = selStation?.id === s.id;
                const status = getBikeStatus(s.bikes, s.total);
                return (
                  <div key={s.id} onClick={() => setSelStation(s)} style={{
                    padding: "12px 14px", borderRadius: 12, cursor: "pointer",
                    border: `2px solid ${active ? C.g600 : C.g200}`,
                    background: active ? C.g50 : C.white, transition: "all .2s",
                    display: "flex", justifyContent: "space-between", alignItems: "center"
                  }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: C.n900 }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: C.n400, marginTop: 2 }}>📍 {s.area}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: status.color }}>{s.bikes}</div>
                      <div style={{ fontSize: 10, color: C.n400 }}>bikes</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.n400, letterSpacing: .8, marginBottom: 12 }}>BOOKING SUMMARY</div>
            {[
              ["City", CITIES[city].name],
              ["Bike Type", bikes[bikeType].label],
              ["Station", selStation?.name || "Auto-assigned"],
              ["Duration", `${duration * 30} minutes`],
              ["Ride Rate", `₹${bikes[bikeType].rate} per 30 min`],
            ].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `1px solid ${C.g100}`, fontSize: 14 }}>
                <span style={{ color: C.n500 }}>{l}</span>
                <span style={{ fontWeight: 600, color: C.n900 }}>{v}</span>
              </div>
            ))}
          </div>
        )}

        {/* Fare */}
        <div style={{
          background: C.g50, border: `1.5px solid ${C.g300}`, borderRadius: 14,
          padding: "14px 18px", display: "flex", justifyContent: "space-between",
          alignItems: "center", margin: "20px 0"
        }}>
          <div>
            <div style={{ fontSize: 12, color: C.n500 }}>Estimated Total</div>
            <div style={{ fontSize: 11, color: C.n400, marginTop: 2 }}>For {duration * 30} min ride</div>
          </div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 30, fontWeight: 800, color: C.g700 }}>₹{total}</div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {step > 1 && (
            <OutlineBtn onClick={() => setStep(s => s - 1)} style={{ flex: 1 }}>← Back</OutlineBtn>
          )}
          <PrimaryBtn
            onClick={handleNext}
            loading={loading}
            disabled={step === 2 && !selStation}
            style={{ flex: 2, padding: "14px", fontSize: 15 }}
          >
            {step < 3 ? "Continue →" : "🎉 Confirm Booking"}
          </PrimaryBtn>
        </div>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PRICING SECTION
═══════════════════════════════════════════════════════════ */
function PricingSection({ onBook, user, onLogin }) {
  const plans = [
    { tag: "STARTER", name: "Pay Per Ride", price: "₹10", period: "per 30 minutes", cta: "Get Started Free", features: ["Standard bikes only", "Unlimited rides", "Real-time tracking", "Basic ride history", "Cancel anytime"] },
    { tag: "MOST POPULAR", name: "Monthly Pass", price: "₹399", period: "per month", cta: "Subscribe Now", featured: true, features: ["Unlimited 45-min rides", "E-bike access included", "Priority station docking", "Advanced analytics", "Trip sharing & referrals", "Free cancellations"] },
    { tag: "ANNUAL", name: "Annual Pass", price: "₹2,999", period: "per year · save 37%", cta: "Best Value →", features: ["Unlimited 60-min rides", "All bike types", "Free ride credits monthly", "Family account sharing", "Dedicated support", "Premium analytics"] },
  ];
  return (
    <section id="pricing" style={{ padding: "clamp(60px,10vh,100px) clamp(16px,5vw,60px)", background: C.bg, scrollMarginTop: 70 }}>
      <div className="reveal" style={{ marginBottom: 48 }}>
        <SectionLabel>Transparent Pricing</SectionLabel>
        <SectionTitle children="Rides That Fit Your Budget" sub="No hidden fees. Pick a plan that matches your lifestyle." />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))", gap: 16 }}>
        {plans.map((p, i) => (
          <div key={p.name} className="reveal" style={{
            background: p.featured ? `linear-gradient(160deg,${C.g600},${C.g800})` : C.white,
            border: `1.5px solid ${p.featured ? C.g600 : C.g200}`,
            borderRadius: 20, padding: 28,
            transform: p.featured ? "scale(1.04)" : "scale(1)",
            boxShadow: p.featured ? SHADOW.greenLg : SHADOW.sm,
            transition: "all .3s", animationDelay: `${i * .1}s`,
            position: "relative", overflow: "hidden"
          }}
            onMouseEnter={e => { if (!p.featured) { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = SHADOW.lg; } }}
            onMouseLeave={e => { if (!p.featured) { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = SHADOW.sm; } }}
          >
            {p.featured && (
              <div style={{ position: "absolute", top: -40, right: -40, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,.08)" }} />
            )}
            <span style={{
              display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 10,
              fontWeight: 800, marginBottom: 18, letterSpacing: .5,
              background: p.featured ? "rgba(255,255,255,.2)" : C.g100,
              color: p.featured ? C.white : C.g700
            }}>{p.tag}</span>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: p.featured ? C.white : C.n900, marginBottom: 8 }}>{p.name}</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 44, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: p.featured ? C.white : C.n900, marginBottom: 6 }}>{p.price}</div>
            <div style={{ fontSize: 13, color: p.featured ? "rgba(255,255,255,.75)" : C.n400, marginBottom: 24 }}>{p.period}</div>
            <ul style={{ listStyle: "none", marginBottom: 24 }}>
              {p.features.map(f => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, padding: "7px 0", borderBottom: `1px solid ${p.featured ? "rgba(255,255,255,.12)" : C.g100}`, color: p.featured ? "rgba(255,255,255,.9)" : C.n700 }}>
                  <span style={{ width: 18, height: 18, borderRadius: "50%", background: p.featured ? "rgba(255,255,255,.25)" : C.g100, color: p.featured ? C.white : C.g600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0, fontWeight: 800 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button onClick={() => user ? onBook(null) : onLogin("register")} style={{
              width: "100%", padding: 13, borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer",
              background: p.featured ? C.white : C.g600,
              border: "none",
              color: p.featured ? C.g700 : C.white,
              boxShadow: p.featured ? SHADOW.md : SHADOW.green,
              transition: "all .2s"
            }}
              onMouseEnter={e => { e.currentTarget.style.filter = "brightness(1.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.filter = "none"; }}
            >{p.cta}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════════════════════ */
function DashboardSection({ user, bookings, onCancelBooking, rideHistory }) {
  const [tab, setTab] = useState("overview");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const heights = [40, 68, 52, 88, 72, 100, 58];

  const totalDist = rideHistory.reduce((a, r) => a + parseFloat(r.dist || 0), 0);
  const totalFare = rideHistory.reduce((a, r) => a + (r.fare || 0), 0);
  const totalCal = rideHistory.reduce((a, r) => a + (r.cal || 0), 0);

  const navItems = [
    { icon: "📊", label: "overview", title: "Overview" },
    { icon: "📅", label: "bookings", title: "Bookings" },
    { icon: "🗺", label: "history", title: "Ride History" },
    { icon: "💳", label: "wallet", title: "Wallet" },
    { icon: "⚙️", label: "settings", title: "Settings" },
  ];

  return (
    <section id="dashboard" style={{ padding: "clamp(60px,10vh,100px) clamp(16px,5vw,60px)", background: C.bg2, scrollMarginTop: 70 }}>
      <div className="reveal" style={{ marginBottom: 40 }}>
        <SectionLabel>User Dashboard</SectionLabel>
        <SectionTitle children="Your Ride Command Center" sub={!user ? "Log in to see your personal dashboard." : undefined} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 20 }} className="grid1-640">
        {/* Sidebar */}
        <div className="reveal">
          {user && (
            <Card style={{ padding: "16px", marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: `linear-gradient(135deg,${C.g400},${C.g700})`, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
                {user.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.n900 }}>{user.name}</div>
                <div style={{ fontSize: 12, color: C.n400 }}>Monthly Pass · ⭐ Pro Rider</div>
              </div>
            </Card>
          )}
          {navItems.map(n => (
            <button key={n.label} onClick={() => setTab(n.label)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 10,
              width: "100%", marginBottom: 4, border: "none",
              background: tab === n.label ? C.g600 : "transparent",
              color: tab === n.label ? C.white : C.n500,
              fontWeight: tab === n.label ? 700 : 500, fontSize: 13, cursor: "pointer",
              transition: "all .2s"
            }}>
              <span style={{ fontSize: 15 }}>{n.icon}</span>{n.title}
            </button>
          ))}
          <Card style={{ marginTop: 12, padding: 14, background: C.g50, border: `1.5px solid ${C.g200}` }}>
            <div style={{ fontSize: 11, color: C.g600, fontWeight: 700, marginBottom: 6 }}>🌱 Green Score</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, color: C.n900 }}>847</div>
            <div style={{ fontSize: 11, color: C.n400, marginBottom: 10 }}>Top 12% in Chandigarh</div>
            <ProgressBar value={72} max={100} color={C.g500} />
          </Card>
        </div>

        {/* Main content */}
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 14, animationDelay: ".1s" }}>
          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,140px),1fr))", gap: 12 }}>
            {[
              { v: rideHistory.length || 0, l: "Total Rides", sub: `+${rideHistory.length} this session`, c: C.n900 },
              { v: `${totalDist.toFixed(1)}km`, l: "Distance Covered", sub: "Total distance", c: C.g700 },
              { v: `₹${totalFare}`, l: "Total Spent", sub: "All rides", c: C.g600 },
              { v: `${totalCal}`, l: "Calories Burned", sub: "kcal total", c: C.gold },
            ].map(s => (
              <Card key={s.l} style={{ padding: 16 }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, color: s.c, marginBottom: 4 }}>{s.v}</div>
                <div style={{ fontSize: 12, color: C.n400, marginBottom: 4 }}>{s.l}</div>
                <div style={{ fontSize: 11, color: C.g500, fontWeight: 600 }}>{s.sub}</div>
              </Card>
            ))}
          </div>

          {/* Active bookings */}
          {bookings.length > 0 && (
            <Card>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${C.g100}`, display: "flex", alignItems: "center", gap: 8 }}>
                <LiveDot />
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.n900 }}>Active Bookings ({bookings.length})</span>
              </div>
              {bookings.map((b, i) => (
                <div key={b.id} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "14px 18px", borderBottom: i < bookings.length - 1 ? `1px solid ${C.g50}` : "none",
                  flexWrap: "wrap", gap: 8
                }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: C.n900 }}>🚲 {b.bikeName} · {b.from}</div>
                    <div style={{ fontSize: 11, color: C.n400, marginTop: 3 }}>{CITIES[b.city]?.name} · ₹{b.total} · Booked {b.bookedAt}</div>
                  </div>
                  <button onClick={() => onCancelBooking(b.id)} style={{
                    padding: "7px 14px", borderRadius: 20, border: `1px solid ${C.redMid}`,
                    background: C.redL, color: C.red, fontSize: 12, fontWeight: 700, cursor: "pointer"
                  }}>Cancel Booking</button>
                </div>
              ))}
            </Card>
          )}

          {/* Bar chart */}
          <Card style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.n900 }}>Weekly Rides</span>
              <div style={{ display: "flex", gap: 4 }}>
                {["Week", "Month", "Year"].map((t, i) => (
                  <button key={t} style={{ padding: "5px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: "pointer", background: i === 0 ? C.g600 : C.g100, border: "none", color: i === 0 ? C.white : C.n400 }}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100 }}>
              {days.map((d, i) => (
                <div key={d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, height: "100%" }}>
                  <div style={{
                    width: "100%", height: `${heights[i]}%`, borderRadius: "5px 5px 0 0",
                    background: i === 3 ? `linear-gradient(180deg,${C.g400},${C.g600})` : C.g200,
                    transition: "height .6s ease", position: "relative",
                    boxShadow: i === 3 ? SHADOW.green : "none"
                  }} />
                  <div style={{ fontSize: 10, color: C.n400 }}>{d}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Ride history */}
          {rideHistory.length > 0 && (
            <Card>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${C.g100}`, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.n900 }}>
                Recent Rides
              </div>
              {rideHistory.slice(-5).reverse().map((r, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", padding: "12px 18px",
                  borderBottom: i < Math.min(rideHistory.length, 5) - 1 ? `1px solid ${C.g50}` : "none",
                  flexWrap: "wrap", gap: 6, transition: "background .2s", cursor: "pointer"
                }}
                  onMouseEnter={e => e.currentTarget.style.background = C.g50}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <div>
                    <div style={{ fontSize: 13, color: C.n800, fontWeight: 600 }}>🚲 {r.bikeName} from {r.from}</div>
                    <div style={{ fontSize: 11, color: C.n400, marginTop: 3 }}>{r.dist}km · {r.cal}kcal · {Math.floor(r.elapsed / 60)}min</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.g600 }}>₹{r.fare}</div>
                    <div style={{ fontSize: 11, color: C.n400, marginTop: 2 }}>✅ Completed</div>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
function Footer({ scrollTo }) {
  return (
    <footer style={{ padding: "clamp(40px,8vh,64px) clamp(16px,5vw,60px) clamp(24px,4vh,36px)", borderTop: `1.5px solid ${C.g300}`, background: C.white }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: "clamp(24px,4vw,48px)", marginBottom: 40 }}>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: C.n900, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg,${C.g500},${C.g700})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, boxShadow: SHADOW.green }}>🚲</span>
            Velo<span style={{ color: C.g600 }}>City</span>
          </div>
          <p style={{ fontSize: 13, color: C.n400, lineHeight: 1.8, maxWidth: 240, marginBottom: 16 }}>
            Smart, eco-friendly bike sharing for the Tri-City region.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {["🌱 Carbon Neutral", "🔒 ISO 27001"].map(b => (
              <div key={b} style={{ padding: "5px 12px", background: C.g50, borderRadius: 30, fontSize: 11, color: C.g700, fontWeight: 600, border: `1px solid ${C.g200}` }}>{b}</div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${C.g100}`, paddingTop: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.g600, letterSpacing: 1, marginBottom: 10 }}>TRI-CITY COVERAGE</div>
            {CITY_KEYS.map(k => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: C.n400, marginBottom: 7 }}>
                {CITIES[k].emoji} {CITIES[k].name}
                <span style={{ marginLeft: "auto", fontSize: 11, color: CITIES[k].color, fontWeight: 700 }}>
                  {CITIES[k].stations.length} stations
                </span>
              </div>
            ))}
          </div>
        </div>
        {[
          ["Product", ["Find Bikes", "Live Map", "E-Bikes", "Station Network", "Mobile App"]],
          ["Company", ["About Us", "Careers", "Press", "Sustainability", "Blog"]],
          ["Support", ["Help Center", "Safety Tips", "Privacy Policy", "Terms of Use", "Contact"]],
        ].map(([title, links]) => (
          <div key={title}>
            <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: C.n900, marginBottom: 14 }}>{title}</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {links.map(l => (
                <li key={l}>
                  <a href="#" style={{ textDecoration: "none", fontSize: 13, color: C.n400, transition: "color .2s" }}
                    onMouseEnter={e => e.target.style.color = C.g600}
                    onMouseLeave={e => e.target.style.color = C.n400}
                  >{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 24, borderTop: `1px solid ${C.g100}`, flexWrap: "wrap", gap: 14 }}>
        <p style={{ fontSize: 12, color: C.n400 }}>© 2026 VeloCity · Chandigarh · Panchkula · Mohali · All rights reserved</p>
        <div style={{ display: "flex", gap: 8 }}>
          {["𝕏", "in", "📸"].map(s => (
            <a key={s} href="#" style={{
              width: 34, height: 34, borderRadius: 8, background: C.g50,
              border: `1px solid ${C.g200}`, display: "flex", alignItems: "center",
              justifyContent: "center", textDecoration: "none", color: C.n700, fontSize: 14,
              transition: "all .2s"
            }}
              onMouseEnter={e => { e.currentTarget.style.background = C.g600; e.currentTarget.style.color = C.white; }}
              onMouseLeave={e => { e.currentTarget.style.background = C.g50; e.currentTarget.style.color = C.n700; }}
            >{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  /* State */
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [bookOpen, setBookOpen] = useState(false);
  const [selStation, setSelStation] = useState(null);
  const [activeRide, setActiveRide] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelTarget, setCancelTarget] = useState({ type: "ride", id: null });
  const [bookings, setBookings] = useState([]);
  const [rideHistory, setRideHistory] = useState([]);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  /* Toast system */
  const addToast = useCallback((t) => {
    const id = ++toastId.current;
    setToasts(prev => [...prev.slice(-2), { ...t, id }]);
    setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), 4200);
  }, []);

  /* Auth */
  const handleAuth = useCallback((u) => {
    setUser(u); setAuthOpen(false);
    addToast({ icon: "👋", title: `Welcome, ${u.name.split(" ")[0]}!`, sub: "You can now book bikes across the Tri-City.", type: "success" });
  }, [addToast]);

  const handleLogout = useCallback(() => {
    setUser(null); setActiveRide(null); setBookings([]);
    addToast({ icon: "👋", title: "Logged out", sub: "See you on the next ride!", type: "info" });
  }, [addToast]);

  const openLogin = useCallback((mode = "login") => { setAuthMode(mode); setAuthOpen(true); }, []);
  const openBook = useCallback((st = null) => { setSelStation(st); setBookOpen(true); }, []);

  /* Booking confirm */
  const handleBookConfirm = useCallback((rideData) => {
    setActiveRide(rideData);
    setBookings(prev => [...prev, rideData]);
    addToast({ icon: "🎉", title: "Booking Confirmed!", sub: `${rideData.bikeName} at ${rideData.from} · ₹${rideData.total}`, type: "success" });
  }, [addToast]);

  /* End ride */
  const handleEndRide = useCallback((stats) => {
    if (!activeRide) return;
    const record = { ...activeRide, ...stats };
    setRideHistory(prev => [...prev, record]);
    setBookings(prev => prev.filter(b => b.id !== activeRide.id));
    setActiveRide(null);
    addToast({ icon: "🏁", title: "Ride Complete!", sub: `${stats.dist}km · ₹${stats.fare} · ${stats.cal}kcal · ${stats.co2}kg CO₂ saved`, type: "success" });
  }, [activeRide, addToast]);

  /* Cancel flows */
  const handleCancelRide = () => { setCancelTarget({ type: "ride", id: null }); setCancelOpen(true); };
  const handleCancelBooking = (id) => { setCancelTarget({ type: "booking", id }); setCancelOpen(true); };

  const confirmCancel = useCallback(() => {
    setCancelOpen(false);
    if (cancelTarget.type === "ride") {
      setRideHistory(prev => [...prev, { ...activeRide, dist: "0.00", cal: 0, fare: 10, co2: "0.00", elapsed: 0, cancelled: true }]);
      setBookings(prev => prev.filter(b => b.id !== activeRide?.id));
      setActiveRide(null);
      addToast({ icon: "ℹ️", title: "Ride Cancelled", sub: "₹10 cancellation fee applied.", type: "warn" });
    } else {
      setBookings(prev => prev.filter(b => b.id !== cancelTarget.id));
      if (activeRide?.id === cancelTarget.id) setActiveRide(null);
      addToast({ icon: "✕", title: "Booking Cancelled", sub: "No charge applied.", type: "warn" });
    }
  }, [cancelTarget, activeRide, addToast]);

  /* Scroll helper */
  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /* CSS + reveal observer */
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = GLOBAL_CSS;
    document.head.appendChild(styleEl);

    const obs = new IntersectionObserver(entries =>
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("vis"); }),
      { threshold: 0.08 }
    );
    const observe = () => document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    observe();
    const interval = setInterval(observe, 600);
    return () => { document.head.removeChild(styleEl); obs.disconnect(); clearInterval(interval); };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <Navbar
        user={user} onLogin={openLogin} onLogout={handleLogout}
        onBook={openBook} hasActiveRide={!!activeRide} scrollTo={scrollTo}
      />
      <Hero user={user} onBook={openBook} onLogin={openLogin} scrollTo={scrollTo} />
      <FindBikesSection onBook={openBook} user={user} onLogin={openLogin} />
      <HowItWorksSection />
      <PricingSection onBook={openBook} user={user} onLogin={openLogin} />
      <DashboardSection
        user={user} bookings={bookings}
        onCancelBooking={handleCancelBooking} rideHistory={rideHistory}
      />
      <Footer scrollTo={scrollTo} />

      {/* Modals */}
      <AuthModal open={authOpen} mode={authMode} onClose={() => setAuthOpen(false)} onAuth={handleAuth} />
      <BookingModal
        open={bookOpen} onClose={() => setBookOpen(false)}
        station={selStation} user={user}
        onConfirm={handleBookConfirm} onLogin={openLogin}
      />
      <CancelDialog
        open={cancelOpen} onClose={() => setCancelOpen(false)}
        onConfirm={confirmCancel} ride={activeRide}
        type={cancelTarget.type}
      />

      {/* Live tracker */}
      <LiveRideTracker
        activeRide={activeRide}
        onEnd={handleEndRide}
        onCancel={handleCancelRide}
      />

      {/* Toasts */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
