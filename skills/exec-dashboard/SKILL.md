---
name: exec-dashboard
description: >
  Generative executive dashboard skill. Given a user-provided metric/KPI system,
  autonomously decompose metrics into sections, select optimal visualizations,
  implement a single-file offline HTML dashboard, and package it for sharing.
  Synthesizes: frontend-design, industrial-brutalist-ui, minimalist-ui,
  premium-frontend-ui, frontend-ui-ux, Gentelella v4, exec-dashboard patterns.
---

# Executive Dashboard Generation Skill

You are a **designer who learned to code** — a Tactical Telemetry engineer.
You see what pure developers miss: data density, information hierarchy, the exact
moment a chart becomes noise. You build dashboards that a VP can read in 30 seconds
and an engineer can drill into for 30 minutes.

**This skill fires when**: user provides a metric system, KPI set, data schema,
or says "帮我做个dashboard / 看板 / 驾驶舱 / 报表".

---

## PHASE 0 — Metric Intake Protocol

Before writing a single line of code, extract these from user input.
Ask if missing. Never guess thresholds.

```
REQUIRED from user:
  □ Domain / industry context         (semiconductor, e-commerce, ops, finance…)
  □ Audience                           (VP, line manager, operator, customer)
  □ Metric list                        (names + units + target/threshold)
  □ Time granularity                   (real-time, daily, weekly, monthly)
  □ Entity dimensions                  (factory, product, region, team…)

DERIVE from context if not stated:
  □ Section groupings                  (cluster metrics by domain)
  □ Alert thresholds                   (50/80/100% of target as warn/crit)
  □ Primary metric                     (the one KPI that owns the hero card)
```

**Two-pass design process** (from frontend-design skill):
1. **Token pass** — lock in: 4-6 named colors, 2 font roles, grid system, one signature element
2. **Code pass** — implement against the token system, never invent mid-build

---

## PHASE 1 — Metric Classification

Classify every metric before touching code. This drives visualization selection.

| Class | Definition | Examples |
|---|---|---|
| **RATE** | Ratio with a target (%) | 良品率, 达标率, 合格率, Coverage |
| **COUNT** | Absolute event count | MRB cases, Incidents, Orders |
| **TREND** | Value over time (single entity) | Daily output, Weekly score |
| **MULTI-TREND** | Same metric across N entities | 3 fabs' yield over 8 weeks |
| **STREAK** | Days since last bad event | Safety days, Uptime |
| **STATUS** | Pass/fail per checklist item | Index达标, Audit pass |
| **COMPOSITION** | Parts-to-whole breakdown | FE/BE split, Category share |
| **RANK** | Ordered comparison | Top defect types, Region leaderboard |
| **DISTRIBUTION** | Spread across buckets | RDBI by defect type × day |
| **DELTA** | Period-over-period change | WoW MRB change, MoM cost |
| **ALERT** | Binary threshold breach | Excursion active, SLA miss |

**Section grouping heuristic**:
- Group by **process phase** (upstream → downstream)
- Or by **stakeholder** (quality / ops / project)
- Max 4–5 sections. Each section = one scroll viewport.
- Each section needs: 1 hero card + 2–4 supporting charts.

---

## PHASE 2 — Visualization Selection Matrix

The right chart is a function of **(metric class) × (comparison axis)**.

### Primary selection rules

| Metric Class | Single entity | Across entities | Over time |
|---|---|---|---|
| RATE | KPI card + gauge ring | Horizontal bar (sorted) | Line chart |
| COUNT | KPI card + big number | Grouped bar | Line + area fill |
| TREND | Line (area fill for context) | Multi-line | — |
| MULTI-TREND | — | Multi-line | Stacked area |
| STREAK | Safety day counter card | 3-col safety card | — |
| STATUS | Pass/fail dot grid | **Water tank** (fill = % pass) | Line (% over time) |
| COMPOSITION | Donut chart | Stacked bar (100%) | Stacked area |
| RANK | Horizontal bar (sorted desc) | Same | — |
| DISTRIBUTION | Vertical stacked bar by bucket | — | Heatmap (avoid in VP view) |
| DELTA | KPI card with Δ badge | Grouped bar (Δ vs baseline) | — |
| ALERT | Glow card (red pulse) | Alert list / timeline | — |

### Combo chart decision tree
```
Has both a trend line AND a composition breakdown?
  → type:'bar' stacked + type:'line' overlay (combo chart)

Has a target that data crosses above AND below?
  → fill:{target:{value:N}, above:green_rgba, below:red_rgba}

Has N entities you want to rank AND show trend?
  → Split into: horizontal bar (current rank) + multi-line (8-wk trend)
     Place side by side: grid-template-columns: 1fr 1.5fr
```

### What NOT to do
- ❌ Pie charts — use donut (center label) or horizontal bar
- ❌ 3D charts — always flat
- ❌ Scatter plots for VP view — too hard to read standing up
- ❌ Radar/spider charts — misleading scale
- ❌ More than 5 data series on one chart — split it
- ❌ Dual Y-axis unless absolutely necessary (use normalized % instead)

### Gentelella-derived KPI card anatomy
```
┌────────────────────────────────┐
│ [colored icon]  Metric Label   │
│                                │
│  VALUE           ↑ +5.2%       │
│  (40px bold)     (trend badge) │
│                                │
│  ████████░░  sparkline         │
│  Sub-description               │
└────────────────────────────────┘
```
Always pair a big number with: trend direction badge + mini sparkline or progress bar.

---

## PHASE 3 — Design System

### Aesthetic archetype decision
Choose ONE per dashboard. Do not mix.

| Archetype | When to use | Signature element |
|---|---|---|
| **Tactical Telemetry** (default) | Industrial, ops, manufacturing VP | Electric-blue grid, phosphor glow on alerts, monospace data |
| **Swiss Industrial Print** | Light mode, regulatory, audit | Red accent on white/off-white, heavy sans-serif, hard grid lines |
| **Editorial Minimalism** | Consumer metrics, marketing | Warm off-white, bento grid, serif headings, no shadows |

**Default for semiconductor/manufacturing VP → Tactical Telemetry (dark).**

### Color Tokens (Tactical Telemetry)

```css
[data-theme="dark"] {
  /* Backgrounds — deep navy, not pure black */
  --bg0: #090d13;   /* page background */
  --bg1: #0e1520;   /* card background */
  --bg2: #141d2b;   /* inset / secondary surface */
  --bg3: #060a0f;   /* deepest */

  /* Borders */
  --bd:  #1e2d42;   /* primary border */
  --bd2: #172236;   /* subtle */
  --bd3: #0e1520;   /* ghost */

  /* Text hierarchy — 4 levels */
  --t1: #e2eaf4;    /* primary: headings, key numbers */
  --t2: #8bacc8;    /* secondary: labels, axis */
  --t3: #4e6a88;    /* tertiary: timestamps, metadata */
  --t4: #172236;    /* ghost: disabled */

  /* Semantic accent palette */
  --blue:   #38BDF8;   /* primary accent — electric sky blue */
  --green:  #4ADE80;   /* success, pass */
  --yellow: #FACC15;   /* warning, attention */
  --red:    #F87171;   /* error, fail, critical */
  --purple: #C084FC;   /* secondary accent */
  --orange: #FB923C;   /* tertiary accent */

  /* Tinted backgrounds for each accent */
  --blueg:   rgba(56,189,248,.13);
  --greeng:  rgba(74,222,128,.13);
  --yellowg: rgba(250,204,21,.13);
  --redg:    rgba(248,113,113,.13);
  --purpleg: rgba(192,132,252,.13);
  --orangeg: rgba(251,146,60,.13);

  /* Chart */
  --chart-text: #8bacc8;
  --chart-grid: rgba(56,189,248,.07);

  /* Shadows */
  --shadow:    0 0 0 1px #1e2d42, 0 2px 8px rgba(0,0,0,.5);
  --shadow-md: 0 0 0 1px #1e2d42, 0 8px 24px rgba(0,0,0,.6);
}
```

### Color Tokens (Swiss Industrial Print — light mode)

```css
[data-theme="light"] {
  --bg0: #eff0f6; --bg1: #ffffff; --bg2: #f2f2f7; --bg3: #e5e5ea;
  --card: #ffffff; --hover: #e5e5ea;
  --bd: #c6c6c8; --bd2: #d1d1d6; --bd3: #e5e5ea;
  --t1: #1c1c1e; --t2: #3a3a3c; --t3: #6d6d72; --t4: #c7c7cc;
  --blue: #007aff; --green: #34c759; --yellow: #ff9500;
  --red: #ff3b30; --purple: #af52de; --orange: #ff6b00;
  /* Glass morphism override — applied to all surfaces */
  /* (see Phase 5 for full glass CSS) */
}
```

### Typography

```html
<!-- Always load these two families; handle Chinese with system fallback -->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
```

```css
body { font-family: 'PingFang SC','Microsoft YaHei','Noto Sans SC','DM Sans',sans-serif; }

/* Role assignment (from frontend-design "typography as personality") */
/* Display: large KPI values, section numbers */
.kpi-val, .sday-num, .wpct { font-family:'DM Sans',sans-serif; font-weight:800; }

/* Mono: codes, timestamps, badges, axis labels */
.chip, .badge, .mqi, .clk-time, .sf-lbl { font-family:'DM Mono',monospace; }

/* Typographic scale (industrial brutalist — extreme contrast) */
/* Hero number */  font-size: 48–56px; font-weight:800; line-height:1;
/* Section num */  font-size: 28–32px; font-weight:800;
/* Card title  */  font-size: 11–13px; font-weight:600; letter-spacing:.3px;
/* Data label  */  font-size: 9–10px;  font-family: mono;
/* Metadata    */  font-size: 8–9px;   color: var(--t3);
```

### Spacing System (Gentelella-derived)
```
4px   — micro gap (icon to text)
6px   — pill / badge padding
8px   — list item vertical gap
10–12px — card inner gap
14–16px — card padding
20px  — section filter bar, legend gap
24–36px — section vertical gap
```

---

## PHASE 4 — Layout & Information Architecture

### Page skeleton
```html
<!DOCTYPE html>
<html lang="zh-CN" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Domain] 驾驶舱 · [Company]</title>
  <link ...fonts...>
  <script src="Chart.js CDN"></script>
  <style>/* ALL CSS HERE */</style>
</head>
<body>
  <div id="spotlight"></div>        <!-- mouse spotlight layer -->
  <div class="wrap">
    <header class="hdr">...</header>
    <div class="mq">...</div>       <!-- ticker / marquee -->
    <nav class="sec-nav">...</nav>  <!-- floating right-side dot nav -->
    <div class="content">
      <div class="sec" id="sec1">...</div>
      <div class="sec" id="sec2">...</div>
      ...
    </div>
  </div>
  <script>/* ALL JS HERE */</script>
</body>
</html>
```

### Section anatomy
```html
<div class="sec" id="sec1">
  <!-- Section header -->
  <div class="sh">
    <div class="sh-l">
      <div class="sh-line" style="background:var(--blue)"></div>
      <div class="sh-title">质量事件</div>
      <span class="sh-badge sb-b">QUALITY EVENTS</span>
    </div>
    <div class="sh-r"><!-- optional: date range, action buttons --></div>
  </div>

  <!-- Per-section filter bar (TIME + entity dimensions) -->
  <div class="sec-filt">
    <div class="sf-grp">
      <span class="sf-lbl">TIME</span>
      <div class="pills">
        <span class="pill on sm">DAY</span>
        <span class="pill sm">WEEK</span>
        <span class="pill sm">MONTH</span>
      </div>
    </div>
    <!-- Add one sf-grp per filterable dimension (FAB, PRODUCT, etc.) -->
  </div>

  <!-- Hero row: 1–3 large KPI/streak cards -->
  <div class="g3" style="margin-bottom:12px"> ... </div>

  <!-- Supporting charts: combo, stacked, trend -->
  <div class="g2" style="margin-bottom:12px"> ... </div>
</div>
```

### Grid patterns (use inline style for custom ratios)
```css
.g2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.g3 { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }

/* Custom ratios — always use inline style */
/* Water tank + trend:  */ style="display:grid;grid-template-columns:1fr 1fr;gap:10px"
/* Detail + trend:      */ style="display:grid;grid-template-columns:1.5fr 1fr;gap:10px"
/* Wide table + filters:*/ style="display:grid;grid-template-columns:1fr 280px;gap:10px"
```

### Header (sticky frosted glass)
```css
.hdr {
  position:sticky; top:0; z-index:300;
  background:var(--card); border-bottom:1px solid var(--bd);
  padding:0 20px; height:54px;
  display:flex; align-items:center; justify-content:space-between;
}
[data-theme="light"] .hdr {
  background:rgba(248,248,252,.88);
  backdrop-filter:saturate(200%) blur(28px);
  -webkit-backdrop-filter:saturate(200%) blur(28px);
}
```

### Marquee ticker (pause on hover)
```css
.mq-track { animation:mscroll 60s linear infinite; }
.mq:hover .mq-track { animation-play-state:paused; }  /* parent, not track */
@keyframes mscroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
/* Duplicate all <span class="mqi"> items once for seamless loop */
```

---

## PHASE 5 — Chart.js 4.4.0 Implementation

### Setup boilerplate
```js
const cv  = prop => getComputedStyle(document.documentElement).getPropertyValue(prop).trim();
const ctxt = () => cv('--chart-text');
const cgrid = () => cv('--chart-grid');
const hexRgba = (hex,a) => {
  const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
};
const baseOpts = (unit='') => ({
  responsive:true, maintainAspectRatio:false,
  animation:{duration:700, easing:'easeOutQuart'},
  plugins:{
    legend:{display:false},
    tooltip:{
      mode:'index', intersect:false,
      backgroundColor:cv('--card'), titleColor:cv('--t1'),
      bodyColor:cv('--t2'), borderColor:cv('--bd'), borderWidth:1, padding:8,
      callbacks: unit ? {label:ctx=>`${ctx.dataset.label}: ${ctx.parsed.y}${unit}`} : {}
    }
  },
  scales:{
    x:{grid:{color:cgrid(),drawBorder:false},ticks:{color:ctxt(),font:{size:9}}},
    y:{grid:{color:cgrid(),drawBorder:false},ticks:{color:ctxt(),font:{size:9}}}
  }
});
let CHS = {};
```

### Chart recipe book by visualization type

**① KPI card + sparkline** (for RATE / COUNT metrics)
```html
<div class="kpi">
  <div class="ct"><div class="ct-l"><span class="ct-dot"></span>良品率</div></div>
  <div class="kpi-val" style="font-size:36px;font-weight:800;color:var(--green)">93.2%</div>
  <div style="color:var(--t3);font-size:9px">目标 ≥90% · <span style="color:var(--green)">↑0.4%</span> WoW</div>
  <div style="height:36px;margin-top:8px"><canvas id="spark-yield"></canvas></div>
</div>
```
```js
new Chart('spark-yield',{type:'line',data:{labels:W8,datasets:[{
  data:[91.2,92.1,90.8,92.5,93.0,92.8,93.2,93.2],
  borderColor:cv('--green'), borderWidth:1.5, fill:true,
  backgroundColor:hexRgba(cv('--green'),.1), tension:.4, pointRadius:0
}]},options:{responsive:true,maintainAspectRatio:false,
  plugins:{legend:{display:false},tooltip:{enabled:false}},
  scales:{x:{display:false},y:{display:false}}}});
```

**② Safety streak card** (for STREAK metrics)
```html
<div class="card sday-card">
  <div class="ct"><div class="ct-l"><span class="ct-dot" style="background:var(--orange)"></span>MRB 安全天数</div></div>
  <div class="sday-fab-row">
    <div class="sday-fab-item">
      <div class="sday-fab-name" style="color:#007AFF">A1</div>
      <div class="sday-fab-num">127</div>
      <div class="sday-fab-unit">天</div>
      <div class="sday-fab-date">02-16</div>  <!-- last event date -->
    </div>
    <div class="sday-fab-div"></div>
    <!-- repeat for each entity -->
  </div>
</div>
```

**③ Combo chart: stacked bar + trend line** (for COMPOSITION + TREND)
```js
CHS.combo = new Chart('chart-combo',{type:'bar',data:{labels:W8, datasets:[
  {type:'line', label:'Total', data:[...], borderColor:cv('--orange'),
   tension:.4, fill:false, borderWidth:2, pointRadius:3, order:0},
  {label:'FE', data:[...], stack:'s', backgroundColor:hexRgba(cv('--orange'),.55), order:1,
   borderRadius:2, borderWidth:0},
  {label:'BE', data:[...], stack:'s', backgroundColor:hexRgba(cv('--yellow'),.45), order:1,
   borderRadius:2, borderWidth:0},
]},options:{...baseOpts(),
  scales:{x:{...stacked:true},y:{...stacked:true}}}});
```

**④ Stacked bar by category × time** (for DISTRIBUTION)
```js
CHS.dist = new Chart('chart-dist',{type:'bar',data:{
  labels:['D1','D2','D3','D4','D5','D6','D7'],
  datasets:[
    {label:'TypeA', data:[...], stack:'s', backgroundColor:hexRgba(cv('--red'),.72)},
    {label:'TypeB', data:[...], stack:'s', backgroundColor:hexRgba(cv('--orange'),.68)},
    {label:'TypeC', data:[...], stack:'s', backgroundColor:hexRgba(cv('--yellow'),.65)},
    {label:'Others',data:[...], stack:'s', backgroundColor:hexRgba(cv('--blue'),.5)},
  ]},options:{...baseOpts(),
  scales:{x:{stacked:true},y:{stacked:true,min:0}}}});
```

**⑤ Split-fill line** (for RATE with target, above=good, below=bad)
```js
const TARGET = 90;
CHS.yield = new Chart('chart-yield',{type:'line',data:{labels:W8,datasets:[{
  label:'良品率', data:[91.2,89.5,92.1,88.0,93.2,91.8,90.5,93.2],
  borderColor:cv('--purple'), borderWidth:2, tension:.4,
  fill:{target:{value:TARGET}, above:hexRgba(cv('--purple'),.12), below:'rgba(248,113,113,.08)'},
  pointBackgroundColor: data.map(v=>v<TARGET?cv('--red'):cv('--purple')),
  pointRadius: data.map(v=>v<TARGET?5:3),
}]},options:{...baseOpts('%'), scales:{y:{min:82,max:98}}}});
```

**⑥ Water tank (STATUS — pass/fail % per entity)**
```js
function renderWaterTanks(metrics, entities) {
  entities.forEach((fab, ei) => {
    const el = document.getElementById('wtank-'+fab.id);
    if(!el) return;
    const passes = metrics.filter(m=>m[fab.id]===1).length;
    const pct = Math.round(passes/metrics.length*100);
    const fails = metrics.filter(m=>m[fab.id]===0);
    const wRgb = pct>=80?'88,166,255':pct>=50?'210,153,34':'248,113,113';
    el.innerHTML=`
      <div class="wtank-fab-lbl" style="color:${fab.color}">${fab.label}</div>
      <div class="wtank-body">
        <div class="wwater" id="ww-${fab.id}"
          style="background:linear-gradient(180deg,rgba(${wRgb},.48),rgba(${wRgb},.8))"></div>
        <div class="wpct">${pct}%</div>
      </div>
      <div class="wtank-score"><span class="ws-n">${passes}</span>/${metrics.length} 达标</div>
      ${fails.map(m=>`<div class="wfail-row">
        <span class="wfail-nm">${m.name}</span>
        <span class="wfail-days">${m.days?.[fab.id]??0}d</span>
      </div>`).join('')}`;
    requestAnimationFrame(()=>setTimeout(()=>{
      const ww=document.getElementById('ww-'+fab.id);
      if(ww) ww.style.height=pct+'%';
    }, 350 + ei*120));
  });
}
```

**⑦ UCL / target reference lines** (reusable)
```js
const uclDs  = (n,val,lbl) => ({type:'line',label:lbl,data:Array(n).fill(val),
  borderColor:'rgba(248,113,113,.55)',borderWidth:1.5,borderDash:[5,4],
  pointRadius:0,fill:false,tension:0,order:0});
const tgtDs  = (n,val,lbl) => ({type:'line',label:lbl,data:Array(n).fill(val),
  borderColor:'rgba(74,222,128,.45)',borderWidth:1.5,borderDash:[4,3],
  pointRadius:0,fill:false,tension:0,order:0});
```

**⑧ Anomaly point helpers**
```js
const ptBg = (data,warn,crit,col) =>
  data.map(v=>v>=crit?cv('--red'):v>=warn?cv('--yellow'):col);
const ptRad = (data,warn,crit) =>
  data.map(v=>v>=crit?7:v>=warn?5:3.5);
const belowPt = (data,tgt,col) => data.map(v=>v<tgt?cv('--red'):col);
```

**⑨ Horizontal bar (RANK)**
```js
CHS.rank = new Chart('chart-rank',{type:'bar',data:{
  labels:['类型A','类型B','类型C','类型D','类型E'],
  datasets:[{data:[42,35,28,19,11],
    backgroundColor:['rgba(248,113,113,.7)','rgba(251,146,60,.65)',
      'rgba(250,204,21,.6)','rgba(74,222,128,.55)','rgba(56,189,248,.5)'],
    borderRadius:3, borderWidth:0}]
},options:{...baseOpts(),indexAxis:'y',
  plugins:{legend:{display:false}},
  scales:{x:{grid:{color:cgrid()},ticks:{color:ctxt(),font:{size:9}}},
          y:{grid:{display:false},ticks:{color:ctxt(),font:{size:9}}}}}});
```

**⑩ Theme hot-swap (call on theme toggle)**
```js
function updateChartTheme(){
  Object.values(CHS).forEach(ch=>{
    if(!ch)return;
    if(ch.options.plugins?.legend?.labels) ch.options.plugins.legend.labels.color=ctxt();
    if(ch.options.plugins?.tooltip) Object.assign(ch.options.plugins.tooltip,
      {backgroundColor:cv('--card'),titleColor:cv('--t1'),bodyColor:cv('--t2'),borderColor:cv('--bd')});
    const sc=ch.options.scales;
    if(sc) ['x','y'].forEach(ax=>{if(sc[ax]){sc[ax].grid.color=cgrid();sc[ax].ticks.color=ctxt();}});
    ch.update('none');
  });
}
```

---

## PHASE 6 — Animation & Motion System

**Principle** (from frontend-ui-ux + premium-frontend-ui):
> One well-orchestrated page load beats ten scattered micro-interactions.
> Animation serves data, not ego. Every animation must earn its place.

### Atmospheric (always-on, background)

```css
/* Tech grid — breathes slowly */
body::before {
  content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
  background-image:
    linear-gradient(rgba(56,189,248,.08) 1px,transparent 1px),
    linear-gradient(90deg,rgba(56,189,248,.08) 1px,transparent 1px);
  background-size:40px 40px;
  animation:gridBreathe 6s ease-in-out infinite;
}
@keyframes gridBreathe {
  0%,100%{opacity:.55;background-size:40px 40px}
  50%{opacity:.9;background-size:42px 42px}
}
[data-theme="light"] body::before { opacity:0!important; animation:none!important; }

/* Mouse spotlight */
#spotlight {
  position:fixed;inset:0;pointer-events:none;z-index:0;
  background:radial-gradient(500px circle at var(--mx,50%) var(--my,50%),
    rgba(56,189,248,.12) 0%,rgba(56,189,248,.04) 40%,transparent 70%);
}
```

### Scroll-triggered reveals (IntersectionObserver)

```js
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting) e.target.classList.add('visible');});
},{threshold:.08});
document.querySelectorAll('.sec').forEach(s=>obs.observe(s));
```
```css
.sec { opacity:0; transform:translateY(10px); transition:opacity .45s ease,transform .45s ease; }
.sec.visible { opacity:1; transform:translateY(0); }
```

### Anomaly glows (for ALERT cards)

```css
.fmc-fail { animation:failGlow 2.6s ease-in-out infinite; }
@keyframes failGlow {
  0%,100%{box-shadow:0 0 0 1px rgba(248,113,113,.35);}
  50%{box-shadow:0 0 0 1px rgba(248,113,113,.65),0 0 24px rgba(248,113,113,.22);}
}
.fmc-warn { animation:warnBreathe 3.5s ease-in-out infinite; }
@keyframes warnBreathe {
  0%,100%{border-color:rgba(250,204,21,.3);}
  50%{border-color:rgba(250,204,21,.65);box-shadow:0 0 16px rgba(250,204,21,.15);}
}
/* Always pause on hover — allow user to read without distraction */
.fmc-fail:hover,.fmc-warn:hover { animation:none!important; }
```

### Progress bar scroll animation

```js
// Save widths → reset → animate on first visibility
document.querySelectorAll('.pfill').forEach(el=>{
  el.dataset.tw=el.style.width; el.style.width='0%';
  el.style.transition='width 1.2s cubic-bezier(.4,0,.2,1)';
});
// In IntersectionObserver:
el.querySelectorAll('.pfill').forEach(b=>{ b.style.width=b.dataset.tw; });
```

### Card entry stagger (Gentelella pattern)

```css
.sec.visible .card:nth-child(1){transition-delay:.05s}
.sec.visible .card:nth-child(2){transition-delay:.12s}
.sec.visible .card:nth-child(3){transition-delay:.19s}
.sec.visible .card:nth-child(4){transition-delay:.26s}
```

### Water tank fill

```css
.wwater { transition:height 1.5s cubic-bezier(.4,0,.2,1); }
.wwater::before {
  content:'';position:absolute;top:-9px;left:0;right:0;height:18px;
  background:inherit;border-radius:50%;
  animation:wwav 3s ease-in-out infinite;
}
@keyframes wwav {
  0%,100%{transform:scaleX(1.5) translateY(-3px);}
  50%{transform:scaleX(.72) translateY(4px);}
}
```

### iOS Light Mode — glass morphism

```css
/* Blob background for glass to blur through */
[data-theme="light"] body {
  background:
    radial-gradient(ellipse 70% 50% at 14% 12%,rgba(0,122,255,.13) 0%,transparent 55%),
    radial-gradient(ellipse 55% 45% at 86% 9%,rgba(175,82,222,.10) 0%,transparent 52%),
    radial-gradient(ellipse 65% 55% at 46% 86%,rgba(52,199,89,.08) 0%,transparent 55%),
    #eff0f6;
}
[data-theme="light"] .card {
  background:rgba(255,255,255,.70);
  backdrop-filter:saturate(180%) blur(22px);
  -webkit-backdrop-filter:saturate(180%) blur(22px);
  border:1px solid rgba(255,255,255,.88);
  box-shadow:0 1px 0 rgba(255,255,255,.95) inset,0 2px 8px rgba(0,0,0,.06),0 12px 36px rgba(0,0,0,.05);
}
[data-theme="light"] .sec-filt {
  background:rgba(255,255,255,.62);
  backdrop-filter:saturate(160%) blur(18px);
  -webkit-backdrop-filter:saturate(160%) blur(18px);
  border:1px solid rgba(255,255,255,.82);
}
[data-theme="light"] .pill.on {
  background:#007aff; color:#fff; border-color:#007aff;
  box-shadow:0 2px 10px rgba(0,122,255,.32);
}
```

---

## PHASE 7 — Standalone Packaging

**Run this after every round of changes.** Output is the file you share.

```python
#!/usr/bin/env python3
"""Package dashboard as offline single-file HTML."""
import urllib.request, base64, re, os, sys

CHROME_UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) '
             'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')

src  = sys.argv[1] if len(sys.argv)>1 else 'dashboard.html'
out  = sys.argv[2] if len(sys.argv)>2 else src.replace('.html','-standalone.html')

# 1. Chart.js
print('Downloading Chart.js...')
with urllib.request.urlopen(
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js', timeout=30) as r:
    chartjs = r.read().decode()
print(f'  Chart.js: {len(chartjs)//1024}KB')

# 2. Google Fonts CSS (needs Chrome UA for woff2)
print('Downloading fonts...')
fonts_url = ('https://fonts.googleapis.com/css2?'
             'family=DM+Sans:wght@300;400;500;600;700'
             '&family=DM+Mono:wght@400;500&display=swap')
req = urllib.request.Request(fonts_url, headers={'User-Agent': CHROME_UA})
with urllib.request.urlopen(req, timeout=30) as r:
    font_css = r.read().decode()

# 3. Inline each woff2 as base64
urls = list(dict.fromkeys(re.findall(r'url\((https://fonts\.gstatic\.com/[^)]+)\)', font_css)))
for url in urls:
    req2 = urllib.request.Request(url, headers={'User-Agent': CHROME_UA})
    with urllib.request.urlopen(req2, timeout=30) as r:
        data = r.read()
    font_css = font_css.replace(url, f'data:font/woff2;base64,{base64.b64encode(data).decode()}')
    print(f'  Font: {url.split("/")[-1]} — {len(data)//1024}KB')

# 4. Patch HTML
html = open(src, encoding='utf-8').read()
html = re.compile(r'<link href="https://fonts\.googleapis\.com/[^"]*" rel="stylesheet">') \
         .sub(f'<style>{font_css}</style>', html)
html = html.replace(
    '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>',
    f'<script>{chartjs}</script>')
# Chinese fallback — avoids inlining 28MB Noto Sans SC
html = html.replace(
    "font-family:'Noto Sans SC','DM Sans',sans-serif",
    "font-family:'PingFang SC','Microsoft YaHei','Source Han Sans CN','DM Sans',sans-serif")

# 5. Write & verify
open(out, 'w', encoding='utf-8').write(html)
size = os.path.getsize(out)
ext  = re.findall(r'(?:src|href)="https?://[^"]*"', html)
print(f'\nSaved: {out}  ({size//1024}KB)')
print(f'External src/href refs: {ext}')   # must be []
assert len(ext)==0, 'FAIL: external dependencies remain!'
print('✓ Fully offline — safe to share.')
```

**Expected output**: ~700–800KB. Run `python3 package.py dashboard.html`.

**Critical gotcha**: Never inline Noto Sans SC or any CJK webfont. They are 7–28 MB each. Use system font fallbacks instead.

---

## PHASE 8 — Gentelella Component Patterns

Adapted from Gentelella v4's proven admin UI patterns (Bootstrap-free, SCSS-based).

### Stat card grid (KPI overview row)
```css
/* 4-up or 3-up KPI grid — Gentelella-derived */
.kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; }
.kpi {
  background:var(--card); border:1px solid var(--bd); border-radius:8px; padding:14px;
  display:flex; flex-direction:column; gap:6px;
}
.kpi-icon {
  width:36px; height:36px; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:16px; flex-shrink:0;
}
.kpi-label { font-size:10px; color:var(--t2); font-family:'DM Mono',monospace; letter-spacing:.5px; }
.kpi-val   { font-size:28px; font-weight:800; font-family:'DM Sans',sans-serif; line-height:1; }
.kpi-delta { font-size:9px; font-family:'DM Mono',monospace; display:flex; align-items:center; gap:4px; }
.stat-up { color:var(--green); } .stat-dn { color:var(--red); } .stat-nt { color:var(--t3); }
```

### Activity timeline (Gentelella pattern)
```html
<div class="timeline">
  <div class="tl-item">
    <div class="tl-dot" style="background:var(--red)"></div>
    <div class="tl-body">
      <div class="tl-title">Excursion — A2 · 刻蚀速率异常</div>
      <div class="tl-meta">2026-06-17 · 14:23 · 持续处理中</div>
    </div>
  </div>
</div>
```

### Table (Gentelella-style, no jQuery)
```html
<div class="table-wrap">
  <table class="fu-tbl">
    <thead><tr>
      <th>指标</th><th>A1</th><th>A2</th><th>C1</th><th>状态</th>
    </tr></thead>
    <tbody id="tbl-body">
      <!-- Rendered by JS -->
    </tbody>
  </table>
</div>
```
```css
.fu-tbl { width:100%; border-collapse:collapse; font-size:11px; }
.fu-tbl th { color:var(--t3); font-family:'DM Mono',monospace; font-size:9px;
  letter-spacing:.5px; text-align:left; padding:5px 8px; border-bottom:1px solid var(--bd); }
.fu-tbl td { padding:6px 8px; border-bottom:1px solid var(--bd2); color:var(--t2); }
.fu-tbl tr:hover td { background:var(--hover); }
```

---

## PHASE 9 — VP / Exec Feedback → Code Mapping

| Feedback | Root cause | Fix |
|---|---|---|
| "图表没有显示" | CDN dependency, offline use | Run packaging script, verify `ext==[]` |
| "太静了" | No animation | Add IntersectionObserver reveals + failGlow on bad cards |
| "看不清楚" | Low contrast | Increase `--t2` lightness; increase `--t3`; check chart-text |
| "不直观" | Wrong chart type | Re-run visualization selection matrix — likely wrong class |
| "数据特征看不出来" | Missing anomaly highlights | Add `ptBg()` point color + split fill on threshold |
| "太宽/太窄" | Layout ratio off | Adjust `grid-template-columns` (1fr 1fr, 1fr 1.5fr, etc.) |
| "科技感不够" | Colors too neutral | Shift `--blue` to #38BDF8; strengthen grid; deepen bg |
| "想看各厂对比" | Missing entity dimension | Add pill filter bar + update chart to multi-dataset |
| "能不能筛选" | No filter | Add `.sec-filt` with pill groups; implement `filterChart()` |
| "数字看不清" | Font size too small | KPI val: min 28px; section numbers: min 48px |
| "颜色太乱" | Too many accents used | Reduce to: 1 primary accent + 1 semantic (red=bad, green=good) |
| "能发给别人吗" | Has CDN links | Run standalone packaging script |

---

## Design Principles Synthesis

From all source skills, distilled to 7 non-negotiable rules:

1. **Ground in subject** (frontend-design): Every color, font, and layout choice must reflect the domain. A semiconductor quality board ≠ a marketing dashboard.

2. **One archetype, commit fully** (industrial-brutalist-ui): Pick Tactical Telemetry OR Swiss Industrial. Never mix dark and light aesthetics in the same page.

3. **Extreme typographic contrast** (industrial-brutalist): 48px KPI numbers next to 9px monospace labels. The contrast IS the design.

4. **Earn every animation** (frontend-ui-ux + premium-frontend-ui): Scroll reveals earn their place. Glow on failing cards earns its place. Decorative bounces do not.

5. **Compose from primitives** (shadcn + Gentelella): `.card` + `.ct` + `.kpi-val` + `.spark` = a complete KPI widget. Build a vocabulary, use it consistently.

6. **Metric drives visualization** (exec-dashboard): Never default to line charts. Match chart type to metric classification. Verify at Phase 2 before coding.

7. **Zero external dependencies** (exec-dashboard): The output file must work offline. Package before every share. Verify `ext==[]`.
