export const categories = [
  { id: 'all', labelCn: '全部作品', labelEn: 'ALL WORKS' },
  { id: 'ai-saas', labelCn: 'AI 与效率', labelEn: 'AI & SAAS' },
  { id: 'mobile', labelCn: '移动体验', labelEn: 'MOBILE APP' },
  { id: 'system', labelCn: '设计系统', labelEn: 'DESIGN OPS' },
  { id: 'concept', labelCn: '先锋硬件交互', labelEn: 'HMI & LAB' },
];

export const projects = [
  {
    id: 'neural-canvas',
    num: '01',
    category: 'ai-saas',
    categoryLabel: 'AI & SAAS',
    titleEn: 'NEURAL CANVAS',
    titleCn: '灵犀空间 AI 协作画布',
    subtitle: '将线性文档与多模态 AI 推演融合在同一块无界画布',
    year: '2026',
    role: '主导产品设计师 · LEAD DESIGNER',
    platform: 'Web / Desktop (macOS & Windows)',
    coverImg: '/projects/proj-01.jpg',
    deliverables: ['0→1 交互架构', '空间缩放引擎', '多 Agent 协作规范'],
    metrics: [
      { value: '+46%', label: '周均深度创作活跃率' },
      { value: '1.4s', label: '行内指令平均响应' },
      { value: '98.2%', label: '研发还原走查通过率' },
    ],
    challenge:
      '重度知识工作者在方案撰写与 AI 对话窗口之间频繁复制粘贴，平均每完成一份方案需切换窗口 19 次，导致思路严重割裂、侧边栏挤压正文视野。',
    solution:
      '取消常驻式侧边聊天窗，首创“划选即唤起、空格即建链”的行内智能流；底层采用统一 AST 树，支持一秒在“空间思维白板”与“结构化文档”之间无损折叠切换。',
    highlights: [
      {
        title: '01 · 空间语义缩放 (Semantic Zoom)',
        desc: '远景自动抽象为章节逻辑拓扑图，拉近即平滑展开富文本与实时批注，兼顾全局与细节。',
      },
      {
        title: '02 · 无感多 Agent 光标协同',
        desc: '将 AI 助手具象为画布上的轻量化协作光标，可同时并行推演 3 组不同方向的方案分支。',
      },
      {
        title: '03 · 纯键盘流肌肉记忆体系',
        desc: '梳理 36 组高频快捷键与指令面板，核心创作者全程无需鼠标即可完成排版与调优。',
      },
    ],
  },
  {
    id: 'finova-wealth',
    num: '02',
    category: 'mobile',
    categoryLabel: 'MOBILE APP',
    titleEn: 'FINOVA WEALTH',
    titleCn: 'Finova 暗黑智投终端',
    subtitle: '面向高净值与年轻投资者的极简多资产净值环与极速调仓体验',
    year: '2025',
    role: '资深产品设计师 · SENIOR PRODUCT DESIGNER',
    platform: 'iOS / Android Native',
    coverImg: '/projects/proj-02.jpg',
    deliverables: ['全链路改版', '暗色可视化规范', '触觉交互原型'],
    metrics: [
      { value: '+42%', label: '首次定投转化率' },
      { value: '-65%', label: '关键调仓操作步数' },
      { value: '4.9 ★', label: 'App Store 新版评分' },
    ],
    challenge:
      '旧版首屏堆砌 14 个理财推销入口与晦涩的专业术语图表，新用户首周流失率高达 61%，且看盘与下单确认被拆散在 6 个独立页面中。',
    solution:
      '重构为“一屏净值环总览 + 底部半屏连贯交易抽屉”：在净值环形图上直接拖拽配比即可实时试算收益敞口与费率减免，3 步完成申购闭环。',
    highlights: [
      {
        title: '01 · 实时波动净值光环',
        desc: '以克制的单色明度与细微刻度线呈现多币种持仓分布，避免高饱和红绿带来的视觉焦虑。',
      },
      {
        title: '02 · 公共场合隐私模糊手势',
        desc: '顶部状态栏轻点或翻转手机即刻进入资产脱敏模式，仅保留百分比趋势曲线。',
      },
      {
        title: '03 · 自然语言收益归因胶囊',
        desc: '每日盘后自动提炼“今日收益主要受哪类资产驱动”的一句话解读，降低理解门槛。',
      },
    ],
  },
  {
    id: 'pulse-audio',
    num: '03',
    category: 'mobile',
    categoryLabel: 'MOBILE APP',
    titleEn: 'PULSE AUDIO',
    titleCn: 'Pulse 工业风空间声景 App',
    subtitle: '以实体旋钮阻尼感与极简几何波纹重塑专注与助眠声场控制',
    year: '2025',
    role: '独立全案设计师 · PRINCIPAL DESIGNER',
    platform: 'iOS / Dynamic Island / Apple Watch',
    coverImg: '/projects/proj-03.jpg',
    deliverables: ['产品定义', '触觉声场旋钮', '灵动岛联动组件'],
    metrics: [
      { value: '51%', label: '行业罕见次月留存' },
      { value: '1.8M', label: '首年自然增长下载' },
      { value: '84%', label: '首日声景完整完播率' },
    ],
    challenge:
      '市面上多数助眠工具充斥着繁杂的音频分类列表、弹窗促销与刺眼白底，用户在深夜想要快速入睡时反而需要频繁点击屏幕寻找音效。',
    solution:
      '去除一切嵌套列表，首屏即是一个全暗哑光声场坐标盘；单拇指盲操滑动即可无级混合雨声、白噪音与呼吸节拍，并匹配物理级齿轮震动反馈。',
    highlights: [
      {
        title: '01 · 盲操二维声场混音盘',
        desc: 'X 轴调节环境氛围温度，Y 轴调节自然白噪比重，闭眼也能精准微调出理想声景。',
      },
      {
        title: '02 · CoreHaptics 刻度震感',
        desc: '联合客户端工程师调校 12 档磁吸阻尼震动曲线，让数字界面拥有实体 Hi-Fi 旋钮手感。',
      },
      {
        title: '03 · 零打扰暗光对比度体系',
        desc: '夜间自动切换至纯黑与低亮度暖灰字阶，彻底消除睡前屏幕眩光刺激。',
      },
    ],
  },
  {
    id: 'prism-tokens',
    num: '04',
    category: 'system',
    categoryLabel: 'DESIGN OPS',
    titleEn: 'PRISM TOKENS',
    titleCn: 'Prism 3.0 建筑级跨端设计系统',
    subtitle: '连接 Figma 变量与四端代码仓库的语义化 Token 工程体系',
    year: '2024',
    role: '设计系统负责人 · DESIGN SYSTEMS LEAD',
    platform: 'Web / Desktop / iOS / Android',
    coverImg: '/projects/proj-04.jpg',
    deliverables: ['三层语义 Token', '68 个原子组件', '活体交互文档站'],
    metrics: [
      { value: '94%', label: '全业务线组件覆盖率' },
      { value: '-56%', label: 'UI 还原走查返工耗时' },
      { value: '15min', label: '全端新主题换肤上线' },
    ],
    challenge:
      '伴随 4 条业务线并行扩张，代码库内积累了 430 多个硬编码色值与 11 种互不兼容的弹窗变体，每次品牌升级与暗色适配成本极高。',
    solution:
      '建立 Primitive → Semantic → Component 三层解耦变量体系，打通 Figma Variables 到 GitHub CI/CD 的自动 PR 流水线，实现设计与代码同源演进。',
    highlights: [
      {
        title: '01 · 零人工同步的 Token 流水线',
        desc: '设计师发布变量变更后自动编译输出 CSS Variables 与 SwiftUI ColorSet，彻底消灭色差。',
      },
      {
        title: '02 · 极端状态与无障碍内置',
        desc: '全量组件预设键盘焦点环、多语言文本膨胀溢出处理与 WCAG AA 对比度自动拦截。',
      },
      {
        title: '03 · 组件采用率自动巡检看板',
        desc: '每周扫描前端仓库清理废弃局部样式，用真实复用率度量设计系统健康度。',
      },
    ],
  },
  {
    id: 'monolith-hmi',
    num: '05',
    category: 'concept',
    categoryLabel: 'HMI & LAB',
    titleEn: 'MONOLITH HMI',
    titleCn: 'Monolith 智能座舱超宽屏交互',
    subtitle: '兼顾驾驶零分心安全边界与沉浸式副驾娱乐流的新一代车载 OS',
    year: '2024',
    role: '车载体验架构师 · HMI ARCHITECT',
    platform: 'Automotive Ultra-Wide Cockpit',
    coverImg: '/projects/proj-05.jpg',
    deliverables: ['驾驶安全热区模型', '3D 实时路况融合', '多模态语音反馈'],
    metrics: [
      { value: '0.7s', label: '高频车控单眼瞥视耗时' },
      { value: '-41%', label: '盲操空调调节误触率' },
      { value: '红点奖', label: '概念交互设计入围' },
    ],
    challenge:
      '大屏车载系统普遍存在按钮过小、二级菜单过深的问题，高速行驶中驾驶员频繁伸手点击屏幕造成极大的安全隐患。',
    solution:
      '依据人因工程重新划定“方向盘 35cm 黄金单指盲区”，高频车控采用大面积边栏常驻滑块，导航与智驾环境感知融为一体，无需切换页面。',
    highlights: [
      {
        title: '01 · 一眼即明的高对比暗夜模式',
        desc: '在纯黑座舱内以极低光污染渲染高对比路径线与关键车速，保护夜间暗视力。',
      },
      {
        title: '02 · 双指手势盲调空调与音量',
        desc: '屏幕任意位置双指上下/左右滑动即可盲调温度与声场，视线全程不离前方道路。',
      },
      {
        title: '03 · 语音意图空间浮层',
        desc: '唤醒语音时仅在边缘呈现克制的光线脉冲，不遮挡核心导航与盲区预警画面。',
      },
    ],
  },
  {
    id: 'aura-circadian',
    num: '06',
    category: 'concept',
    categoryLabel: 'HMI & LAB',
    titleEn: 'AURA RING',
    titleCn: 'Aura 智能指环与昼夜节律',
    subtitle: '将无感佩戴采集的 HRV 与睡眠阶段转化为温和可读的每日能量曲线',
    year: '2024',
    role: '软硬件协同主设计师 · PRODUCT LEAD',
    platform: 'Smart Wearable + iOS Companion',
    coverImg: '/projects/proj-06.jpg',
    deliverables: ['硬件配对体验', '昼夜节律算法可视化', '健康周报系统'],
    metrics: [
      { value: '92%', label: '开箱蓝牙配对首次成功率' },
      { value: '+37%', label: '连续 90 天佩戴留存' },
      { value: '4.8 ★', label: '海外众筹用户满意度' },
    ],
    challenge:
      '传统穿戴 App 喜欢向普通人展示几十条晦涩的医学折线与心率变异率原始数值，用户看两周就因“看不懂有什么用”而放弃佩戴。',
    solution:
      '将复杂的生理信号收敛为“今日准备度 / 深度恢复窗 / 最佳专注时段”三条自然昼夜弧线，用具体可执行的生活建议取代冰冷数字。',
    highlights: [
      {
        title: '01 · 24 小时昼夜能量弧线',
        desc: '直观标出一天中的高效工作峰值与咖啡因建议截止时间点，一目了然。',
      },
      {
        title: '02 · 极简硬件开箱配对流',
        desc: '靠近手机即自动弹出质感卡片完成绑定与指围校准，全程仅需 20 秒。',
      },
      {
        title: '03 · 无焦虑异常提醒机制',
        desc: '检测到体温或静息心率波动时，温柔提示“今晚早点休息”，避免制造健康恐慌。',
      },
    ],
  },
];

export const designerBio = {
  nameCn: '林知远',
  nameEn: 'LIN ZHIYUAN',
  title: '资深产品设计师 · 体验架构师',
  intro:
    '6 年以上复杂数字产品与软硬件协同设计经验。专注于将高信息密度的业务系统打磨得克制、锋利且充满秩序感，相信好的设计不仅关乎视觉表面，更关乎系统如何高效运转。',
  skills: [
    '0→1 产品交互架构',
    'AI 原生工作流范式',
    '跨端 Design System',
    '暗色高密度可视化',
    '高保真交互原型',
    '前端 React / CSS 走查',
  ],
  timeline: [
    {
      period: '2025 — 至今',
      role: '产品设计负责人',
      company: 'MindCanvas 智能创造力实验室 · 上海',
      note: '主导 AI 多模态空间画布与跨端设计系统，核心产品付费转化率提升 +46%。',
    },
    {
      period: '2023 — 2025',
      role: '资深产品设计师',
      company: 'Finova & Pulse Lab · 上海',
      note: '负责移动端智投暗黑终端与空间声景 App 全案体验，应用商店长期保持 4.9 星评分。',
    },
    {
      period: '2021 — 2023',
      role: '高级交互设计师',
      company: 'CloudDocs 协同办公矩阵 · 北京',
      note: '负责多人实时评论流、权限治理与企业级设计系统搭建，组件覆盖率达 94%。',
    },
    {
      period: '2019 — 2021',
      role: '数字体验设计师',
      company: 'Studio Mono 独立设计工作室',
      note: '为多家科技初创与硬件品牌提供 HMI 概念交互、品牌数字官网与原型验证。',
    },
  ],
  contact: {
    email: 'hello@linzhiyuan.design',
    wechat: 'LinZhiyuan_UX',
    location: '中国 · 上海（支持全球远程协作）',
    availability: '开放资深产品设计 / 设计顾问合作机会',
  },
};
