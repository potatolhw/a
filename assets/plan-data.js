/* 本科升学规划 —— 计划数据
 * 所有计划内容来自用户提供的信息；周次日期由 app.js 依校历近似排布。
 */
(function (global) {
  "use strict";

  global.BAOYAN_PLAN = {
    version: 3,
    planStartWeek: "2026-12-W3",
    planEndWeek: "2029-10-W4",
    summerCampWeek: "2029-06-W4",
    targetLine: "2029 年夏令营 / 预推免 · 2030 年入学",
    directionLine: "AI 系统 / LLM Infra / AI-native 软件工程",

    profileSeed: {
      gpa: "",
      rank: "3 / 180",
      cet4: "",
      cet6: "",
      languageOther: "",
      experience: "",
      directions: "AI 系统 / LLM Infra / AI-native 软件工程 / 人工智能 / 软件工程"
    },

    stages: [
      {
        id: "stage-1",
        no: "01",
        grade: "大一",
        theme: "打基础",
        range: "2026.12 — 2027.08",
        months: ["2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06", "2027-07", "2027-08"],
        slogan: "先把地基打深，再谈方向。",
        goals: [
          "专业排名前 3（冲清北）；校内资格线前 40%",
          "CET-6 首考 500+（北大计算机学院 2026 夏令营六级门槛 450+）",
          "Python / C++、PyTorch、Linux、Git",
          "跑通一个小 LLM 项目",
          "一篇技术博客"
        ]
      },
      {
        id: "stage-2",
        no: "02",
        grade: "大二",
        theme: "系统功底 + 项目 1/2",
        range: "2027.09 — 2028.08",
        months: ["2027-09", "2027-10", "2027-11", "2027-12", "2028-01", "2028-02", "2028-03", "2028-04", "2028-05", "2028-06", "2028-07", "2028-08"],
        slogan: "从会用，走向能造；把系统功底变成作品。",
        goals: [
          "保持专业前 3（冲清北）",
          "CET-6 550+",
          "项目 1（推理引擎）与项目 2（分布式 / 算子）可展示",
          "1 段科研或实习",
          "1 个开源 PR",
          "开始读目标导师论文"
        ]
      },
      {
        id: "stage-3",
        no: "03",
        grade: "大三",
        theme: "科研 + 夏令营",
        range: "2028.09 — 2029.10",
        months: ["2028-09", "2028-10", "2028-11", "2028-12", "2029-01", "2029-02", "2029-03", "2029-04", "2029-05", "2029-06", "2029-07", "2029-08", "2029-09", "2029-10"],
        slogan: "把积累翻译成 offer，把方向落到导师。",
        goals: [
          "项目 3：RAG / Agent + Eval + Observability",
          "论文 / 技术报告与作品集（代表作要能讲清个人贡献）",
          "按院系通知投递：清北相关项目 + 冲稳保分档，合计约 15–20 个",
          "拿到清北等目标院校 offer / 待录取",
          "完成中南大学推免资格与系统确认；大四课程不挂、毕设达良或 80+",
          "提前进组，确定毕业论文选题"
        ]
      }
    ],

    monthlyPlan: {
      "2026-12": [
        "—",
        "—",
        "期末复习启动；建 GitHub；读 CSAPP",
        "期末复习；CET-4（如允许）；方向调研"
      ],
      "2027-01": [
        "期末考试",
        "期末 / 寒假开始",
        "寒假：线代、概率；Python",
        "寒假：C++；LeetCode 入门"
      ],
      "2027-02": [
        "寒假：PyTorch 小项目",
        "春节：轻量学习",
        "项目 0；写技术博客",
        "开学准备；ACM / 实验室信息"
      ],
      "2027-03": [
        "开学；保 GPA",
        "ACM 训练；读 OSTEP",
        "大创 / 实验室申请",
        "课程；英语；月度复盘"
      ],
      "2027-04": [
        "ACM 校赛 / 省赛",
        "大创申请；读论文",
        "期中；项目 0",
        "项目 0；CET-6 备考"
      ],
      "2027-05": [
        "实验室；ACM 训练",
        "CET-6 真题",
        "项目 0；Transformer",
        "课程；月度复盘"
      ],
      "2027-06": [
        "CET-6（如允许）",
        "期末复习",
        "期末；联系实验室",
        "暑期计划；ACM 集训准备"
      ],
      "2027-07": [
        "ACM 集训",
        "本地跑 llama.cpp / vLLM",
        "项目 0；tokenizer / attention",
        "读 vLLM / DeepSpeed 文档"
      ],
      "2027-08": [
        "项目 0；博客",
        "Linux / 网络基础",
        "大二准备；读 CSAPP",
        "月度复盘；开学准备"
      ],
      "2027-09": [
        "开学；OS / 计算机组成",
        "数学建模国赛（可选）",
        "加入实验室；论文 1 篇 / 周",
        "项目 1 设计：Mini 推理引擎"
      ],
      "2027-10": [
        "项目 1：KV Cache",
        "ACM 区域赛（如有）",
        "项目 1：Continuous Batching",
        "论文；英语；月度复盘"
      ],
      "2027-11": [
        "期中；项目 1",
        "ACM 区域赛 / EC-Final",
        "项目 1 Benchmark",
        "读 vLLM 源码；英语"
      ],
      "2027-12": [
        "CET-6 刷分",
        "期末复习",
        "项目 1 v1",
        "期末；寒假计划"
      ],
      "2028-01": [
        "期末考试",
        "寒假；项目 1 优化",
        "读 vLLM 源码",
        "Benchmark；写英文 README"
      ],
      "2028-02": [
        "美赛（可选）",
        "春节：轻量",
        "分布式系统基础",
        "项目 2 设计；系统赛准备"
      ],
      "2028-03": [
        "开学；系统赛组队",
        "系统能力大赛",
        "开源小 PR；项目 2",
        "系统赛；英语"
      ],
      "2028-04": [
        "GSoC 申请（如选）",
        "期中；系统赛",
        "项目 2：DP / TP",
        "申请暑期科研 / 实习"
      ],
      "2028-05": [
        "系统赛；OSPP 申请",
        "项目 2；实习面试",
        "项目 2 Benchmark",
        "课程；月度复盘"
      ],
      "2028-06": [
        "CET-6（目标 550+）",
        "期末复习",
        "期末；确定暑期",
        "开源之夏 / GSoC 开始"
      ],
      "2028-07": [
        "科研 / 实习；项目 2",
        "读 Megatron / DeepSpeed",
        "项目 2 完成",
        "开源；论文阅读"
      ],
      "2028-08": [
        "项目 2 Benchmark",
        "技术博客",
        "大三准备；选校初探",
        "月度复盘；开学准备"
      ],
      "2028-09": [
        "开学；确定研究方向",
        "项目 3 启动：RAG / Agent + Eval",
        "科研；论文复现",
        "读目标导师论文"
      ],
      "2028-10": [
        "国庆；项目 3",
        "科研；项目 3",
        "Eval / Observability",
        "论文 / 技术报告"
      ],
      "2028-11": [
        "期中；科研",
        "选校：清北相关项目 + 冲稳保分档",
        "项目 3；套磁名单",
        "核对英语证明有效期；月度复盘"
      ],
      "2028-12": [
        "CSP 收官（目标 380+）",
        "论文 / 技术报告初稿",
        "简历初稿；作品集",
        "期末复习；CET-6 补刷（如需）"
      ],
      "2029-01": [
        "期末考试",
        "寒假；打磨论文",
        "PS / CV；作品集",
        "读导师论文；套磁名单"
      ],
      "2029-02": [
        "春节：轻量",
        "夏令营选校；机试",
        "项目 3 收尾",
        "开学准备；材料清单"
      ],
      "2029-03": [
        "套磁；逐校核对夏令营通知",
        "联系 2 位推荐人；读导师论文",
        "论文投稿 / 预印本",
        "CV / PS / 作品集定稿"
      ],
      "2029-04": [
        "首批夏令营投递；记录截止日",
        "分档投递 5–8 个；机试",
        "继续投递；面试模拟",
        "套磁跟进；材料更新"
      ],
      "2029-05": [
        "关注夏令营通知；补投",
        "英语自述；项目 3 收尾",
        "保持 GPA；准备前五学期成绩单",
        "核对英语证明；期末复习"
      ],
      "2029-06": [
        "期末；北大 CS 营报名（参考 6.1–6.15）",
        "前五学期成绩单 / 英语证明",
        "个人陈述；2 封推荐信",
        "期末；清华系 7 月报名准备"
      ],
      "2029-07": [
        "北大 CS 营（参考 7.4–7.7）",
        "清华系推免报名（参考 7.1–7.28）",
        "夏令营：机试 / 专业面试",
        "面试复盘；记录优营"
      ],
      "2029-08": [
        "预推免申请；补投",
        "预推免 / 综合考核",
        "保持材料更新；查漏",
        "校内资格材料准备；答辩预演"
      ],
      "2029-09": [
        "核对成绩排名；备资格材料",
        "成绩锁定 / 学术答辩（参考 9.10）",
        "预推免→正式名单（参考 9.12–17）",
        "教育部系统填报 / 待录取确认"
      ],
      "2029-10": [
        "待录取确认；系统收尾",
        "大四课程保持全及格",
        "毕业设计选题；提前进组",
        "月度复盘；保持状态"
      ]
    },

    focusOverrides: {
      "2026-12-W3": [
        "列期末复习清单，保 GPA",
        "建 GitHub / 博客，整理已有作业项目",
        "读《CSAPP》前 2–3 章",
        "查计算机学院推免口径（46 号文）、CET 报名资格",
        "每天 30 min 英语",
        "周日复盘"
      ]
    },

    /* 周节奏随所选周推进：同一套七天骨架，按阶段、考试 / 假期、关键节点切换模式。
     * 每天的“本周焦点”会在 app.js 中按所选周的实际任务动态注入，所以即使模式相同，
     * 不同周的具体安排也会随进度变化。 */
    weeklyRhythmModes: {
      foundation: {
        label: "基础学期",
        kicker: "大一 · 夯实课程与编程习惯",
        tone: "jade",
        summary: "大一课程与基础优先：周二 / 周四练算法、系统与英语，周六留给项目 0，GPA 不能掉。",
        dailyHabits: ["30–60 min 英语", "1–2h 编程 / 数学", "23:30 前睡"],
        conflictOrder: ["GPA / 课程", "算法 / 系统基础", "英语", "项目 0", "其他"],
        timeBudget: "基础学期：工作日 1.5–2h × 4–5 天 + 周六 3–4h + 周日复盘 2h，约 12–16h / 周。",
        specialRules: [
          { title: "考试前两周", text: "项目降到每周 ≤2h，优先保 GPA 与考试；考后再补回来。" },
          { title: "竞赛前两周", text: "集中训练、赛后补题；不要同时开新的主线项目。" }
        ],
        days: [
          { name: "课程优先", tone: "ink", items: ["白天正常上课，当天 20 min 整理笔记", "30–60 min 英语"] },
          { name: "算法专题", tone: "jade", items: ["60–90 min 算法（2–3 题）", "补题 + 写 3 行复盘"] },
          { name: "系统 / 项目基础", tone: "clay", items: ["读 CSAPP / 操作系统", "项目 0 或实验推进 1h"] },
          { name: "英语 + 实验", tone: "jade", items: ["CET-6 听力 / 阅读 40 min", "实验 / 作业收尾"] },
          { name: "周内收尾", tone: "ink", items: ["交齐作业与实验报告", "整理本周问题清单"] },
          { name: "整块项目", tone: "clay", items: ["3–4h 项目 0 / 算法专题", "留半天运动或休息"] },
          { name: "复盘 + 下周计划", tone: "gold", items: ["30 min 周复盘 + 列下周 3 件大事", "1 篇英文技术阅读 / 运动"] }
        ]
      },
      exam: {
        label: "考试冲刺",
        kicker: "期中 / 期末 · 课程与 GPA 优先",
        tone: "rust",
        summary: "考试周先保 GPA：课程与考试占大头，项目只做维护（≤2h / 周），英语降到每日 20–30 min 保持手感。",
        dailyHabits: ["20–30 min 英语保持", "每 50 min 休息 5 min", "23:30 前睡"],
        conflictOrder: ["GPA / 考试", "课程作业 / 实验", "英语保持", "项目维护 ≤2h", "竞赛 / 论文暂停"],
        timeBudget: "考试冲刺：课程 / 考试 70% + 英语保持 10% + 项目维护 20%；项目 ≤2h / 周，新项目与新竞赛暂停。",
        specialRules: [
          { title: "先拿稳学分", text: "保及格 / 保高权重课程；不要为竞赛或项目熬夜。" },
          { title: "考后补进度", text: "期末结束后再恢复项目 / 论文；不在考试周开新坑。" }
        ],
        days: [
          { name: "列出考试地图", tone: "ink", items: ["按日期倒排各科考试 / DDL", "给复习任务标优先级"] },
          { name: "主攻高权重课", tone: "jade", items: ["60–90 min 真题 / 重点题", "不会的当天问 / 查"] },
          { name: "补弱项", tone: "clay", items: ["错题、概念盲点二轮", "实验报告 / 作业收尾"] },
          { name: "限时自测", tone: "jade", items: ["按考试时长做一套自测", "只复盘失分点"] },
          { name: "课程收尾", tone: "ink", items: ["交齐作业与实验", "整理公式 / 速记页"] },
          { name: "模拟 + 查漏", tone: "clay", items: ["一套完整模拟", "错题清单过一遍"] },
          { name: "确认日程 + 早睡", tone: "gold", items: ["确认考场 / 考试时间", "20–30 min 英语保持 / 运动", "23:30 前睡"] }
        ]
      },
      vacation: {
        label: "假期自主",
        kicker: "寒假 / 春节 · 没有课程表",
        tone: "clay",
        summary: "没有课程表的假期：上午 + 下午各一个深度块，项目与英语先行；春节减量，留出运动和陪伴家人的时间。",
        dailyHabits: ["每天 30–45 min 英语", "每天至少 1 项可验证产出", "23:30 前睡（节假日可弹性）"],
        conflictOrder: ["项目 / 科研", "英语 / 算法手感", "课程 / 开学准备", "竞赛", "其他"],
        timeBudget: "假期模式：上午 2–3h + 下午 2–3h 弹性块，约 20–25h / 周；春节当周减半，不排满。",
        specialRules: [
          { title: "春节减量", text: "除夕至初二只保留英语 / 轻阅读；不排硬交付。" },
          { title: "周日留白", text: "至少半天无屏休息 / 运动；假期不是第二学期。" }
        ],
        days: [
          { name: "整块启动", tone: "ink", items: ["上午 2h：项目 / 新知识", "下午 1h：整理本周路线"] },
          { name: "项目 / 技术实战", tone: "clay", items: ["2–3h 项目推进", "写 README / 实验记录"] },
          { name: "算法 + 英语", tone: "jade", items: ["2–3 题 + 补题", "30–45 min 英语"] },
          { name: "系统 / 论文输入", tone: "jade", items: ["读源码 / 论文 1h", "写 3–5 行摘要"] },
          { name: "输出日", tone: "ink", items: ["博客 / 项目日志 / Demo", "整理本周 commit"] },
          { name: "轻量 / 弹性", tone: "rust", items: ["春节 / 家庭时间优先", "想学就 1–2h，不强制"] },
          { name: "周复盘", tone: "gold", items: ["30 min 复盘进度", "只列下周 3 件大事"] }
        ]
      },
      summer: {
        label: "暑期冲刺",
        kicker: "无课表 · 深度块与可验证产出",
        tone: "jade",
        summary: "暑期每天 5–6h 深度块：上午项目 / 科研，下午编码、论文或算法；每周留下 README、博客或实验记录，周日至少休半天。",
        dailyHabits: ["30–45 min 英语", "每天 1 项可验证产出", "23:30 前睡，别通宵"],
        conflictOrder: ["科研 / 项目", "算法 / 系统", "英语", "竞赛（仅已晋级时）", "其他"],
        timeBudget: "暑期冲刺：每天 5–6h 深度块 × 5–6 天，约 28–32h / 周；竞赛 / 实习按实际通知调整，保留运动与休息。",
        specialRules: [
          { title: "有竞赛时", text: "网络赛 / 区域赛前两周把周六整块让给模拟与补题；赛后回补项目。" },
          { title: "导师 / 实习优先", text: "如有组会或实习任务，把它放在上午第一深度块。" }
        ],
        days: [
          { name: "上午深度块", tone: "ink", items: ["上午 2.5h：项目 / 科研主线", "30 min 英语"] },
          { name: "项目 / 科研实战", tone: "clay", items: ["下午 2–3h 编码 / 实验", "当天写实验日志"] },
          { name: "算法 / 系统保持", tone: "jade", items: ["2–3 题 + 补题", "源码或系统知识 1h"] },
          { name: "论文 / 导师任务", tone: "jade", items: ["读 1 篇论文或复现", "整理问题 / 汇报进度"] },
          { name: "输出与交付", tone: "ink", items: ["README / 博客 / 实验报告", "提交 commit"] },
          { name: "整块冲刺", tone: "clay", items: ["上午 3h 深度工作", "下午留白 / 运动"] },
          { name: "复盘 + 恢复", tone: "gold", items: ["30 min 复盘 + 下周 3 件大事", "至少半天运动 / 休息"] }
        ]
      },
      project: {
        label: "系统 + 项目",
        kicker: "大二 · 系统课与作品并行",
        tone: "clay",
        summary: "大二系统与项目双线：课程保持 GPA，周二 / 周六给项目 1 或 2，周四读源码或论文、进组同步，英语不断线。",
        dailyHabits: ["30–45 min 英语", "1.5–2h 项目 / 代码", "23:30 前睡"],
        conflictOrder: ["GPA / 课程", "项目 / 科研", "英语", "算法 / 竞赛", "其他"],
        timeBudget: "系统 + 项目学期：工作日 1.5–2h × 5 天 + 周六 4–5h + 周日复盘 2h，约 15–18h / 周。",
        specialRules: [
          { title: "期中 / 期末前两周", text: "项目降到每周 2–3h，先保课程与考试；实验报告可提前写。" },
          { title: "竞赛 / 认证周", text: "用周二、周六的整块做限时模拟；赛后立即补题。" }
        ],
        days: [
          { name: "课程 + 笔记", tone: "ink", items: ["OS / 组成 / 分布式等主课", "当天 20 min 整理笔记"] },
          { name: "项目深潜", tone: "clay", items: ["1.5–2h 项目 1 / 2", "写清 benchmark / 指标"] },
          { name: "算法保持", tone: "jade", items: ["60–90 min 专题 / 补题", "区域赛前加练（仅赛季）"] },
          { name: "源码 / 论文 / 实验", tone: "jade", items: ["读 vLLM / 论文 / 源码", "进实验室则参加组会"] },
          { name: "课程收尾", tone: "ink", items: ["实验报告 / 作业", "整理本周交付"] },
          { name: "整块项目", tone: "clay", items: ["4–5h 项目里程碑", "提交 commit / 文档"] },
          { name: "复盘 + 英语", tone: "gold", items: ["30 min 复盘 + 下周 3 件大事", "CET-6 真题 / 英文阅读 / 运动"] }
        ]
      },
      research: {
        label: "科研与论文",
        kicker: "大三上 · 项目 3 与论文产出",
        tone: "gold",
        summary: "大三上把项目 3 做深、把科研写成可读文本：周二 / 周六给实验与写作，周五补申请情报；课程 GPA 和英语仍要守住。",
        dailyHabits: ["30–45 min 英语", "每天写 5–10 行实验 / 论文日志", "23:30 前睡"],
        conflictOrder: ["GPA / 课程", "科研 / 项目 3", "论文 / 申请材料", "英语", "竞赛 / CSP（仅报名时）", "其他"],
        timeBudget: "科研与申请准备：工作日 2h × 4–5 天 + 周六 5h + 周日复盘 2h，约 18–22h / 周；9 月起每周更新一次选校表。",
        specialRules: [
          { title: "秋季竞赛 / CSP 周", text: "只保留 1 次限时训练与补题；不挤占项目 3 与论文主进度。" },
          { title: "每月末", text: "更新简历 / 作品集、套磁名单和英语证明有效期；对照目标导师方向。" }
        ],
        days: [
          { name: "科研推进", tone: "jade", items: ["项目 3 / 论文实验", "记录参数、数据、结论"] },
          { name: "论文写作", tone: "gold", items: ["写清问题 / 方法 / 实验小节", "把图 / 表做清楚"] },
          { name: "课程 + 英语", tone: "ink", items: ["白天课程保持 GPA", "30–45 min 英语"] },
          { name: "工程实现", tone: "clay", items: ["项目 3：Eval / Observability", "commit + 文档"] },
          { name: "申请情报", tone: "rust", items: ["读导师论文，更新选校 / 套磁名单", "核对英语证明有效期"] },
          { name: "整块实验 / 写作", tone: "clay", items: ["4–5h 实验或论文初稿", "周交付：一段可读文本"] },
          { name: "复盘 + 文献", tone: "gold", items: ["30 min 复盘 + 下周 3 件大事", "1 篇论文摘要 / 运动"] }
        ]
      },
      "application-prep": {
        label: "申请准备 · 假期打磨",
        kicker: "大三寒假 · 论文 / 材料 / 选校",
        tone: "clay",
        summary: "大三寒假没有课表：上午打磨论文与作品集，下午做选校 / PS / CV / 套磁名单；春节减量，开学前把材料包备齐。",
        dailyHabits: ["30 min 英语口语 / 专业词汇", "每天推进 1 个申请材料小块", "23:30 前睡"],
        conflictOrder: ["申请材料（PS / CV / 推荐人）", "论文 / 项目 3 收尾", "选校 / 导师调研", "机试 / 英语", "课程 / 开学准备"],
        timeBudget: "申请准备（寒假）：每天 4–5h 深度块 × 5–6 天，约 22–26h / 周；春节当周减量。",
        specialRules: [
          { title: "春节减量", text: "除夕至初二只保留轻量阅读 / 口语；初四后恢复半量。" },
          { title: "开学前检查", text: "前五学期成绩单、英语证明、2 封推荐信、个人陈述和作品集是否齐备。" }
        ],
        days: [
          { name: "论文 / 作品集", tone: "gold", items: ["论文 / 技术报告 2h", "项目 3 收尾 / 作品集更新"] },
          { name: "选校与导师", tone: "jade", items: ["更新冲稳保选校表", "读 1–2 位导师论文"] },
          { name: "PS / CV / 套磁名单", tone: "clay", items: ["PS / CV 写一段并改一版", "整理套磁名单 / 推荐人"] },
          { name: "机试保持", tone: "ink", items: ["1 组限时算法 / 上机题", "补题 + 记录模板"] },
          { name: "英语自述", tone: "jade", items: ["英文自述 1–3 分钟 / 口语", "核对英语证明有效期"] },
          { name: "整块材料", tone: "clay", items: ["3–4h 文书 / 论文打磨", "留半天休整"] },
          { name: "复盘 + 轻量", tone: "gold", items: ["30 min 复盘 + 下周清单", "春节当周减半 / 运动"] }
        ]
      },
      application: {
        label: "申请季 · 套磁投递",
        kicker: "大三下 · 文书、套磁与投递并行",
        tone: "rust",
        summary: "大三下申请季：周一查通知，周二打磨文书，周四推荐信 / 套磁，周六集中投递与模拟面试；论文与项目 3 收尾，课程 GPA 不能丢。",
        dailyHabits: ["30 min 英语口语 / 专业词汇", "每天核对一个申请截止日", "23:30 前睡"],
        conflictOrder: ["GPA / 课程", "夏令营投递 / 材料", "推荐信 / 套磁", "论文 / 项目 3 收尾", "竞赛", "其他"],
        timeBudget: "申请季：每天 2–3h 申请 + 2h 课程 / 科研；周六集中投递与模拟，GPA 不能掉。",
        specialRules: [
          { title: "截止日前 72h", text: "每所学校的材料按清单核对，不卡最后一天；重要材料准备 PDF 备份。" },
          { title: "期末 / 期中前", text: "减少套磁与模拟的频率，优先课程；申请只在固定时段处理。" }
        ],
        days: [
          { name: "信息与选校", tone: "ink", items: ["逐校核对夏令营通知 / 截止日", "更新选校表与材料版本"] },
          { name: "文书打磨", tone: "clay", items: ["PS / CV / 个人陈述一段", "按项目改版本，不海投同稿"] },
          { name: "科研 / 项目收尾", tone: "jade", items: ["论文 / 项目 3 收尾", "保留可展示指标与 Demo"] },
          { name: "推荐信 / 套磁", tone: "jade", items: ["联系推荐人、跟进套磁", "记录每封邮件回复"] },
          { name: "课程 + 机试", tone: "ink", items: ["课程作业 / 实验", "上机训练 1 组"] },
          { name: "投递 / 模拟面", tone: "clay", items: ["集中投递 2–4 所", "自述 3 分钟 + 项目追问 5 问"] },
          { name: "看板 + 复盘", tone: "gold", items: ["更新投递 / 截止看板", "准备下周材料 / 运动"] }
        ]
      },
      camp: {
        label: "夏令营 / 预推免",
        kicker: "6–8 月 · 报名 / 机试 / 面试",
        tone: "rust",
        summary: "6–8 月申请与考核并行：周一报名材料，周二机试，周三专业面试，周四英语自述，周六全真模拟；期末周自动切到考试模式。",
        dailyHabits: ["20–30 min 英文自述 / 口语", "30 min 机试 / 算法手感", "23:30 前睡"],
        conflictOrder: ["校内课程 / 期末考试", "夏令营 / 预推免考核", "报名 / 材料", "论文 / 项目收尾", "其他"],
        timeBudget: "夏令营 / 预推免季：每天 2–3h 申请 + 2h 机试 / 面试准备；期末考试周由考试模式接管。",
        specialRules: [
          { title: "凡投递必记录", text: "每所院校记录：账号、截止时间、材料版本、联系人、结果与候补。" },
          { title: "考核后 24h", text: "写下机试题 / 面试追问 3 条，当天复盘；不过度纠结已结束的营。" }
        ],
        days: [
          { name: "报名 / 材料", tone: "ink", items: ["核对目标营报名截止", "改 PS / 推荐信 / 成绩单版本"] },
          { name: "限时机试", tone: "jade", items: ["1 组限时上机题", "赛后补题 + 记录模板"] },
          { name: "专业面试", tone: "clay", items: ["复习科研 / 项目追问", "用 STAR 讲清个人贡献"] },
          { name: "英语自述", tone: "jade", items: ["1 分钟 / 3 分钟英文自述", "专业词汇 + 听力"] },
          { name: "校内资格材料", tone: "ink", items: ["课程不挂 / 成绩单 / 英语证明", "核对系统与盖章要求"] },
          { name: "模拟 / 复盘", tone: "clay", items: ["全真模拟面 1 次或机试 1 套", "按目标院校更新清单"] },
          { name: "投递看板 + 恢复", tone: "gold", items: ["记录待办 / 截止日 / 面试题", "运动 / 留白半天"] }
        ]
      },
      qualify: {
        label: "校内资格 · 系统确认",
        kicker: "9 月 · 学院遴选 / 答辩 / 教育部系统",
        tone: "gold",
        summary: "9 月不碰新项目：核对资格材料、准备学术答辩、跟进待录取与教育部系统；其余时间守住大四课程，一切以当年学院通知为准。",
        dailyHabits: ["每天查一次学院 / 系统通知", "20 min 面试自述", "23:30 前睡"],
        conflictOrder: ["学院资格 / 学术答辩", "教育部系统确认", "待录取跟进", "大四课程", "其他（暂停）"],
        timeBudget: "9 月资格与考核周：学院通知优先级最高；材料 / 答辩 / 系统每天留 1–2h，其他任务让路。",
        specialRules: [
          { title: "以当年通知为准", text: "9 月的时间 / 材料 / 系统节点均可能微调；每天看学院通知。" },
          { title: "不替系统下结论", text: "待录取与拟录取以学校 / 教育部系统 / 学院正式通知为准；不轻信群聊截图。" }
        ],
        days: [
          { name: "资格自查", tone: "ink", items: ["核对前 3 年课程 / 学分 / 体测", "核对排名与成绩单"] },
          { name: "材料包核对", tone: "clay", items: ["成绩单 / 英语证明 / 获奖证明", "扫描备份并核对盖章"] },
          { name: "学术答辩预演", tone: "jade", items: ["3 分钟自述 + 科研项目问答", "对照 46 号文口径与加分材料"] },
          { name: "系统与待录取", tone: "gold", items: ["核对教育部推免系统信息", "记下每个待录取确认截止"] },
          { name: "大四课程", tone: "ink", items: ["出勤 / 作业 / 实验不落", "不对学分与毕业留尾巴"] },
          { name: "预推免补录 / 备选", tone: "clay", items: ["跟进候补与预推免结果", "只补有把握的项目"] },
          { name: "名单确认 + 休息", tone: "gold", items: ["核对学院公示 / 系统节点", "早睡，保持状态"] }
        ]
      },
      "post-offer": {
        label: "录取后 · 大四过渡",
        kicker: "守住毕业底线，提前进组",
        tone: "jade",
        summary: "拿到待录取后不放松：大四课程全过、毕设达良 / 80+，提前进组读论文；把项目与文档交接清楚，保持节奏但不内卷。",
        dailyHabits: ["30 min 英语 / 专业阅读", "每周 1 次组会或导师汇报", "23:30 前睡"],
        conflictOrder: ["大四课程 / 毕设", "提前进组", "项目收尾 / 交接", "英语 / 基本功", "其他"],
        timeBudget: "录取后过渡：工作日 1–2h + 周六 3–4h，约 10–14h / 周；大四课程与毕设是主线。",
        specialRules: [
          { title: "别忘了复审条件", text: "大四课程不挂、毕业设计达良或 80+、拿毕业证与学位证。" },
          { title: "少比较，多积累", text: "不因同学去向焦虑；按导师节奏读论文、做毕设。" }
        ],
        days: [
          { name: "大四课程", tone: "ink", items: ["出勤 / 作业 / 实验不落", "核对毕业学分"] },
          { name: "提前进组", tone: "jade", items: ["读导师论文 / 代码", "组会或任务同步"] },
          { name: "毕设选题", tone: "clay", items: ["和导师确认毕设方向", "整理数据 / 代码 / 文献"] },
          { name: "基本功", tone: "jade", items: ["保持英语 / 算法手感", "补读研需要的短板"] },
          { name: "项目收尾", tone: "ink", items: ["文档 / 代码 / 实验交接", "回看本科作品集"] },
          { name: "整块毕设 / 休闲", tone: "clay", items: ["毕设或论文 3–4h", "运动 / 留白"] },
          { name: "复盘 + 联络", tone: "gold", items: ["更新导师沟通记录", "下周 3 件大事 / 早睡"] }
        ]
      },
      sprint: {
        label: "竞赛 / 认证周",
        kicker: "关键周 · 限时训练与补题",
        tone: "rust",
        summary: "本周有竞赛或 CSP 节点：保留课程与英语底线，用周二 / 周六做限时模拟，其余时间只做补题与复盘；不临时开新主线。",
        dailyHabits: ["30 min 英语保持", "每个错题都写 1 行原因", "23:30 前睡（赛前一天早睡）"],
        conflictOrder: ["GPA / 课程", "本周竞赛 / 认证", "英语保持", "项目 / 科研维护", "新任务（暂缓）"],
        timeBudget: "竞赛 / 认证周：课程照常，周二 / 周六各 1 次限时块；其余晚上 1.5–2h 补题，总量约 14–18h / 周。",
        specialRules: [
          { title: "赛前 24h", text: "只回看错题与模板，不刷新题；准备好证件、环境与作息。" },
          { title: "赛后 48h", text: "先复盘后补题；结果出来前不追加第二项竞赛，把课程与项目接回来。" }
        ],
        days: [
          { name: "确认规则 / 报名", tone: "ink", items: ["核对赛场 / 报名 / 证件", "列出赛事时间与题型"] },
          { name: "限时模拟", tone: "jade", items: ["按正式时长做 1 套", "错题按知识点归档"] },
          { name: "补弱项", tone: "clay", items: ["把失分题补完 / 写复盘", "向队友讲清卡点"] },
          { name: "课程 + 英语不断线", tone: "ink", items: ["作业 / 实验按 DDL 交", "30 min 英语保持"] },
          { name: "轻装上阵", tone: "jade", items: ["回看错题清单 / 模板", "不熬夜刷新题"] },
          { name: "第二次模拟 / 补题", tone: "clay", items: ["限时套题或组队训练", "赛后 24h 内补题"] },
          { name: "复盘 / 恢复", tone: "gold", items: ["只写 3 条收获 + 1 个改进", "运动 / 早睡"] }
        ]
      },
      "english-week": {
        label: "英语考试周",
        kicker: "CET-6 考试周 · 保持手感",
        tone: "jade",
        summary: "CET-6 考试周：每天固定英语时段，做真题与错题复盘；课业和项目只维持，不临时加量。",
        dailyHabits: ["每天英语 60–90 min", "错题当天归档", "考前 23:30 前睡"],
        conflictOrder: ["CET-6 考试", "课程 / 作业", "英语复盘", "项目 / 科研维护", "其他"],
        timeBudget: "英语考试周：每天 60–90 min 英语 + 原有课业；项目与科研降至每周 2–3h，不熬夜。",
        specialRules: [
          { title: "考前 24h", text: "只回看错题、作文模板与证件；不刷新题。" },
          { title: "考后 48h", text: "记录分数目标与薄弱项，再决定是否二刷；回到常规节奏。" }
        ],
        days: [
          { name: "听力 + 词汇", tone: "jade", items: ["精听 1 套 + 整理生词", "词汇复习 20 min"] },
          { name: "阅读 / 匹配", tone: "jade", items: ["限时阅读 2 篇", "总结定位词与同义替换"] },
          { name: "写作 / 翻译", tone: "clay", items: ["各练 1 篇并对照范文", "整理 10 个可迁移表达"] },
          { name: "整套限时", tone: "gold", items: ["按考试时间做一套真题", "对答案 + 标错因"] },
          { name: "错题二刷", tone: "jade", items: ["只看错题与听力原文", "写作重写 1 段"] },
          { name: "轻量保持", tone: "ink", items: ["听一套听力 / 翻错题本", "晚上不熬夜"] },
          { name: "考试日 / 复盘", tone: "gold", items: ["带齐证件 / 耳机 / 2B 铅笔", "考后写 3 条经验，不纠结"] }
        ]
      },
      buffer: {
        label: "缓冲周",
        kicker: "第 5 周 · 补漏不立新线",
        tone: "clay",
        summary: "第 5 周是缓冲周：补齐未完成事项、整理笔记和项目文档，留出恢复时间；不启动新主线。",
        dailyHabits: ["每天 20–30 min 英语保持", "每天 30 min 运动 / 散步", "比平时早睡 30 min"],
        conflictOrder: ["补未完成", "课程 / 考试", "复盘与归档", "新项目（暂缓）"],
        timeBudget: "缓冲周：整周 6–10h，补漏为主，不排新主线；给下月留出空间。",
        specialRules: [
          { title: "只补旧的", text: "先清掉上月欠的作业 / 实验 / 文档，再考虑新任务。" },
          { title: "留出恢复", text: "至少半天完全休息；状态差时优先睡眠和运动。" }
        ],
        days: [
          { name: "清点欠账", tone: "ink", items: ["列出上月未完成事项", "挑 1–3 件真正要补的"] },
          { name: "补齐主课欠账", tone: "jade", items: ["补作业 / 实验报告", "复习错题与概念"] },
          { name: "项目 / 科研清尾", tone: "clay", items: ["只收尾未完成项", "不启动新项目"] },
          { name: "英语与阅读", tone: "jade", items: ["30 min 英语保持", "补读文献 / 技术笔记"] },
          { name: "整理与归档", tone: "ink", items: ["整理代码 / README / 笔记", "清理下周待办"] },
          { name: "弹性时间", tone: "clay", items: ["补进度或休息，二选一", "留 2–3h 无屏恢复"] },
          { name: "轻复盘", tone: "gold", items: ["30 min 复盘上月未完成清单", "只排下周 3 件大事"] }
        ]
      }
    },

    weeklyOutputs: [
      { id: "algo", label: "1 个算法专题（10–15 题）", sub: "算法题保持手感" },
      { id: "commit", label: "1 次 GitHub commit / PR", sub: "让进度留下痕迹" },
      { id: "paper", label: "1 篇论文摘要", sub: "2027.10 起计入", startsWeek: "2027-10-W1" },
      { id: "reading", label: "1 篇英文技术阅读", sub: "论文 / 文档 / 技术博客" },
      { id: "exercise", label: "1 次运动", sub: "给长期主义充电" },
      { id: "review", label: "1 次周复盘", sub: "周日 30 分钟" }
    ],

    keyReminders: [
      {
        id: "icpc-squad",
        tag: "ICPC/CCPC",
        short: "组队 / 校队",
        title: "校队选拔 · 固定三人队",
        detail: "3–4 月关注校队 / 集训队选拔，确定 2 名固定队友。各省赛、邀请赛时间以学校和官方通知为准。",
        from: "2027-03-W2",
        to: "2027-03-W2",
        tone: "rust",
        phase: "competition",
        timelineId: "icpc-squad"
      },
      {
        id: "csp-first",
        tag: "CSP",
        short: "CSP 首考 200+",
        title: "CSP 首考 · 目标 200+",
        detail: "第一次 CSP 目标 200+：学院 2027 届推免加分方案中 200+ 已可加 0.2 分（该项上限）。先拿稳前两题，报名以 CCF CSP 与学院通知为准。",
        from: "2027-03-W4",
        to: "2027-03-W4",
        tone: "gold",
        phase: "competition",
        timelineId: "csp-first"
      },
      {
        id: "cet6-first",
        tag: "英语",
        short: "CET-6 首考",
        title: "CET-6 首考",
        detail: "目标 500+；北大计算机学院 2026 夏令营要求 CET-6 450+（或 CET-4 525+）。若大一不能报考，顺延到 2027.12 首考。",
        from: "2027-06-W1",
        to: "2027-06-W1",
        tone: "gold",
        phase: "english",
        timelineId: "cet6-first"
      },
      {
        id: "icpc-network-1",
        tag: "ICPC/CCPC",
        short: "网络预选赛",
        title: "2027 网络预选赛 · 冲区域赛资格",
        detail: "9 月完成 ICPC / CCPC 网络预选赛，目标拿到区域赛资格；名额与规则以当年官网为准。",
        from: "2027-09-W2",
        to: "2027-09-W2",
        tone: "rust",
        phase: "competition",
        timelineId: "icpc-summer-1"
      },
      {
        id: "csp-second",
        tag: "CSP",
        short: "CSP 二考 300+",
        title: "CSP 第二次 · 目标 300+",
        detail: "第二次 CSP 目标 300+；与 9 月网络赛错峰备考，别把两场考试堆在同一周。",
        from: "2027-09-W2",
        to: "2027-09-W2",
        tone: "gold",
        phase: "competition",
        timelineId: "csp-second"
      },
      {
        id: "icpc-regional-1",
        tag: "ICPC/CCPC",
        short: "区域赛首战",
        title: "2027 区域赛 · 首战赛季",
        detail: "10–12 月区域赛密集窗口：完成 1–2 场正式赛，目标完赛并争取铜牌；赛后 48 小时内补题复盘。",
        from: "2027-10-W3",
        to: "2027-10-W3",
        tone: "rust",
        phase: "competition",
        timelineId: "icpc-regional-1"
      },
      {
        id: "cet6-retake",
        tag: "英语",
        short: "CET-6 刷分",
        title: "CET-6 刷分",
        detail: "目标 550+，高于北大计算机学院 2026 夏令营的 CET-6 450+ 门槛，为申请留出余量。",
        from: "2027-12-W1",
        to: "2027-12-W1",
        tone: "gold",
        phase: "english",
        timelineId: "cet6-retake"
      },
      {
        id: "csp-third",
        tag: "CSP",
        short: "CSP 三考 350+",
        title: "CSP 第三次 · 目标 350+",
        detail: "第三次 CSP 目标 350+；若把中南大学作为保底，学院 2027 年接收推免通知中 CSP 300+ 可免机试（以当年为准）。",
        from: "2028-03-W4",
        to: "2028-03-W4",
        tone: "gold",
        phase: "competition",
        timelineId: "csp-third"
      },
      {
        id: "cet6-final",
        tag: "英语",
        short: "CET-6 550+",
        title: "CET-6 最后关键刷分",
        detail: "目标 550+；这是申请前最关键的一次刷分。若已达 450+，仍建议冲 550+ 提升竞争力；未达 450 则需在 2028.12 补刷。",
        from: "2028-06-W1",
        to: "2028-06-W1",
        tone: "gold",
        phase: "english",
        timelineId: "cet6-final"
      },
      {
        id: "icpc-network-2",
        tag: "ICPC/CCPC",
        short: "网络预选赛",
        title: "2028 网络预选赛 · 冲奖赛季入场",
        detail: "9 月 ICPC / CCPC 网络预选赛，冲奖赛季第一关；目标进入区域赛并打出队伍状态。",
        from: "2028-09-W1",
        to: "2028-09-W2",
        tone: "rust",
        phase: "competition",
        timelineId: "icpc-summer-2"
      },
      {
        id: "project3",
        tag: "项目",
        short: "项目 3 启动",
        title: "项目 3 必须启动",
        detail: "启动 RAG / Agent + Eval + Observability；这是保研作品集的核心应用项目。",
        from: "2028-09-W2",
        to: "2028-09-W2",
        tone: "jade",
        phase: "project",
        timelineId: "project3"
      },
      {
        id: "icpc-regional-2",
        tag: "ICPC/CCPC",
        short: "区域赛冲奖",
        title: "区域赛 · 冲奖赛季",
        detail: "10–12 月冲奖赛季：目标银牌，但不硬冲。若 9 月网络赛未获区域赛资格或 10 月后明显影响 GPA/科研，及时收缩，把时间还给学业与申请。",
        from: "2028-10-W3",
        to: "2028-10-W3",
        tone: "rust",
        phase: "competition",
        timelineId: "icpc-regional-2"
      },
      {
        id: "csp-final",
        tag: "CSP",
        short: "CSP 收官 380+",
        title: "CSP 收官 · 目标 380+",
        detail: "CSP 收官目标 380+（冲 400）；200+ 已拿满 2027 届院内加分档，380+ 是面向清北等机试与简历的竞争力证明，不必为刷分牺牲科研。",
        from: "2028-12-W2",
        to: "2028-12-W2",
        tone: "gold",
        phase: "competition",
        timelineId: "csp-final"
      },
      {
        id: "outreach",
        tag: "套磁",
        short: "开始套磁",
        title: "开始套磁",
        detail: "3 月主动联系方向匹配导师，不要群发，也不要等到 4 月。清北院系申请节点以各院系当年通知为准。",
        from: "2029-03-W1",
        to: "2029-03-W1",
        tone: "rust",
        phase: "apply",
        timelineId: "apply-outreach"
      },
      {
        id: "paper-submit",
        tag: "论文",
        short: "投稿 / 预印本",
        title: "论文投稿 / 预印本",
        detail: "2029.03 把论文 / 技术报告推进到可核验状态：正式投稿或预印本，并同步到 CV、作品集与个人档案。2027 届院内加分参考：CCF-A 1.0、SCI/EI 一作最高 0.5、CSCD 0.25（以当年审核为准）。",
        from: "2029-03-W2",
        to: "2029-03-W2",
        tone: "plum",
        phase: "paper",
        timelineId: "paper-submit"
      },
      {
        id: "camp-apply",
        tag: "夏令营",
        short: "夏令营申请",
        title: "夏令营申请陆续开放",
        detail: "4–5 月按各院系通知分批投递（冲 / 稳 / 保，合计约 15–20 个）。北大计算机学院 2026 年营 6 月初报名、7 月初营期；清华系 2027 年推免 7 月报名。",
        from: "2029-04-W1",
        to: "2029-04-W4",
        tone: "rust",
        phase: "apply",
        timelineId: "apply-outreach"
      },
      {
        id: "camp-interview",
        tag: "夏令营",
        short: "夏令营面试",
        title: "夏令营面试",
        detail: "每场面试后 24 小时内复盘，更新项目讲述与面试题库。",
        from: "2029-06-W4",
        to: "2029-07-W4",
        tone: "clay",
        phase: "apply",
        timelineId: "apply-season"
      },
      {
        id: "pku-camp",
        tag: "北大 CS",
        short: "北大 CS 营报名",
        title: "北大计算机学院夏令营报名（参考 2026）",
        detail: "2026 年通知：6 月 1 日–6 月 15 日 17:00 网上报名，7 月 4–7 日营期；需前五学期成绩单、英语证明、个人陈述等，CET-6 450+ 或 CET-4 525+。2029 年以学院通知为准。",
        from: "2029-06-W1",
        to: "2029-06-W2",
        tone: "ink",
        phase: "apply",
        timelineId: "apply-season"
      },
      {
        id: "thu-apply",
        tag: "清华系",
        short: "清华系推免报名",
        title: "清华系推免报名（参考 2027：7.1–7.28）",
        detail: "清华大学 2027 年接收推免报名系统 7 月 1 日 10:00–7 月 28 日 15:00；申请含个人陈述、2 封副教授及以上专家推荐信、成绩单与外语证明。2029 年以清华研招网为准。",
        from: "2029-07-W1",
        to: "2029-07-W4",
        tone: "rust",
        phase: "apply",
        timelineId: "apply-season"
      },
      {
        id: "pre-recommend",
        tag: "预推免",
        short: "预推免",
        title: "目标院校预推免 / 综合考核",
        detail: "8–9 月目标院校预推免和综合考核密集；清华计算机系 2027 年考核办法 8 月下旬发布。目标院校预推免 ≠ 校内‘预推免名单’，后者见 9 月提醒。",
        from: "2029-08-W1",
        to: "2029-08-W4",
        tone: "ink",
        phase: "apply",
        timelineId: "apply-season"
      },
      {
        id: "csu-qualify",
        tag: "校内推免",
        short: "成绩锁定 / 学院遴选",
        title: "中南大学校内推免：成绩锁定与学院遴选",
        detail: "按 2027 届节奏：9 月 10 日 17:00 锁定加权成绩；9 月 10 日保研学术答辩；9 月 12 日前预推免候选人公示（含替补，不少于 7 天）；9 月 17 日前确定正式名单。2029 年以学院通知为准。",
        from: "2029-09-W2",
        to: "2029-09-W2",
        tone: "jade",
        phase: "apply",
        timelineId: "apply-season"
      },
      {
        id: "system",
        tag: "九推",
        short: "教育部系统确认",
        title: "教育部推免系统 · 填报与待录取确认",
        detail: "2027 届要求 9 月 21 日前在全国推免服务系统完成报考操作；获得资格、填报志愿、接收复试与待录取确认，一步都不能漏。2029 届以当年通知为准。",
        from: "2029-09-W3",
        to: "2029-09-W3",
        tone: "dark",
        phase: "apply",
        timelineId: "apply-season"
      }
    ],

    schools: [
      {
        id: "sprint",
        label: "冲刺",
        tone: "sprint",
        no: "01",
        quota: "5–8",
        quotaText: "投递 5–8 所",
        directions: "AI 系统 / LLM Infra / AI-native SE / 人工智能 / 软件工程",
        schools: [
          { name: "清华大学", dept: "计算机 / 软件 / 深圳国际研究生院" },
          { name: "北京大学", dept: "计算机 / 软微 / 智能" },
          { name: "上海交通大学", dept: "计算机 / 软件" },
          { name: "浙江大学", dept: "计算机 / 软件" },
          { name: "中国科学技术大学", dept: "计算机" },
          { name: "南京大学", dept: "计算机 / 软件" }
        ],
        note: "以导师方向与当年招生简章为准；方向匹配优先于学校名字。"
      },
      {
        id: "steady",
        label: "稳妥",
        tone: "steady",
        no: "02",
        quota: "8–10",
        quotaText: "投递 8–10 所",
        directions: "AI 系统 / LLM Infra / AI-native SE / 软件工程",
        schools: [
          { name: "哈尔滨工业大学", dept: "计算学部" },
          { name: "华中科技大学", dept: "计算机 / 软件" },
          { name: "北京航空航天大学", dept: "计算机 / 软件" },
          { name: "武汉大学", dept: "计算机" },
          { name: "中山大学", dept: "计算机" },
          { name: "东南大学", dept: "计算机 / 软件" },
          { name: "同济大学", dept: "电子 / 计算机" },
          { name: "西安交通大学", dept: "计算机 / 自动化" },
          { name: "北京理工大学", dept: "计算机" },
          { name: "中国科学院", dept: "计算所 / 软件所 / 自动化所 / 信工所" }
        ],
        note: "把导师匹配度、组内方向与往年去向放在同一张表里比较。"
      },
      {
        id: "safety",
        label: "保底",
        tone: "safety",
        no: "03",
        quota: "3–5",
        quotaText: "投递 3–5 个组",
        directions: "AI 系统 / LLM Infra / AI-native SE / 软件工程",
        schools: [
          { name: "中南大学", dept: "计算机 / 软件 / 自动化强势组" }
        ],
        note: "保底不等于降级：重点看强势组、导师与 AI Systems 方向。"
      }
    ],

    requirements: {
      eligibility: {
        eyebrow: "ELIGIBILITY",
        title: "本校推免资格（2024 级及以后适用 46 号文）",
        items: [
          "学业成绩（含全校性选修课）加权平均裸分排名前 40%",
          "完成前 3 年培养方案全部教学环节并取得合格成绩；有不及格课程会卡资格，体育课 / 体测等环节也不能掉队",
          "无考试作弊、学术不端、违法违纪处分记录；思想品德考核合格",
          "外语能力达到学校授予学士学位要求",
          "综合成绩 = 学业成绩（满分 100）+ 专项评价成绩；学业排名不含政策加分"
        ],
        note: "校级依据：中大教字〔2024〕46 号，2024 级及以后适用。学院每年 9 月发布年度细则；2027 届学院细则面向 2023 级、仍按旧试行办法的前 35%，不直接套用到 2026 级。最终以 2029 年学院细则及当年通知为准（详见总览「政策校准」）。"
      },
      target: {
        eyebrow: "TARGET PROFILE",
        title: "清北计算机相关项目：最近公开口径",
        items: [
          "清华计算机系 2027 推免：7.1–7.28 报名；材料审查按计划 150%–200% 入围，综合考核 = 上机 20% + 综合能力面试 5% + 专业面试 75%",
          "北大计算机学院 2026 夏令营：6.1–6.15 17:00 报名、7.4–7.7 营期；CET-6≥450 或 CET-4≥525（或雅思 6.5 / 托福 100 等）满足英语门槛",
          "北大 2027 推免：9.1 10:00–9.8 10:00 校本部网上申报；院系另有截止，复试常含面试 / 笔试 / 实践",
          "清北均要求取得本校推免资格；复试差额择优，申请材料须真实可核验",
          "清北通常需 2 封副教授及以上专家推荐信、个人陈述、成绩单与英语证明；研究 / 项目 / 论文是面试追问重点",
          "录取后仍要复审：大四课程不挂、毕业设计达良或 80+、取得毕业证与学位证"
        ],
        note: "以上为最近年度（2026 / 2027）公开口径，仅作规划参考；2030 年以清北各院系官网通知为准，不同院系差异大。"
      },
      timeline: {
        eyebrow: "APPLICATION",
        title: "申请时间轴",
        items: [
          { date: "2028.11–2029.02", text: "选校 / 文书 / 推荐人" },
          { date: "2029.03–05", text: "套磁；按院系通知分批投夏令营" },
          { date: "2029.06–07", text: "北大 CS 营、清华系报名与首批营" },
          { date: "2029.07–09", text: "清北等院系预推免 / 综合考核" },
          { date: "2029.09 初", text: "北大校本部推免申报（参考 9.1–9.8）" },
          { date: "2029.09 上–中", text: "中南大学校内推免遴选与公示" },
          { date: "2029.09 中下旬–10", text: "教育部推免系统填报 / 待录取确认" }
        ],
        note: "以最近年度为参考：2027 届校内 9.10 成绩锁定、9.17 前正式名单、9.21 前系统报考；2030 届以当年通知为准。"
      }
    },

    materials: [
      { id: "rules", label: "推免办法 / 学院年度细则 / 加分方案", sub: "大一查 46 号文；每年 9 月复核当年细则" },
      { id: "transcript", label: "正式成绩单 / 排名证明", sub: "前 5 学期版用于夏令营；每学期更新" },
      { id: "cet", label: "英语水平证明", sub: "CET-6 550+；北大 CS 营 2026 参考线 450+；注意成绩有效期" },
      { id: "resume", label: "简历 / CV", sub: "一页；每月最后一周更新" },
      { id: "ps", label: "个人陈述（PS）", sub: "清北不同院系模板与问题不同，按项目迭代" },
      { id: "recommend", label: "推荐信（2–3 封）", sub: "清北常见 2 封副教授及以上；提前 1–2 个月沟通" },
      { id: "portfolio", label: "作品集 / GitHub / 博客", sub: "项目 0–3 持续沉淀；能讲清个人贡献" },
      { id: "paper", label: "论文 / 技术报告 / 预印本", sub: "代表作；清北面试会追问问题、方法与实验" },
      { id: "awards", label: "竞赛 / 开源 / 荣誉证明", sub: "只填真实可核验；校内加分以当年目录为准" },
      { id: "forms", label: "夏令营 / 预推免材料包", sub: "按院系清单归档：申请表、成绩单、英语证明、科研材料" },
      { id: "test", label: "机试 / 面试题库与复盘", sub: "清华 CS：上机 20% + 专业面试 75%；每场 24h 内复盘" }
    ],

    projects: [
      {
        no: "00",
        klass: "p0",
        phase: "项目 0 · 入门",
        title: "小 LLM / Transformer",
        desc: "跑通一个小 LLM，理解 tokenizer、attention 与训练闭环，写出第一篇技术博客。",
        time: "2027.02 — 2027.08",
        tags: ["PyTorch", "Tokenizer", "Attention"]
      },
      {
        no: "01",
        klass: "p1",
        phase: "项目 1 · 系统",
        title: "Mini 推理引擎",
        desc: "实现 KV Cache、Continuous Batching 与 Benchmark，读懂 vLLM 源码。",
        time: "2027.09 — 2028.01",
        tags: ["vLLM", "KV Cache", "Batching", "Benchmark"]
      },
      {
        no: "02",
        klass: "p2",
        phase: "项目 2 · 分布式",
        title: "分布式训练 / 算子优化",
        desc: "从 DP / TP 到 Megatron / DeepSpeed，补齐性能分析与算子优化能力。",
        time: "2028.02 — 2028.08",
        tags: ["DP / TP", "Megatron", "DeepSpeed", "算子优化"]
      },
      {
        no: "03",
        klass: "p3",
        phase: "项目 3 · 应用",
        title: "RAG / Agent + Eval + Observability",
        desc: "面向 AI-native 软件工程的核心应用项目，带评测与可观测性。",
        time: "2028.09 — 2029.04",
        tags: ["RAG", "Agent", "Eval", "Observability"]
      }
    ],

    timeline: {
      start: "2026-12-01",
      end: "2029-11-01",
      rangeLabel: "2026.12 — 2029.10",
      note: "时间为参考窗口：2026 年 CSP 官方日期为 3/29、5/31、9/13、12/13；2027 起 CSP、CET 与 ICPC/CCPC 各站日期为按往年节奏的预估，请以 CCF CSP、全国大学英语四六级考试网、ICPC/CCPC 官网及校内通知为准。校内资格与清北口径已按 2026-12-17 可核对文件校准，详见下方「政策校准」。",
      tracks: [
        {
          id: "icpc",
          name: "ICPC / CCPC",
          en: "ALGORITHM CONTEST",
          sub: "算法竞赛 · 三年进阶",
          tone: "rust",
          items: [
            {
              id: "icpc-foundation",
              kind: "bar",
              short: "基础起步",
              title: "起步 · 把 C++ 与基础算法练熟",
              dateLabel: "2026.12 — 2027.02",
              start: "2026-12-01",
              end: "2027-02-28",
              desc: "从语言、STL 和复杂度起步，按专题补齐二分、前缀和、搜索与基础 DP；先建立稳定训练节奏，再谈比赛。",
              bullets: [
                "语言与工具：C++17、STL、复杂度分析、调试与对拍",
                "每周 8–10 题，Codeforces 1100–1400；赛后必须补题",
                "2027.03 前确定 2 名固定队友，查清校队选拔与省赛通知"
              ],
              target: "阶段目标：稳定手速与正确率，把刷题变成每周习惯"
            },
            {
              id: "icpc-squad",
              kind: "bar",
              short: "校队 · 省赛",
              title: "校队选拔 · 省赛首战（以校内通知为准）",
              dateLabel: "2027.03 — 2027.06",
              start: "2027-03-01",
              end: "2027-06-30",
              desc: "3–4 月关注校队 / 集训队选拔并固定三人队；4–6 月参加校内赛、省赛或邀请赛，用正式比赛校准训练方向。",
              bullets: [
                "按图论、数据结构、DP、字符串做专题补弱",
                "每周一次 5 小时团队模拟，固定读题、开题与罚时策略",
                "每场记录过题数、罚时与卡题原因，下一周只改一个习惯"
              ],
              target: "首战目标：完整打完团队赛，争取一枚省级 / 邀请赛奖项",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-summer-1",
              kind: "bar",
              short: "暑期 · 网络赛",
              title: "暑期集训 · 2027 网络预选赛",
              dateLabel: "2027.07 — 2027.09",
              start: "2027-07-01",
              end: "2027-09-30",
              desc: "7–8 月是全年最完整的训练窗口，补弱项并做团队模拟；9 月 ICPC / CCPC 网络预选赛陆续开始，按官网报名并争取区域赛资格。",
              bullets: [
                "每周 2 场 5 小时团队模拟 + 当天补题",
                "主攻 1–2 个最影响过题的弱项，整理自己的模板库",
                "8 月起盯住 ICPC / CCPC 官网与校队通知，别错过报名"
              ],
              target: "阶段目标：拿到至少 1 场区域赛资格（以赛区规则为准）",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-regional-1",
              kind: "bar",
              short: "区域赛首战",
              title: "2027 ICPC / CCPC 区域赛 · 首战赛季",
              dateLabel: "2027.10 — 2027.12",
              start: "2027-10-01",
              end: "2027-12-31",
              desc: "10–12 月是区域赛密集窗口。和固定队伍完成 1–2 场正式赛，赛后 48 小时内补题复盘，把经验沉淀到竞赛窗口。",
              bullets: [
                "熟悉热身、封榜、罚时与开题顺序，先把能过的题拿稳",
                "每场赛后写 3 条可执行复盘，下一场只验证一个改进",
                "训练让位于 GPA 与英语：考试前两周按周节奏降档"
              ],
              target: "首战目标：完赛 + 争取铜牌，形成一套队伍协作方式",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-spring-2",
              kind: "bar",
              short: "春季加练",
              title: "春季加练 · 邀请赛 / 省赛（按需）",
              dateLabel: "2028.01 — 2028.06",
              start: "2028-01-01",
              end: "2028-06-30",
              desc: "春季不另起炉灶：以邀请赛、省赛或校赛保持手感，把主要时间留给项目 2、实验室与 CSP 提分。",
              bullets: [
                "每周 1 场团队赛保持状态，不再无限加专题",
                "只补最影响过题的 1–2 个薄弱点",
                "3 月 CSP 前 6 周适度降低竞赛训练量，集中拿 350+"
              ],
              target: "原则：以赛代练，不抢项目 2、科研与 CSP 主线",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-summer-2",
              kind: "bar",
              short: "冲刺 · 网络赛",
              title: "暑期冲刺 · 2028 网络预选赛",
              dateLabel: "2028.07 — 2028.09",
              start: "2028-07-01",
              end: "2028-09-30",
              desc: "申请前最后一个完整暑假：用高强度专题和团队模拟把状态拉满，9 月网络预选赛拿到区域赛入场券。",
              bullets: [
                "每周 2 场 5 小时团队模拟，按正式赛规则计时",
                "复盘近两年区域赛真题，整理高频套路与队伍分工",
                "9 月网络赛；同时留意 9 月底前项目 3 与科研的交付"
              ],
              target: "阶段目标：以稳定状态进入 2028 区域赛，冲奖赛季正式开始",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-regional-2",
              kind: "bar",
              key: true,
              short: "区域赛 · 冲银",
              title: "2028 ICPC / CCPC 区域赛 · 冲奖赛季",
              dateLabel: "2028.10 — 2028.12",
              start: "2028-10-01",
              end: "2028-12-31",
              desc: "申请前最重要的竞赛窗口：10–12 月打 ICPC / CCPC 区域赛，目标银牌；但竞赛不是清北入场的硬门槛，条件不匹配就不硬冲。",
              bullets: [
                "目标：至少一场银牌 / 赛区前 20% 的可见成绩，评奖以官方公布为准",
                "与项目 3、论文初稿、申请材料并行：考试 / 申请硬门槛优先，竞赛训练按周降档",
                "每场结束 24 小时内更新竞赛窗口、简历与 300 字复盘",
                "若 9 月网络赛未晋级或 10 月后投入产出失衡，及时收缩，把时间交给 GPA、科研与申请"
              ],
              target: "核心目标：争取银牌；拿不到就体面收缩，GPA / 科研 / 申请优先",
              window: "competitions",
              preset: "ICPC"
            },
            {
              id: "icpc-finale",
              kind: "bar",
              optional: true,
              short: "赛季收官",
              title: "EC-Final / 赛季收官（仅晋级时参加）",
              dateLabel: "2029.01 — 2029.03",
              start: "2029-01-01",
              end: "2029-03-31",
              desc: "若晋级 EC-Final、CCPC Final 或取得其他资格，按要求参赛；否则在 2029.03 前完成竞赛复盘和证书归档，把全部重心交给夏令营申请。",
              bullets: [
                "只参加已获得资格的收官赛，不为刷赛新开训练主线",
                "收集获奖证书 / 榜单截图，更新竞赛窗口与简历",
                "3 月后不再给竞赛加硬指标，转向申请与面试"
              ],
              target: "可选：完赛即止，不增加必须完成的硬指标",
              window: "competitions",
              preset: "ICPC"
            }
          ]
        },
        {
          id: "csp",
          name: "CSP",
          en: "CCF CERTIFICATION",
          sub: "CCF 认证 · 冲 380+",
          tone: "gold",
          items: [
            {
              id: "csp-first",
              kind: "point",
              date: "2027-03-28",
              dateLabel: "2027.03.28 · 预计",
              short: "CSP 首考 · 200+",
              title: "CSP 首考 · 目标 200+",
              desc: "第一次上机先熟悉题型、编译环境与 4 小时节奏：稳拿前两题，再争取第三题的部分分。",
              bullets: [
                "考前 8 周：从 C++ 基础与 STL 切换到历年真题，每周 1 套并严格计时",
                "目标 200+；先保前两题全对，再尝试第三题",
                "官方口径：2026 年第 43 / 44 次均为 13:30–17:30；5 题、每题 100 分、满分 500，可带纸质资料",
                "学院 2027 届推免加分（暂行）：150+ 加 0.15、200+ 加 0.2；200+ 已拿满该项，以当年方案为准"
              ],
              target: "首考目标：200+（达到 2027 届学院 CSP 加分最高档，也是阶段体检）",
              window: "competitions",
              preset: "CSP"
            },
            {
              id: "csp-second",
              kind: "point",
              date: "2027-09-12",
              dateLabel: "2027.09.12 · 预计",
              short: "CSP 二考 · 300+",
              title: "CSP 第二次 · 目标 300+",
              desc: "暑假集训后趁热打铁，把分数推到 300+；开始练习第 3 题稳定 AC、第 4 题拿部分分。",
              bullets: [
                "考前 6 周：每周 1 套真题 + 1 次弱项专题",
                "目标 300+；形成固定的读题与检查流程",
                "与 9 月网络预选赛错峰备考，同周不叠加两场硬仗"
              ],
              target: "目标：300+",
              window: "competitions",
              preset: "CSP"
            },
            {
              id: "csp-third",
              kind: "point",
              date: "2028-03-26",
              dateLabel: "2028.03.26 · 预计",
              short: "CSP 三考 · 350+",
              title: "CSP 第三次 · 目标 350+",
              desc: "大三下开学后的提分点：争取 350+，让 CSP 成为简历、机试与部分院校申请的硬凭证；若把中南大学作为保底，学院 2027 年接收推免通知中 CSP 300+ 可免机试（以当年为准）。",
              bullets: [
                "考前 8 周：每周 1 套真题，错题按知识点归档",
                "保前 3 题 + 第 4 题部分分，练习手写代码与静态查错",
                "已有 300+ 再报；2026 年学院通知写明考后约 5 个工作日出成绩单，提前预留材料更新时间"
              ],
              target: "目标：350+",
              window: "competitions",
              preset: "CSP"
            },
            {
              id: "csp-final",
              kind: "point",
              key: true,
              date: "2028-12-10",
              dateLabel: "2028.12.10 · 预计",
              short: "CSP 收官 · 380+",
              title: "CSP 收官 · 目标 380+",
              desc: "申请材料定稿前最后一次高分机会：目标 380+、冲 400；但校内加分 200+ 已封顶，380+ 主要是面向清北等机试与简历的竞争力证明，若与科研 / 申请冲突可以降档。",
              bullets: [
                "考前 8 周：每周 1 套真题 + 错题回炉，控制每次模拟的节奏",
                "目标 380+、冲 400；前 3 题零失误，第 4 题尽量拿分",
                "校内加分参考：2027 届方案 CSP 150+ 加 0.15、200+ 加 0.2，已是该项上限；别为刷分牺牲科研或申请主线"
              ],
              target: "收官目标：380+（冲 400）；不是校内加分的必要条件",
              window: "competitions",
              preset: "CSP"
            }
          ]
        },
        {
          id: "english",
          name: "英语",
          en: "ENGLISH",
          sub: "CET-6 · 550+",
          tone: "jade",
          items: [
            {
              id: "eng-prep",
              kind: "bar",
              short: "CET-6 备考",
              title: "英语不断线 · CET-6 备考",
              dateLabel: "2026.12 — 2027.05",
              start: "2026-12-01",
              end: "2027-05-31",
              desc: "从现在到首考：每天 30–60 分钟，词汇、听力、阅读和写作轮换；把英语当底线，不挤占整块项目时间。",
              bullets: [
                "每日 30–60 分钟：单词 + 听力 / 阅读交替",
                "每周 1 篇英文技术阅读，同时服务论文线和面试英语",
                "2027.04 起每周 1 套真题，按听力 / 阅读 / 写译弱项回补"
              ],
              target: "首考目标：CET-6 500+（北大计算机学院 2026 夏令营六级门槛 450+；若大一不能报，则 2027.12 首考）"
            },
            {
              id: "cet6-first",
              kind: "point",
              date: "2027-06-19",
              dateLabel: "2027.06 · 首考",
              short: "CET-6 首考 · 500+",
              title: "CET-6 首考 · 目标 500+",
              desc: "若学校允许大一报考，这是第一次关键窗口；目标 500+，高于北大计算机学院 2026 夏令营 CET-6 450+ 的参考门槛，为后续申请留出余量。",
              bullets: [
                "考前 2 周以真题与错题为主，不盲目刷新题",
                "若大一暂不能报考：顺延到 2027.12 首考，2028.06 冲 550+",
                "北大计算机学院 2026 夏令营：CET-6≥450 或 CET-4≥525（或雅思 6.5 / 托福 100 等）；注意成绩取得时间在有效期内"
              ],
              target: "首考目标：500+（北大 CS 营 2026 参考门槛 450+）"
            },
            {
              id: "cet6-retake",
              kind: "point",
              date: "2027-12-18",
              dateLabel: "2027.12 · 刷分",
              short: "CET-6 刷分 · 550+",
              title: "CET-6 刷分 · 目标 550+",
              desc: "若 6 月已达 500+，这次冲 550+；若 6 月未能报考，本次按首考 500+ 对待，2028.06 再冲 550+。",
              bullets: [
                "针对上次最低项做 6 周强化，其余题型保温",
                "目标 550+；同步登记到英语线与个人档案",
                "若已达 550+，可在 2028.06 只安排轻量保温"
              ],
              target: "刷分目标：550+"
            },
            {
              id: "cet6-final",
              kind: "point",
              key: true,
              date: "2028-06-17",
              dateLabel: "2028.06",
              short: "CET-6 550+",
              title: "CET-6 达标 · 申请前最后关键刷分",
              desc: "申请前最后一次大规模刷分窗口，目标 550+；若此前已过 450+，仍建议冲 550+ 增强竞争力；若未达 450 的参考门槛，可在 2028.12 补刷，但不让它挤占申请主线。",
              bullets: [
                "考前 4 周做整套真题，优先补听力与阅读",
                "目标 550+；把成绩单扫描件放入申请材料包",
                "6 月后转入面试英语，不再把四六级当长期主线"
              ],
              target: "关键目标：550+（近年北大 CS 营门槛 450+）"
            },
            {
              id: "eng-interview",
              kind: "bar",
              short: "面试英语 · 口语自述",
              title: "面试英语 · 英文自述与专业口语",
              dateLabel: "2028.10 — 2029.06",
              start: "2028-10-01",
              end: "2029-06-30",
              desc: "把英语从考试分变成面试表达：准备 1 分钟 / 2 分钟英文自述，练习用英文讲清项目 3 与论文。",
              bullets: [
                "每周 1 次口语录音，回听并修改卡顿与发音",
                "项目 / 论文各准备 30 秒、2 分钟两个版本",
                "套磁邮件与面试常见问答用英文打磨"
              ],
              target: "出口：能脱稿讲清 1 个项目 + 1 段科研经历"
            }
          ]
        },
        {
          id: "projects",
          name: "项目",
          en: "PROJECTS",
          sub: "作品集主线 · 4 个项目",
          tone: "clay",
          window: "projects",
          items: [
            {
              id: "project-0",
              kind: "bar",
              short: "P0 · 小 LLM",
              title: "项目 0 · 小 LLM / Transformer",
              dateLabel: "2027.02 — 2027.08",
              start: "2027-02-01",
              end: "2027-08-31",
              desc: "跑通一个小 LLM，理解 tokenizer、attention 与训练闭环，写出第一篇技术博客。",
              bullets: [
                "2–3 月：PyTorch 基础 + 手写 / 复现一个小 Transformer",
                "4–6 月：完成 tokenizer、attention 与最小训练 / 推理闭环",
                "7–8 月：整理 GitHub README，发布第一篇技术博客"
              ],
              target: "交付：可运行 demo + GitHub 仓库 + 技术博客",
              window: "projects"
            },
            {
              id: "project-1",
              kind: "bar",
              short: "P1 · Mini 推理引擎",
              title: "项目 1 · Mini 推理引擎",
              dateLabel: "2027.09 — 2028.01",
              start: "2027-09-01",
              end: "2028-01-31",
              desc: "实现 KV Cache、Continuous Batching 与 Benchmark，读懂 vLLM 源码。",
              bullets: [
                "9–10 月：设计 Mini 推理引擎，完成 KV Cache",
                "10–11 月：Continuous Batching、请求调度与性能测试",
                "12–1 月：补齐 Benchmark、英文 README，整理成作品集页"
              ],
              target: "交付：可复现 Benchmark + 源码 / README",
              window: "projects"
            },
            {
              id: "project-2",
              kind: "bar",
              short: "P2 · 分布式 / 算子",
              title: "项目 2 · 分布式训练 / 算子优化",
              dateLabel: "2028.02 — 2028.08",
              start: "2028-02-01",
              end: "2028-08-31",
              desc: "从 DP / TP 到 Megatron / DeepSpeed，补齐性能分析与算子优化能力。",
              bullets: [
                "2–4 月：分布式基础、DP / TP 与显存 / 带宽分析",
                "5–6 月：读 Megatron / DeepSpeed，做 1–2 个算子优化实验",
                "7–8 月：Benchmark、性能报告与技术博客"
              ],
              target: "交付：可复现实验 + 性能报告 + 技术博客",
              window: "projects"
            },
            {
              id: "project3",
              kind: "bar",
              key: true,
              short: "P3 · RAG / Agent",
              title: "项目 3 · RAG / Agent + Eval + Observability",
              dateLabel: "2028.09 — 2029.04",
              start: "2028-09-01",
              end: "2029-04-30",
              desc: "面向 AI-native 软件工程的核心应用项目：不只做 demo，还要带评测集与可观测性。",
              bullets: [
                "2028.09–10：立项 RAG / Agent，先定义评测集与成功指标",
                "2028.11–12：Eval / Observability、端到端 demo 与公开讲述",
                "2029.01–04：收尾、作品集页与面试讲解稿",
                "按清北面试口径准备：能讲清动机、baseline、指标与个人贡献，预想 5 个追问"
              ],
              target: "交付：可演示系统 + 评测报告 + 面试讲解稿",
              window: "projects"
            }
          ]
        },
        {
          id: "papers",
          name: "论文",
          en: "PAPERS & RESEARCH",
          sub: "阅读 → 复现 → 投稿",
          tone: "plum",
          window: "papers",
          items: [
            {
              id: "paper-reading",
              kind: "bar",
              short: "论文阅读 · 每周摘要",
              title: "论文阅读 · 建立文献地图",
              dateLabel: "2027.10 — 2028.02",
              start: "2027-10-01",
              end: "2028-02-29",
              desc: "从 2027.10 起，每周 1 篇论文摘要计入最低交付；先读经典与目标方向综述，建立自己的文献地图。",
              bullets: [
                "每周 1 篇摘要 + 1 篇英文技术阅读",
                "用 Zotero / 笔记记录问题、方法、实验与局限",
                "每月挑 1 篇做 10 分钟分享（如已进组）"
              ],
              target: "出口：10–15 张论文卡，锁定 2–3 个兴趣问题",
              window: "papers"
            },
            {
              id: "paper-repro",
              kind: "bar",
              short: "复现 · 找问题",
              title: "论文复现 · 找到一个可做的问题",
              dateLabel: "2028.03 — 2028.08",
              start: "2028-03-01",
              end: "2028-08-31",
              desc: "结合实验室与项目 2，选 1 个强 baseline 做复现，从失败案例和指标缺口里找一个小而具体的研究问题。",
              bullets: [
                "复现 1 个强 baseline，跑通指标与实验记录",
                "写下 1 页 problem statement，和导师 / 师兄师姐确认",
                "把复现过程整理成可公开的复现报告"
              ],
              target: "出口：1 份复现实验报告 + 1 个可验证的问题",
              window: "papers"
            },
            {
              id: "paper-draft",
              kind: "bar",
              short: "技术报告 / 初稿",
              title: "技术报告 / 论文初稿",
              dateLabel: "2028.09 — 2028.12",
              start: "2028-09-01",
              end: "2028-12-31",
              desc: "把复现和实验沉淀为技术报告或论文初稿：先写清问题与贡献，再补齐主实验。",
              bullets: [
                "2028.10：技术报告，明确问题、方法与初步结果",
                "2028.11：完成主实验与图表，补 ablation / 案例分析",
                "2028.12：初稿，按 Abstract → Intro → Method → Experiments 推进",
                "按代表作标准打磨：清北 CS 专业面试占比高，要能讲清问题、方法、实验与个人贡献"
              ],
              target: "出口：技术报告 / 论文初稿 v1",
              window: "papers"
            },
            {
              id: "paper-polish",
              kind: "bar",
              short: "打磨定稿",
              title: "打磨 · 预印本 / 投稿版",
              dateLabel: "2029.01 — 2029.02",
              start: "2029-01-01",
              end: "2029-02-28",
              desc: "集中补实验、收紧论证、统一图表与引用，形成可公开的预印本或投稿版本。",
              bullets: [
                "补最关键的一组实验，不再无限开新坑",
                "请导师 / 师兄师姐读一遍，按意见收紧故事线",
                "整理代码、图表、复现实验说明与一页 summary"
              ],
              target: "出口：预印本 / 投稿版 PDF + 项目页",
              window: "papers"
            },
            {
              id: "paper-submit",
              kind: "point",
              key: true,
              date: "2029-03-15",
              dateLabel: "2029.03 · 关键",
              short: "投稿 / 预印本",
              title: "论文投稿 / 预印本",
              desc: "把成果变成可核验的材料：选定期刊 / 会议或 arXiv，按格式投稿或发布预印本，并同步到简历与作品集。",
              bullets: [
                "与导师确认作者顺序、目标会议 / 期刊与投稿策略",
                "准备预印本 / 投稿版 PDF 和一页 summary",
                "校内加分参考（2027 届暂行方案）：CCF-A 1.0、SCI / EI 一作最高 0.5、CSCD 0.25、其他期刊 0.05；以当年目录与审核为准",
                "同步到论文窗口、CV 与个人档案；不以水刊凑数，不把录用当保研前提"
              ],
              target: "出口：1 次正式投稿或预印本（不把录用当保研前提）",
              window: "papers"
            }
          ]
        },
        {
          id: "apply",
          name: "申请",
          en: "APPLICATION",
          sub: "夏令营 · 预推免 · 九推",
          tone: "ink",
          items: [
            {
              id: "apply-schools",
              kind: "bar",
              short: "选校文书",
              title: "选校清单 · 文书启动",
              dateLabel: "2028.11 — 2028.12",
              start: "2028-11-01",
              end: "2028-12-31",
              desc: "2028.11 形成清北相关项目 + 冲 5–8 / 稳 8–10 / 保 3–5 的选校清单；12 月完成简历初稿、作品集骨架与推荐人摸底。",
              bullets: [
                "按院系列表：导师方向、往年考核形式、英语门槛与材料清单（清北不同院系差异大）",
                "12 月：简历初稿、作品集目录、读目标导师论文；列 2 位副教授及以上推荐人候选",
                "每月最后一周更新一次，保留版本记录"
              ],
              target: "出口：分档选校表 + 简历 v1 + 推荐人候选清单",
              nav: "targets"
            },
            {
              id: "apply-materials",
              kind: "bar",
              short: "材料定稿",
              title: "PS / CV / 推荐信 · 材料定稿",
              dateLabel: "2029.01 — 2029.02",
              start: "2029-01-01",
              end: "2029-02-28",
              desc: "1 月完成 PS / CV 与作品集；2 月联系推荐人、准备前五学期正式成绩单、英语证明与科研材料。清北通常需要 2 封副教授及以上专家推荐信。",
              bullets: [
                "PS 用一条主线串起项目 0→3 与科研经历，并按不同院系模板改写",
                "CV 控制在一页，能量化就量化（指标、排名、链接）",
                "2 月：推荐信 2–3 封、成绩单 / 英语证明 / 获奖科研材料扫描归档",
                "英语证明注意有效期；北大 CS 营 2026 要求 CET-6≥450 或 CET-4≥525（以申请当年通知为准）"
              ],
              target: "出口：一套可投递的清北等院系材料包",
              nav: "targets"
            },
            {
              id: "apply-outreach",
              kind: "bar",
              key: true,
              short: "套磁投递",
              title: "套磁启动 · 夏令营分批投递",
              dateLabel: "2029.03 — 2029.05",
              start: "2029-03-01",
              end: "2029-05-31",
              desc: "3 月主动联系方向匹配导师（不要等到 4 月）；4–5 月按各院系通知分批投递。不要把所有学校压在 4 月：北大计算机学院 2026 年夏令营 6 月 1–15 日报名、7 月 4–7 日营期。",
              bullets: [
                "3 月：套磁 10–15 位方向匹配导师，每封邮件针对其论文，不群发",
                "3 月：推荐信、PS、CV、作品集定稿；论文投稿 / 预印本",
                "4–5 月：第一批夏令营集中投递；建立‘院校 / 项目 / 截止时间 / 材料版本’表",
                "6 月：补投仍开放的院系（参考：北大 CS 营 6.1–6.15 17:00）；每周跟进套磁一次"
              ],
              target: "出口：分批投递 15–20 个夏令营 / 预推免 + 清北相关项目单列 + 套磁跟进表",
              nav: "targets"
            },
            {
              id: "apply-season",
              kind: "bar",
              key: true,
              short: "面试季 · 九推确认",
              title: "夏令营 / 预推免考核 · 校内资格 · 系统确认",
              dateLabel: "2029.06 — 2029.10",
              start: "2029-06-01",
              end: "2029-10-31",
              desc: "6–7 月：北大 CS 营等夏令营与清华系报名；7–9 月：清北等院系预推免 / 综合考核；9 月上中旬：中南大学校内推免遴选；9 月中下旬–10 月：教育部系统填报与待录取确认。",
              bullets: [
                "6 月下旬–7 月：每场笔试 / 机试 / 面试后 24 小时内复盘；清北常含上机或专业面试",
                "7 月：清华系推免报名（2027 为 7.1 10:00–7.28 15:00），准备个人陈述、2 封专家推荐信、成绩单与外语证明",
                "8–9 月：目标院校预推免 / 综合考核；清华计算机系 2027 综合考核 = 上机 20% + 综合能力面试 5% + 专业面试 75%；北大 2027 校本部申报 9.1–9.8",
                "9 月上中旬：中南大学校内资格遴选；2027 届为 9.10 17:00 成绩锁定 / 学术答辩 → 9.12 前预推免候选公示 → 9.17 前正式名单",
                "9 月下旬–10 月：教育部系统报考、复试与待录取确认（2027 届要求 9.21 前报考）；10 月后大四课程不挂、毕设达良或 80+"
              ],
              target: "出口：清北等目标院校 offer / 待录取 + 中南大学推免资格 + 系统确认；大四复审不翻车",
              nav: "targets"
            }
          ]
        }
      ]
    },

    policy: {
      updatedAt: "2026-12-17",
      intro: "以 2026-12-17 能访问的官网公开文件校准。校内文件严格区分“当前适用”与“最近年度参考”；清北采用最近年度口径。你是 2026 级（2030 届），年度细则与 2030 年招生通知尚未发布，最终以当年通知为准。",
      foot: "特别注意：计算机学院 2027 届细则面向 2023 级，仍引用旧试行办法的“前 35%”；校级 46 号文已明确 2024 级及以后适用“前 40%”。不要把 2027 届的 35% 当作 2026 级的资格线，也不要把校内加分理解为清北录取加分。",
      facts: [
        {
          id: "eligibility",
          no: "01",
          tone: "jade",
          kicker: "校内资格 · 2024 级及以后适用",
          title: "前 40% 是资格线，不是清北竞争力",
          points: [
            "校级现行文件：中大教字〔2024〕46 号。学业成绩（含全校性选修课）加权平均裸分须在本专业应届生中排名前 40%。",
            "须完成前 3 年培养方案全部教学环节并取得合格成绩；有课程不及格会卡资格，体育课 / 体测等环节也不能掉以轻心。",
            "无考试作弊、学术不端、违法违纪处分记录；外语能力达到学校授予学士学位要求。"
          ],
          sourceIds: ["csu-2024-46", "csu-mailbox-pe"]
        },
        {
          id: "score",
          no: "02",
          tone: "gold",
          kicker: "校内遴选 · 学业 + 专项评价",
          title: "综合分先看学业，加分有上限",
          points: [
            "综合成绩 = 学业成绩（满分 100）+ 专项评价成绩；学业裸分是主体，专项评价按项目和当年细则审核公示。",
            "学院 2027 届加分方案（暂行）参考：CSP 150+ 加 0.15、200+ 加 0.2；CCF-A 论文 1.0、SCI / EI 一作最高 0.5；各类加分总分上限 2.5。",
            "论文、竞赛须可核验，并符合当年认定目录、署名与代表作要求；2026 级的加分标准以 2029 年学院方案为准。"
          ],
          sourceIds: ["cse-2027-rules", "cse-2027-bonus"]
        },
        {
          id: "september",
          no: "03",
          tone: "ink",
          kicker: "2029.09 倒排 · 以当年通知为准",
          title: "9 月 10 日前后锁定，9 月中下旬确认",
          points: [
            "2027 届：9.10 17:00 成绩锁定并学术答辩 → 9.12 前预推免候选公示（含替补，不少于 7 天）→ 9.17 前正式名单 → 9.21 前教育部系统报考。",
            "2026 届：9.11 12:00 成绩锁定，9.9–12 遴选并公示，9.13 前报送；不同年份日期会变。",
            "2029 年预留：前五学期正式成绩单、英语证明、个人陈述、2 封专家推荐信；9 月上旬不要安排与校内答辩冲突的行程。"
          ],
          sourceIds: ["csu-bksy-2027-pre", "cse-2027-rules", "csu-bksy-2027-quota"]
        },
        {
          id: "targets",
          no: "04",
          tone: "rust",
          kicker: "清北口径 · 最近年度参考",
          title: "清北看重面试、科研与编程能力",
          points: [
            "北大计算机学院 2026 夏令营：6.1–6.15 17:00 报名、7.4–7.7 营期；英语门槛 CET-6≥450 或 CET-4≥525（或雅思 6.5 / 托福 100 等）。",
            "清华计算机系 2027 推免：7.1–7.28 报名，材料审查按计划 150%–200% 入围；综合考核 = 上机 20% + 综合能力面试 5% + 专业面试 75%。",
            "校内加分只作用于中南大学推免资格，不等于清北录取加分；清北还看 GPA、科研 / 项目能否讲清、上机与专业面试及院系当年要求。"
          ],
          sourceIds: ["pku-cs-camp-2026", "pku-2027-tuimian", "thu-2027-apply", "thu-cs-2027-assessment"]
        }
      ],
      sources: [
        {
          id: "csu-2024-46",
          group: "中南大学 · 校级与本科生院",
          label: "《中南大学推荐优秀应届本科毕业生免试攻读硕士学位研究生资格的管理办法》（中大教字〔2024〕46 号）",
          meta: "2024-09-07 · 第 17 条：2024 级及以后适用",
          url: "https://see.csu.edu.cn/__local/6/C0/4D/14F676850DD40502940D5176EA5_5A215F97_3A6E6.pdf"
        },
        {
          id: "csu-bksy-2027-pre",
          group: "中南大学 · 校级与本科生院",
          label: "本科生院：关于做好 2027 届推免工作的预通知",
          meta: "2026-09-09 · 9.10 17:00 成绩锁定；公示与报送节点",
          url: "https://oa.csu.edu.cn/con/PDFPage?YWMC=ZNDX_ZHBG_GGTZ&JLNM=1B072F9539DC4429811EDED243F9FB93"
        },
        {
          id: "csu-bksy-2027-quota",
          group: "中南大学 · 校级与本科生院",
          label: "本科生院：关于下达 2027 届推免推荐指标的通知",
          meta: "2026-09-11 · 9.21 前完成教育部系统报考",
          url: "https://oa.csu.edu.cn/con/PDFPage?YWMC=ZNDX_ZHBG_GGTZ&JLNM=1AF0D86C0E8D4BABAE194E1F8CD160E2"
        },
        {
          id: "csu-bksy-2026-notice",
          group: "中南大学 · 校级与本科生院",
          label: "本科生院：关于做好 2026 届推免工作的通知（软件工程指标参考）",
          meta: "2025-09-12 · 2026 届软件工程：35 面上 + 3 建设 + 1 工程硕博",
          url: "https://oa.csu.edu.cn/con/PDFPage?YWMC=ZNDX_ZHBG_GGTZ&JLNM=8BD255051BB940E19B35ECC9BC4FA84E"
        },
        {
          id: "csu-mailbox-pe",
          group: "中南大学 · 校级与本科生院",
          label: "本科生院信箱答复：推免与体测挂科",
          meta: "2025-09-18 · 体育 / 体测等培养环节须合格",
          url: "https://oa.csu.edu.cn/mailbox/NoAuth/MailInInfo?XXLX=02&id=583253DD29D84BEBBD4B76BAD8547C24"
        },
        {
          id: "cse-2027-rules",
          group: "中南大学 · 计算机学院",
          label: "计算机学院：2027 届优秀应届本科毕业生推免工作实施细则",
          meta: "2026-09-10 · 工作流程参考；35% 为 2023 级旧口径",
          url: "https://cse.csu.edu.cn/__local/3/64/E1/251DD3554A849C28458F9438BB7_3BA62877_251BF.pdf"
        },
        {
          id: "cse-2027-bonus",
          group: "中南大学 · 计算机学院",
          label: "计算机学院：推免加分方案（暂行）（2027 届细则附件）",
          meta: "CSP 150+ 0.15 / 200+ 0.2；各类加分总分上限 2.5",
          url: "https://cse.csu.edu.cn/system/_content/download.jsp?urltype=news.DownloadAttachUrl&owner=1556422056&wbfileid=15429949"
        },
        {
          id: "cse-csp44",
          group: "中南大学 · 计算机学院",
          label: "计算机学院：关于组织学生参加第 44 次 CCF-CSP 认证的通知",
          meta: "2026-11-16 · 12.13 13:30–17:30；5 题 / 500 分；考后约 5 个工作日出成绩",
          url: "https://cse.csu.edu.cn/info/1040/11715.htm"
        },
        {
          id: "cse-2027-admission",
          group: "中南大学 · 计算机学院",
          label: "计算机学院：2027 年推荐优秀应届本科毕业生免试攻读研究生考核录取工作通知",
          meta: "2026-09-07 · CCF CSP 300+ 可免学院机试（以当年通知为准）",
          url: "https://cse.csu.edu.cn/__local/0/6A/5D/F1A355E8026674388A3566A3CDC_C27D323A_2268D.pdf"
        },
        {
          id: "thu-2027-apply",
          group: "清华大学",
          label: "清华大学：2027 年接收优秀应届本科毕业生免试攻读研究生报名的通知",
          meta: "2026-06-18 · 系统 7.1 10:00–7.28 15:00；2 封专家推荐信",
          url: "https://yz.tsinghua.edu.cn/info/1024/3234.htm"
        },
        {
          id: "thu-cs-2027-assessment",
          group: "清华大学",
          label: "清华大学计算机科学与技术系：2027 年硕士推免生考核及录取办法",
          meta: "2026-08-21 · 上机 20% + 综合能力面试 5% + 专业面试 75%",
          url: "https://www.cs.tsinghua.edu.cn/__local/A/E5/1E/25B0BC7FF958106B573533962A8_2C6CFFD3_1B7E1.pdf"
        },
        {
          id: "pku-cs-camp-2026",
          group: "北京大学",
          label: "北京大学计算机学院：关于举办 2026 年优秀大学生夏令营的通知",
          meta: "2026-05-29 · 6.1–6.15 17:00 报名；7.4–7.7 营期；CET-6 450+",
          url: "https://cs.pku.edu.cn/info/1022/5820.htm"
        },
        {
          id: "pku-2027-tuimian",
          group: "北京大学",
          label: "北京大学：2027 年接收推荐免试研究生办法（校本部）",
          meta: "2026-08-31 · 9.1 10:00–9.8 10:00 网上申报",
          url: "https://admission.pku.edu.cn/docs/20260831123041610549.pdf"
        }
      ]
    }
  };
})(window);
