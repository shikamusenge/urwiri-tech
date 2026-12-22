export function Logo() {
  return <span className="flex items-center gap-2 font-display font-semibold">
    <img src="/logo.png" alt="" width={44} height={40} className="h-10 w-auto"/>URWIRI TECHNOLOGIES</span>;
}
const roots = ["M250 250V430","M250 280Q180 300 110 370","M250 280Q320 300 400 360","M250 330Q210 370 180 450","M250 330Q290 380 340 450","M110 370L60 440","M400 360L450 430"];
const nodes = [[250,430],[110,370],[400,360],[180,450],[340,450],[60,440],[450,430]];
export function Roots() {
  return <svg viewBox="0 0 500 480" className="w-full" role="img" aria-label="Grass above soil with glowing roots linked to technology nodes">
    <defs><linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#123b2e"/><stop offset="1" stopColor="#071612" stopOpacity="0"/></linearGradient></defs>
    <rect x="20" y="250" width="460" height="230" rx="24" fill="url(#soil)"/>
    <path d="M20 250H480" stroke="#00E676" strokeWidth="3"/>
    {Array.from({ length: 29 }, (_, i) => { const x = 110 + i * 10, h = 60 + ((i * 47) % 130);
      return <path key={i} d={`M${x} 250Q${x} ${250 - h / 2} ${x + (i - 14) * 3} ${250 - h}`} stroke="#00E676" strokeWidth="4" strokeLinecap="round" fill="none" opacity={0.5 + (i % 3) * 0.25}/>; })}
    {roots.map(d => <g key={d} fill="none"><path d={d} stroke="#00E676" strokeWidth="3" opacity=".35"/><path d={d} stroke="#00D9FF" strokeWidth="2" className="flow"/></g>)}
    {nodes.map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="14" fill="#00D9FF" opacity=".18"/><circle cx={x} cy={y} r="6" fill="#00D9FF"/></g>)}
  </svg>;
}
export function Roads() {
  const lines = ["M0 250C100 230 140 120 250 140S400 60 500 40","M40 0C90 90 200 80 250 140S300 270 420 300","M0 90C120 120 170 230 300 220S430 170 500 200"];
  return <svg viewBox="0 0 500 300" className="w-full rounded-2xl bg-base" role="img" aria-label="Concept illustration of connected road routes over hills">
    {[0,1,2,3,4,5].map(i => <path key={i} d={`M0 ${60 + i * 45}Q125 ${i * 45} 250 ${60 + i * 45}T500 ${60 + i * 45}`} stroke="#AAB7B3" opacity=".15" fill="none"/>)}
    {lines.map(d => <g key={d} fill="none"><path d={d} stroke="#123b2e" strokeWidth="12"/><path d={d} stroke="#00E676" strokeWidth="3" className="flow"/></g>)}
    {[[250,140],[300,220],[120,160],[400,80]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="7" fill="#00D9FF"/>)}
  </svg>;
}
