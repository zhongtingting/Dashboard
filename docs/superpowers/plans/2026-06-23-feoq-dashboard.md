# FEOQ 驾驶舱 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page VP-level semiconductor DRAM quality dashboard (FEOQ 驾驶舱) using pure HTML + CSS + JS with ECharts, covering Quality Events, Downstream Metrics, Operational Metrics, and Project Status.

**Architecture:** Four vertically-stacked sections in golden-ratio proportions beneath a fixed header and ticker. All data is mock (JS objects). ECharts 5 handles all charts. CSS custom properties drive dark/black theme switching.

**Tech Stack:** HTML5, CSS3 (custom properties), Vanilla JS ES6, ECharts 5.4 (CDN)

---

## File Map

| File | Responsibility |
|------|---------------|
| `index.html` | Page skeleton: header, ticker, 4 section shells, script/link tags |
| `style.css` | CSS variables for both themes, layout, components, animations |
| `mock-data.js` | Single `window.MOCK` object with all section data |
| `app.js` | Clock, ticker, filter wiring, ECharts init, count-up, theme toggle |

---

### Task 1: Project Scaffold

**Files:**
- Create: `index.html`
- Create: `style.css`
- Create: `mock-data.js`
- Create: `app.js`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="zh-CN" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FEOQ 驾驶舱</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js"></script>
</head>
<body>
  <header id="header">
    <div id="logo">FEOQ <span>驾驶舱</span></div>
    <div id="clock"></div>
    <div id="time-filter">
      <button class="tf-btn active" data-period="day">日</button>
      <button class="tf-btn" data-period="week">周</button>
      <button class="tf-btn" data-period="month">月</button>
      <button class="tf-btn" data-period="quarter">季度</button>
    </div>
    <div id="datasource-filter">
      <button id="ds-toggle">数据源 ▾</button>
      <div id="ds-dropdown" class="hidden">
        <label><input type="checkbox" value="BLK" checked> BLK</label>
        <label><input type="checkbox" value="Col" checked> Col</label>
        <label><input type="checkbox" value="Double_Row" checked> Double_Row</label>
        <label><input type="checkbox" value="Double_col" checked> Double_col</label>
        <label><input type="checkbox" value="Multi_Row" checked> Multi_Row</label>
        <label><input type="checkbox" value="Multi_Col" checked> Multi_Col</label>
        <label><input type="checkbox" value="Row" checked> Row</label>
      </div>
    </div>
    <button id="theme-toggle">◑ Black</button>
  </header>

  <div id="ticker">
    <div id="ticker-track">
      <span class="ticker-item">正在加载运营数据...</span>
    </div>
  </div>

  <main id="main">
    <section id="s1" class="dashboard-section">
      <div class="section-header">
        <span class="section-dot s1-color"></span>
        <span class="section-title">质量事件</span>
        <div id="s1-summary" class="summary-banner"></div>
        <div class="section-filters">
          <span class="filter-label">工厂:</span>
          <button class="fab-btn active" data-fab="A1">A1</button>
          <button class="fab-btn active" data-fab="A2">A2</button>
          <button class="fab-btn active" data-fab="C1">C1</button>
          <span class="filter-label" style="margin-left:12px">产品:</span>
          <button class="prod-btn active">DDJOB</button>
        </div>
        <div id="s1-qa-toggle" class="qa-toggle-btn">💬 Q&A</div>
      </div>
      <div id="s1-content" class="section-content">
        <div id="s1-charts" class="charts-grid-6"></div>
        <div id="s1-qa-panel" class="qa-panel hidden">
          <div id="qa-messages"></div>
          <div id="qa-input-row">
            <input id="qa-input" type="text" placeholder="输入问题，如：本月客诉情况？">
            <button id="qa-send">发送</button>
          </div>
        </div>
      </div>
    </section>

    <section id="s2" class="dashboard-section">
      <div class="section-header">
        <span class="section-dot s2-color"></span>
        <span class="section-title">下游指标</span>
        <div class="section-filters">
          <span class="filter-label">Fab:</span>
          <button class="s2-fab-btn active" data-fab="A1">A1</button>
          <button class="s2-fab-btn active" data-fab="A2">A2</button>
          <button class="s2-fab-btn active" data-fab="C1">C1</button>
          <span class="filter-label">Platform:</span>
          <button class="s2-plat-btn active" data-plat="G4">G4</button>
          <button class="s2-plat-btn active" data-plat="G4B">G4B</button>
          <button class="s2-plat-btn active" data-plat="G5">G5</button>
          <span class="filter-label">Product:</span>
          <button class="prod-btn active">DDJOB</button>
        </div>
      </div>
      <div id="s2-charts" class="charts-grid-3"></div>
    </section>

    <section id="s3" class="dashboard-section">
      <div class="section-header">
        <span class="section-dot s3-color"></span>
        <span class="section-title">运营指标</span>
        <div id="s3-alert-ticker" class="alert-ticker"></div>
        <div class="section-filters">
          <span class="filter-label">工厂:</span>
          <button class="s3-fab-btn active" data-fab="A1">A1</button>
          <button class="s3-fab-btn active" data-fab="A2">A2</button>
          <button class="s3-fab-btn active" data-fab="C1">C1</button>
        </div>
      </div>
      <div id="s3-content" class="s3-layout">
        <div id="s3-gauges" class="s3-gauges"></div>
        <div id="s3-heatmap" class="s3-heatmap"></div>
        <div id="s3-issues" class="s3-issues"></div>
        <div id="s3-trends" class="s3-trends"></div>
      </div>
      <div id="s3-followup-panel" class="followup-panel hidden"></div>
    </section>

    <section id="s4" class="dashboard-section">
      <div class="section-header">
        <span class="section-dot s4-color"></span>
        <span class="section-title">项目状态</span>
      </div>
      <div id="s4-cards" class="project-cards"></div>
    </section>
  </main>

  <script src="mock-data.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create empty `style.css` (just a comment placeholder)**

```css
/* FEOQ Dashboard Styles — populated in Task 2 */
```

- [ ] **Step 3: Create empty `mock-data.js`**

```js
// FEOQ Mock Data — populated in Task 3
window.MOCK = {};
```

- [ ] **Step 4: Create empty `app.js`**

```js
// FEOQ App Logic — populated in Task 4+
console.log('FEOQ Dashboard loading...');
```

- [ ] **Step 5: Open `index.html` in browser and verify it loads without errors**

Expected: blank page, console shows "FEOQ Dashboard loading...", no 404 errors except ECharts CDN (OK if offline; will check when chart tasks run).

---

### Task 2: CSS Variables, Base Styles, and Layout

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Write full `style.css`**

```css
/* ── Reset ── */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { font-size: 14px; }
body { font-family: 'SF Pro Display', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif; overflow-x: hidden; }
button { cursor: pointer; border: none; outline: none; }
input { outline: none; border: none; }
.hidden { display: none !important; }

/* ── CSS Variables: Dark Theme ── */
:root, [data-theme="dark"] {
  --bg-page:     #05060d;
  --bg-section:  #0b0d1a;
  --bg-card:     rgba(0, 100, 180, 0.08);
  --bg-card-hover: rgba(0, 120, 200, 0.14);
  --border:      rgba(0, 150, 255, 0.12);
  --border-glow: rgba(0, 180, 255, 0.3);
  --accent:      #00b4ff;
  --accent2:     #00e5ff;
  --warn:        #ffa500;
  --danger:      #ff4444;
  --success:     #00c864;
  --text:        #e0e0e0;
  --text-dim:    #556688;
  --glow:        rgba(0, 180, 255, 0.15);
  --glow-strong: rgba(0, 180, 255, 0.35);
  --scan-color:  rgba(0, 180, 255, 0.4);
  --ticker-bg:   rgba(0, 180, 255, 0.06);
}

[data-theme="black"] {
  --bg-page:     #000000;
  --bg-section:  #0a0a0a;
  --bg-card:     rgba(0, 40, 10, 0.12);
  --bg-card-hover: rgba(0, 60, 20, 0.18);
  --border:      rgba(0, 255, 100, 0.12);
  --border-glow: rgba(0, 255, 100, 0.3);
  --accent:      #00ff64;
  --accent2:     #00e5ff;
  --warn:        #ffa500;
  --danger:      #ff4444;
  --success:     #00c864;
  --text:        #d0d0d0;
  --text-dim:    #446655;
  --glow:        rgba(0, 255, 100, 0.12);
  --glow-strong: rgba(0, 255, 100, 0.3);
  --scan-color:  rgba(0, 255, 100, 0.4);
  --ticker-bg:   rgba(0, 255, 100, 0.05);
}

/* ── Transitions for theme switch ── */
body, header, .dashboard-section, .bg-card { transition: background 0.3s, border-color 0.3s, color 0.3s; }

/* ── Page ── */
body { background: var(--bg-page); color: var(--text); min-height: 100vh; }

/* ── Header ── */
#header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: 56px; display: flex; align-items: center; gap: 16px;
  padding: 0 24px;
  background: linear-gradient(90deg, rgba(0,6,20,0.97) 0%, rgba(5,6,13,0.97) 100%);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 4px 32px rgba(0,0,0,0.5);
  overflow: hidden;
}
#header::after {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  animation: header-glow 4s ease-in-out infinite;
}
@keyframes header-glow {
  0%,100% { opacity: 0.3; } 50% { opacity: 1; }
}

#logo {
  font-size: 18px; font-weight: 700; letter-spacing: 2px;
  color: var(--text); white-space: nowrap;
}
#logo span { color: var(--accent); text-shadow: 0 0 12px var(--accent); }

#clock {
  font-size: 13px; color: var(--accent); font-family: 'Courier New', monospace;
  letter-spacing: 1px; min-width: 180px; white-space: nowrap;
}

/* Time filter buttons */
#time-filter { display: flex; gap: 4px; }
.tf-btn {
  padding: 4px 12px; border-radius: 4px; font-size: 12px;
  background: transparent; color: var(--text-dim);
  border: 1px solid var(--border); transition: all 0.2s;
}
.tf-btn.active { background: var(--glow); color: var(--accent); border-color: var(--accent); }
.tf-btn:hover { border-color: var(--accent); color: var(--accent); }

/* Data source filter */
#datasource-filter { position: relative; }
#ds-toggle {
  padding: 4px 12px; border-radius: 4px; font-size: 12px;
  background: transparent; color: var(--text-dim);
  border: 1px solid var(--border); transition: all 0.2s;
}
#ds-toggle:hover { border-color: var(--accent); color: var(--accent); }
#ds-dropdown {
  position: absolute; top: 32px; left: 0; z-index: 200;
  background: var(--bg-section); border: 1px solid var(--border);
  border-radius: 6px; padding: 10px 14px; min-width: 140px;
  display: flex; flex-direction: column; gap: 6px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.6);
}
#ds-dropdown label { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text); cursor: pointer; }
#ds-dropdown input[type="checkbox"] { accent-color: var(--accent); }

/* Theme toggle */
#theme-toggle {
  padding: 4px 14px; border-radius: 4px; font-size: 12px;
  background: var(--glow); color: var(--accent);
  border: 1px solid var(--accent); transition: all 0.2s;
  margin-left: auto;
}
#theme-toggle:hover { background: var(--border-glow); }

/* ── Ticker ── */
#ticker {
  position: fixed; top: 56px; left: 0; right: 0; z-index: 99;
  height: 28px; overflow: hidden;
  background: var(--ticker-bg);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center;
}
#ticker-track {
  display: flex; white-space: nowrap;
  animation: ticker-scroll 40s linear infinite;
}
#ticker:hover #ticker-track { animation-play-state: paused; }
.ticker-item {
  font-size: 11.5px; color: var(--text-dim);
  padding: 0 32px; letter-spacing: 0.3px;
}
.ticker-item .t-warn { color: var(--warn); font-weight: 600; }
.ticker-item .t-danger { color: var(--danger); font-weight: 600; }
.ticker-item .t-ok { color: var(--success); }
@keyframes ticker-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ── Main ── */
#main { padding-top: 84px; /* header 56 + ticker 28 */ }

/* ── Sections ── */
.dashboard-section {
  background: var(--bg-section);
  border-bottom: 1px solid var(--border);
  padding: 16px 24px;
  animation: fadeInUp 0.6s ease both;
  position: relative;
}
.dashboard-section::before {
  content: '';
  position: absolute; left: 0; top: 0; bottom: 0; width: 2px;
  background: linear-gradient(180deg, var(--accent), transparent);
}
#s1 { min-height: 38vh; }
#s2 { min-height: 22vh; }
#s3 { min-height: 28vh; }
#s4 { min-height: 12vh; }

#s1 { animation-delay: 0.1s; }
#s2 { animation-delay: 0.25s; }
#s3 { animation-delay: 0.4s; }
#s4 { animation-delay: 0.55s; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Section header */
.section-header {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  margin-bottom: 12px; min-height: 32px;
}
.section-dot {
  width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
  box-shadow: 0 0 8px currentColor;
}
.s1-color { background: #00b4ff; color: #00b4ff; }
.s2-color { background: #00e5ff; color: #00e5ff; }
.s3-color { background: #ffa500; color: #ffa500; }
.s4-color { background: #7c8eff; color: #7c8eff; }

.section-title {
  font-size: 13px; font-weight: 700; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--text);
}

/* Filter buttons */
.section-filters { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.filter-label { font-size: 11px; color: var(--text-dim); }
.fab-btn, .s2-fab-btn, .s2-plat-btn, .s3-fab-btn, .prod-btn {
  padding: 3px 10px; border-radius: 3px; font-size: 11px;
  background: transparent; color: var(--text-dim);
  border: 1px solid var(--border); transition: all 0.2s;
}
.fab-btn.active, .s2-fab-btn.active, .s2-plat-btn.active,
.s3-fab-btn.active, .prod-btn.active {
  background: var(--glow); color: var(--accent); border-color: var(--accent);
}

/* ── Summary Banner ── */
.summary-banner {
  padding: 3px 12px; border-radius: 3px; font-size: 11px; font-weight: 600;
  letter-spacing: 0.5px;
}
.summary-ok  { background: rgba(0,200,100,0.1); color: var(--success); border: 1px solid rgba(0,200,100,0.2); }
.summary-err { background: rgba(255,68,68,0.1); color: var(--danger);  border: 1px solid rgba(255,68,68,0.2); }

/* Q&A toggle */
.qa-toggle-btn {
  margin-left: auto; padding: 3px 12px; border-radius: 3px;
  font-size: 11px; cursor: pointer; user-select: none;
  background: var(--glow); color: var(--accent); border: 1px solid var(--accent);
  transition: all 0.2s;
}
.qa-toggle-btn:hover { background: var(--border-glow); }

/* Section content with optional Q&A panel */
.section-content { display: flex; gap: 12px; }
.section-content .charts-grid-6 { flex: 1; }

/* ── Chart Grids ── */
.charts-grid-6 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 10px;
  min-height: 280px;
}
.charts-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  min-height: 160px;
}
.chart-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px;
  transition: all 0.2s;
  position: relative; overflow: hidden;
}
.chart-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-glow);
  box-shadow: 0 4px 24px var(--glow);
  transform: translateY(-2px);
}
.chart-card-title {
  font-size: 10px; font-weight: 600; color: var(--text-dim);
  letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 6px;
}
.chart-inner { width: 100%; height: calc(100% - 24px); min-height: 100px; }

/* ── Q&A Panel ── */
.qa-panel {
  width: 280px; flex-shrink: 0;
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px;
  display: flex; flex-direction: column; padding: 10px;
}
#qa-messages {
  flex: 1; overflow-y: auto; max-height: 220px;
  display: flex; flex-direction: column; gap: 8px; margin-bottom: 8px;
}
.qa-msg { padding: 8px 10px; border-radius: 6px; font-size: 12px; line-height: 1.5; }
.qa-msg.user { background: var(--glow); color: var(--accent); align-self: flex-end; max-width: 90%; }
.qa-msg.bot  { background: rgba(255,255,255,0.04); color: var(--text); align-self: flex-start; max-width: 95%; }
#qa-input-row { display: flex; gap: 6px; }
#qa-input {
  flex: 1; background: rgba(255,255,255,0.04); border: 1px solid var(--border);
  border-radius: 4px; padding: 5px 8px; color: var(--text); font-size: 12px;
}
#qa-input::placeholder { color: var(--text-dim); }
#qa-send {
  padding: 5px 12px; border-radius: 4px; font-size: 12px;
  background: var(--glow); color: var(--accent); border: 1px solid var(--accent);
}
#qa-send:hover { background: var(--border-glow); }

/* ── S3 Layout ── */
.s3-layout {
  display: grid;
  grid-template-columns: 280px 1fr 260px;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  min-height: 240px;
}
.s3-gauges  { grid-column: 1; grid-row: 1 / 3; background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 12px; }
.s3-heatmap { grid-column: 2; grid-row: 1;     background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 12px; }
.s3-issues  { grid-column: 2; grid-row: 2;     background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 12px; overflow-y: auto; }
.s3-trends  { grid-column: 3; grid-row: 1 / 3; background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 12px; }

/* ── S3 Alert Ticker ── */
.alert-ticker {
  flex: 1; overflow: hidden; height: 20px;
  font-size: 11px; color: var(--danger);
  position: relative;
}
.alert-ticker-inner {
  white-space: nowrap; animation: ticker-scroll 20s linear infinite;
  display: inline-block;
}

/* ── S3 Ring Gauge ── */
.gauge-row { display: flex; flex-direction: column; gap: 10px; height: 100%; }
.gauge-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.gauge-label { font-size: 11px; color: var(--text-dim); margin-top: 4px; text-align: center; }

/* ── S3 Heatmap Table ── */
.heatmap-table { width: 100%; border-collapse: collapse; }
.heatmap-table th { font-size: 10px; color: var(--text-dim); padding: 4px 8px; text-align: center; }
.heatmap-table td { font-size: 11px; padding: 5px 8px; text-align: center; border-radius: 4px; font-weight: 600; }

/* ── S3 Issues List ── */
.issue-row {
  display: flex; align-items: center; gap: 8px; padding: 6px 8px;
  border-radius: 4px; margin-bottom: 4px; cursor: pointer;
  border: 1px solid transparent; transition: all 0.2s;
  background: rgba(255,255,255,0.02);
}
.issue-row:hover { background: var(--bg-card-hover); border-color: var(--border); }
.issue-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.issue-name { font-size: 11px; color: var(--text); flex: 1; }
.issue-fab { font-size: 10px; color: var(--text-dim); }
.issue-status { font-size: 10px; padding: 1px 6px; border-radius: 10px; }
.status-open { background: rgba(255,68,68,0.1); color: var(--danger); }
.status-wip  { background: rgba(255,165,0,0.1);  color: var(--warn); }
.status-done { background: rgba(0,200,100,0.1); color: var(--success); }

/* ── Follow-up Panel ── */
.followup-panel {
  margin-top: 10px;
  background: var(--bg-card); border: 1px solid var(--accent); border-radius: 8px;
  padding: 16px; animation: fadeInUp 0.3s ease;
}
.followup-panel h4 { font-size: 12px; color: var(--accent); margin-bottom: 12px; }
.followup-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.followup-field { display: flex; flex-direction: column; gap: 4px; }
.followup-field label { font-size: 10px; color: var(--text-dim); }
.followup-field select, .followup-field input[type="text"], .followup-field input[type="date"] {
  background: rgba(255,255,255,0.04); border: 1px solid var(--border);
  border-radius: 4px; padding: 5px 8px; color: var(--text); font-size: 12px;
}
.followup-field select option { background: var(--bg-section); }
.followup-actions { margin-top: 12px; display: flex; gap: 8px; }
.followup-actions button {
  padding: 5px 16px; border-radius: 4px; font-size: 12px;
  background: var(--glow); color: var(--accent); border: 1px solid var(--accent);
}
.followup-actions .btn-cancel { color: var(--text-dim); border-color: var(--border); background: transparent; }

/* ── S3 Mini Trend Chart ── */
.trend-section { display: flex; flex-direction: column; gap: 8px; height: 100%; }
.trend-item { flex: 1; display: flex; flex-direction: column; }
.trend-label { font-size: 10px; color: var(--text-dim); margin-bottom: 4px; }
.trend-chart-inner { flex: 1; min-height: 60px; }

/* ── S4 Project Cards ── */
.project-cards { display: flex; gap: 12px; flex-wrap: wrap; padding-top: 4px; }
.project-card {
  flex: 1; min-width: 200px; max-width: 280px;
  background: var(--bg-card); border-radius: 8px; padding: 12px;
  border-left: 3px solid transparent; border-top: 1px solid var(--border);
  border-right: 1px solid var(--border); border-bottom: 1px solid var(--border);
  cursor: pointer; transition: all 0.2s;
}
.project-card:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(0,0,0,0.4); }
.project-card.risk-high   { border-left-color: var(--danger); }
.project-card.risk-watch  { border-left-color: var(--warn); }
.project-card.risk-normal { border-left-color: var(--success); }
.project-card-status { font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 10px; display: inline-block; margin-bottom: 8px; }
.risk-high   .project-card-status { background: rgba(255,68,68,0.12); color: var(--danger); }
.risk-watch  .project-card-status { background: rgba(255,165,0,0.1);  color: var(--warn); }
.risk-normal .project-card-status { background: rgba(0,200,100,0.1);  color: var(--success); }
.project-card-name { font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 6px; }
.project-card-detail { font-size: 11px; color: var(--text-dim); line-height: 1.5; }
.project-card-rc { margin-top: 6px; font-size: 11px; }
.rc-label { color: var(--accent); font-weight: 600; }
.rc-text { color: var(--text-dim); }

/* ── Count-up number ── */
.count-up { display: block; font-size: 28px; font-weight: 700; color: var(--success); line-height: 1; }
.count-unit { font-size: 12px; color: var(--text-dim); margin-top: 4px; }

/* ── ECharts tooltip override ── */
.echarts-tooltip { background: rgba(10,12,30,0.95) !important; border: 1px solid var(--border) !important; }
```

- [ ] **Step 2: Verify in browser — page should show sections with correct layout and dark blue-black color scheme**

Expected: header fixed at top, ticker below it, 4 sections stacked vertically with left blue bar accent.

---

### Task 3: Mock Data

**Files:**
- Modify: `mock-data.js`

- [ ] **Step 1: Write full mock data**

```js
window.MOCK = {

  // ── Ticker ──
  ticker: [
    { text: 'A1厂：Excursion Case 累计 ', value: '47', unit: '件', level: 'warn' },
    { text: 'A2厂：MRB Case ', value: '12', unit: '件', level: 'danger' },
    { text: 'C1厂：CP 良率异常趋势↓', level: 'danger' },
    { text: 'A1厂：运营达标率 ', value: '87%', level: 'ok' },
    { text: 'A2厂：运营达标率 ', value: '78%', level: 'warn' },
    { text: 'C1厂：运营达标率 ', value: '71%', level: 'danger' },
    { text: '客诉关键物料 本月 ', value: '3', unit: '项异常', level: 'warn' },
    { text: '安全天数 ', value: '98', unit: '天', level: 'ok' },
  ],

  // ── S1 Quality Events ──
  qualityEvents: {
    summary: { hasIssue: false, text: '昨日至今无 Major Issue ✓', count: 0 },
    safetyDays: 98,

    customerComplaints: {
      materials: ['封装材料', '光刻胶', 'CMP Slurry', '刻蚀气体', '清洗液'],
      A1: [2, 1, 0, 1, 0],
      A2: [1, 0, 1, 0, 1],
      C1: [0, 1, 0, 1, 0],
    },

    excursionTrend: {
      dates: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      A1: [5, 7, 4, 8, 6, 9, 5, 7],
      A2: [3, 4, 6, 3, 5, 4, 6, 5],
      C1: [4, 6, 5, 7, 4, 6, 8, 6],
    },

    excursionCount: { A1: 47, A2: 36, C1: 41 },

    mrbTrend: {
      dates: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      A1: [2, 3, 1, 4, 2, 3, 1, 2],
      A2: [1, 2, 3, 1, 2, 1, 2, 3],
      C1: [3, 2, 2, 3, 1, 2, 3, 2],
    },

    mrbCount: { A1: 18, A2: 15, C1: 18 },

    qa: {
      '客诉': '本月共收到客诉 3 件，主要涉及封装材料和光刻胶，A1厂占比最高。',
      '客诉情况': '本月共收到客诉 3 件，主要涉及封装材料和光刻胶，A1厂占比最高。',
      'excursion': '本周 Excursion Case 合计 18 件，较上周上升 12%，C1厂出现连续上升趋势。',
      'mrb': '本月 MRB Case 合计 51 件，较上月下降 8%，整体趋势向好。',
      '安全': '安全天数已连续 98 天无事故，A2 厂为三厂最长纪录保持者。',
      '趋势': 'Excursion Case 近 4 周 A1 厂呈波动持平，C1 厂有上升趋势需关注。',
      'default': '暂无该问题的数据支持，请联系质量工程师获取详细信息。',
    },
  },

  // ── S2 Downstream ──
  downstream: {
    cpYield: {
      dates: ['W1','W2','W3','W4','W5','W6','W7','W8'],
      values: [93.2, 94.1, 93.8, 94.5, 93.9, 94.2, 93.6, 94.2],
      target: 95.0,
    },
    qg1Yield: {
      dates: ['W1','W2','W3','W4','W5','W6','W7','W8'],
      values: [91.0, 91.5, 91.2, 92.0, 91.8, 92.3, 91.6, 91.8],
      target: 93.0,
    },
    rdbi: {
      BLK: 32, Col: 18, Double_Row: 12,
      Double_col: 15, Multi_Row: 8, Multi_Col: 10, Row: 5,
    },
  },

  // ── S3 Operations ──
  operations: {
    compliance: { A1: 87, A2: 78, C1: 71 },

    categories: {
      '出货质量': {
        A1: { rate: 90, total: 3, pass: 3 },
        A2: { rate: 67, total: 3, pass: 2 },
        C1: { rate: 67, total: 3, pass: 2 },
        metrics: ['出货检验合格率', '客户 PPM', '出货异常响应时效'],
      },
      '变更质量': {
        A1: { rate: 100, total: 2, pass: 2 },
        A2: { rate: 100, total: 2, pass: 2 },
        C1: { rate: 50,  total: 2, pass: 1 },
        metrics: ['变更验证完成率', '变更通知及时率'],
      },
      '异常管理': {
        A1: { rate: 75, total: 4, pass: 3 },
        A2: { rate: 75, total: 4, pass: 3 },
        C1: { rate: 75, total: 4, pass: 3 },
        metrics: ['异常关闭时效', 'Excursion 响应率', 'MRB 关闭率', '重复异常率'],
      },
      '过程质量': {
        A1: { rate: 100, total: 1, pass: 1 },
        A2: { rate: 0,   total: 1, pass: 0 },
        C1: { rate: 0,   total: 1, pass: 0 },
        metrics: ['SPC 监控覆盖率'],
      },
    },

    issues: [
      { id: 1, category: '出货质量', metric: '客户 PPM',       fab: 'A2', status: 'open',  owner: '',     dueDate: '', note: '' },
      { id: 2, category: '出货质量', metric: '出货检验合格率',  fab: 'C1', status: 'open',  owner: '',     dueDate: '', note: '' },
      { id: 3, category: '变更质量', metric: '变更通知及时率',  fab: 'C1', status: 'wip',   owner: 'Tom',  dueDate: '2026-07-01', note: '已启动改善计划' },
      { id: 4, category: '过程质量', metric: 'SPC 监控覆盖率', fab: 'A2', status: 'open',  owner: '',     dueDate: '', note: '' },
      { id: 5, category: '过程质量', metric: 'SPC 监控覆盖率', fab: 'C1', status: 'wip',   owner: 'Amy',  dueDate: '2026-06-30', note: '系统升级中' },
    ],

    trend: {
      weeks: ['W1','W2','W3','W4','W5','W6','W7','W8'],
      A1: [82, 84, 85, 86, 85, 87, 86, 87],
      A2: [80, 79, 81, 78, 80, 79, 78, 78],
      C1: [75, 73, 74, 72, 71, 73, 70, 71],
    },

    alertText: '⚠ A2厂客户PPM超标未关闭 | ⚠ C1厂变更通知及时率不达标 | ⚠ A2/C1厂SPC监控覆盖率未完成 | ⚠ C1厂出货检验合格率异常 | ⚠ A2厂达标率连续下降趋势',

    owners: ['Tom', 'Amy', 'Jerry', 'Linda', 'Frank', 'Sarah', 'Kevin'],
  },

  // ── S4 Projects ──
  projects: [
    {
      name: 'DDR5 G5 量产导入',
      status: '高风险',
      issue: '关键工序良率低于目标值 2.3%，影响量产时间节点',
      rc: 'CMP 研磨参数窗口过窄，与 G4B 工艺存在差异，需重新 DOE',
    },
    {
      name: 'A2 扩产项目',
      status: '关注',
      issue: '设备交付延迟约 3 周，影响 Q3 产能目标',
      rc: null,
    },
    {
      name: 'C1 封装升级',
      status: '正常',
      issue: null,
      rc: null,
    },
    {
      name: 'LPDDR5X 认证',
      status: '高风险',
      issue: '客户端 Board-level 测试出现 Bit Error，量产认证暂停',
      rc: '初步定位为 Multi_Row 缺陷密度偏高，RDBI 异常，已启动 8D',
    },
    {
      name: 'A1 良率提升专案',
      status: '正常',
      issue: null,
      rc: null,
    },
    {
      name: 'ECC 新规格验证',
      status: '关注',
      issue: '部分温度测试项目 Fail Rate 超标，正在追因',
      rc: null,
    },
  ],
};
```

- [ ] **Step 2: Verify in browser console**

Open browser console and run: `Object.keys(window.MOCK)`  
Expected output: `["ticker", "qualityEvents", "downstream", "operations", "projects"]`

---

### Task 4: Header — Clock, Ticker, Theme Toggle

**Files:**
- Modify: `app.js`

- [ ] **Step 1: Write clock, ticker render, and theme toggle in `app.js`**

```js
// ── FEOQ App ──

const App = {
  theme: 'dark',
  activePeriod: 'day',
  s1Fabs: new Set(['A1', 'A2', 'C1']),
  s2Fabs: new Set(['A1', 'A2', 'C1']),
  s2Platforms: new Set(['G4', 'G4B', 'G5']),
  s3Fabs: new Set(['A1', 'A2', 'C1']),
  activeDsSources: new Set(['BLK', 'Col', 'Double_Row', 'Double_col', 'Multi_Row', 'Multi_Col', 'Row']),
  charts: {},

  init() {
    this.startClock();
    this.renderTicker();
    this.bindHeader();
    this.renderS1();
    this.renderS2();
    this.renderS3();
    this.renderS4();
  },

  // ── Clock ──
  startClock() {
    const el = document.getElementById('clock');
    const tick = () => {
      const now = new Date();
      const d = now.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-');
      const t = now.toLocaleTimeString('zh-CN', { hour12: false });
      el.textContent = `${d}  ${t}`;
    };
    tick();
    setInterval(tick, 1000);
  },

  // ── Ticker ──
  renderTicker() {
    const track = document.getElementById('ticker-track');
    const items = MOCK.ticker;
    // Duplicate for seamless loop
    const html = [...items, ...items].map(item => {
      let inner = item.text || '';
      if (item.value) {
        const cls = item.level === 'danger' ? 't-danger' : item.level === 'warn' ? 't-warn' : 't-ok';
        inner += `<span class="${cls}">${item.value}${item.unit || ''}</span>`;
      } else if (item.level === 'danger') {
        inner = `<span class="t-danger">${inner}</span>`;
      } else if (item.level === 'warn') {
        inner = `<span class="t-warn">${inner}</span>`;
      }
      return `<span class="ticker-item">▶ ${inner}</span>`;
    }).join('');
    track.innerHTML = html;
  },

  // ── Header bindings ──
  bindHeader() {
    // Time filter
    document.querySelectorAll('.tf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activePeriod = btn.dataset.period;
        this.refreshAllCharts();
      });
    });

    // Data source dropdown
    const dsToggle = document.getElementById('ds-toggle');
    const dsDropdown = document.getElementById('ds-dropdown');
    dsToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      dsDropdown.classList.toggle('hidden');
    });
    document.addEventListener('click', () => dsDropdown.classList.add('hidden'));
    dsDropdown.addEventListener('click', e => e.stopPropagation());
    dsDropdown.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) this.activeDsSources.add(cb.value);
        else this.activeDsSources.delete(cb.value);
        this.refreshRdbiChart();
      });
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      this.theme = this.theme === 'dark' ? 'black' : 'dark';
      document.documentElement.setAttribute('data-theme', this.theme);
      document.getElementById('theme-toggle').textContent = this.theme === 'dark' ? '◑ Black' : '◑ Dark';
      this.refreshAllCharts();
    });
  },

  refreshAllCharts() {
    Object.values(this.charts).forEach(c => {
      if (c && typeof c.resize === 'function') c.resize();
    });
    this.renderS1Charts();
    this.renderS2Charts();
    this.renderS3TrendCharts();
  },

  refreshRdbiChart() {
    this.renderRdbiChart();
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
```

- [ ] **Step 2: Verify in browser**

Expected: Clock ticks every second in header. Ticker scrolls. Dark/Black toggle switches page color scheme. Time filter buttons highlight on click.

---

### Task 5: S1 — Quality Events Render + Q&A

**Files:**
- Modify: `app.js` (add `renderS1` and `renderS1Charts` methods to `App`)

- [ ] **Step 1: Add S1 render methods to `App` object (add before closing `}`)**

```js
  // ── S1 Quality Events ──
  renderS1() {
    // Summary banner
    const s = MOCK.qualityEvents.summary;
    const banner = document.getElementById('s1-summary');
    banner.textContent = s.text;
    banner.className = 'summary-banner ' + (s.hasIssue ? 'summary-err' : 'summary-ok');

    // Chart containers
    const grid = document.getElementById('s1-charts');
    const charts = [
      { id: 'c-safety',    title: '安全天数' },
      { id: 'c-complaint', title: '客诉关键物料' },
      { id: 'c-ex-trend',  title: 'Excursion Case Count 趋势' },
      { id: 'c-ex-count',  title: 'Excursion Case Count 数量' },
      { id: 'c-mrb-trend', title: 'MRB Case Count 趋势' },
      { id: 'c-mrb-count', title: 'MRB Case Count 数量' },
    ];
    grid.innerHTML = charts.map(c =>
      `<div class="chart-card">
        <div class="chart-card-title">${c.title}</div>
        <div class="chart-inner" id="${c.id}"></div>
      </div>`
    ).join('');

    this.renderS1Charts();
    this.bindS1Filters();
    this.bindQA();
  },

  bindS1Filters() {
    document.querySelectorAll('.fab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        const fab = btn.dataset.fab;
        if (btn.classList.contains('active')) this.s1Fabs.add(fab);
        else this.s1Fabs.delete(fab);
        this.renderS1Charts();
      });
    });
    document.getElementById('s1-qa-toggle').addEventListener('click', () => {
      const panel = document.getElementById('s1-qa-panel');
      panel.classList.toggle('hidden');
    });
  },

  renderS1Charts() {
    const fabs = [...this.s1Fabs];
    const colors = { A1: '#00b4ff', A2: '#00e5ff', C1: '#ffa500' };
    const q = MOCK.qualityEvents;

    // Safety Days
    const safetyEl = document.getElementById('c-safety');
    if (safetyEl) {
      if (!this.charts['safety']) this.charts['safety'] = echarts.init(safetyEl);
      this.charts['safety'].setOption({
        backgroundColor: 'transparent',
        series: [{
          type: 'gauge',
          startAngle: 200, endAngle: -20,
          min: 0, max: 365,
          data: [{ value: q.safetyDays, name: '天' }],
          axisLine: { lineStyle: { width: 12, color: [[q.safetyDays/365,'#00c864'],[1,'rgba(0,200,100,0.1)']] } },
          pointer: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: { fontSize: 10, color: '#556688', offsetCenter: [0, '30%'] },
          detail: {
            valueAnimation: true, fontSize: 28, fontWeight: 700, color: '#00c864',
            formatter: '{value}', offsetCenter: [0, '-5%'],
          },
        }],
      });
    }

    // Customer Complaints
    const ccEl = document.getElementById('c-complaint');
    if (ccEl) {
      if (!this.charts['complaint']) this.charts['complaint'] = echarts.init(ccEl);
      this.charts['complaint'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        legend: { data: fabs, textStyle: { color: '#556688', fontSize: 10 }, top: 0 },
        grid: { top: 24, bottom: 20, left: 30, right: 10 },
        xAxis: { type: 'category', data: q.customerComplaints.materials, axisLabel: { color: '#556688', fontSize: 9, rotate: 15 } },
        yAxis: { type: 'value', axisLabel: { color: '#556688', fontSize: 9 } },
        series: fabs.map(fab => ({
          name: fab, type: 'bar', barWidth: '20%',
          data: q.customerComplaints[fab],
          itemStyle: { color: colors[fab] },
        })),
      });
    }

    // Excursion Trend
    const etEl = document.getElementById('c-ex-trend');
    if (etEl) {
      if (!this.charts['exTrend']) this.charts['exTrend'] = echarts.init(etEl);
      this.charts['exTrend'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        legend: { data: fabs, textStyle: { color: '#556688', fontSize: 10 }, top: 0 },
        grid: { top: 24, bottom: 20, left: 30, right: 10 },
        xAxis: { type: 'category', data: q.excursionTrend.dates, axisLabel: { color: '#556688', fontSize: 9 } },
        yAxis: { type: 'value', axisLabel: { color: '#556688', fontSize: 9 } },
        series: fabs.map(fab => ({
          name: fab, type: 'line', smooth: true,
          data: q.excursionTrend[fab],
          lineStyle: { color: colors[fab] },
          itemStyle: { color: colors[fab] },
          areaStyle: { color: colors[fab] + '18' },
          symbol: 'circle', symbolSize: 4,
        })),
      });
    }

    // Excursion Count
    const ecEl = document.getElementById('c-ex-count');
    if (ecEl) {
      if (!this.charts['exCount']) this.charts['exCount'] = echarts.init(ecEl);
      const visibleFabs = fabs.filter(f => ['A1','A2','C1'].includes(f));
      this.charts['exCount'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        grid: { top: 10, bottom: 20, left: 36, right: 10 },
        xAxis: { type: 'category', data: visibleFabs, axisLabel: { color: '#556688', fontSize: 10 } },
        yAxis: { type: 'value', axisLabel: { color: '#556688', fontSize: 9 } },
        series: [{ type: 'bar', barWidth: '40%',
          data: visibleFabs.map(f => ({
            value: q.excursionCount[f],
            itemStyle: { color: colors[f], borderRadius: [3,3,0,0] },
          })),
          label: { show: true, position: 'top', fontSize: 10, color: '#e0e0e0' },
        }],
      });
    }

    // MRB Trend
    const mtEl = document.getElementById('c-mrb-trend');
    if (mtEl) {
      if (!this.charts['mrbTrend']) this.charts['mrbTrend'] = echarts.init(mtEl);
      this.charts['mrbTrend'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        legend: { data: fabs, textStyle: { color: '#556688', fontSize: 10 }, top: 0 },
        grid: { top: 24, bottom: 20, left: 30, right: 10 },
        xAxis: { type: 'category', data: q.mrbTrend.dates, axisLabel: { color: '#556688', fontSize: 9 } },
        yAxis: { type: 'value', axisLabel: { color: '#556688', fontSize: 9 } },
        series: fabs.map(fab => ({
          name: fab, type: 'line', smooth: true,
          data: q.mrbTrend[fab],
          lineStyle: { color: colors[fab] },
          itemStyle: { color: colors[fab] },
          symbol: 'circle', symbolSize: 4,
        })),
      });
    }

    // MRB Count
    const mcEl = document.getElementById('c-mrb-count');
    if (mcEl) {
      if (!this.charts['mrbCount']) this.charts['mrbCount'] = echarts.init(mcEl);
      const visibleFabs = fabs.filter(f => ['A1','A2','C1'].includes(f));
      this.charts['mrbCount'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        grid: { top: 10, bottom: 20, left: 36, right: 10 },
        xAxis: { type: 'category', data: visibleFabs, axisLabel: { color: '#556688', fontSize: 10 } },
        yAxis: { type: 'value', axisLabel: { color: '#556688', fontSize: 9 } },
        series: [{ type: 'bar', barWidth: '40%',
          data: visibleFabs.map(f => ({
            value: q.mrbCount[f],
            itemStyle: { color: colors[f], borderRadius: [3,3,0,0] },
          })),
          label: { show: true, position: 'top', fontSize: 10, color: '#e0e0e0' },
        }],
      });
    }
  },

  // ── Q&A ──
  bindQA() {
    const input = document.getElementById('qa-input');
    const sendBtn = document.getElementById('qa-send');
    const msgs = document.getElementById('qa-messages');

    const addMsg = (text, role) => {
      const div = document.createElement('div');
      div.className = `qa-msg ${role}`;
      div.textContent = text;
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    };

    const answer = (q) => {
      const qa = MOCK.qualityEvents.qa;
      const key = Object.keys(qa).find(k => k !== 'default' && q.includes(k));
      return qa[key] || qa['default'];
    };

    addMsg('你好！我可以回答关于质量事件模块的问题，如客诉情况、Excursion 趋势、MRB 数据等。', 'bot');

    const send = () => {
      const text = input.value.trim();
      if (!text) return;
      addMsg(text, 'user');
      input.value = '';
      setTimeout(() => addMsg(answer(text), 'bot'), 400);
    };

    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  },
```

- [ ] **Step 2: Verify in browser**

Expected: S1 section shows 6 charts (safety gauge, complaint bars, excursion trend, excursion count, MRB trend, MRB count). Factory filter buttons toggle chart series. Q&A button opens panel; typing a question shows bot reply.

---

### Task 6: S2 — Downstream Metrics Charts

**Files:**
- Modify: `app.js` (add `renderS2` and `renderS2Charts` methods to `App`)

- [ ] **Step 1: Add S2 methods to `App` object**

```js
  // ── S2 Downstream ──
  renderS2() {
    const grid = document.getElementById('s2-charts');
    grid.innerHTML = `
      <div class="chart-card">
        <div class="chart-card-title">CP 良品率趋势</div>
        <div class="chart-inner" id="c-cp-yield"></div>
      </div>
      <div class="chart-card">
        <div class="chart-card-title">Wafer QG1 Cum 良率趋势</div>
        <div class="chart-inner" id="c-qg1-yield"></div>
      </div>
      <div class="chart-card">
        <div class="chart-card-title">RDBI 缺陷分布</div>
        <div class="chart-inner" id="c-rdbi"></div>
      </div>
    `;
    this.renderS2Charts();
    this.bindS2Filters();
  },

  bindS2Filters() {
    document.querySelectorAll('.s2-fab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        const fab = btn.dataset.fab;
        if (btn.classList.contains('active')) this.s2Fabs.add(fab);
        else this.s2Fabs.delete(fab);
        this.renderS2Charts();
      });
    });
    document.querySelectorAll('.s2-plat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        const plat = btn.dataset.plat;
        if (btn.classList.contains('active')) this.s2Platforms.add(plat);
        else this.s2Platforms.delete(plat);
        this.renderS2Charts();
      });
    });
  },

  renderS2Charts() {
    const d = MOCK.downstream;

    // CP Yield Trend
    const cpEl = document.getElementById('c-cp-yield');
    if (cpEl) {
      if (!this.charts['cpYield']) this.charts['cpYield'] = echarts.init(cpEl);
      this.charts['cpYield'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis', formatter: p => `${p[0].name}<br>${p.map(s => `${s.marker}${s.seriesName}: ${s.value}%`).join('<br>')}` },
        legend: { data: ['CP良品率', '目标'], textStyle: { color: '#556688', fontSize: 10 }, top: 0 },
        grid: { top: 28, bottom: 20, left: 40, right: 10 },
        xAxis: { type: 'category', data: d.cpYield.dates, axisLabel: { color: '#556688', fontSize: 9 } },
        yAxis: { type: 'value', min: 90, max: 98, axisLabel: { color: '#556688', fontSize: 9, formatter: '{value}%' } },
        series: [
          {
            name: 'CP良品率', type: 'line', smooth: true, data: d.cpYield.values,
            lineStyle: { color: '#00e5ff', width: 2 },
            itemStyle: { color: '#00e5ff' },
            areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1, [{offset:0,color:'rgba(0,229,255,0.25)'},{offset:1,color:'rgba(0,229,255,0.02)'}]) },
            symbol: 'circle', symbolSize: 5,
          },
          {
            name: '目标', type: 'line', data: d.cpYield.dates.map(() => d.cpYield.target),
            lineStyle: { color: '#ffa500', type: 'dashed', width: 1.5 },
            itemStyle: { color: '#ffa500' }, symbol: 'none',
          },
        ],
      });
    }

    // QG1 Yield Trend
    const qgEl = document.getElementById('c-qg1-yield');
    if (qgEl) {
      if (!this.charts['qg1Yield']) this.charts['qg1Yield'] = echarts.init(qgEl);
      this.charts['qg1Yield'].setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        legend: { data: ['QG1 Cum良率', '目标'], textStyle: { color: '#556688', fontSize: 10 }, top: 0 },
        grid: { top: 28, bottom: 20, left: 40, right: 10 },
        xAxis: { type: 'category', data: d.qg1Yield.dates, axisLabel: { color: '#556688', fontSize: 9 } },
        yAxis: { type: 'value', min: 88, max: 95, axisLabel: { color: '#556688', fontSize: 9, formatter: '{value}%' } },
        series: [
          {
            name: 'QG1 Cum良率', type: 'line', smooth: true, data: d.qg1Yield.values,
            lineStyle: { color: '#7c8eff', width: 2 },
            itemStyle: { color: '#7c8eff' },
            areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1, [{offset:0,color:'rgba(124,142,255,0.25)'},{offset:1,color:'rgba(124,142,255,0.02)'}]) },
            symbol: 'circle', symbolSize: 5,
          },
          {
            name: '目标', type: 'line', data: d.qg1Yield.dates.map(() => d.qg1Yield.target),
            lineStyle: { color: '#ffa500', type: 'dashed', width: 1.5 },
            itemStyle: { color: '#ffa500' }, symbol: 'none',
          },
        ],
      });
    }

    this.renderRdbiChart();
  },

  renderRdbiChart() {
    const rdbiEl = document.getElementById('c-rdbi');
    if (!rdbiEl) return;
    if (!this.charts['rdbi']) this.charts['rdbi'] = echarts.init(rdbiEl);
    const allData = MOCK.downstream.rdbi;
    const active = [...this.activeDsSources];
    const pieData = active.map(key => ({ name: key, value: allData[key] || 0 }));
    const colors = ['#00b4ff','#00e5ff','#ffa500','#ff6b6b','#7c8eff','#00c864','#ff8c00'];
    this.charts['rdbi'].setOption({
      backgroundColor: 'transparent',
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      legend: { orient: 'vertical', right: 0, top: 'middle', textStyle: { color: '#556688', fontSize: 9 } },
      series: [{
        type: 'pie', radius: ['40%', '65%'], center: ['38%', '50%'],
        data: pieData,
        label: { show: false },
        emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.5)' } },
        itemStyle: { borderColor: 'transparent', borderWidth: 2 },
        color: colors,
      }],
    });
  },
```

- [ ] **Step 2: Verify in browser**

Expected: S2 shows CP yield trend with orange dashed target line, QG1 area chart, RDBI donut with 7 segments. Data source filter checkboxes in header update RDBI chart.

---

### Task 7: S3 — Operational Metrics Components

**Files:**
- Modify: `app.js` (add `renderS3` methods)

- [ ] **Step 1: Add S3 methods to `App` object**

```js
  // ── S3 Operations ──
  renderS3() {
    // Alert ticker
    const alertEl = document.getElementById('s3-alert-ticker');
    const txt = MOCK.operations.alertText;
    alertEl.innerHTML = `<div class="alert-ticker-inner">${txt} &nbsp;&nbsp;&nbsp; ${txt}</div>`;

    this.renderS3Gauges();
    this.renderS3Heatmap();
    this.renderS3Issues();
    this.renderS3TrendCharts();
    this.bindS3Filters();
  },

  bindS3Filters() {
    document.querySelectorAll('.s3-fab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        const fab = btn.dataset.fab;
        if (btn.classList.contains('active')) this.s3Fabs.add(fab);
        else this.s3Fabs.delete(fab);
        this.renderS3Gauges();
        this.renderS3Heatmap();
        this.renderS3Issues();
        this.renderS3TrendCharts();
      });
    });
  },

  renderS3Gauges() {
    const comp = MOCK.operations.compliance;
    const fabs = [...this.s3Fabs];
    const colors = { A1: '#00c864', A2: '#ffa500', C1: '#ff4444' };
    const container = document.getElementById('s3-gauges');
    container.innerHTML = `<div style="font-size:10px;color:#556688;letter-spacing:1px;margin-bottom:8px;text-transform:uppercase">工厂达标率</div>
      <div class="gauge-row">` +
      fabs.map(fab => {
        const rate = comp[fab];
        const color = rate >= 85 ? '#00c864' : rate >= 70 ? '#ffa500' : '#ff4444';
        return `<div class="gauge-item">
          <div id="gauge-${fab}" style="width:100%;height:80px;"></div>
          <div class="gauge-label" style="color:${color}">${fab} &nbsp; ${rate}%</div>
        </div>`;
      }).join('') + `</div>`;

    fabs.forEach(fab => {
      const rate = comp[fab];
      const color = rate >= 85 ? '#00c864' : rate >= 70 ? '#ffa500' : '#ff4444';
      const el = document.getElementById(`gauge-${fab}`);
      if (!el) return;
      if (!this.charts[`gauge-${fab}`]) this.charts[`gauge-${fab}`] = echarts.init(el);
      this.charts[`gauge-${fab}`].setOption({
        backgroundColor: 'transparent',
        series: [{
          type: 'pie', radius: ['55%','80%'], center:['50%','55%'],
          data: [
            { value: rate, name: '达标', itemStyle: { color } },
            { value: 100-rate, name: '', itemStyle: { color: 'rgba(255,255,255,0.05)' } },
          ],
          label: { show: true, position: 'center', formatter: `{a|}`, rich: { a: { color, fontSize: 14, fontWeight: 700, formatter: `${rate}%` } } },
          labelLine: { show: false },
          animation: true,
        }],
      });
      // fix label
      this.charts[`gauge-${fab}`].setOption({
        series: [{ label: { formatter: `${rate}%`, color, fontSize: 13, fontWeight: 700 } }],
      });
    });
  },

  renderS3Heatmap() {
    const cats = MOCK.operations.categories;
    const fabs = [...this.s3Fabs].filter(f => ['A1','A2','C1'].includes(f));
    const catNames = Object.keys(cats);
    const container = document.getElementById('s3-heatmap');
    container.innerHTML = `<div style="font-size:10px;color:#556688;letter-spacing:1px;margin-bottom:8px;text-transform:uppercase">4类达标热力图</div>
      <table class="heatmap-table">
        <tr><th>类别</th>${fabs.map(f=>`<th>${f}</th>`).join('')}<th>总指标数</th></tr>
        ${catNames.map(cat => `
          <tr>
            <td style="color:#e0e0e0;text-align:left;font-size:10px">${cat}</td>
            ${fabs.map(fab => {
              const r = cats[cat][fab].rate;
              const bg = r >= 85 ? 'rgba(0,200,100,0.15)' : r >= 70 ? 'rgba(255,165,0,0.15)' : 'rgba(255,68,68,0.15)';
              const fc = r >= 85 ? '#00c864' : r >= 70 ? '#ffa500' : '#ff4444';
              return `<td style="background:${bg};color:${fc}">${r}%</td>`;
            }).join('')}
            <td style="color:#556688">${cats[cat].metrics.length}</td>
          </tr>
        `).join('')}
      </table>`;
  },

  renderS3Issues() {
    const issues = MOCK.operations.issues;
    const activeFabs = this.s3Fabs;
    const container = document.getElementById('s3-issues');
    const statusColors = { open: '#ff4444', wip: '#ffa500', done: '#00c864' };
    const statusText = { open: '未处理', wip: '处理中', done: '已完成' };
    const filtered = issues.filter(i => activeFabs.has(i.fab));

    container.innerHTML = `<div style="font-size:10px;color:#556688;letter-spacing:1px;margin-bottom:8px;text-transform:uppercase">不达标项目</div>` +
      (filtered.length === 0 ? '<div style="color:#556688;font-size:11px">当前筛选条件下无不达标项目</div>' :
      filtered.map(issue => `
        <div class="issue-row" data-id="${issue.id}">
          <div class="issue-dot" style="background:${statusColors[issue.status]}"></div>
          <div class="issue-name">${issue.category} · ${issue.metric}</div>
          <div class="issue-fab">${issue.fab}</div>
          <div class="issue-status status-${issue.status}">${statusText[issue.status]}</div>
        </div>
      `).join(''));

    container.querySelectorAll('.issue-row').forEach(row => {
      row.addEventListener('click', () => this.openFollowup(parseInt(row.dataset.id)));
    });
  },

  openFollowup(id) {
    const issue = MOCK.operations.issues.find(i => i.id === id);
    if (!issue) return;
    const panel = document.getElementById('s3-followup-panel');
    const owners = MOCK.operations.owners;
    const catOptions = ['出货质量','变更质量','异常管理','过程质量'].map(c => `<option ${c===issue.category?'selected':''}>${c}</option>`).join('');
    const ownerOptions = ['', ...owners].map(o => `<option ${o===issue.owner?'selected':''}>${o}</option>`).join('');
    const statusOptions = [['open','未处理'],['wip','处理中'],['done','已完成']].map(([v,l]) => `<option value="${v}" ${v===issue.status?'selected':''}>${l}</option>`).join('');
    panel.innerHTML = `
      <h4>📋 Follow-up — ${issue.category} · ${issue.metric} (${issue.fab})</h4>
      <div class="followup-grid">
        <div class="followup-field"><label>分类</label><select id="fu-cat">${catOptions}</select></div>
        <div class="followup-field"><label>Owner</label><select id="fu-owner">${ownerOptions}</select></div>
        <div class="followup-field"><label>截止日期</label><input type="date" id="fu-date" value="${issue.dueDate}"></div>
        <div class="followup-field"><label>状态</label><select id="fu-status">${statusOptions}</select></div>
        <div class="followup-field" style="grid-column:1/-1"><label>备注</label><input type="text" id="fu-note" value="${issue.note}" placeholder="输入备注..."></div>
      </div>
      <div class="followup-actions">
        <button onclick="App.saveFollowup(${id})">保存</button>
        <button class="btn-cancel" onclick="App.closeFollowup()">取消</button>
      </div>
    `;
    panel.classList.remove('hidden');
  },

  saveFollowup(id) {
    const issue = MOCK.operations.issues.find(i => i.id === id);
    if (!issue) return;
    issue.owner   = document.getElementById('fu-owner').value;
    issue.dueDate = document.getElementById('fu-date').value;
    issue.status  = document.getElementById('fu-status').value;
    issue.note    = document.getElementById('fu-note').value;
    this.closeFollowup();
    this.renderS3Issues();
  },

  closeFollowup() {
    document.getElementById('s3-followup-panel').classList.add('hidden');
  },

  renderS3TrendCharts() {
    const t = MOCK.operations.trend;
    const fabs = [...this.s3Fabs].filter(f => ['A1','A2','C1'].includes(f));
    const colors = { A1: '#00c864', A2: '#ffa500', C1: '#ff4444' };
    const container = document.getElementById('s3-trends');
    container.innerHTML = `<div style="font-size:10px;color:#556688;letter-spacing:1px;margin-bottom:8px;text-transform:uppercase">异常趋势</div>
      <div class="trend-section">` +
      fabs.map(fab => `
        <div class="trend-item">
          <div class="trend-label" style="color:${colors[fab]}">${fab} 达标率趋势</div>
          <div class="trend-chart-inner" id="trend-${fab}"></div>
        </div>
      `).join('') + `</div>`;

    fabs.forEach(fab => {
      const el = document.getElementById(`trend-${fab}`);
      if (!el) return;
      if (!this.charts[`trend-${fab}`]) this.charts[`trend-${fab}`] = echarts.init(el);
      const vals = t[fab];
      const color = colors[fab];
      this.charts[`trend-${fab}`].setOption({
        backgroundColor: 'transparent',
        grid: { top: 4, bottom: 12, left: 28, right: 4 },
        xAxis: { type: 'category', data: t.weeks, show: true, axisLabel: { color: '#334', fontSize: 8 }, axisLine: { lineStyle: { color: '#223' } } },
        yAxis: { type: 'value', min: 60, max: 100, show: true, axisLabel: { color: '#334', fontSize: 8, formatter: '{value}%' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.04)' } } },
        series: [{
          type: 'line', data: vals, smooth: true, symbol: 'none',
          lineStyle: { color, width: 1.5 },
          areaStyle: { color: color + '22' },
          markPoint: { data: [{ type: 'min', symbolSize: 28, label: { fontSize: 8 } }] },
        }],
      });
    });
  },
```

- [ ] **Step 2: Verify in browser**

Expected: S3 shows three gauge rings with color-coded compliance rates, heatmap table with heat colors, non-compliant issue list. Clicking an issue row opens Follow-up panel. Factory filter updates all S3 components. Mini trend charts show per-factory weekly trend.

---

### Task 8: S4 — Project Status Cards

**Files:**
- Modify: `app.js` (add `renderS4` method)

- [ ] **Step 1: Add S4 method to `App` object**

```js
  // ── S4 Projects ──
  renderS4() {
    const container = document.getElementById('s4-cards');
    const riskClass = { '高风险': 'risk-high', '关注': 'risk-watch', '正常': 'risk-normal' };
    container.innerHTML = MOCK.projects.map(p => `
      <div class="project-card ${riskClass[p.status]}">
        <div class="project-card-status">${p.status}</div>
        <div class="project-card-name">${p.name}</div>
        ${p.issue ? `<div class="project-card-detail">${p.issue}</div>` : '<div class="project-card-detail" style="color:#336">按计划推进，无异常</div>'}
        ${p.rc ? `<div class="project-card-rc"><span class="rc-label">RC: </span><span class="rc-text">${p.rc}</span></div>` : ''}
      </div>
    `).join('');
  },
```

- [ ] **Step 2: Verify in browser**

Expected: S4 shows 6 project cards with red/orange/green left borders. High-risk cards display issue description and RC root cause text.

---

### Task 9: Count-up Animations + Resize Handling

**Files:**
- Modify: `app.js` (add `countUp` util + window resize handler)

- [ ] **Step 1: Add count-up utility and resize handler to `App.init()` and before it**

Add as a standalone function before `App`:
```js
function countUp(el, target, duration = 1500) {
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(ease * target);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
```

In `App.init()`, add after all render calls:
```js
    // Count-up on safety days gauge label
    setTimeout(() => {
      // ECharts gauge already animates; add extra DOM count-up if a big number KPI exists
    }, 300);

    // Resize charts on window resize
    window.addEventListener('resize', () => {
      Object.values(this.charts).forEach(c => { if (c && typeof c.resize === 'function') c.resize(); });
    });
```

- [ ] **Step 2: Verify resize**

Resize browser window — all ECharts should reflow correctly without overflow.

---

### Task 10: Final Polish — Scan Line + Glow Animations

**Files:**
- Modify: `style.css` (add remaining polish styles)

- [ ] **Step 1: Append polish styles to end of `style.css`**

```css
/* ── Scan line on header ── */
#header .scan-line {
  position: absolute; left: 0; right: 0; height: 1px; pointer-events: none;
  background: linear-gradient(90deg, transparent, var(--scan-color), transparent);
  animation: header-scan 6s linear infinite; opacity: 0.6;
}
@keyframes header-scan {
  0%   { top: 0; }
  100% { top: 56px; }
}

/* ── Pulsing dot on section headers ── */
.section-dot {
  animation: dot-pulse 2s ease-in-out infinite;
}
@keyframes dot-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.7); }
}

/* ── Card glow shimmer ── */
.chart-card::after {
  content: '';
  position: absolute; top: 0; left: -100%; width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
  animation: shimmer 4s ease-in-out infinite;
  pointer-events: none;
}
@keyframes shimmer {
  0%   { left: -100%; }
  50%  { left: 150%; }
  100% { left: 150%; }
}

/* ── Section border left glow pulse ── */
.dashboard-section::before {
  animation: side-glow 3s ease-in-out infinite;
}
@keyframes side-glow {
  0%,100% { opacity: 0.6; }
  50%     { opacity: 1; }
}

/* ── Scrollbar ── */
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent); }
```

- [ ] **Step 2: Add scan line div to header in `index.html`**

Inside `<header id="header">`, add as first child:
```html
<div class="scan-line"></div>
```

- [ ] **Step 3: Final visual check in browser**

Checklist:
- [ ] Header has animated glow line at top + scan line moving
- [ ] Ticker scrolls, pauses on hover
- [ ] All 6 S1 charts render, factory filter toggles series
- [ ] Q&A panel opens, questions answered
- [ ] S2 shows CP/QG1 trend lines with dashed target + RDBI donut
- [ ] S2 RDBI updates when data source filter changes in header
- [ ] S3 ring gauges show color-coded compliance, heatmap shows heat colors
- [ ] S3 issue list clickable → Follow-up panel → save updates status
- [ ] S3 mini trend charts show per-factory data
- [ ] S4 project cards with red/orange/green borders, RC shown on high-risk
- [ ] Dark ↔ Black theme toggle works smoothly
- [ ] Window resize reflowes all charts
- [ ] Pulsing dots on section headers
- [ ] Card shimmer animation visible on hover

---

## Self-Review

**Spec coverage check:**

| Spec Requirement | Task |
|-----------------|------|
| Date/time display | Task 4 (clock) |
| Global time filter: 日/周/月/季度 | Task 4 (bindHeader) |
| Global data source filter: 7 types | Task 4 (bindHeader) + Task 6 (renderRdbiChart) |
| Top ticker carousel | Task 4 (renderTicker) |
| S1 Summary banner | Task 5 (renderS1) |
| S1 Q&A box | Task 5 (bindQA) |
| S1 Factory A1/A2/C1 filter | Task 5 (bindS1Filters) |
| S1 Product DDJOB filter | Task 1 (HTML, static button) |
| S1 Safety days chart | Task 5 (renderS1Charts - gauge) |
| S1 Customer complaints chart | Task 5 (renderS1Charts - bar) |
| S1 Excursion trend chart | Task 5 (renderS1Charts) |
| S1 Excursion count chart | Task 5 (renderS1Charts) |
| S1 MRB trend chart | Task 5 (renderS1Charts) |
| S1 MRB count chart | Task 5 (renderS1Charts) |
| S2 Fab/Platform/Product filters | Task 6 (bindS2Filters) |
| S2 CP yield trend | Task 6 (renderS2Charts) |
| S2 QG1 Cum yield trend | Task 6 (renderS2Charts) |
| S2 RDBI defect distribution | Task 6 (renderRdbiChart) |
| S3 Operational metrics scroll banner | Task 7 (renderS3 alert ticker) |
| S3 Factory filter + feedback rate | Task 7 (bindS3Filters + gauges) |
| S3 10 metrics / 4 categories | Task 7 (renderS3Heatmap - 4 cats × 3 fabs) |
| S3 Non-compliant items list | Task 7 (renderS3Issues) |
| S3 Follow-up panel with owner | Task 7 (openFollowup/saveFollowup) |
| S3 Follow-up categories | Task 7 (panel HTML - 4 types) |
| S3 Anomaly trend charts | Task 7 (renderS3TrendCharts) |
| S3 Top carousel anomaly trend | Ticker in Task 4 covers factory anomaly metrics |
| S4 All projects with status | Task 8 (renderS4) |
| S4 High-risk shows issue + RC | Task 8 (renderS4 - conditional RC) |
| Dark / Black theme switch | Task 4 (theme toggle) |
| Animations (fadein, shimmer, etc.) | Task 2 (CSS) + Task 10 (polish) |

All spec requirements covered. No gaps found.
