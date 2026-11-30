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
    '暗/亮双主题可视化',
    '高保真交互原型',
    '前端 React / CSS 走查',
  ],
  careerMetrics: [
    {
      value: '6+ YRS',
      label: '复杂数字产品与软硬件深耕',
      detail: '覆盖 AI Native、金融科技、车载 HMI 与设计系统',
    },
    {
      value: '18+',
      label: '0→1 商业产品与系统交付',
      detail: '从用户洞察、交互架构到前端代码级走查闭环',
    },
    {
      value: '+44%',
      label: '核心改版平均转化/留存提升',
      detail: '坚持以真实业务指标与用户行为验证设计决策',
    },
    {
      value: '4.9 ★',
      label: '代表移动端产品应用商店口碑',
      detail: '兼顾商业增长效率与克制耐看的工业级细节',
    },
  ],
  capabilities: [
    {
      title: '产品策略与 0→1 架构',
      items: [
        '复杂业务流降噪重构',
        'AI 多模态人机协同范式',
        '数据驱动增长实验与漏斗优化',
      ],
    },
    {
      title: '跨端设计系统与 DesignOps',
      items: [
        'Primitive→Semantic 三层 Token',
        'Figma Variables 到 CI/CD 流水线',
        'WCAG AA 无障碍与暗亮双主题工程',
      ],
    },
    {
      title: '高保真原型与工程还原',
      items: [
        'React / Tailwind 代码级走查',
        'CoreHaptics 物理阻尼微交互',
        '车载与穿戴人因工程台架盲测',
      ],
    },
  ],
  timeline: [
    {
      period: '2025.03 — 至今',
      duration: '1 年+',
      role: '产品设计负责人 · Head of Product Design',
      company: 'MindCanvas 智能创造力实验室',
      location: '上海',
      summary:
        '全面负责多模态 AI 空间协作画布的产品定义、交互架构与 6 人体验设计团队管理，直接向创始人汇报。',
      achievements: [
        '首创“划选即唤起 + 多 Agent 并行推演光标”范式，核心创作者周均深度活跃率提升 +46%，付费席位转化率提升 +38%。',
        '主导双主题语义化 Token 架构并接入前端 Monorepo，新特性 UI 研发还原一次通过率达 98.2%。',
        '深入 3 家头部企业客户现场打磨私有化部署工作流，推动企业版年度净留存率（NDR）达到 118%。',
      ],
      tags: ['AI Native 范式', '空间画布架构', '设计团队管理', 'Design Tokens'],
    },
    {
      period: '2023.02 — 2025.02',
      duration: '2 年',
      role: '资深产品设计师 · Senior Product Designer',
      company: 'Finova & Pulse Lab',
      location: '上海',
      summary:
        '双线主导高净值智投终端 Finova 全链路改版与独立空间声景产品 Pulse 从 0 到 1 的概念定义及上线增长。',
      achievements: [
        '重构 Finova 一屏净值环与底部半屏连贯调仓抽屉，关键交易步数缩减 65%，新用户首次定投转化率提升 +42%。',
        '独立设计 Pulse 二维盲操声场混音盘与 12 档磁吸触觉震感，首年自然增长 180 万下载，次月留存达 51%，获 App Store 专题推荐与 4.9 星高分。',
        '制定移动端全暗环境光学字阶与微动效帧率标准，客户端视觉客诉率下降 72%。',
      ],
      tags: ['移动端全案', '金融数据可视化', 'CoreHaptics 触觉', '增长与留存'],
    },
    {
      period: '2021.06 — 2023.01',
      duration: '1 年 8 个月',
      role: '高级交互设计师 / 设计系统主理',
      company: 'CloudDocs 协同办公矩阵',
      location: '北京',
      summary:
        '负责千万级 DAU 云端文档矩阵的多人实时批注流、企业级权限治理后台，并牵头跨 4 条业务线共建 Prism 设计系统。',
      achievements: [
        '收敛代码库内 430+ 硬编码色值与 11 类碎片化弹窗，交付 68 个原子组件，全业务线采用率达 94%，UI 走查返工耗时降低 56%。',
        '重塑划词行内评论与异步语音批注体验，团队文档高频协作互动率提升 +29%，权限配置工单投诉下降 48%。',
        '组织 14 场跨职能组件走查工作坊，建立设计师与前端工程师共享的活体交互文档站。',
      ],
      tags: ['B2B 协同矩阵', 'Prism 设计系统', '跨团队治理', '无障碍 WCAG'],
    },
    {
      period: '2019.07 — 2021.05',
      duration: '1 年 10 个月',
      role: '数字体验设计师 · Digital Experience Designer',
      company: 'Studio Mono 先锋交互工作室',
      location: '上海',
      summary:
        '为智能电动汽车、可穿戴健康硬件及早期科技创业团队提供 HMI 概念座舱预研、伴侣 App 与品牌数字官网体验。',
      achievements: [
        '基于人因工程测算方向盘 35cm 黄金盲操热区，交付超宽屏智能座舱高保真交互原型，单眼瞥视耗时控制在 0.7s 内。',
        '为 7 家科技硬件与 SaaS 初创团队打造首发产品体验与品牌数字展厅，助力其中 4 家顺利完成 Pre-A 及 A 轮融资。',
      ],
      tags: ['车载 HMI 座舱', '智能穿戴硬件', '0→1 原型验证', '品牌数字体验'],
    },
  ],
  recognition: {
    awards: [
      {
        year: '2025',
        title: 'iF Design Award · 数字产品用户体验决选',
        work: 'Pulse 空间声景 App',
      },
      {
        year: '2024',
        title: 'Red Dot Award: Design Concept · 交互设计入围',
        work: 'Monolith 超宽屏智能座舱 HMI',
      },
      {
        year: '2024',
        title: 'Figma Community 年度高人气开源系统作者',
        work: 'Prism 3.0 Semantic Tokens (8.6k+ 复制)',
      },
      {
        year: '2023',
        title: '图形用户界面交互发明专利授权',
        work: '无界画布多层级语义缩放交互方法',
      },
    ],
    education: {
      period: '2015 — 2019',
      school: '同济大学 · 设计创意学院',
      degree: '工业设计与交互设计方向 · 工学学士（优秀毕业生）',
    },
  },
  outcomeShowcase: [
    {
      projectId: 'neural-canvas',
      metric: '+46%',
      unit: '周均深度创作活跃',
      title: '灵犀 AI 画布商业化突围',
      desc: '用行内智能流替代割裂侧边栏，付费席位转化同步提升 +38%，研发走查通过率 98.2%。',
    },
    {
      projectId: 'pulse-audio',
      metric: '1.8M',
      unit: '首年自然增长下载',
      title: 'Pulse 声景高口碑破圈',
      desc: '零买量冷启动实现 51% 行业罕见次月留存，长期稳居 App Store 4.9 星评分。',
    },
    {
      projectId: 'prism-tokens',
      metric: '15min',
      unit: '四端全量主题换肤',
      title: 'Prism 3.0 跨端工程提效',
      desc: '消除 430+ 硬编码色值，全业务线组件覆盖率 94%，前端 UI 返工耗时直降 56%。',
    },
    {
      projectId: 'finova-wealth',
      metric: '+42%',
      unit: '新用户首次定投转化',
      title: 'Finova 智投核心漏斗重构',
      desc: '将 6 步分散下单收敛为 3 步净值环连贯抽屉，大幅降低高净值资产配置门槛。',
    },
  ],
  testimonials: [
    {
      id: 't1',
      projectId: 'neural-canvas',
      quote:
        '“知远是我合作过极少数能同时站在商业留存、底层数据结构与克制美学三个维度思考的设计负责人。他提出的‘划选即唤起、无感多光标推演’帮我们果断砍掉了臃肿侧边栏，上线两个月付费转化率就涨了近四成。”',
      author: '陈默',
      role: 'Founder & CEO',
      company: 'MindCanvas AI',
      badge: '付费转化 +38%',
      relation: '核心产品直属合作',
    },
    {
      id: 't2',
      projectId: 'prism-tokens',
      quote:
        '“以前每次大版本换肤，四个端的前端都要通宵核对几百个色号。知远主导的语义化 Token 流水线真正做到了设计与代码同源，现在全端新主题上线只要 15 分钟，研发团队对他的工程理解力一致佩服。”',
      author: '周书航',
      role: 'VP of Engineering',
      company: 'CloudDocs 协同办公',
      badge: 'UI 返工 -56%',
      relation: '跨端研发合作伙伴',
    },
    {
      id: 't3',
      projectId: 'aura-circadian',
      quote:
        '“大多数设计师面对睡眠和 HRV 数据只会堆砌冰冷的医学折线，但知远用极其温和的‘昼夜能量弧线’化解了用户的健康焦虑。这套伴侣应用帮我们在海外众筹拿下了 4.8 星口碑和远超行业均值的长期留存。”',
      author: 'Elena Vance',
      role: 'Co-founder',
      company: 'Aura Health Lab · SF',
      badge: '90 天留存 +37%',
      relation: '海外硬件首发设计顾问',
    },
    {
      id: 't4',
      projectId: 'monolith-hmi',
      quote:
        '“在车载大屏盲目堆砌炫技动效的风气下，知远坚持先用人因工程测算方向盘 35cm 盲操热区与夜间暗视力保护字阶。他交付的高保真原型在实车台架盲测中表现惊艳，直接成为我们量产 OS 2.0 的交互蓝本。”',
      author: '陆景川',
      role: '智能座舱体验总监',
      company: '新势力汽车研发院',
      badge: '盲操误触 -41%',
      relation: 'HMI 概念预研委托方',
    },
  ],
  socialLinks: [
    {
      id: 'dribbble',
      name: 'Dribbble',
      handle: '@linzhiyuan',
      url: 'https://dribbble.com',
      stats: '14.2k Followers',
      desc: '日常界面视觉探索、微交互动效与概念实验手稿',
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      handle: '@linzhiyuan_ux',
      url: 'https://www.pinterest.com',
      stats: '38 Moodboards',
      desc: '策展级瑞士网格排版、工业硬件旋钮与建筑光影灵感库',
    },
    {
      id: 'behance',
      name: 'Behance',
      handle: 'Lin Zhiyuan',
      url: 'https://www.behance.net',
      stats: '3× Featured',
      desc: '完整商业设计全案推导、设计规范手册与高清长图展陈',
    },
    {
      id: 'figma',
      name: 'Figma Community',
      handle: '@linzhiyuan',
      url: 'https://www.figma.com/community',
      stats: '8.6k Copies',
      desc: '开源 Prism 双主题语义变量体系与多模态 AI 协作组件库',
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: '@codesign2020',
      url: 'https://github.com/codesign2020',
      stats: 'Open Source',
      desc: '设计工程化实验、Token 编译脚本与个人作品集源码仓库',
    },
  ],
  contact: {
    email: 'hello@linzhiyuan.design',
    wechat: 'LinZhiyuan_UX',
    location: '中国 · 上海（支持全球远程协作）',
    availability: '开放资深产品设计 / 设计顾问合作机会',
  },
};
