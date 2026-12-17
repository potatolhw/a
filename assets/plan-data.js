/* 研途 · 保研规划台 —— 计划数据
 * 所有计划内容来自用户提供的信息；周次日期由 app.js 依校历近似排布。
 */
(function (global) {
  "use strict";

  global.BAOYAN_PLAN = {
    version: 1,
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
          "GPA 前三，底线前 5%",
          "CET-6 500+（或至少已考）",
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
          "GPA 前三",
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
          "论文 / 技术报告与作品集",
          "完成 15–20 个夏令营投递",
          "争取优营，拿到理想 offer",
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
        "选校清单：冲 5–8 / 稳 8–10 / 保 3–5",
        "项目 3；套磁名单",
        "英语；月度复盘"
      ],
      "2028-12": [
        "CET-6 最后刷分",
        "论文 / 技术报告初稿",
        "简历初稿；作品集",
        "期末复习"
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
        "夏令营预热；套磁",
        "推荐信；读导师论文",
        "论文投稿 / 预印本",
        "简历 / PS / 作品集定稿"
      ],
      "2029-04": [
        "投 5–8 个夏令营",
        "投 5–8 个；机试",
        "投 5–8 个；面试模拟",
        "套磁跟进；材料更新"
      ],
      "2029-05": [
        "入营通知；面试模拟",
        "英语自述；项目 3",
        "保持 GPA；期末复习",
        "期末复习"
      ],
      "2029-06": [
        "期末考试",
        "夏令营 PPT / 项目介绍",
        "期末；early camp",
        "夏令营入营；项目介绍"
      ],
      "2029-07": [
        "夏令营：机试 / 面试",
        "夏令营：面试复盘",
        "争取优营",
        "记录结果；选 offer"
      ],
      "2029-08": [
        "预推免申请；套磁",
        "预推免面试",
        "预推免；补投",
        "九推准备"
      ],
      "2029-09": [
        "九推；推免系统",
        "确认 offer",
        "选导师；保研结束",
        "提前进组；毕业论文选题"
      ],
      "2029-10": [
        "系统确认",
        "实习 / 科研",
        "论文 / 项目",
        "月度复盘"
      ]
    },

    focusOverrides: {
      "2026-12-W3": [
        "列期末复习清单，保 GPA",
        "建 GitHub / 博客，整理已有作业项目",
        "读《CSAPP》前 2–3 章",
        "查中南大学软件学院推免细则、CET 报名资格",
        "每天 30 min 英语",
        "周日复盘"
      ]
    },

    dailyHabits: [
      "30–60 min 英语",
      "1–2h 编程 / 数学",
      "23:30 前睡"
    ],

    weeklyRhythm: [
      {
        day: "周一",
        en: "MON",
        name: "课程优先",
        tone: "ink",
        items: ["白天正常课程", "晚间 30–60 min 英语", "1–2h 编程 / 数学"],
        weekend: false
      },
      {
        day: "周二",
        en: "TUE",
        name: "算法 / 系统 / 论文",
        tone: "jade",
        items: ["晚间 1.5–2h 轮换", "算法题 · 系统课 · 论文 三选一"],
        weekend: false
      },
      {
        day: "周三",
        en: "WED",
        name: "实验室 / 项目同步",
        tone: "clay",
        items: ["进组后：组会或项目同步", "未进组：项目推进 / 补进度"],
        weekend: false
      },
      {
        day: "周四",
        en: "THU",
        name: "算法 / 系统 / 论文",
        tone: "jade",
        items: ["与周二轮换", "算法题 · 系统课 · 论文 三选一"],
        weekend: false
      },
      {
        day: "周五",
        en: "FRI",
        name: "课程收尾",
        tone: "ink",
        items: ["白天正常课程", "整理本周待办", "轻量推进项目"],
        weekend: false
      },
      {
        day: "周六",
        en: "SAT",
        name: "整块项目时间",
        tone: "clay",
        items: ["4–6 小时整块投入", "项目 / 竞赛 / 科研推进"],
        weekend: true
      },
      {
        day: "周日",
        en: "SUN",
        name: "复盘 + 下周计划",
        tone: "gold",
        items: ["2 小时复盘 + 下周计划", "1 篇论文摘要（2027.10 起）", "1 次运动"],
        weekend: true
      }
    ],

    weeklyOutputs: [
      { id: "algo", label: "1 个算法专题（10–15 题）", sub: "算法题保持手感" },
      { id: "commit", label: "1 次 GitHub commit / PR", sub: "让进度留下痕迹" },
      { id: "paper", label: "1 篇论文摘要", sub: "2027.10 起计入", startsWeek: "2027-10-W1" },
      { id: "reading", label: "1 篇英文技术阅读", sub: "论文 / 文档 / 技术博客" },
      { id: "exercise", label: "1 次运动", sub: "给长期主义充电" },
      { id: "review", label: "1 次周复盘", sub: "周日 30 分钟" }
    ],

    conflictOrder: ["GPA / 考试", "保研材料", "科研 / 项目", "竞赛", "其他"],

    specialRules: [
      {
        title: "考试前两周",
        text: "项目降到每周 2 小时，优先保 GPA 与考试；考后再补回来。"
      },
      {
        title: "竞赛前两周",
        text: "集中训练，赛后补课；不要同时开新的主线项目。"
      }
    ],

    timeBudget: "工作日晚上 1.5–2h × 4–5 天 · 周六 4–6h · 周日 2–3h；合计约 12–18h / 周，考试周降至 4–6h。",

    keyReminders: [
      {
        id: "cet6-first",
        tag: "英语",
        short: "CET-6 首考",
        title: "CET-6 首考",
        detail: "目标 500+。若学校不允许大一报考，顺延到大二上。",
        from: "2027-06-W1",
        to: "2027-06-W1",
        tone: "gold",
        phase: "english"
      },
      {
        id: "cet6-retake",
        tag: "英语",
        short: "CET-6 刷分",
        title: "CET-6 刷分",
        detail: "目标 550+，为夏令营与预推免留足英语筹码。",
        from: "2027-12-W1",
        to: "2027-12-W1",
        tone: "gold",
        phase: "english"
      },
      {
        id: "cet6-final",
        tag: "英语",
        short: "CET-6 550+",
        title: "CET-6 最后关键刷分",
        detail: "目标 550+；这是申请前最后一次关键刷分。",
        from: "2028-06-W1",
        to: "2028-06-W1",
        tone: "gold",
        phase: "english"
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
        phase: "project"
      },
      {
        id: "outreach",
        tag: "套磁",
        short: "开始套磁",
        title: "开始套磁",
        detail: "主动联系导师，不要等到 4 月。",
        from: "2029-03-W1",
        to: "2029-03-W1",
        tone: "rust",
        phase: "apply"
      },
      {
        id: "camp-apply",
        tag: "夏令营",
        short: "夏令营投递",
        title: "夏令营集中投递",
        detail: "4 周内投递 15–20 个夏令营；按冲刺 / 稳妥 / 保底分层。",
        from: "2029-04-W1",
        to: "2029-04-W4",
        tone: "rust",
        phase: "apply"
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
        phase: "apply"
      },
      {
        id: "pre-recommend",
        tag: "预推免",
        short: "预推免",
        title: "预推免",
        detail: "保持材料更新，继续套磁与补投，复盘每场面试。",
        from: "2029-08-W1",
        to: "2029-08-W4",
        tone: "ink",
        phase: "apply"
      },
      {
        id: "system",
        tag: "九推",
        short: "九推确认",
        title: "九推 / 推免系统",
        detail: "确认 offer，按要求完成系统填报与接收。",
        from: "2029-09-W1",
        to: "2029-09-W2",
        tone: "dark",
        phase: "apply"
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
        title: "本校推免资格",
        items: [
          "排名保持前 3，底线前 5%",
          "无违纪记录",
          "英语成绩达到学院要求",
          "综合测评以学院当年文件为准"
        ],
        note: "以中南大学软件学院当年推免细则为准；每学期核对一次。"
      },
      target: {
        eyebrow: "TARGET PROFILE",
        title: "目标院校常见要求",
        items: [
          "985 / 211 背景（中南大学满足多数院校门槛）",
          "专业排名与本科成绩单",
          "CET-6 成绩",
          "科研 / 项目 / 竞赛经历",
          "部分院系有机试 / 面试",
          "直博、学硕、专硕要求不同"
        ],
        note: "不同院系差异较大，最终以目标院校当年招生简章与导师方向为准。"
      },
      timeline: {
        eyebrow: "APPLICATION",
        title: "申请时间轴",
        items: [
          { date: "2028.12–2029.04", text: "准备材料" },
          { date: "2029.03–05", text: "套磁" },
          { date: "2029.05–07", text: "夏令营" },
          { date: "2029.08–09", text: "预推免" },
          { date: "2029.09–10", text: "九推 / 推免系统" }
        ],
        note: "2029.04 集中投递，2029.06–07 面试；与关键周提醒联动。"
      }
    },

    materials: [
      { id: "rules", label: "学院推免细则 / 综合测评办法", sub: "大一就查清楚，每学期复核" },
      { id: "transcript", label: "成绩单 / 排名证明", sub: "每个学期更新" },
      { id: "cet", label: "CET 成绩单", sub: "扫描件 + 电子版" },
      { id: "resume", label: "简历 / CV", sub: "每月最后一周更新" },
      { id: "ps", label: "个人陈述（PS）", sub: "按项目与方向迭代" },
      { id: "recommend", label: "推荐信（2–3 封）", sub: "提前联系老师" },
      { id: "portfolio", label: "作品集 / GitHub / 博客", sub: "项目 0–3 持续沉淀" },
      { id: "paper", label: "论文 / 技术报告 / 预印本", sub: "项目 3 产出" },
      { id: "awards", label: "竞赛 / 开源贡献记录", sub: "ACM、系统赛、开源之夏 / GSoC" },
      { id: "forms", label: "夏令营申请材料包", sub: "各校申请表与证明材料" },
      { id: "test", label: "机试 / 面试题库与复盘", sub: "每场面试后 24h 内复盘" }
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
    ]
  };
})(window);
