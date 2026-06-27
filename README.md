# exec-dashboard — Generative Executive Dashboard Skill

> **「给我一套指标」→「产出离线 Dashboard」的完整生成式技能**

A single skill that takes a user-provided metric/KPI system and autonomously:
- Decomposes metrics into logical sections
- Selects the optimal visualization for each metric type
- Implements a polished single-file HTML dashboard
- Packages it for offline sharing (zero external dependencies)

## Install

```bash
npx skills add https://github.com/zhongtingting/Dashboard --skill exec-dashboard
```

## What's inside

| Phase | Capability |
|---|---|
| **0 · Metric Intake** | Structured protocol to extract domain, audience, KPIs, thresholds |
| **1 · Classification** | 11-class metric taxonomy (RATE, COUNT, TREND, STREAK, STATUS…) |
| **2 · Visualization Matrix** | Chart selection engine: metric class × comparison axis → chart type |
| **3 · Design System** | 3-theme token system (Tactical Telemetry dark / Swiss light / OLED black) |
| **4 · Layout & IA** | Section anatomy, grid patterns, header, marquee, section nav |
| **5 · Chart.js Patterns** | 10 chart recipes: combo, split-fill, water tank, sparkline, rank bar… |
| **6 · Animation System** | Tech grid, mouse spotlight, scroll reveals, anomaly glows, glass morphism |
| **7 · Standalone Packaging** | Python script — inlines Chart.js + fonts → ~740KB offline HTML |
| **8 · Gentelella Patterns** | KPI cards, activity timeline, responsive tables (Gentelella v4 derived) |
| **9 · Feedback Loop** | VP feedback → code fix mapping (12 common complaints) |

## Skills synthesized

This skill combines best practices from:

- [Anthropic frontend-design](https://github.com/anthropics/claude-code) — subject-grounded design, two-pass process
- [Industrial Brutalist UI](https://www.skills.sh/leonxlnx/taste-skill/industrial-brutalist-ui) — Tactical Telemetry archetype, typographic contrast
- [Minimalist UI](https://www.skills.sh/leonxlnx/taste-skill/minimalist-ui) — bento grid, strict palette discipline
- [Premium Frontend UI](https://www.skills.sh/github/awesome-copilot/premium-frontend-ui) — Cyber/Technical aesthetic
- [Frontend UI UX](https://www.skills.sh/code-yeongyu/oh-my-opencode/frontend-ui-ux) — designer-developer mindset, pixel-perfect verification
- [shadcn/ui](https://github.com/shadcn-ui/ui) — compose from primitives principle
- [Gentelella v4](https://github.com/ColorlibHQ/gentelella) — admin UI patterns, stat cards, spacing system

## Design Philosophy

**Tactical Telemetry (default dark mode)**
- Electric-blue `#38BDF8` as primary accent
- Deep navy backgrounds `#090d13` / `#0e1520`
- 4-level text hierarchy for information density
- Breathing tech grid + mouse spotlight atmosphere

**iOS Glass Morphism (light mode)**
- Color blob background for glass to blur through
- `backdrop-filter: saturate(180%) blur(22px)` on all surfaces
- System font fallbacks for Chinese (PingFang SC / Microsoft YaHei)

## Tech Stack

- Pure HTML / CSS / JS — no framework, no build step
- Chart.js 4.4.0 (CDN → inlined at packaging)
- DM Sans + DM Mono (Google Fonts → base64 at packaging)
- Python 3 packaging script (stdlib only, no pip install needed)

## Example output

A VP-facing semiconductor quality dashboard with:
- 4 sections (质量事件 / 下游指标 / 运营指标 / 项目状态)
- Water tank index visualization per factory
- Combo charts (stacked bar + line trend)
- Split-fill yield charts with anomaly point highlighting
- Safety streak cards with last-event dates per factory
- iOS glass morphism light mode + Tactical Telemetry dark mode
- 3-way theme toggle (dark / black / light)
- Offline-ready: ~740KB single HTML file

## License

MIT
