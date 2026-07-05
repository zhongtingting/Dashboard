window.MOCK = {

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
