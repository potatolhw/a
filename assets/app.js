/* 本科升学规划台 —— 交互与渲染
 * 无依赖、离线优先；所有进度保存在浏览器 localStorage。
 */
(function () {
  "use strict";

  const PLAN = window.BAOYAN_PLAN;
  if (!PLAN) {
    document.body.innerHTML = '<div class="noscript">计划数据未加载，请检查 assets/plan-data.js。</div>';
    return;
  }

  const STORAGE_KEY = "undergrad.planner.v1";
  const LEGACY_STORAGE_PATTERN = /^[a-z0-9]+\.baoyan\.planner\.v1$/i;
  const APP_NAME = "本科升学规划";
  const PAGE_IDS = ["dashboard", "weekly", "roadmap", "targets"];
  const PAGE_TITLES = {
    dashboard: "总览",
    weekly: "周节奏",
    roadmap: "月度路线",
    targets: "目标与档案"
  };
  const DAY_NAMES = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const RHYTHM_WEEKDAYS = [
    { day: "周一", en: "MON" },
    { day: "周二", en: "TUE" },
    { day: "周三", en: "WED" },
    { day: "周四", en: "THU" },
    { day: "周五", en: "FRI" },
    { day: "周六", en: "SAT" },
    { day: "周日", en: "SUN" }
  ];
  const DAY_MS = 86400000;
  const BUFFER_TEXT = "缓冲周：补进度 / 清尾未完成事项，不排新主线";
  const BUFFER_FOCUS = "缓冲周：补进度 / 清尾未完成事项，不排新主线";
  const REVIEW_FIELDS = [
    { key: "gpa", label: "GPA / 课程", hint: "本周课程有没有掉队？作业 / 实验是否按时？", placeholder: "课程进度、作业、考试安排…" },
    { key: "project", label: "项目 / 科研", hint: "本周交付了什么？下周必须完成的一个小目标是什么？", placeholder: "交付、卡点、下一步…" },
    { key: "english", label: "英语 / 论文", hint: "本周读了几篇？有没有写摘要？", placeholder: "阅读、摘要、英语训练…" },
    { key: "next", label: "下周三大事", hint: "只写 3 件最重要的事，周一先做。", placeholder: "1. …\n2. …\n3. …" }
  ];
  const PROFILE_FIELDS = [
    { key: "gpa", label: "加权 GPA", placeholder: "待补充", hint: "冲清北：专业前 3；校内资格线：前 40%（2024 级起）", type: "input" },
    { key: "rank", label: "专业排名", placeholder: "3 / 180", hint: "模板 3 / 180；每学期核对；校内资格线前 40%", type: "input" },
    { key: "cet4", label: "CET-4", placeholder: "待补充", hint: "如允许：2026.12 首考；北大 CS 营 2026 参考线 525+", type: "input" },
    { key: "cet6", label: "CET-6", placeholder: "待补充", hint: "首考 500+ → 最终 550+；北大 CS 营 2026 参考线 450+", type: "input" },
    { key: "languageOther", label: "雅思 / 托福", placeholder: "待补充 / 可选", hint: "北大 CS 营 2026 接受雅思 6.5 / 托福 100+（注意有效期）", type: "input" },
    { key: "experience", label: "科研 / 竞赛 / 实习", placeholder: "暂无 / 待补充", hint: "项目、论文、竞赛可在总览三个窗口详细编辑；这里写概要", type: "textarea" },
    { key: "directions", label: "意向方向", placeholder: "待补充", hint: "AI 系统 / LLM Infra / AI-native SE", type: "input" }
  ];
  const PROFILE_FIELD_MAP = new Map(PROFILE_FIELDS.map((field) => [field.key, field]));
  const ACHIEVEMENT_KINDS = ["projects", "papers", "competitions"];
  const ACHIEVEMENT_CONFIG = {
    projects: {
      label: "项目",
      windowTitle: "项目窗口",
      en: "PROJECTS",
      eyebrow: "PROJECT WINDOW · 作品集主线",
      unit: "项",
      recordLabel: "项目",
      listTitle: "我的项目",
      newButton: "新建项目",
      newTitle: "新建项目",
      addButton: "添加项目",
      saveButton: "保存修改",
      intro: "4 条规划主线已预置为起点。把角色、状态和成果改成真实进度，规划才会慢慢长成作品集。",
      fields: [
        { key: "title", label: "项目名称", type: "text", placeholder: "例如：Mini 推理引擎", span: 2, required: true },
        { key: "role", label: "我的角色", type: "text", placeholder: "独立开发 / 核心成员 / 负责人", span: 1 },
        { key: "period", label: "时间", type: "text", placeholder: "2027.09 — 2028.01", span: 1 },
        { key: "status", label: "进度", type: "select", options: ["规划中", "进行中", "已完成", "已暂停"], span: 1 },
        { key: "stack", label: "技术栈 / 关键词", type: "text", placeholder: "PyTorch · vLLM · Benchmark", span: 1 },
        { key: "summary", label: "项目简介", type: "textarea", placeholder: "它解决什么问题？你做了什么？", span: 2, rows: 3 },
        { key: "outcome", label: "我的成果 / 亮点", type: "textarea", placeholder: "可量化成果、Demo、Benchmark、开源数据、博客…", span: 2, rows: 3 },
        { key: "link", label: "链接（可选）", type: "text", placeholder: "GitHub / Demo / 技术博客 URL", span: 2 }
      ]
    },
    papers: {
      label: "论文",
      windowTitle: "论文窗口",
      en: "PAPERS & RESEARCH",
      eyebrow: "PAPER WINDOW · 科研产出",
      unit: "篇",
      recordLabel: "论文 / 技术报告",
      listTitle: "我的论文与报告",
      newButton: "新建论文",
      newTitle: "新建论文 / 技术报告",
      addButton: "添加论文",
      saveButton: "保存修改",
      intro: "只记录真实的论文、技术报告、预印本或投稿进展。还没开始时，先在时间线的论文线上推进。",
      fields: [
        { key: "title", label: "论文 / 技术报告题目", type: "text", placeholder: "题目暂定也可以，先记下来", span: 2, required: true },
        { key: "authors", label: "作者 / 顺序", type: "text", placeholder: "张三, 李四, 导师姓名", span: 1 },
        { key: "venue", label: "会议 / 期刊 / 预印本", type: "text", placeholder: "目标会议 / 期刊 / arXiv", span: 1 },
        { key: "date", label: "时间", type: "text", placeholder: "2029.03", span: 1 },
        { key: "status", label: "状态", type: "select", options: ["在写", "已预印本", "已投稿", "已录用", "已发表", "其他"], span: 1 },
        { key: "summary", label: "摘要 / 核心贡献", type: "textarea", placeholder: "一句话写清问题、方法与贡献…", span: 2, rows: 3 },
        { key: "link", label: "论文 / DOI / arXiv 链接（可选）", type: "text", placeholder: "https://arxiv.org/abs/…", span: 2 }
      ]
    },
    competitions: {
      label: "竞赛",
      windowTitle: "竞赛窗口",
      en: "COMPETITIONS",
      eyebrow: "CONTEST WINDOW · 竞赛与认证",
      unit: "项",
      recordLabel: "竞赛 / 认证",
      listTitle: "我的竞赛与认证",
      newButton: "新建竞赛记录",
      newTitle: "新建竞赛 / 认证记录",
      addButton: "添加竞赛记录",
      saveButton: "保存修改",
      intro: "只记录真实的参赛与认证结果。ICPC / CCPC 与 CSP 的目标在时间线里，这里留给已经发生或正在推进的成果。",
      fields: [
        { key: "title", label: "竞赛 / 认证名称", type: "text", placeholder: "2028 ICPC 亚洲区域赛 · XX站 / CSP 2028.12", span: 2, required: true },
        { key: "category", label: "类别", type: "select", options: ["ICPC", "CCPC", "CSP", "其他"], span: 1 },
        { key: "award", label: "奖项 / 成绩", type: "text", placeholder: "银牌 / 380 分 / 区域赛第 X 名", span: 1 },
        { key: "date", label: "时间", type: "text", placeholder: "2028.12", span: 1 },
        { key: "status", label: "状态", type: "select", options: ["备赛中", "已报名", "已参赛", "已获奖", "已认证", "其他"], span: 1 },
        { key: "team", label: "队伍 / 角色", type: "text", placeholder: "队名 · 队长 / 队员；CSP 可填「个人」", span: 2 },
        { key: "summary", label: "经历 / 复盘", type: "textarea", placeholder: "过题数、排名、罚时、三条复盘…", span: 2, rows: 3 },
        { key: "link", label: "证书 / 榜单链接（可选）", type: "text", placeholder: "https://…", span: 2 }
      ]
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function isIOSDevice() {
    const userAgent = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function isStandaloneDisplay() {
    return window.navigator.standalone === true ||
      (typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches);
  }

  function shouldShowIOSInstallHint() {
    if (iosHintDismissed || !isIOSDevice() || isStandaloneDisplay()) return false;
    const userAgent = navigator.userAgent || "";
    if (!/Safari/.test(userAgent)) return false;
    return !/(CriOS|FxiOS|EdgiOS|OPiOS|GSA|DuckDuckGo|FBAN|FBAV|Instagram|Line|MicroMessenger|QQ)/i.test(userAgent);
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[character];
    });
  }

  function pad2(number) {
    return String(number).padStart(2, "0");
  }

  function startOfDay(date) {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    return result;
  }

  function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    result.setHours(0, 0, 0, 0);
    return result;
  }

  function mondayOf(date) {
    const result = startOfDay(date);
    result.setDate(result.getDate() - ((result.getDay() + 6) % 7));
    return result;
  }

  function formatMD(date) {
    return `${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
  }

  function formatYMD(date) {
    return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
  }

  function daysBetween(start, end) {
    return Math.round((startOfDay(end).getTime() - startOfDay(start).getTime()) / DAY_MS);
  }

  function parseISODate(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    date.setHours(0, 0, 0, 0);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatYearMonth(date) {
    return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}`;
  }

  function monthIndex(date) {
    return date.getFullYear() * 12 + date.getMonth();
  }

  function formatDateTime(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return `${pad2(date.getMonth() + 1)}.${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  }

  function monthKeyOf(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
  }

  function splitSemicolon(text) {
    return String(text || "")
      .split(/[；;]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function weekrange(week) {
    return `${formatMD(week.monday)}–${formatMD(week.sunday)}`;
  }

  function weekFullRange(week) {
    return `${formatYMD(week.monday)} – ${formatYMD(week.sunday)}`;
  }

  function weekName(week) {
    return `${week.monthLabel} 第 ${week.weekNo} 周`;
  }

  /* =========================================================
     1. 日历：按「周一到周日，以周四所在月份归属」排布
     ========================================================= */

  const stageByMonth = new Map();
  PLAN.stages.forEach((stage) => {
    stage.months.forEach((monthKey) => stageByMonth.set(monthKey, stage));
  });

  const monthKeys = Object.keys(PLAN.monthlyPlan).sort();
  const months = [];
  const allWeeks = [];

  monthKeys.forEach((monthKey) => {
    const [year, month] = monthKey.split("-").map(Number);
    const firstDay = new Date(year, month - 1, 1);
    let monday = mondayOf(firstDay);
    const weekMondays = [];
    for (let index = 0; index < 6; index += 1) {
      const thursday = addDays(monday, 3);
      if (thursday.getFullYear() === year && thursday.getMonth() === month - 1) {
        weekMondays.push(new Date(monday));
      }
      monday = addDays(monday, 7);
    }

    const monthLabel = `${year}.${pad2(month)}`;
    const monthData = PLAN.monthlyPlan[monthKey];
    const monthObject = {
      key: monthKey,
      year,
      month,
      label: monthLabel,
      weeks: []
    };

    weekMondays.forEach((weekMonday, index) => {
      const weekNo = index + 1;
      const isBuffer = weekNo > 4;
      const content = isBuffer ? BUFFER_TEXT : (monthData[weekNo - 1] || "—");
      const week = {
        key: `${monthKey}-W${weekNo}`,
        monthKey,
        monthLabel,
        weekNo,
        monday: weekMonday,
        sunday: addDays(weekMonday, 6),
        content,
        isBuffer,
        stage: stageByMonth.get(monthKey) || PLAN.stages[0],
        keyRefs: [],
        planIndex: null
      };
      monthObject.weeks.push(week);
      allWeeks.push(week);
    });

    months.push(monthObject);
  });

  const weekMap = new Map(allWeeks.map((week) => [week.key, week]));
  const monthMap = new Map(months.map((month) => [month.key, month]));
  const planStartWeek = weekMap.get(PLAN.planStartWeek) || allWeeks[0];
  const planEndWeek = weekMap.get(PLAN.planEndWeek) || allWeeks[allWeeks.length - 1];
  const planWeeks = allWeeks.filter((week) => week.monday >= planStartWeek.monday && week.monday <= planEndWeek.monday);
  planWeeks.forEach((week, index) => {
    week.planIndex = index + 1;
  });

  const keyReminders = PLAN.keyReminders.map((item) => {
    const fromWeek = weekMap.get(item.from);
    const toWeek = weekMap.get(item.to) || fromWeek;
    if (!fromWeek || !toWeek) {
      console.warn("关键节点缺少对应周次：", item.id);
      return null;
    }
    const resolved = {
      ...item,
      fromWeek,
      toWeek,
      startDate: fromWeek.monday,
      endDate: toWeek.sunday
    };
    for (let cursor = new Date(fromWeek.monday); cursor <= toWeek.monday; cursor = addDays(cursor, 7)) {
      const found = allWeeks.find((candidate) => candidate.monday.getTime() === cursor.getTime());
      if (found) {
        found.keyRefs.push(resolved);
      }
    }
    return resolved;
  }).filter(Boolean).sort((a, b) => a.startDate - b.startDate);

  const timelineConfig = PLAN.timeline || { start: "2026-12-01", end: "2029-11-01", tracks: [], note: "" };
  const timelineTracks = timelineConfig.tracks || [];
  const timelineEvents = [];
  timelineTracks.forEach((track) => {
    (track.items || []).forEach((item) => {
      timelineEvents.push({ ...item, track });
    });
  });
  const timelineEventMap = new Map(timelineEvents.map((item) => [item.id, item]));
  const timelineStartDate = parseISODate(timelineConfig.start) || new Date(2026, 11, 1);
  const timelineEndDate = parseISODate(timelineConfig.end) || new Date(2029, 10, 1);
  const timelineMonths = [];
  for (let cursor = new Date(timelineStartDate.getFullYear(), timelineStartDate.getMonth(), 1); cursor < timelineEndDate; cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)) {
    timelineMonths.push({
      key: `${cursor.getFullYear()}-${pad2(cursor.getMonth() + 1)}`,
      year: cursor.getFullYear(),
      month: cursor.getMonth() + 1
    });
  }
  const timelineTotalMonths = Math.max(1, timelineMonths.length);

  const summerStartWeek = weekMap.get(PLAN.summerCampWeek) || planEndWeek;
  const summerEndWeek = weekMap.get("2029-07-W4") || summerStartWeek;

  function computeContext(now) {
    const today = startOfDay(now);
    const actualWeek = allWeeks.find((week) => today >= week.monday && today <= week.sunday) || null;
    const isBefore = today < planStartWeek.monday;
    const isAfter = today > planEndWeek.sunday;
    let week;
    if (isBefore) {
      week = planStartWeek;
    } else if (isAfter) {
      week = planEndWeek;
    } else if (actualWeek && planWeeks.includes(actualWeek)) {
      week = actualWeek;
    } else {
      week = planStartWeek;
    }
    return { today, actualWeek, week, isBefore, isAfter };
  }

  let context = computeContext(new Date());

  function isCurrentWeekCell(week) {
    return context.today >= week.monday && context.today <= week.sunday;
  }

  function stageProgress(stage) {
    const weeks = planWeeks.filter((week) => week.stage && week.stage.id === stage.id);
    if (!weeks.length) return 0;
    const start = weeks[0].monday;
    const end = addDays(weeks[weeks.length - 1].sunday, 1);
    if (context.today < start) return 0;
    if (context.today >= end) return 100;
    return Math.round(((context.today.getTime() - start.getTime()) / (end.getTime() - start.getTime())) * 100);
  }

  function planTimingPercent() {
    const start = planStartWeek.monday;
    const endExclusive = addDays(planEndWeek.sunday, 1);
    if (context.today < start) return 0;
    if (context.today >= endExclusive) return 100;
    return Math.max(0, Math.min(100, ((context.today.getTime() - start.getTime()) / (endExclusive.getTime() - start.getTime())) * 100));
  }

  function summerCountdown() {
    if (context.today < summerStartWeek.monday) {
      return {
        type: "upcoming",
        days: daysBetween(context.today, summerStartWeek.monday),
        label: "距离 2029 夏令营入营窗口",
        note: `${weekName(summerStartWeek)} 起 · 2030 年入学`
      };
    }
    if (context.today <= summerEndWeek.sunday) {
      return {
        type: "live",
        label: "2029 夏令营",
        note: "正在申请季窗口内",
        text: "进行中"
      };
    }
    return {
      type: "done",
      label: "2029 夏令营",
      note: "申请季已收官",
      text: "已收官"
    };
  }

  function keyDateLabel(key) {
    const from = key.fromWeek;
    const to = key.toWeek;
    if (from.monthKey === to.monthKey) {
      if (from.weekNo === to.weekNo) return `${from.monthLabel} 第 ${from.weekNo} 周`;
      return `${from.monthLabel} 第 ${from.weekNo}–${to.weekNo} 周`;
    }
    return `${from.monthLabel} 第 ${from.weekNo} 周 — ${to.monthLabel} 第 ${to.weekNo} 周`;
  }

  function keyDateParts(key) {
    const from = key.fromWeek;
    const to = key.toWeek;
    if (from.monthKey === to.monthKey) {
      return {
        month: from.monthLabel,
        weeks: from.weekNo === to.weekNo ? `第 ${from.weekNo} 周` : `第 ${from.weekNo}–${to.weekNo} 周`,
        isRange: from.monthKey !== to.monthKey || from.weekNo !== to.weekNo
      };
    }
    return {
      month: `${from.monthLabel} — ${to.monthLabel}`,
      weeks: `第 ${from.weekNo} 周 — 第 ${to.weekNo} 周`,
      isRange: true,
      crossMonth: true
    };
  }

  function keyStatus(key) {
    if (context.today > key.endDate) return { code: "past", label: "已结束" };
    if (context.today >= key.startDate) return { code: "active", label: "进行中" };
    const days = daysBetween(context.today, key.startDate);
    return { code: "upcoming", label: `${days} 天后开始`, days };
  }

  function nextKeyInfo() {
    const active = keyReminders.find((key) => context.today >= key.startDate && context.today <= key.endDate);
    if (active) return { type: "active", key: active, days: 0 };
    const future = keyReminders.find((key) => context.today < key.startDate);
    if (future) return { type: "upcoming", key: future, days: daysBetween(context.today, future.startDate) };
    return { type: "none", key: null, days: 0 };
  }

  function keyWeekRefs(week) {
    return week.keyRefs || [];
  }

  /* =========================================================
     2. 本地状态
     ========================================================= */

  let achievementCounter = 0;

  function newAchievementId(kind) {
    achievementCounter += 1;
    return `${kind}-${Date.now().toString(36)}-${achievementCounter.toString(36)}-${Math.floor(Math.random() * 1296).toString(36)}`;
  }

  function achievementDefaultValue(kind, preset) {
    const record = {};
    ACHIEVEMENT_CONFIG[kind].fields.forEach((field) => {
      if (field.type === "select") {
        record[field.key] = field.key === "category" && preset && field.options.includes(preset)
          ? preset
          : field.options[0];
      } else {
        record[field.key] = "";
      }
    });
    return record;
  }

  function makeDefaultAchievements() {
    return {
      projects: PLAN.projects.map((project) => ({
        id: `plan-project-${project.no}`,
        title: project.title,
        role: "",
        period: project.time,
        status: "规划中",
        stack: project.tags.join(" · "),
        summary: project.desc,
        outcome: "",
        link: ""
      })),
      papers: [],
      competitions: []
    };
  }

  function normalizeAchievements(rawAchievements) {
    const base = makeDefaultAchievements();
    if (!rawAchievements || typeof rawAchievements !== "object") return base;
    ACHIEVEMENT_KINDS.forEach((kind) => {
      if (!Array.isArray(rawAchievements[kind])) return;
      const used = new Set();
      base[kind] = rawAchievements[kind]
        .filter((item) => item && typeof item === "object")
        .map((item) => {
          let id = asText(item.id).trim();
          if (!id || used.has(id)) id = newAchievementId(kind);
          used.add(id);
          const record = { id };
          ACHIEVEMENT_CONFIG[kind].fields.forEach((field) => {
            let value = asText(item[field.key]);
            if (field.type === "select" && field.options && !field.options.includes(value)) {
              value = field.options[0];
            }
            record[field.key] = value;
          });
          return record;
        });
    });
    return base;
  }

  function makeDefaultState() {
    const timestamp = new Date().toISOString();
    return {
      version: PLAN.version,
      profile: { ...PLAN.profileSeed },
      achievements: makeDefaultAchievements(),
      checks: {},
      reviews: {},
      reviewDrafts: {},
      materials: {},
      createdAt: timestamp,
      updatedAt: timestamp
    };
  }

  function asText(value) {
    return value == null ? "" : String(value);
  }

  function normalizeState(rawInput) {
    const base = makeDefaultState();
    if (!rawInput || typeof rawInput !== "object") return base;
    const raw = rawInput.state && typeof rawInput.state === "object" ? rawInput.state : rawInput;

    if (raw.profile && typeof raw.profile === "object") {
      PROFILE_FIELDS.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(raw.profile, field.key)) {
          base.profile[field.key] = asText(raw.profile[field.key]);
        }
      });
    }

    base.achievements = normalizeAchievements(raw.achievements);

    if (raw.checks && typeof raw.checks === "object") {
      Object.keys(raw.checks).forEach((weekKey) => {
        const source = raw.checks[weekKey];
        if (!source || typeof source !== "object") return;
        const target = {};
        Object.keys(source).forEach((checkKey) => {
          if (source[checkKey]) target[checkKey] = true;
        });
        base.checks[weekKey] = target;
      });
    }

    if (raw.reviews && typeof raw.reviews === "object") {
      Object.keys(raw.reviews).forEach((weekKey) => {
        const source = raw.reviews[weekKey];
        if (!source || typeof source !== "object") return;
        const target = {};
        REVIEW_FIELDS.forEach((field) => {
          target[field.key] = asText(source[field.key]);
        });
        target.updatedAt = asText(source.updatedAt);
        base.reviews[weekKey] = target;
      });
    }

    if (raw.reviewDrafts && typeof raw.reviewDrafts === "object") {
      Object.keys(raw.reviewDrafts).forEach((weekKey) => {
        const source = raw.reviewDrafts[weekKey];
        if (!source || typeof source !== "object") return;
        const target = {};
        REVIEW_FIELDS.forEach((field) => {
          target[field.key] = asText(source[field.key]);
        });
        base.reviewDrafts[weekKey] = target;
      });
    }

    if (raw.materials && typeof raw.materials === "object") {
      Object.keys(raw.materials).forEach((id) => {
        if (raw.materials[id]) base.materials[id] = true;
      });
    }

    if (raw.createdAt) base.createdAt = asText(raw.createdAt);
    if (raw.updatedAt) base.updatedAt = asText(raw.updatedAt);
    return base;
  }

  function testStorage() {
    try {
      const testKey = `${STORAGE_KEY}.test`;
      localStorage.setItem(testKey, "1");
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  let storageOK = testStorage();
  let hasSavedState = false;
  let loadNotice = "";
  let state;
  let legacyStorageKey = "";

  try {
    let rawSaved = localStorage.getItem(STORAGE_KEY);
    if (!rawSaved) {
      for (let index = 0; index < localStorage.length; index += 1) {
        const candidate = localStorage.key(index);
        if (candidate && candidate !== STORAGE_KEY && LEGACY_STORAGE_PATTERN.test(candidate)) {
          const legacyRaw = localStorage.getItem(candidate);
          if (legacyRaw) {
            rawSaved = legacyRaw;
            legacyStorageKey = candidate;
            break;
          }
        }
      }
    }
    if (rawSaved) {
      state = normalizeState(JSON.parse(rawSaved));
      hasSavedState = true;
    }
  } catch (error) {
    loadNotice = "本地数据读取失败，已载入初始计划。";
  }
  if (!state) state = makeDefaultState();
  if (legacyStorageKey) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* 旧存储键仍保留原数据；下次保存时会重试写入新键。 */
    }
  }

  let selectedWeekKey = context.week.key;
  let selectedStageId = context.week.stage ? context.week.stage.id : PLAN.stages[0].id;
  let currentPage = "dashboard";
  let selectedTimelineId = null;
  let achievementEditor = { kind: "", mode: "edit", id: null, draft: {}, dirty: false };
  const achievementSelections = { projects: null, papers: null, competitions: null };
  let achievementOpener = null;
  let iosHintDismissed = false;
  let pendingScrollTarget = null;
  let saveTimer = null;
  let toastTimer = null;

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageOK = true;
      return true;
    } catch (error) {
      storageOK = false;
      return false;
    }
  }

  function setSaveStatus(mode) {
    const dot = $("#saveDot");
    const label = $("#storageState");
    const meta = $("#dataMeta");
    if (dot) {
      dot.classList.toggle("is-saving", mode === "saving");
      dot.classList.toggle("is-error", mode === "error" || !storageOK);
    }
    let text = "本地自动保存";
    if (!storageOK || mode === "error") {
      text = "本地存储不可用";
    } else if (mode === "saving") {
      text = "正在保存…";
    } else if (mode === "saved") {
      text = "已保存到本机";
    }
    if (label) label.textContent = text;
    if (meta) {
      if (!storageOK) {
        meta.textContent = "本地存储不可用：请用「导出备份」保存进度。";
      } else if (mode === "saved") {
        meta.textContent = `上次保存：${formatDateTime(state.updatedAt)}`;
      } else {
        meta.textContent = "数据保存在当前浏览器；可随时导出备份。";
      }
    }
  }

  function saveNow(options = {}) {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    state.updatedAt = new Date().toISOString();
    const ok = persistState();
    setSaveStatus(ok ? "saved" : "error");
    if (!ok && options.toastOnError) {
      showToast("本地存储不可用，请用「导出」保存进度。", true);
    }
    return ok;
  }

  function scheduleSave() {
    if (saveTimer) window.clearTimeout(saveTimer);
    setSaveStatus("saving");
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      state.updatedAt = new Date().toISOString();
      const ok = persistState();
      setSaveStatus(ok ? "saved" : "error");
    }, 350);
  }

  function flushSave() {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
      state.updatedAt = new Date().toISOString();
      persistState();
    }
  }

  function showToast(message, isError = false) {
    const toast = $("#toast");
    if (!toast) return;
    if (toastTimer) window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.toggle("is-error", Boolean(isError));
    toast.classList.add("is-show");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-show");
    }, 2800);
  }

  /* =========================================================
     3. 进度、档案与通用模板
     ========================================================= */

  function getFocusTasks(week) {
    if (Object.prototype.hasOwnProperty.call(PLAN.focusOverrides, week.key)) {
      return PLAN.focusOverrides[week.key];
    }
    if (week.isBuffer) return [BUFFER_FOCUS];
    return contentTasks(week.content);
  }

  function contentTasks(content) {
    const text = String(content || "").trim();
    if (!text || text === "—" || text === "-") return [];
    return splitSemicolon(text);
  }

  function outputIsOptional(output, week) {
    if (!output.startsWeek) return false;
    const startWeek = weekMap.get(output.startsWeek);
    return Boolean(startWeek && week.monday < startWeek.monday);
  }

  function requiredOutputs(week) {
    return PLAN.weeklyOutputs.filter((output) => !outputIsOptional(output, week));
  }

  function getProgressStats(scope, weekKey) {
    const week = weekMap.get(weekKey);
    if (!week) return { done: 0, total: 0 };
    const weekChecks = state.checks[weekKey] || {};
    if (scope === "focus") {
      const tasks = getFocusTasks(week);
      return {
        done: tasks.filter((task, index) => Boolean(weekChecks[`focus-${index}`])).length,
        total: tasks.length
      };
    }
    if (scope === "output") {
      const outputs = requiredOutputs(week);
      return {
        done: outputs.filter((output) => Boolean(weekChecks[output.id])).length,
        total: outputs.length
      };
    }
    return { done: 0, total: 0 };
  }

  function profileStats() {
    const missing = PROFILE_FIELDS.filter((field) => !String(state.profile[field.key] || "").trim());
    return { missing, filled: PROFILE_FIELDS.length - missing.length, total: PROFILE_FIELDS.length };
  }

  function checkRowHTML(options) {
    const classes = ["check-row"];
    if (options.checked) classes.push("is-done");
    if (options.optional) classes.push("is-optional");
    if (options.compact) classes.push("is-compact");
    const optionalMark = options.optional ? '<span class="optional-mark">选做</span>' : "";
    const sub = options.sub ? `<span class="check-sub">${escapeHTML(options.sub)}</span>` : "";
    return `<label class="${classes.join(" ")}">
      <input type="checkbox" data-check-week="${escapeHTML(options.weekKey)}" data-check-id="${escapeHTML(options.id)}"${options.checked ? " checked" : ""}>
      <span class="check-box" aria-hidden="true"></span>
      <span class="check-copy">
        <span class="check-label">${escapeHTML(options.label)}${optionalMark}</span>
        ${sub}
      </span>
    </label>`;
  }

  function focusBlockHTML(week) {
    const tasks = getFocusTasks(week);
    const stats = getProgressStats("focus", week.key);
    const weekChecks = state.checks[week.key] || {};
    const rows = tasks.length
      ? tasks.map((task, index) => checkRowHTML({
        weekKey: week.key,
        id: `focus-${index}`,
        label: task,
        checked: Boolean(weekChecks[`focus-${index}`])
      })).join("")
      : '<div class="empty-state">这周没有固定任务，适合补进度或休息。</div>';
    return `<div class="focus-block">
      <div class="subhead-row">
        <h3>本周焦点${PLAN.focusOverrides[week.key] ? '<span class="optional-mark">本周任务</span>' : ""}</h3>
        <span class="count-badge"><span data-counter="focus" data-progress-week="${week.key}">${stats.done}</span> / ${stats.total}</span>
      </div>
      <div class="check-list">${rows}</div>
    </div>`;
  }

  function outputBlockHTML(week) {
    const weekChecks = state.checks[week.key] || {};
    const stats = getProgressStats("output", week.key);
    const optional = PLAN.weeklyOutputs.filter((output) => outputIsOptional(output, week));
    const rows = PLAN.weeklyOutputs.map((output) => checkRowHTML({
      weekKey: week.key,
      id: output.id,
      label: output.label,
      sub: output.sub,
      checked: Boolean(weekChecks[output.id]),
      optional: outputIsOptional(output, week),
      compact: true
    })).join("");
    const note = optional.length
      ? "论文摘要从 2027.10 起计入最低交付；现在为选做。"
      : "六项最低交付，周日复盘时逐项核对。";
    return `<div class="outputs-block">
      <div class="subhead-row">
        <h3>每周最低交付</h3>
        <span class="count-badge"><span data-counter="output" data-progress-week="${week.key}">${stats.done}</span> / ${stats.total}</span>
      </div>
      <div class="output-list">${rows}</div>
      <p class="muted-note">${note}</p>
    </div>`;
  }

  function focusColumnsHTML(week) {
    return `<div class="focus-columns">${focusBlockHTML(week)}${outputBlockHTML(week)}</div>`;
  }

  function keyBannerHTML(week) {
    const refs = keyWeekRefs(week);
    if (!refs.length) return "";
    const kinds = refs.map((key) => `<b>${escapeHTML(key.title)}</b>：${escapeHTML(key.detail)}`).join(" ");
    const targetId = refs[0].timelineId || refs[0].id;
    return `<div class="key-banner">
      <span>关键周提醒 · ${kinds}</span>
      <button type="button" data-timeline-goto="${escapeHTML(targetId)}">在六线时间轴查看 →</button>
    </div>`;
  }

  function weekRuleNoteHTML(week) {
    let label = "本周复盘";
    let text = "周日 30 min：回看本周焦点、最低交付与下周三大事。";
    if (week.isBuffer) {
      label = "缓冲周";
      text = "不排新主线，补齐未完成事项，为下月留出空间。";
    } else if (week.weekNo === 4) {
      label = "月度复盘周";
      text = "更新简历 / 作品集 · 检查排名与 GPA · 调整下月计划。";
    }
    return `<div class="week-rule-note"><span>${label}：</span><span>${text}</span></div>`;
  }

  function weekChipsHTML(week) {
    const chips = [];
    if (week.isBuffer) {
      chips.push('<span class="pill pill-jade">缓冲周</span>');
    } else {
      chips.push(`<span class="pill pill-soft">${escapeHTML(rhythmModeForWeek(week).mode.label)}</span>`);
    }
    if (week.weekNo === 4) chips.push('<span class="pill pill-gold">月度复盘周</span>');
    if (Object.prototype.hasOwnProperty.call(PLAN.focusOverrides, week.key)) chips.push('<span class="pill pill-rust">本周任务</span>');
    chips.push(`<span class="pill pill-ink">计划第 ${week.planIndex} 周</span>`);
    return chips.join("");
  }

  function keyShortLabel(key) {
    return key.short || key.title;
  }

  function profileMissingHTML() {
    const stats = profileStats();
    if (!stats.missing.length) {
      return '<span>所有已知字段已填写。后续可继续补充科研、竞赛与实习细节。</span>';
    }
    return stats.missing.map((field) => `<span class="missing-chip">${escapeHTML(field.label)}</span>`).join("");
  }

  function renderProfileSummary() {
    const stats = profileStats();
    const badge = $("[data-profile-complete]");
    if (badge) {
      badge.textContent = stats.missing.length ? `待补充 ${stats.missing.length} 项` : "档案已完整";
      badge.classList.toggle("is-complete", !stats.missing.length);
    }
    const missing = $("#profileMissing");
    if (missing) {
      missing.innerHTML = profileMissingHTML();
      missing.classList.toggle("is-complete", !stats.missing.length);
    }
  }

  function materialCount() {
    return PLAN.materials.filter((material) => Boolean(state.materials[material.id])).length;
  }

  function renderMaterialSummary() {
    const counter = $("[data-material-count]");
    if (counter) counter.textContent = materialCount();
  }

  function pageHeadHTML(eyebrow, title, description, extra = "") {
    return `<header class="page-head">
      <div class="eyebrow">${escapeHTML(eyebrow)}</div>
      <h1>${escapeHTML(title)}</h1>
      <p>${escapeHTML(description)}</p>
      ${extra}
    </header>`;
  }

  function weekOptionsHTML(selectedKey) {
    let html = "";
    let activeMonth = null;
    planWeeks.forEach((week) => {
      if (week.monthKey !== activeMonth) {
        if (activeMonth !== null) html += "</optgroup>";
        html += `<optgroup label="${escapeHTML(week.monthLabel)}">`;
        activeMonth = week.monthKey;
      }
      html += `<option value="${week.key}"${week.key === selectedKey ? " selected" : ""}>第 ${week.weekNo} 周 · ${weekrange(week)}</option>`;
    });
    if (activeMonth !== null) html += "</optgroup>";
    return html;
  }

  function syncWeekCheckboxes(weekKey) {
    $$("input[data-check-week]").forEach((input) => {
      if (input.dataset.checkWeek !== weekKey) return;
      const checked = Boolean((state.checks[weekKey] || {})[input.dataset.checkId]);
      input.checked = checked;
      const row = input.closest(".check-row");
      if (row) row.classList.toggle("is-done", checked);
    });
  }

  function updateProgressUI(weekKey) {
    if (!weekMap.has(weekKey)) return;
    syncWeekCheckboxes(weekKey);
    const stats = {
      focus: getProgressStats("focus", weekKey),
      output: getProgressStats("output", weekKey)
    };
    $$("[data-progress-week]").forEach((element) => {
      if (element.dataset.progressWeek !== weekKey) return;
      const counterScope = element.dataset.counter;
      const textScope = element.dataset.progressText;
      const barScope = element.dataset.progress;
      if (counterScope && stats[counterScope]) {
        element.textContent = String(stats[counterScope].done);
      }
      if (textScope && stats[textScope]) {
        element.textContent = `${stats[textScope].done} / ${stats[textScope].total}`;
      }
      if (barScope && stats[barScope]) {
        const total = stats[barScope].total;
        const width = total ? (stats[barScope].done / total) * 100 : 0;
        element.style.width = `${width}%`;
      }
    });
  }

  /* =========================================================
     4. 框架、侧栏与导航
     ========================================================= */

  function pageFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    return PAGE_IDS.includes(raw) ? raw : "dashboard";
  }

  function closeSidebar() {
    const sidebar = $("#sidebar");
    const scrim = $("#sidebarScrim");
    const menuButton = $("#menuBtn");
    if (sidebar) sidebar.classList.remove("is-open");
    if (scrim) scrim.classList.remove("is-open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("sidebar-open");
  }

  function openSidebar() {
    const sidebar = $("#sidebar");
    const scrim = $("#sidebarScrim");
    const menuButton = $("#menuBtn");
    if (sidebar) sidebar.classList.add("is-open");
    if (scrim) scrim.classList.add("is-open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("sidebar-open");
  }

  function updateChrome() {
    const week = context.week;
    const stageLabel = stageLabelText(week.stage);
    const sideWeekLabel = $("#sideWeekLabel");
    const sideWeekDate = $("#sideWeekDate");
    const sideProgressBar = $("#sideProgressBar");
    const sideProgressText = $("#sideProgressText");
    const planStateLabel = $("#planStateLabel");
    const todayLabel = $("#todayLabel");

    if (sideWeekLabel) sideWeekLabel.textContent = weekName(week);
    if (sideWeekDate) sideWeekDate.textContent = weekrange(week);
    if (sideProgressBar) {
      sideProgressBar.dataset.progress = "focus";
      sideProgressBar.dataset.progressWeek = week.key;
    }
    if (sideProgressText) {
      sideProgressText.dataset.progressText = "focus";
      sideProgressText.dataset.progressWeek = week.key;
    }
    if (planStateLabel) {
      if (context.isBefore) {
        planStateLabel.textContent = `计划尚未开始 · ${formatYMD(planStartWeek.monday)} 启动`;
      } else if (context.isAfter) {
        planStateLabel.textContent = `计划已收官 · 共 ${planWeeks.length} 周`;
      } else {
        planStateLabel.textContent = `计划进行中 · 第 ${week.planIndex} / ${planWeeks.length} 周 · ${stageLabel}`;
      }
    }
    if (todayLabel) todayLabel.textContent = `${formatYMD(context.today)} · ${DAY_NAMES[context.today.getDay()]}`;
    updateProgressUI(week.key);
  }

  function stageLabelText(stage) {
    return `${stage.grade} · ${stage.theme}`;
  }

  function renderPage(page) {
    if (page === "dashboard") renderDashboard();
    else if (page === "weekly") renderWeekly();
    else if (page === "roadmap") renderRoadmap();
    else if (page === "targets") renderTargets();
  }

  function navigate(page, options = {}) {
    if (!PAGE_IDS.includes(page)) page = "dashboard";
    currentPage = page;

    $$(".page").forEach((section) => {
      const active = section.dataset.page === page;
      section.classList.toggle("is-active", active);
      section.hidden = !active;
    });
    $$(".nav-item").forEach((button) => {
      const active = button.dataset.nav === page;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    $$("[data-mobile-nav]").forEach((button) => {
      const active = button.dataset.mobileNav === page;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    if (page === "weekly" && !weekMap.has(selectedWeekKey)) {
      selectedWeekKey = context.week.key;
    }

    renderPage(page);
    updateChrome();
    if (page === "weekly") updateProgressUI(selectedWeekKey);
    document.title = `${PAGE_TITLES[page]} · ${APP_NAME}`;
    closeSidebar();

    if (options.scrollTarget) {
      window.setTimeout(() => {
        const target = document.getElementById(options.scrollTarget);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function go(page, options = {}) {
    if (!PAGE_IDS.includes(page)) page = "dashboard";
    const hash = `#/${page}`;
    if (window.location.hash === hash) {
      navigate(page, options);
    } else {
      pendingScrollTarget = options.scrollTarget || null;
      window.location.hash = hash;
    }
  }

  /* =========================================================
     5. 总览
     ========================================================= */

  function heroCountdownHTML() {
    const countdown = summerCountdown();
    if (countdown.type === "upcoming") {
      return `<div class="countdown">
        <div class="countdown-label">${escapeHTML(countdown.label)}</div>
        <div class="countdown-number"><span>${countdown.days}</span><small>天</small></div>
        <div class="countdown-note">${escapeHTML(countdown.note)}</div>
      </div>`;
    }
    return `<div class="countdown">
      <div class="countdown-label">${escapeHTML(countdown.label)}</div>
      <div class="countdown-number is-live"><span>${escapeHTML(countdown.text)}</span></div>
      <div class="countdown-note">${escapeHTML(countdown.note)}</div>
    </div>`;
  }

  function nextKeySummaryText() {
    const info = nextKeyInfo();
    if (!info.key) return "所有关键节点已结束";
    if (info.type === "active") return "进行中，别错过窗口";
    return `${info.days} 天后开始`;
  }

  function nextKeyCountHTML() {
    const info = nextKeyInfo();
    if (!info.key) return "<span>六线里程碑已全部结束</span>";
    if (info.type === "active") return "<strong>进行中</strong> 保持节奏，及时复盘";
    return `<strong>${info.days}</strong> 天后开始`;
  }

  function nextKeyAsideHTML() {
    const info = nextKeyInfo();
    if (!info.key) {
      return `<section class="next-key-card">
        <div class="eyebrow">NEXT MILESTONE</div>
        <h3>六线里程碑已全部收束</h3>
        <p>回到六线时间轴，回看三年的节奏与每一步的沉淀。</p>
        <div class="next-key-count"><span>保研季结束，下一程开始。</span></div>
        <button class="text-link" type="button" data-timeline-goto="apply-season">回看六线时间轴 <span>→</span></button>
      </section>`;
    }
    const key = info.key;
    const targetId = key.timelineId || key.id;
    return `<section class="next-key-card">
      <div class="eyebrow">NEXT MILESTONE</div>
      <div class="next-key-top">
        <span class="next-key-date">${escapeHTML(keyDateLabel(key))}</span>
        <span class="tag tone-${escapeHTML(key.tone)}">${escapeHTML(key.tag)}</span>
      </div>
      <h3>${escapeHTML(key.title)}</h3>
      <p>${escapeHTML(key.detail)}</p>
      <div class="next-key-count">${nextKeyCountHTML()}</div>
      <button class="text-link" type="button" data-timeline-goto="${escapeHTML(targetId)}">在六线时间轴查看 <span>→</span></button>
    </section>`;
  }

  function rhythmMiniHTML(week) {
    const todayName = DAY_NAMES[context.today.getDay()];
    const rhythm = rhythmModeForWeek(week);
    const mode = rhythm.mode;
    const rows = rhythmDaysForWeek(week, rhythm).map((day) => `<li class="${day.day === todayName ? "is-today" : ""}">
      <span class="rhythm-mini-day">${escapeHTML(day.day)}</span>
      <span class="dot tone-${escapeHTML(day.tone)}"></span>
      <span>${escapeHTML(day.name)}</span>
    </li>`).join("");
    const foot = (mode.dailyHabits || []).slice(0, 2).join(" · ");
    return `<section class="rhythm-mini">
      <div class="rhythm-mini-head">
        <h3>本周节奏<span class="rhythm-mini-mode">${escapeHTML(mode.label)}</span></h3>
        <button type="button" data-nav="weekly">完整节奏 →</button>
      </div>
      <ul class="rhythm-mini-list">${rows}</ul>
      <div class="rhythm-mini-foot">${escapeHTML(foot)}</div>
    </section>`;
  }

  function statCardFocusHTML(week) {
    const stats = getProgressStats("focus", week.key);
    const percent = stats.total ? (stats.done / stats.total) * 100 : 0;
    return `<article class="stat-card">
      <div class="stat-label">本周焦点</div>
      <div class="stat-value"><span data-counter="focus" data-progress-week="${week.key}">${stats.done}</span><small>/ ${stats.total}</small></div>
      <div class="progress-track"><span class="progress-fill" data-progress="focus" data-progress-week="${week.key}" style="width:${percent}%"></span></div>
      <div class="stat-note">完成一项，就划掉一项</div>
    </article>`;
  }

  function statCardOutputHTML(week) {
    const stats = getProgressStats("output", week.key);
    const percent = stats.total ? (stats.done / stats.total) * 100 : 0;
    return `<article class="stat-card">
      <div class="stat-label">每周最低交付</div>
      <div class="stat-value"><span data-counter="output" data-progress-week="${week.key}">${stats.done}</span><small>/ ${stats.total}</small></div>
      <div class="progress-track"><span class="progress-fill" data-progress="output" data-progress-week="${week.key}" style="width:${percent}%"></span></div>
      <div class="stat-note">论文摘要从 2027.10 起计入</div>
    </article>`;
  }

  function statCardNextKeyHTML() {
    const info = nextKeyInfo();
    if (!info.key) {
      return `<article class="stat-card">
        <div class="stat-label">下一个里程碑</div>
        <div class="stat-value is-text">全部已结束</div>
        <div class="stat-note">可回看六线时间轴</div>
      </article>`;
    }
    const key = info.key;
    const titleClass = key.title.length > 9 ? " is-long" : "";
    const statusText = info.type === "active" ? "进行中" : `${info.days} 天`;
    return `<article class="stat-card">
      <div class="stat-label">下一个里程碑</div>
      <div class="stat-value is-text${titleClass}">${escapeHTML(key.title)}</div>
      <div class="stat-note"><button class="stat-timeline-link" type="button" data-timeline-goto="${escapeHTML(key.timelineId || key.id)}">${statusText} · ${escapeHTML(keyDateLabel(key))} →</button></div>
    </article>`;
  }

  function statCardPlanHTML() {
    const percent = planTimingPercent();
    const week = context.week;
    return `<article class="stat-card">
      <div class="stat-label">计划时序</div>
      <div class="stat-value"><span>${week.planIndex}</span><small>/ ${planWeeks.length} 周</small></div>
      <div class="progress-track"><span class="progress-fill" style="width:${percent}%"></span></div>
      <div class="stat-note">${escapeHTML(weekName(week))} · 每周日复盘</div>
    </article>`;
  }

  function portfolioSectionHTML() {
    const cards = PLAN.projects.map((project) => `<article class="project-card ${project.klass}">
      <span class="project-no" aria-hidden="true">${escapeHTML(project.no)}</span>
      <div class="project-phase">${escapeHTML(project.phase)}</div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.desc)}</p>
      <div class="project-meta">${escapeHTML(project.time)}</div>
      <div class="project-tags">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
    </article>`).join("");
    return `<section class="section-block" aria-labelledby="portfolioTitle">
      <div class="section-head">
        <div>
          <div class="eyebrow">PORTFOLIO</div>
          <h2 id="portfolioTitle">作品集主线</h2>
          <p>从跑通，到系统，再到应用与评测。每个项目都要有 README、Benchmark 和一次公开讲述。</p>
        </div>
        <span class="section-note">2027.02 → 2029.04</span>
      </div>
      <div class="project-grid">${cards}</div>
    </section>`;
  }

  function iosInstallTipHTML() {
    if (!shouldShowIOSInstallHint()) return "";
    return `<div class="ios-tip" role="note">
      <div class="ios-tip-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3v12"></path>
          <path d="m7.5 7.5 4.5-4.5 4.5 4.5"></path>
          <path d="M5 13v6.5h14V13"></path>
        </svg>
      </div>
      <div class="ios-tip-copy">
        <strong>安装到主屏幕</strong>
        <span>在 Safari 点「分享」→「添加到主屏幕」，即可像 App 一样全屏打开。建议先安装再开始记录；如已有进度，可通过导出 / 导入迁移。</span>
      </div>
      <button type="button" class="ios-tip-close" data-action="dismiss-ios-hint" aria-label="关闭安装提示">×</button>
    </div>`;
  }

  /* ---------- 六线时间线 ---------- */

  function timelineDateLabel(event) {
    if (event.dateLabel) return event.dateLabel;
    if (event.kind === "point") {
      const date = parseISODate(event.date);
      return date ? formatYearMonth(date) : "";
    }
    const start = parseISODate(event.start);
    const end = parseISODate(event.end);
    if (!start || !end) return "";
    return `${formatYearMonth(start)} — ${formatYearMonth(end)}`;
  }

  function timelineEventStart(event) {
    return event.kind === "point" ? parseISODate(event.date) : parseISODate(event.start);
  }

  function eventStatus(event) {
    const today = context.today;
    if (event.kind === "point") {
      const date = parseISODate(event.date);
      if (!date) return { code: "future", label: "计划中" };
      if (date < today) return { code: "past", label: "已过去" };
      if (date.getTime() === today.getTime()) return { code: "active", label: "就是今天" };
      return { code: "future", label: `预计 ${daysBetween(today, date)} 天后` };
    }
    const start = parseISODate(event.start);
    const end = parseISODate(event.end);
    if (!start || !end) return { code: "future", label: "计划中" };
    if (today > end) return { code: "past", label: "已结束" };
    if (today >= start) return { code: "active", label: "进行中" };
    return { code: "future", label: `${daysBetween(today, start)} 天后开始` };
  }

  function getTimelineFocusEvent() {
    if (selectedTimelineId && timelineEventMap.has(selectedTimelineId)) {
      return timelineEventMap.get(selectedTimelineId);
    }
    const active = timelineEvents.find((event) => event.kind === "bar" && eventStatus(event).code === "active");
    if (active) return active;
    const future = timelineEvents
      .filter((event) => {
        const start = timelineEventStart(event);
        return start && start > context.today;
      })
      .sort((a, b) => timelineEventStart(a) - timelineEventStart(b))[0];
    if (future) return future;
    return timelineEvents[timelineEvents.length - 1] || null;
  }

  function timelineUpcomingEvents(limit) {
    return timelineEvents
      .filter((event) => {
        const start = timelineEventStart(event);
        return start && start > context.today;
      })
      .sort((a, b) => timelineEventStart(a) - timelineEventStart(b))
      .slice(0, limit);
  }

  function timelineWeekKey(event) {
    let date = timelineEventStart(event);
    if (!date) return null;
    if (date < planStartWeek.monday) return planStartWeek.key;
    if (event.kind === "bar") {
      const firstWeekOfMonth = allWeeks.find((week) => week.monthKey === monthKeyOf(date) && week.weekNo === 1);
      if (firstWeekOfMonth) {
        return firstWeekOfMonth.monday < planStartWeek.monday ? planStartWeek.key : firstWeekOfMonth.key;
      }
    }
    if (date > planEndWeek.sunday) date = planEndWeek.sunday;
    const found = allWeeks.find((week) => date >= week.monday && date <= week.sunday);
    return found ? found.key : planStartWeek.key;
  }

  function timelineBarPosition(event) {
    const start = parseISODate(event.start);
    const end = parseISODate(event.end);
    if (!start || !end) return { left: 0, width: 0 };
    const base = monthIndex(timelineStartDate);
    const startIndex = Math.max(0, monthIndex(start) - base);
    const endIndex = Math.min(timelineTotalMonths - 1, monthIndex(end) - base);
    const span = Math.max(0, endIndex - startIndex + 1);
    return {
      left: (startIndex / timelineTotalMonths) * 100,
      width: (span / timelineTotalMonths) * 100
    };
  }

  function timelinePointPosition(event) {
    const date = parseISODate(event.date);
    if (!date) return 0;
    const total = timelineEndDate.getTime() - timelineStartDate.getTime();
    if (!total) return 0;
    return Math.max(0, Math.min(100, ((date.getTime() - timelineStartDate.getTime()) / total) * 100));
  }

  function timelineTodayPercent() {
    const total = timelineEndDate.getTime() - timelineStartDate.getTime();
    if (!total) return 0;
    return Math.max(0, Math.min(100, ((context.today.getTime() - timelineStartDate.getTime()) / total) * 100));
  }

  function timelineItemHTML(event, track, focusId) {
    const status = eventStatus(event);
    const classes = ["tl-item", event.kind === "bar" ? "tl-bar" : "tl-point", `tone-${track.tone}`];
    if (status.code === "active") classes.push("is-active");
    if (status.code === "past") classes.push("is-past");
    if (status.code === "future") classes.push("is-future");
    if (event.key) classes.push("is-key");
    if (event.optional) classes.push("is-optional");
    if (event.labelSide === "left") classes.push("label-left");
    const selected = event.id === focusId;
    if (selected) classes.push("is-selected");
    const ariaLabel = `${track.name}，${timelineDateLabel(event)}，${event.title}，${status.label}。点击查看说明`;
    const shared = `class="${classes.join(" ")}" type="button" data-timeline-id="${escapeHTML(event.id)}" aria-pressed="${selected ? "true" : "false"}" aria-label="${escapeHTML(ariaLabel)}" title="${escapeHTML(event.title)}"`;

    if (event.kind === "bar") {
      const position = timelineBarPosition(event);
      return `<button ${shared} style="left:calc(${position.left.toFixed(4)}% + 2px);width:calc(${position.width.toFixed(4)}% - 4px);"><span class="tl-bar-label">${escapeHTML(event.short || event.title)}</span></button>`;
    }

    return `<button ${shared} style="left:${timelinePointPosition(event).toFixed(4)}%"><span class="tl-point-dot" aria-hidden="true"></span><span class="tl-point-copy"><span class="tl-point-date">${escapeHTML(timelineDateLabel(event))}</span><strong>${escapeHTML(event.short || event.title)}</strong></span></button>`;
  }

  function timelineAxisHTML() {
    const years = [];
    timelineMonths.forEach((month) => {
      const last = years[years.length - 1];
      if (last && last.year === month.year) last.count += 1;
      else years.push({ year: month.year, count: 1 });
    });
    const yearsHTML = years.map((group) => `<span class="tl-year" style="width:${((group.count / timelineTotalMonths) * 100).toFixed(4)}%">${group.year}</span>`).join("");
    const monthsHTML = timelineMonths.map((month) => `<span class="tl-month${month.month % 3 === 1 ? " is-quarter" : ""}${month.month === 1 ? " is-year-start" : ""}">${pad2(month.month)}</span>`).join("");
    return `<div class="tl-axis">
      <div class="tl-axis-label">
        <span class="tl-axis-kicker">SIX LINES</span>
        <span class="tl-today-chip"><i aria-hidden="true"></i>今天 ${formatMD(context.today)}</span>
      </div>
      <div class="tl-axis-main" aria-label="时间刻度：2026 年 12 月至 2029 年 10 月">
        <div class="tl-years">${yearsHTML}</div>
        <div class="tl-months">${monthsHTML}</div>
      </div>
    </div>`;
  }

  function timelineLaneHTML(track, focusId) {
    const grid = timelineMonths.map((month) => `<span${month.month === 1 ? ' class="is-year-start"' : ""}></span>`).join("");
    const todayVisible = context.today >= timelineStartDate && context.today <= timelineEndDate;
    const todayLine = todayVisible ? `<span class="tl-now-line" style="left:${timelineTodayPercent().toFixed(4)}%" aria-hidden="true"></span>` : "";
    const items = (track.items || []).map((item) => {
      const event = timelineEventMap.get(item.id) || { ...item, track };
      return timelineItemHTML(event, track, focusId);
    }).join("");
    return `<div class="tl-lane tone-${track.tone}" data-track="${escapeHTML(track.id)}">
      <div class="tl-lane-head">
        <span class="tl-lane-mark" aria-hidden="true"></span>
        <div><strong>${escapeHTML(track.name)}</strong><small>${escapeHTML(track.sub || "")}</small></div>
      </div>
      <div class="tl-lane-plot" aria-label="${escapeHTML(track.name)}时间线">
        <div class="tl-grid" aria-hidden="true">${grid}</div>
        ${todayLine}
        ${items}
      </div>
    </div>`;
  }

  function timelineDetailHTML(event) {
    if (!event) {
      return '<article class="tl-detail" id="timelineDetail"><h3>时间线正在整理</h3></article>';
    }
    const track = event.track;
    const status = eventStatus(event);
    const windowKind = event.window || track.window;
    const windowConfig = windowKind ? ACHIEVEMENT_CONFIG[windowKind] : null;
    const weekKey = timelineWeekKey(event);
    let actions = "";
    if (windowConfig) {
      actions += `<button class="tl-action tl-action-accent" type="button" data-open-window="${escapeHTML(windowKind)}"${event.preset ? ` data-window-preset="${escapeHTML(event.preset)}"` : ""}>打开${escapeHTML(windowConfig.windowTitle)} <span aria-hidden="true">↗</span></button>`;
    }
    if (weekKey) {
      actions += `<button class="tl-action" type="button" data-jump-week="${escapeHTML(weekKey)}">查看对应周计划 <span aria-hidden="true">→</span></button>`;
    }
    if (event.nav && PAGE_IDS.includes(event.nav)) {
      actions += `<button class="tl-action" type="button" data-nav="${escapeHTML(event.nav)}">前往${escapeHTML(PAGE_TITLES[event.nav])} <span aria-hidden="true">→</span></button>`;
    }
    const bullets = (event.bullets || []).map((bullet) => `<li>${escapeHTML(bullet)}</li>`).join("");
    return `<article class="tl-detail tone-${track.tone}" id="timelineDetail" aria-live="polite">
      <div class="tl-detail-head">
        <span class="tl-detail-track"><i aria-hidden="true"></i>${escapeHTML(track.name)}</span>
        <span class="tl-detail-date">${escapeHTML(timelineDateLabel(event))}</span>
        <span class="tl-detail-status is-${status.code}">${escapeHTML(status.label)}</span>
      </div>
      <h3>${escapeHTML(event.title)}</h3>
      <p class="tl-detail-desc">${escapeHTML(event.desc || "")}</p>
      <ul class="tl-detail-bullets">${bullets}</ul>
      <div class="tl-detail-target"><span aria-hidden="true">✦</span><strong>${escapeHTML(event.target || "")}</strong></div>
      <div class="tl-detail-actions">${actions}</div>
    </article>`;
  }

  function timelineUpcomingHTML(focusId) {
    const upcoming = timelineUpcomingEvents(3);
    const rows = upcoming.length
      ? upcoming.map((event) => `<li><button class="tl-up-item tone-${event.track.tone}${event.id === focusId ? " is-current" : ""}" type="button" data-timeline-id="${escapeHTML(event.id)}">
          <span class="tl-up-mark" aria-hidden="true"></span>
          <span class="tl-up-copy"><small>${escapeHTML(event.track.name)} · ${escapeHTML(timelineEventStart(event) ? formatYearMonth(timelineEventStart(event)) : "")}</small><strong>${escapeHTML(event.short || event.title)}</strong></span>
          <span class="tl-up-arrow" aria-hidden="true">↗</span>
        </button></li>`).join("")
      : '<li class="tl-up-empty">暂未安排后续条目</li>';
    return `<aside class="tl-upcoming" aria-labelledby="tlUpcomingTitle">
      <div class="tl-upcoming-head">
        <div><div class="eyebrow">NEXT UP</div><h3 id="tlUpcomingTitle">接下来</h3></div>
        <span class="tl-upcoming-count">${upcoming.length} 项</span>
      </div>
      <ol class="tl-up-list">${rows}</ol>
      <p class="tl-upcoming-note">点选条目，在上方时间轴同步高亮。</p>
    </aside>`;
  }

  function timelineBoardHTML() {
    const focus = getTimelineFocusEvent();
    const focusId = focus ? focus.id : "";
    if (focus) selectedTimelineId = focus.id;
    return `<section class="tl-board" id="sixLineTimeline" aria-labelledby="sixLineTitle">
      <header class="tl-head">
        <div class="tl-head-copy">
          <div class="eyebrow">SIX-LINE ROADMAP · 政策校准版</div>
          <h2 id="sixLineTitle">六线总时间轴 <span>2026.12 — 2029.10</span></h2>
          <p>把 ICPC / CCPC、CSP 与英语、项目、论文、申请放进同一张图。点击任意条目看执行说明；校内资格与清北口径见下方「政策校准」。</p>
        </div>
        <div class="tl-legend" aria-label="图例">
          <span><i class="tl-legend-bar"></i>阶段任务</span>
          <span><i class="tl-legend-dot"></i>考试 / 节点</span>
          <span><i class="tl-legend-star">✦</i>关键窗口</span>
        </div>
      </header>
      <div class="tl-swipe-hint" aria-hidden="true"><span>← 左右滑动看三年 →</span><span>点色条看详情</span></div>
      <div class="tl-scroll" tabindex="0" aria-label="六线时间轴，可横向滚动">
        <div class="tl-canvas">
          ${timelineAxisHTML()}
          <div class="tl-lanes">${timelineTracks.map((track) => timelineLaneHTML(track, focusId)).join("")}</div>
        </div>
      </div>
      <p class="tl-foot-note">${escapeHTML(timelineConfig.note || "")}</p>
      <div class="tl-detail-grid">
        ${timelineDetailHTML(focus)}
        ${timelineUpcomingHTML(focusId)}
      </div>
    </section>`;
  }

  function refreshTimelineSelection() {
    const event = timelineEventMap.get(selectedTimelineId);
    if (!event) return;
    $$("#sixLineTimeline .tl-item").forEach((button) => {
      const active = button.dataset.timelineId === event.id;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    $$("#sixLineTimeline .tl-up-item").forEach((button) => {
      button.classList.toggle("is-current", button.dataset.timelineId === event.id);
    });
    const detail = $("#timelineDetail");
    if (detail) detail.outerHTML = timelineDetailHTML(event);
  }

  function selectTimelineEvent(id) {
    if (!timelineEventMap.has(id)) return;
    selectedTimelineId = id;
    refreshTimelineSelection();
  }

  /* ---------- 成果窗口 ---------- */

  function achievementIcon(kind) {
    if (kind === "projects") {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"></rect><path d="m8.5 9.5-2.5 2.5 2.5 2.5M15.5 9.5 18 12l-2.5 2.5M13.2 8l-2.4 8"></path></svg>';
    }
    if (kind === "papers") {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"></path><path d="M14 3v5h4M10.2 13h4.6M10.2 17h4.6"></path></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v4a4 4 0 0 1-8 0z"></path><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3M12 12v4M8 20h8M9 16h6v4H9z"></path></svg>';
  }

  function achievementSummaryText(kind) {
    const count = state.achievements[kind].length;
    return count ? `${count} 条记录` : "尚无记录 · 点此添加";
  }

  function achievementDateText(kind, item) {
    return kind === "projects" ? asText(item.period) : asText(item.date);
  }

  function heroCountdownMiniHTML() {
    const countdown = summerCountdown();
    if (countdown.type === "upcoming") {
      return `<div class="hero-countdown-mini" aria-label="${escapeHTML(countdown.label)}：${countdown.days} 天">
        <div class="hero-countdown-head"><span class="live-dot"></span><span>${escapeHTML(countdown.label)}</span></div>
        <div class="hero-countdown-value"><strong>${countdown.days}</strong><span>天</span></div>
        <div class="hero-countdown-note">${escapeHTML(countdown.note)}</div>
      </div>`;
    }
    return `<div class="hero-countdown-mini">
      <div class="hero-countdown-head"><span class="live-dot"></span><span>${escapeHTML(countdown.label)}</span></div>
      <div class="hero-countdown-value is-live"><strong>${escapeHTML(countdown.text)}</strong></div>
      <div class="hero-countdown-note">${escapeHTML(countdown.note)}</div>
    </div>`;
  }

  function heroWindowsHTML() {
    const launchers = ACHIEVEMENT_KINDS.map((kind) => {
      const config = ACHIEVEMENT_CONFIG[kind];
      return `<button class="hero-win-launch win-${kind}" type="button" data-open-window="${kind}">
        <span class="hero-win-icon">${achievementIcon(kind)}</span>
        <span class="hero-win-copy"><strong>${escapeHTML(config.windowTitle)}</strong><small data-window-summary="${kind}">${escapeHTML(achievementSummaryText(kind))}</small></span>
        <span class="hero-win-open">打开 <span aria-hidden="true">↗</span></span>
      </button>`;
    }).join("");
    return `<div class="hero-windows-panel">
      <div class="hero-windows-head"><span>成果窗口</span><small>点击打开 · 随时编辑</small></div>
      <div class="hero-window-launchers">${launchers}</div>
    </div>`;
  }

  function overviewHeroHTML() {
    const week = context.week;
    const profile = state.profile;
    const policy = PLAN.policy;
    const missing = profileStats().missing;
    const heroKicker = context.isBefore
      ? `计划将于 ${formatYMD(planStartWeek.monday)} 启动`
      : context.isAfter
        ? "计划已收官 · 回看三年路线"
        : `${weekName(week)} · ${stageLabelText(week.stage)}`;
    const rankChip = profile.rank ? `排名 ${profile.rank}` : "排名待补充";
    const englishChip = profile.cet6
      ? `CET-6 ${profile.cet6}`
      : profile.cet4
        ? `CET-4 ${profile.cet4} · CET-6 待考`
        : "CET-6 500+ → 550+";
    const missingHTML = missing.length
      ? `<div class="hero-missing">
          <span class="hero-missing-label">档案待补 ${missing.length} 项</span>
          <span class="hero-missing-list">${missing.map((field) => escapeHTML(field.label)).join(" · ")}</span>
          <button type="button" data-nav="targets">去完善 →</button>
        </div>`
      : '<div class="hero-missing"><span class="hero-missing-label">档案已完整</span><span>把精力留给六条主线的执行。</span></div>';
    return `<section class="overview-hero" aria-labelledby="heroTitle">
      <svg class="hero-contours" viewBox="0 0 900 520" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="rgba(245,235,216,.075)" stroke-width="1">
          <path d="M-40 380 C 120 300 180 420 330 350 S 580 260 940 340"></path>
          <path d="M-40 410 C 130 330 210 450 360 380 S 620 290 940 370"></path>
          <path d="M-40 440 C 140 360 230 480 390 410 S 660 320 940 400"></path>
          <path d="M-40 470 C 150 390 250 510 420 440 S 700 350 940 430"></path>
          <path d="M-40 120 C 160 60 230 170 420 100 S 700 10 940 85"></path>
        </g>
      </svg>
      <div class="overview-hero-copy">
        <div class="hero-eyebrow"><span class="live-dot"></span>${escapeHTML(heroKicker)}</div>
        <h1 id="heroTitle">六线并进，<br>把 <em>2029</em> 拆成今天。</h1>
        <p class="hero-sub"><span>中南大学 · 软件工程 · 2026 级本科</span><span>目标：${escapeHTML(PLAN.targetLine)}</span></p>
        <div class="hero-chips">
          <span class="chip chip-light">${escapeHTML(rankChip)}</span>
          <span class="chip chip-light">${escapeHTML(englishChip)}</span>
          <span class="chip chip-light">AI 系统 / LLM Infra</span>
          <span class="chip chip-light">AI-native 软件工程</span>
          ${policy ? `<button class="chip chip-policy" type="button" data-scroll-policy>政策校准 · ${(policy.sources || []).length} 份官方通知 <span aria-hidden="true">↓</span></button>` : ""}
        </div>
        ${missingHTML}
      </div>
      <aside class="overview-hero-side">
        ${heroCountdownMiniHTML()}
        ${heroWindowsHTML()}
      </aside>
    </section>`;
  }

  function policySectionHTML() {
    const policy = PLAN.policy;
    if (!policy) return "";
    const facts = (policy.facts || []).map((fact) => `<article class="policy-card tone-${escapeHTML(fact.tone || "jade")}">
      <div class="policy-card-head"><span class="policy-no">${escapeHTML(fact.no || "")}</span><span class="policy-kicker">${escapeHTML(fact.kicker || "")}</span></div>
      <h3>${escapeHTML(fact.title || "")}</h3>
      <ul class="policy-points">${(fact.points || []).map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    </article>`).join("");
    const groups = [];
    (policy.sources || []).forEach((source) => {
      let group = groups.find((item) => item.name === source.group);
      if (!group) {
        group = { name: source.group || "官方来源", items: [] };
        groups.push(group);
      }
      group.items.push(source);
    });
    const sourcesHTML = groups.map((group) => `<div class="policy-source-group">
      <h4>${escapeHTML(group.name)}</h4>
      <ul>${group.items.map((source) => `<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} <span aria-hidden="true">↗</span></a><small>${escapeHTML(source.meta || "")}</small></li>`).join("")}</ul>
    </div>`).join("");
    const count = (policy.sources || []).length;
    return `<section class="policy-band" id="policyBasis" aria-labelledby="policyTitle">
      <div class="policy-head">
        <div class="policy-head-copy">
          <div class="eyebrow">POLICY CHECK · 官方口径校准</div>
          <h2 id="policyTitle">先过校内资格线，再谈清北。</h2>
          <p>${escapeHTML(policy.intro || "")}</p>
        </div>
        <div class="policy-verified"><span class="policy-verified-dot"></span><strong>${count}</strong><small>份官方通知已核对<br>更新于 ${escapeHTML(policy.updatedAt || "")}</small></div>
      </div>
      <div class="policy-grid">${facts}</div>
      <p class="policy-foot">${escapeHTML(policy.foot || "")}</p>
      <details class="policy-sources">
        <summary><span>查看官方依据与适用年度</span><small>${count} 份来源 · 点击展开</small></summary>
        <div class="policy-source-grid">${sourcesHTML}</div>
        <p class="policy-source-note">外部链接会打开官网或官方 PDF；部分校内 OA 页面需要校园网。政策以推免当年最新通知为准。</p>
      </details>
    </section>`;
  }

  function achievementDockHTML() {
    const cards = ACHIEVEMENT_KINDS.map((kind) => {
      const config = ACHIEVEMENT_CONFIG[kind];
      const items = state.achievements[kind];
      let preview = "";
      if (!items.length) {
        preview = `<div class="dock-empty"><strong>还没有${escapeHTML(config.label)}记录</strong><span>打开窗口，从第一条真实成果开始。</span></div>`;
      } else {
        const rows = items.slice(0, 3).map((item) => `<li><span class="dock-row-dot" aria-hidden="true"></span><span class="dock-row-title">${escapeHTML(item.title || "未命名")}</span><em>${escapeHTML(item.status || "")}</em></li>`).join("");
        const more = items.length > 3 ? `<span class="dock-more">另有 ${items.length - 3} 条记录，打开窗口查看全部</span>` : "";
        preview = `<ul class="dock-list">${rows}</ul>${more}`;
      }
      return `<article class="dock-window win-${kind}" data-dock-kind="${kind}">
        <header class="dock-top">
          <span class="dock-icon">${achievementIcon(kind)}</span>
          <div><span class="dock-en">${escapeHTML(config.en)}</span><h3>${escapeHTML(config.windowTitle)}</h3></div>
          <span class="dock-count">${escapeHTML(achievementSummaryText(kind))}</span>
        </header>
        <div class="dock-body">${preview}</div>
        <button class="dock-open" type="button" data-open-window="${kind}"><span>${items.length ? "打开并编辑" : `打开${escapeHTML(config.label)}窗口`}</span><span aria-hidden="true">↗</span></button>
      </article>`;
    }).join("");
    return `<section class="section-block achievement-section" id="achievementDock" aria-labelledby="dockTitle">
      <div class="section-head">
        <div>
          <div class="eyebrow">ACHIEVEMENT WINDOWS</div>
          <h2 id="dockTitle">我的成果 · 三个可编辑窗口</h2>
          <p>规划在时间线上，真实成果放进窗口里。项目、论文、竞赛分开管理，改动保存在当前浏览器。</p>
        </div>
        <span class="section-note">点开任意窗口开始编辑</span>
      </div>
      <div class="dock-grid">${cards}</div>
    </section>`;
  }

  function achievementFormFieldHTML(field, value) {
    const required = field.required ? '<span class="win-required" aria-hidden="true">*</span>' : "";
    const fieldId = `ach-field-${field.key}`;
    let control = "";
    if (field.type === "textarea") {
      control = `<textarea id="${fieldId}" name="${field.key}" rows="${field.rows || 3}" placeholder="${escapeHTML(field.placeholder || "")}">${escapeHTML(value || "")}</textarea>`;
    } else if (field.type === "select") {
      control = `<select id="${fieldId}" name="${field.key}">${(field.options || []).map((option) => `<option value="${escapeHTML(option)}"${option === value ? " selected" : ""}>${escapeHTML(option)}</option>`).join("")}</select>`;
    } else {
      control = `<input id="${fieldId}" name="${field.key}" type="text" value="${escapeHTML(value || "")}" placeholder="${escapeHTML(field.placeholder || "")}" autocomplete="off">`;
    }
    return `<label class="win-field${field.span === 2 ? " span-2" : ""}" for="${fieldId}"><span class="win-field-label">${escapeHTML(field.label)}${required}</span>${control}</label>`;
  }

  function achievementListHTML(kind) {
    const config = ACHIEVEMENT_CONFIG[kind];
    const items = state.achievements[kind];
    if (!items.length) {
      return `<div class="win-list-empty">
        <span class="win-empty-icon">${achievementIcon(kind)}</span>
        <strong>还没有${escapeHTML(config.label)}记录</strong>
        <p>在编辑区填写第一条真实记录，点「${escapeHTML(config.addButton)}」保存。</p>
      </div>`;
    }
    return items.map((item) => {
      const selected = achievementEditor.mode === "edit" && achievementEditor.id === item.id;
      const metaParts = [];
      if (kind === "competitions" && item.category) metaParts.push(item.category);
      if (item.status) metaParts.push(item.status);
      const dateText = achievementDateText(kind, item);
      if (dateText) metaParts.push(dateText);
      return `<button class="win-list-item${selected ? " is-selected" : ""}" type="button" data-ach-select="${escapeHTML(item.id)}" aria-current="${selected ? "true" : "false"}">
        <span class="win-list-mark" aria-hidden="true"></span>
        <span class="win-list-copy"><strong>${escapeHTML(item.title || "未命名")}</strong><small>${escapeHTML(metaParts.join(" · ") || "待补充信息")}</small></span>
        <span class="win-list-arrow" aria-hidden="true">›</span>
      </button>`;
    }).join("");
  }

  function achievementWindowHTML() {
    const kind = achievementEditor.kind;
    if (!kind) return "";
    const config = ACHIEVEMENT_CONFIG[kind];
    const items = state.achievements[kind];
    const editingExisting = achievementEditor.mode === "edit" && Boolean(achievementEditor.id);
    const draft = achievementEditor.draft || {};
    const fields = config.fields.map((field) => achievementFormFieldHTML(field, draft[field.key] || "")).join("");
    const title = editingExisting ? `编辑${config.recordLabel}` : config.newTitle;
    return `<header class="win-titlebar">
      <div class="win-tab">
        <span class="win-app-icon">${achievementIcon(kind)}</span>
        <div><span class="win-kicker">${escapeHTML(config.eyebrow)}</span><h2 id="achWinTitle">${escapeHTML(config.windowTitle)}</h2></div>
      </div>
      <div class="win-title-actions">
        <span class="win-dirty-state" id="winDirtyState"><i aria-hidden="true"></i>已同步到本机</span>
        <button class="win-close" type="button" data-ach-close aria-label="关闭${escapeHTML(config.windowTitle)}">×</button>
      </div>
    </header>
    <div class="win-body">
      <aside class="win-sidebar" aria-label="${escapeHTML(config.listTitle)}">
        <div class="win-side-head">
          <div><span class="win-side-eyebrow">${escapeHTML(config.en)}</span><h3>${escapeHTML(config.listTitle)}</h3></div>
          <span class="win-total">${items.length}<small>${escapeHTML(config.unit)}</small></span>
        </div>
        <button class="win-new" type="button" data-ach-new><span aria-hidden="true">＋</span>${escapeHTML(config.newButton)}</button>
        <div class="win-list" role="list">${achievementListHTML(kind)}</div>
        <div class="win-side-foot"><span class="win-local-dot"></span>仅保存到当前浏览器 · 可导出备份</div>
      </aside>
      <div class="win-editor">
        <div class="win-editor-inner">
          <div class="win-editor-head">
            <div><div class="win-editor-eyebrow">${editingExisting ? "正在编辑" : "新建记录"}</div><h3>${escapeHTML(title)}</h3></div>
            <span class="win-record-badge">${escapeHTML(config.label)}</span>
          </div>
          <p class="win-intro">${escapeHTML(config.intro)}</p>
          <form id="achievementForm" class="win-form" novalidate>
            <div class="win-form-grid">${fields}</div>
            <div class="win-form-error" id="achievementFormError" role="alert" hidden></div>
            <div class="win-form-foot">
              <div class="win-form-foot-left">${editingExisting ? '<button class="win-delete" type="button" data-ach-delete>删除这条记录</button>' : ""}</div>
              <div class="win-form-foot-right">
                <span class="win-form-hint">${editingExisting ? "当前内容已保存" : "填写名称后添加"}</span>
                <button class="win-btn win-btn-primary" type="submit" data-ach-save disabled>${escapeHTML(editingExisting ? config.saveButton : config.addButton)}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>`;
  }

  function syncAchievementDirtyUI() {
    const dirty = achievementEditor.dirty;
    const status = $("#winDirtyState");
    if (status) {
      status.classList.toggle("is-dirty", dirty);
      status.innerHTML = `<i aria-hidden="true"></i>${dirty ? "有未保存修改" : "已同步到本机"}`;
    }
    const saveButton = $("[data-ach-save]");
    if (saveButton) saveButton.disabled = !dirty;
    const hint = $(".win-form-hint");
    if (hint) hint.textContent = dirty ? "修改尚未保存" : (achievementEditor.mode === "edit" ? "当前内容已保存" : "填写名称后添加");
    const error = $("#achievementFormError");
    if (error && dirty) error.hidden = true;
  }

  function markAchievementDirty() {
    if (!achievementEditor.kind) return;
    achievementEditor.dirty = true;
    syncAchievementDirtyUI();
  }

  function renderAchievementWindow(options = {}) {
    const kind = achievementEditor.kind;
    if (!kind) return;
    const shell = $("#achievementWindow");
    const layer = $("#achievementLayer");
    if (!shell || !layer) return;
    shell.innerHTML = achievementWindowHTML();
    layer.dataset.kind = kind;
    if (options.focusField) {
      const field = $("#ach-field-title", shell);
      if (field) field.focus({ preventScroll: true });
    } else {
      shell.focus({ preventScroll: true });
    }
  }

  function openAchievementWindow(kind, options = {}) {
    if (!ACHIEVEMENT_CONFIG[kind]) return;
    const layer = $("#achievementLayer");
    const shell = $("#achievementWindow");
    if (!layer || !shell) return;
    const items = state.achievements[kind];
    let selectedId = null;
    if (options.id && items.some((item) => item.id === options.id)) selectedId = options.id;
    else if (achievementSelections[kind] && items.some((item) => item.id === achievementSelections[kind])) selectedId = achievementSelections[kind];
    else if (items.length) selectedId = items[0].id;

    if (selectedId) {
      const item = items.find((candidate) => candidate.id === selectedId);
      achievementSelections[kind] = selectedId;
      achievementEditor = { kind, mode: "edit", id: selectedId, draft: { ...item }, dirty: false };
    } else {
      achievementEditor = { kind, mode: "new", id: null, draft: achievementDefaultValue(kind, options.preset || ""), dirty: false };
    }
    achievementOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    layer.hidden = false;
    layer.dataset.kind = kind;
    document.body.classList.add("window-open");
    renderAchievementWindow({ focusField: !selectedId });
  }

  function canDiscardAchievementDraft() {
    return !achievementEditor.dirty || window.confirm("当前记录有未保存的修改。继续将放弃这些修改。");
  }

  function closeAchievementWindow(force = false) {
    if (!achievementEditor.kind) return true;
    if (!force && !canDiscardAchievementDraft()) return false;
    const layer = $("#achievementLayer");
    if (layer) {
      layer.hidden = true;
      delete layer.dataset.kind;
    }
    document.body.classList.remove("window-open");
    achievementEditor = { kind: "", mode: "edit", id: null, draft: {}, dirty: false };
    if (achievementOpener && achievementOpener.isConnected) {
      achievementOpener.focus({ preventScroll: true });
    }
    achievementOpener = null;
    return true;
  }

  function selectAchievementForEdit(id) {
    const kind = achievementEditor.kind;
    if (!kind) return;
    if (achievementEditor.mode === "edit" && achievementEditor.id === id) return;
    if (!canDiscardAchievementDraft()) return;
    const item = state.achievements[kind].find((candidate) => candidate.id === id);
    if (!item) return;
    achievementSelections[kind] = id;
    achievementEditor = { kind, mode: "edit", id, draft: { ...item }, dirty: false };
    renderAchievementWindow();
  }

  function newAchievementRecord() {
    const kind = achievementEditor.kind;
    if (!kind) return;
    if (!canDiscardAchievementDraft()) return;
    achievementEditor = { kind, mode: "new", id: null, draft: achievementDefaultValue(kind), dirty: false };
    renderAchievementWindow({ focusField: true });
  }

  function showAchievementFormError(message, fieldName) {
    const error = $("#achievementFormError");
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    if (fieldName) {
      const input = $(`#ach-field-${fieldName}`);
      if (input) input.focus({ preventScroll: false });
    }
  }

  function readAchievementForm() {
    const form = $("#achievementForm");
    if (!form || !achievementEditor.kind) return null;
    const result = {};
    ACHIEVEMENT_CONFIG[achievementEditor.kind].fields.forEach((field) => {
      const input = form.elements.namedItem(field.key);
      result[field.key] = input ? String(input.value || "").trim() : "";
    });
    return result;
  }

  function refreshAchievementSurfaces() {
    $$("[data-window-summary]").forEach((element) => {
      element.textContent = achievementSummaryText(element.dataset.windowSummary);
    });
    const dock = $("#achievementDock");
    if (dock) dock.outerHTML = achievementDockHTML();
  }

  function saveAchievementForm() {
    const kind = achievementEditor.kind;
    if (!kind) return;
    const config = ACHIEVEMENT_CONFIG[kind];
    const values = readAchievementForm();
    if (!values) return;
    if (!values.title) {
      showAchievementFormError(`请先填写「${config.fields[0].label}」，再保存。`, "title");
      return;
    }
    const wasNew = achievementEditor.mode === "new";
    let savedRecord;
    if (wasNew) {
      savedRecord = { id: newAchievementId(kind), ...values };
      state.achievements[kind].push(savedRecord);
    } else {
      const list = state.achievements[kind];
      const index = list.findIndex((item) => item.id === achievementEditor.id);
      if (index < 0) {
        showAchievementFormError("这条记录已不存在，请从列表中重新选择。");
        return;
      }
      savedRecord = { ...list[index], ...values };
      list[index] = savedRecord;
    }
    const ok = saveNow({ toastOnError: true });
    achievementSelections[kind] = savedRecord.id;
    achievementEditor = { kind, mode: "edit", id: savedRecord.id, draft: { ...savedRecord }, dirty: false };
    renderAchievementWindow();
    refreshAchievementSurfaces();
    showToast(ok ? (wasNew ? `${config.recordLabel}记录已添加。` : `${config.recordLabel}记录已保存。`) : "已更新当前页面，但本地存储不可用。", !ok);
  }

  function deleteAchievementRecord() {
    const kind = achievementEditor.kind;
    const id = achievementEditor.id;
    if (!kind || !id) return;
    const list = state.achievements[kind];
    const index = list.findIndex((item) => item.id === id);
    if (index < 0) return;
    const item = list[index];
    if (!window.confirm(`确定删除「${item.title || "未命名"}」吗？此操作不可撤销。`)) return;
    list.splice(index, 1);
    const next = list[Math.min(index, list.length - 1)] || null;
    if (next) {
      achievementSelections[kind] = next.id;
      achievementEditor = { kind, mode: "edit", id: next.id, draft: { ...next }, dirty: false };
    } else {
      achievementSelections[kind] = null;
      achievementEditor = { kind, mode: "new", id: null, draft: achievementDefaultValue(kind), dirty: false };
    }
    const ok = saveNow({ toastOnError: true });
    renderAchievementWindow();
    refreshAchievementSurfaces();
    showToast(ok ? "记录已删除。" : "记录已从当前页面删除，但本地存储不可用。", !ok);
  }

  function renderDashboard() {
    const week = context.week;
    const root = $("#page-dashboard");
    if (!root) return;
    root.innerHTML = `
      ${iosInstallTipHTML()}
      <div class="overview-head">
        ${overviewHeroHTML()}
        ${timelineBoardHTML()}
      </div>
      ${policySectionHTML()}

      <section class="stat-grid" aria-label="计划概览">
        ${statCardFocusHTML(week)}
        ${statCardOutputHTML(week)}
        ${statCardNextKeyHTML()}
        ${statCardPlanHTML()}
      </section>

      <div class="dash-grid">
        <section class="card focus-card" id="weekFocusCard" aria-labelledby="weekFocusTitle">
          <div class="card-head">
            <div>
              <div class="eyebrow">THIS WEEK</div>
              <h2 id="weekFocusTitle">本周清单</h2>
              <p class="card-sub">${escapeHTML(weekName(week))} · ${escapeHTML(weekFullRange(week))}</p>
            </div>
            <div class="week-chip-group">${weekChipsHTML(week)}</div>
          </div>
          ${keyBannerHTML(week)}
          ${focusColumnsHTML(week)}
          ${weekRuleNoteHTML(week)}
        </section>
        <aside class="aside-stack">
          ${nextKeyAsideHTML()}
          ${rhythmMiniHTML(week)}
        </aside>
      </div>

      ${achievementDockHTML()}
    `;
    updateProgressUI(week.key);
  }

  /* =========================================================
     6. 周节奏
     ========================================================= */

  function rhythmModeForWeek(week) {
    const modes = PLAN.weeklyRhythmModes || {};
    const fallback = modes.foundation || {
      label: "基础学期",
      kicker: "按阶段调整的周节奏",
      tone: "jade",
      summary: "",
      dailyHabits: [],
      conflictOrder: [],
      timeBudget: "",
      specialRules: [],
      days: []
    };
    const choose = (id, reason) => {
      const exists = Boolean(modes[id]);
      return { id: exists ? id : "foundation", mode: exists ? modes[id] : fallback, reason };
    };
    if (week.isBuffer) {
      return choose("buffer", "第 5 周缓冲：补进度、清尾，不启动新主线");
    }
    const content = String(week.content || "");
    const refs = week.keyRefs || [];
    if (/期末|考试|期中/.test(content)) {
      return choose("exam", "本周含期中 / 期末或考试任务：课程与 GPA 优先");
    }
    const englishRef = refs.find((ref) => ref.phase === "english");
    if (englishRef) {
      return choose("english-week", `本周有 ${englishRef.tag} 关键节点：英语保持手感`);
    }
    const projectRef = refs.find((ref) => ref.phase === "project");
    if (projectRef) {
      return choose("research", "本周要启动 / 推进项目 3：科研与论文优先");
    }
    const competitionRef = refs.find((ref) => ref.phase === "competition");
    if (competitionRef) {
      return choose("sprint", `本周有 ${competitionRef.tag} 关键节点：限时训练与补题`);
    }
    const month = week.monthKey;
    if (month === "2029-10") {
      return choose("post-offer", "待录取后的过渡：大四课程、毕设与提前进组");
    }
    if (month === "2029-09") {
      return choose("qualify", "9 月校内推免资格与系统确认窗口");
    }
    if (month >= "2029-06" && month <= "2029-08") {
      return choose("camp", "6–8 月夏令营 / 预推免考核窗口");
    }
    if (month >= "2029-03" && month <= "2029-05") {
      return choose("application", "3–5 月套磁、投递与申请材料窗口");
    }
    if (month >= "2029-01" && month <= "2029-02") {
      return choose("application-prep", "大三寒假：论文、选校与申请材料打磨");
    }
    if (/寒假|春节/.test(content) || ["2027-01", "2028-01", "2027-02", "2028-02"].includes(month)) {
      return choose("vacation", "寒假 / 春节：没有课程表，使用假期自主节奏");
    }
    if (month === "2027-07" || month === "2027-08" || month === "2028-07" || month === "2028-08") {
      return choose("summer", "暑期没有课表：深度块与可验证产出");
    }
    if (week.stage && week.stage.id === "stage-3") {
      return choose("research", "大三上：科研、项目 3 与论文产出");
    }
    if (week.stage && week.stage.id === "stage-2") {
      return choose("project", "大二：系统课与项目 1 / 2 并行");
    }
    return choose("foundation", "大一：夯实课程与编程习惯");
  }

  function rhythmDaysForWeek(week, rhythm) {
    const template = rhythm.mode && Array.isArray(rhythm.mode.days) ? rhythm.mode.days : [];
    return RHYTHM_WEEKDAYS.map((meta, index) => {
      const day = template[index] || { name: "弹性时间", tone: "ink", items: ["按本周焦点安排"] };
      return { ...meta, ...day, weekend: index >= 5 };
    });
  }

  function rhythmWeekTasks(week) {
    if (week.isBuffer) return [];
    return getFocusTasks(week).filter((task) => task && task !== BUFFER_FOCUS && !/^(每天|每日|周日复盘|周复盘)/.test(task));
  }

  function dayCardHTML(day, highlightToday) {
    const isToday = highlightToday && day.day === DAY_NAMES[context.today.getDay()];
    return `<article class="day-card${isToday ? " is-today" : ""}${day.weekend ? " is-weekend" : ""}">
      <div class="day-top">
        <div>
          <div class="day-name">${escapeHTML(day.day)}</div>
          <div class="day-en">${escapeHTML(day.en)}</div>
        </div>
        ${isToday ? '<span class="day-today">今天</span>' : ""}
      </div>
      <div class="day-tone tone-${escapeHTML(day.tone)}-bg"></div>
      <div class="day-theme">${escapeHTML(day.name)}</div>
      <ul class="day-items">${day.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
    </article>`;
  }

  function reviewFieldHTML(field, value) {
    return `<label class="field">
      <span class="field-label">${escapeHTML(field.label)}</span>
      <span class="field-hint">${escapeHTML(field.hint)}</span>
      <textarea name="${field.key}" rows="3" placeholder="${escapeHTML(field.placeholder)}">${escapeHTML(value || "")}</textarea>
    </label>`;
  }

  function historyItemHTML(week, review) {
    const blocks = REVIEW_FIELDS.map((field) => {
      const value = String(review[field.key] || "").trim();
      return `<div class="history-block">
        <h5>${escapeHTML(field.label)}</h5>
        <p class="${value ? "" : "is-empty"}">${value ? escapeHTML(value) : "未填写"}</p>
      </div>`;
    }).join("");
    return `<details class="history-item">
      <summary>
        <span>${escapeHTML(weekName(week))}</span>
        <span class="history-meta">${escapeHTML(weekrange(week))}${review.updatedAt ? ` · 保存于 ${escapeHTML(formatDateTime(review.updatedAt))}` : ""}</span>
      </summary>
      <div class="history-body">${blocks}</div>
    </details>`;
  }

  function historyReviews() {
    return Object.keys(state.reviews)
      .map((weekKey) => ({ week: weekMap.get(weekKey), review: state.reviews[weekKey] }))
      .filter((entry) => entry.week && entry.review && REVIEW_FIELDS.some((field) => String(entry.review[field.key] || "").trim()))
      .sort((a, b) => (b.week.planIndex || 0) - (a.week.planIndex || 0));
  }

  function historyHTML() {
    const entries = historyReviews();
    if (!entries.length) {
      return '<div class="empty-state">还没有保存过复盘。选一个周日晚上，花 30 分钟写下第一份。</div>';
    }
    return entries.map((entry) => historyItemHTML(entry.week, entry.review)).join("");
  }

  function refreshReviewHistory() {
    const container = $("#reviewHistory");
    if (container) container.innerHTML = historyHTML();
    const count = $("[data-history-count]");
    if (count) count.textContent = String(historyReviews().length);
  }

  function renderWeekly() {
    const week = weekMap.get(selectedWeekKey) || context.week;
    selectedWeekKey = week.key;
    const focusStats = getProgressStats("focus", week.key);
    const outputStats = getProgressStats("output", week.key);
    const draft = state.reviewDrafts[week.key] || state.reviews[week.key] || {};
    const review = state.reviews[week.key] || null;
    const highlightToday = context.today >= week.monday && context.today <= week.sunday;
    const rhythm = rhythmModeForWeek(week);
    const mode = rhythm.mode;
    const days = rhythmDaysForWeek(week, rhythm).map((day) => dayCardHTML(day, highlightToday)).join("");
    const dailyHabits = mode.dailyHabits || [];
    const priorityOrder = mode.conflictOrder || [];
    const ruleList = mode.specialRules || [];
    const daily = dailyHabits.map((habit) => `<span>${escapeHTML(habit)}</span>`).join('<span class="strip-divider"></span>');
    const priority = priorityOrder.map((step, index) => `${index ? '<span class="priority-arrow">›</span>' : ""}<span class="priority-step${index === 0 ? " is-first" : ""}">${escapeHTML(step)}</span>`).join("");
    const rules = ruleList.map((rule) => `<div class="rule-card"><h4>${escapeHTML(rule.title)}</h4><p>${escapeHTML(rule.text)}</p></div>`).join("");
    const keyRefs = keyWeekRefs(week);
    const keyPills = keyRefs.map((key) => `<span class="rhythm-key-pill">${escapeHTML(key.short || key.title)}</span>`).join("");
    const weekFocusTasks = rhythmWeekTasks(week);
    const weekFocusList = weekFocusTasks.length
      ? `<div class="rhythm-week-focus"><div class="rhythm-week-focus-head"><span>本周要穿插的焦点</span><small>随周次更新 · 与下方清单同步</small></div><ol class="rhythm-week-focus-list">${weekFocusTasks.map((task) => `<li>${escapeHTML(task)}</li>`).join("")}</ol></div>`
      : "";
    const reviewFields = REVIEW_FIELDS.map((field) => reviewFieldHTML(field, draft[field.key] || "")).join("");
    const savedState = review && review.updatedAt
      ? `上次保存：${formatDateTime(review.updatedAt)}`
      : (state.reviewDrafts[week.key] ? "草稿自动保存中" : "");
    const selectedLabel = `${weekName(week)} · ${weekrange(week)}`;
    const currentWeek = context.week;
    const historyCount = historyReviews().length;
    const root = $("#page-weekly");
    if (!root) return;

    root.innerHTML = `
      ${pageHeadHTML("WEEKLY RHYTHM", "周节奏", "周节奏随进度推进：期末考试、假期、竞赛 / 认证周、申请准备、夏令营、校内资格与录取后过渡自动切换；切换周次即可看到该周适用的模式与具体焦点。")}
      <section class="card week-toolbar" aria-label="选择周次">
        <div class="week-select-wrap">
          <label for="weekPicker">切换周次 · ${escapeHTML(selectedLabel)}</label>
          <select id="weekPicker" class="styled-select">${weekOptionsHTML(week.key)}</select>
        </div>
        <div class="weekbar-meta">
          <div class="meta-item">
            <span class="meta-label">周次范围</span>
            <strong>${escapeHTML(weekrange(week))}</strong>
          </div>
          <div class="meta-item">
            <span class="meta-label">本周焦点</span>
            <strong data-progress-text="focus" data-progress-week="${week.key}">${focusStats.done} / ${focusStats.total}</strong>
          </div>
          <div class="meta-item">
            <span class="meta-label">最低交付</span>
            <strong data-progress-text="output" data-progress-week="${week.key}">${outputStats.done} / ${outputStats.total}</strong>
          </div>
        </div>
      </section>

      <section class="card rhythm-board" data-rhythm-mode="${escapeHTML(rhythm.id)}" aria-labelledby="rhythmTitle">
        <div class="card-head">
          <div>
            <div class="eyebrow">ADAPTIVE RHYTHM · ${escapeHTML(mode.kicker)}</div>
            <h2 id="rhythmTitle">本周节奏 · ${escapeHTML(mode.label)}</h2>
            <p class="card-sub">${escapeHTML(mode.summary)}</p>
          </div>
          <span class="pill pill-soft">${week.key === currentWeek.key ? "当前周" : "所选周"}</span>
        </div>
        <div class="rhythm-context">
          <span class="rhythm-context-tag"><i class="dot tone-${escapeHTML(mode.tone || "jade")}"></i>${escapeHTML(weekName(week))} 适用</span>
          <span class="rhythm-context-reason">${escapeHTML(rhythm.reason)}</span>
          ${keyRefs.length ? `<span class="rhythm-context-keys"><span>本周关键</span>${keyPills}</span>` : ""}
        </div>
        ${weekFocusList}
        <div class="daily-strip"><strong>每日底线</strong>${daily}</div>
        <div class="week-grid">${days}</div>
        <div class="rhythm-bottom">
          <div class="priority-card">
            <h4>冲突排序</h4>
            <div class="priority-ladder">${priority}</div>
            <p class="muted-note">${escapeHTML(mode.timeBudget || "")}</p>
          </div>
          ${rules}
        </div>
      </section>

      <div class="weekly-lower">
        <section class="card week-list-card" aria-labelledby="selectedWeekTitle">
          <div class="card-head">
            <div>
              <div class="eyebrow">SELECTED WEEK</div>
              <h2 id="selectedWeekTitle">${escapeHTML(weekName(week))}</h2>
              <p class="card-sub">${escapeHTML(weekFullRange(week))}</p>
            </div>
            <div class="week-chip-group">${weekChipsHTML(week)}</div>
          </div>
          ${keyBannerHTML(week)}
          ${focusColumnsHTML(week)}
          ${weekRuleNoteHTML(week)}
        </section>

        <section class="card review-card" id="reviewCard" aria-labelledby="reviewTitle">
          <div class="card-head">
            <div>
              <div class="eyebrow">WEEKLY REVIEW</div>
              <h2 id="reviewTitle">每周复盘</h2>
              <p class="card-sub">周日晚上 30 分钟，回答四个问题。</p>
            </div>
            <span class="pill pill-soft">${escapeHTML(week.monthLabel)} · 第 ${week.weekNo} 周</span>
          </div>
          <form id="reviewForm" class="review-form" novalidate>
            <div class="review-grid">${reviewFields}</div>
            <div class="review-foot">
              <span class="review-foot-note">输入会自动保存草稿；保存复盘会同步勾选「周复盘」。</span>
              <button class="btn btn-primary" type="submit">保存本周复盘</button>
            </div>
            <div class="review-saved" id="reviewSavedAt">${escapeHTML(savedState)}</div>
          </form>
        </section>
      </div>

      <section class="card history-card" aria-labelledby="historyTitle">
        <div class="card-head">
          <div>
            <div class="eyebrow">ARCHIVE</div>
            <h2 id="historyTitle">复盘存档</h2>
            <p class="card-sub">按周次倒序排列；只显示已经保存的复盘。</p>
          </div>
          <span class="pill pill-soft"><span data-history-count>${historyCount}</span> 条</span>
        </div>
        <div class="history-list" id="reviewHistory">${historyHTML()}</div>
      </section>
    `;
    updateProgressUI(week.key);
  }

  function readReviewForm() {
    const form = $("#reviewForm");
    if (!form) return null;
    const result = {};
    REVIEW_FIELDS.forEach((field) => {
      const input = form.elements.namedItem(field.key);
      result[field.key] = input ? String(input.value || "") : "";
    });
    return result;
  }

  function reviewAllEmpty(review) {
    return !REVIEW_FIELDS.some((field) => String(review[field.key] || "").trim());
  }

  function updateReviewSavedState(weekKey, timestamp) {
    const saved = $("#reviewSavedAt");
    if (!saved) return;
    if (timestamp) saved.textContent = `上次保存：${formatDateTime(timestamp)}`;
    else saved.textContent = state.reviewDrafts[weekKey] ? "草稿自动保存中" : "";
  }

  function saveReview() {
    const week = weekMap.get(selectedWeekKey) || context.week;
    const fields = readReviewForm();
    if (!fields) return;
    if (reviewAllEmpty(fields)) {
      showToast("先写一点复盘内容再保存。", true);
      return;
    }
    const timestamp = new Date().toISOString();
    state.reviews[week.key] = { ...fields, updatedAt: timestamp };
    delete state.reviewDrafts[week.key];
    if (!state.checks[week.key]) state.checks[week.key] = {};
    state.checks[week.key].review = true;
    const ok = saveNow({ toastOnError: true });
    updateProgressUI(week.key);
    refreshReviewHistory();
    updateReviewSavedState(week.key, timestamp);
    showToast(ok ? "周复盘已保存，已同步勾选「周复盘」。" : "周复盘已保存在当前页面，但本地存储不可用。", !ok);
  }

  function saveReviewDraft() {
    const week = weekMap.get(selectedWeekKey) || context.week;
    const fields = readReviewForm();
    if (!fields) return;
    if (reviewAllEmpty(fields)) {
      delete state.reviewDrafts[week.key];
    } else {
      state.reviewDrafts[week.key] = fields;
    }
    scheduleSave();
  }

  /* =========================================================
     7. 月度路线
     ========================================================= */

  function weekCellHTML(week) {
    const current = isCurrentWeekCell(week);
    const past = week.sunday < context.today;
    const taskList = contentTasks(week.content);
    const empty = !week.isBuffer && taskList.length === 0;
    const classes = ["week-cell"];
    if (current) classes.push("is-current");
    if (past) classes.push("is-past");
    if (empty) classes.push("is-empty");
    if (week.isBuffer) classes.push("is-buffer");
    const refs = keyWeekRefs(week);
    const keyLabel = refs.length > 1 ? `${keyShortLabel(refs[0])} +${refs.length - 1}` : (refs.length ? keyShortLabel(refs[0]) : "");
    const keyButton = refs.length
      ? `<button type="button" class="week-key" data-jump-week="${escapeHTML(week.key)}" title="${escapeHTML(refs.map((key) => `${key.title}：${key.detail}`).join(" "))}">${escapeHTML(keyLabel)}</button>`
      : "";
    const tagStack = (current || keyButton)
      ? `<div class="week-cell-tags">${current ? '<span class="week-current-tag">本周</span>' : ""}${keyButton}</div>`
      : "";

    if (week.isBuffer) {
      return `<div class="${classes.join(" ")}" data-week="${escapeHTML(week.key)}">
        <div class="week-cell-top">
          <div class="week-cell-id">
            <span class="week-no">W${week.weekNo}</span>
            <span class="week-date">${escapeHTML(weekrange(week))}</span>
          </div>
          ${tagStack}
        </div>
        <span class="buffer-label">缓冲</span>
        <ul class="week-tasks"><li>补进度 / 清尾未完成事项，不排新主线</li></ul>
      </div>`;
    }

    const taskItems = taskList.length
      ? taskList.map((task) => `<li>${escapeHTML(task)}</li>`).join("")
      : "<li>计划开始前</li>";
    return `<div class="${classes.join(" ")}" data-week="${escapeHTML(week.key)}">
      <div class="week-cell-top">
        <div class="week-cell-id">
          <span class="week-no">W${week.weekNo}</span>
          <span class="week-date">${escapeHTML(weekrange(week))}</span>
        </div>
        ${tagStack}
      </div>
      <ul class="week-tasks">${taskItems}</ul>
    </div>`;
  }

  function monthCardHTML(month) {
    const activeMonth = monthKeyOf(context.today);
    const isCurrent = month.key === activeMonth;
    const first = month.weeks[0];
    const last = month.weeks[month.weeks.length - 1];
    if (!first || !last) return "";
    const headerPills = [];
    if (isCurrent) headerPills.push('<span class="pill pill-ink">本月</span>');
    if (month.weeks.length > 4) headerPills.push('<span class="pill pill-soft">第 5 周缓冲</span>');
    return `<article class="month-card${isCurrent ? " is-current-month" : ""}" data-month="${month.key}">
      <header class="month-head">
        <div>
          <h3 class="month-label">${escapeHTML(month.label)}</h3>
          <span class="month-range">${escapeHTML(formatMD(first.monday))} — ${escapeHTML(formatMD(last.sunday))}</span>
        </div>
        <div class="month-pills">${headerPills.join("")}</div>
      </header>
      <div class="month-weeks">${month.weeks.map(weekCellHTML).join("")}</div>
    </article>`;
  }

  function renderRoadmap() {
    const currentStage = context.week.stage || PLAN.stages[0];
    if (!PLAN.stages.some((stage) => stage.id === selectedStageId)) selectedStageId = currentStage.id;
    const stage = PLAN.stages.find((item) => item.id === selectedStageId) || currentStage;
    const progress = stageProgress(stage);
    const stageMonths = stage.months.map((monthKey) => monthMap.get(monthKey)).filter(Boolean);
    const tabs = PLAN.stages.map((item) => {
      const active = item.id === stage.id;
      const current = item.id === currentStage.id;
      return `<button type="button" class="stage-tab${active ? " is-active" : ""}" role="tab" aria-selected="${active ? "true" : "false"}" data-stage-tab="${escapeHTML(item.id)}">
        <span class="stage-tab-no">${escapeHTML(item.no)}</span>
        <span class="stage-tab-copy">
          <strong>${escapeHTML(item.grade)} · ${escapeHTML(item.theme)}</strong>
          <small>${escapeHTML(item.range)}</small>
        </span>
        ${current ? '<span class="stage-now-dot">当前</span>' : ""}
      </button>`;
    }).join("");
    const goals = stage.goals.map((goal) => `<li>${escapeHTML(goal)}</li>`).join("");
    const root = $("#page-roadmap");
    if (!root) return;

    const legend = `<div class="roadmap-legend" aria-label="图例">
      <span class="legend-item"><span class="legend-dot is-current"></span>本周</span>
      <span class="legend-item"><span class="legend-dot is-key"></span>关键周</span>
      <span class="legend-item"><span class="legend-dot is-buffer"></span>第 5 周缓冲</span>
      <span class="legend-item"><span class="legend-dot is-past"></span>已翻页</span>
    </div>`;
    root.innerHTML = `
      ${pageHeadHTML(
        "THREE-YEAR ROADMAP",
        "月度路线",
        `从 2026.12 到 2029.10，共 ${months.length} 个月。每月第 4 周做复盘与作品集更新；有第 5 周时，留作缓冲与补进度。具体周次以中南大学校历为准。`,
        legend
      )}
      <div class="stage-tabs" role="tablist" aria-label="学年阶段">${tabs}</div>
      <section class="stage-brief" aria-label="阶段目标">
        <div>
          <div class="eyebrow">STAGE ${escapeHTML(stage.no)} · ${escapeHTML(stage.range)}</div>
          <h2>${escapeHTML(stage.grade)} · ${escapeHTML(stage.theme)}</h2>
          <p class="stage-slogan">${escapeHTML(stage.slogan)}</p>
          <ul class="stage-goals">${goals}</ul>
        </div>
        <div class="stage-progress">
          <div class="progress-ring" style="--value:${progress}"><span>${progress}%</span></div>
          <span class="progress-ring-label">阶段时间进度</span>
        </div>
      </section>
      <div class="month-grid">${stageMonths.map(monthCardHTML).join("")}</div>
    `;
  }

  /* =========================================================
     8. 目标与档案
     ========================================================= */

  function schoolTierHTML(tier) {
    const schools = tier.schools.map((school) => `<li>
      <span class="school-name">${escapeHTML(school.name)}</span>
      <span class="school-dept">${escapeHTML(school.dept)}</span>
    </li>`).join("");
    return `<article class="tier-card tier-${escapeHTML(tier.tone)}">
      <div class="tier-head">
        <div>
          <span class="tier-index">${escapeHTML(tier.no)}</span>
          <h3 class="tier-name">${escapeHTML(tier.label)}</h3>
        </div>
        <span class="tier-quota">${escapeHTML(tier.quotaText)}</span>
      </div>
      <p class="tier-dir"><b>方向</b> ${escapeHTML(tier.directions)}</p>
      <ul class="school-list">${schools}</ul>
      <div class="tier-foot">${escapeHTML(tier.note)}</div>
    </article>`;
  }

  function requirementCardHTML(requirement, type) {
    const items = type === "timeline"
      ? `<ul class="req-timeline">${requirement.items.map((item) => `<li><b>${escapeHTML(item.date)}</b><span>${escapeHTML(item.text)}</span></li>`).join("")}</ul>`
      : `<ul class="req-list">${requirement.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
    return `<section class="card requirement-card">
      <div class="eyebrow">${escapeHTML(requirement.eyebrow)}</div>
      <h2>${escapeHTML(requirement.title)}</h2>
      ${items}
      <p class="req-note">${escapeHTML(requirement.note)}</p>
    </section>`;
  }

  function materialRowHTML(material) {
    const checked = Boolean(state.materials[material.id]);
    return `<label class="check-row${checked ? " is-done" : ""}">
      <input type="checkbox" data-material="${escapeHTML(material.id)}"${checked ? " checked" : ""}>
      <span class="check-box" aria-hidden="true"></span>
      <span class="check-copy">
        <span class="check-label">${escapeHTML(material.label)}</span>
        <span class="check-sub">${escapeHTML(material.sub)}</span>
      </span>
    </label>`;
  }

  function profileFieldHTML(field) {
    const value = state.profile[field.key] || "";
    const control = field.type === "textarea"
      ? `<textarea name="${field.key}" rows="3" placeholder="${escapeHTML(field.placeholder)}">${escapeHTML(value)}</textarea>`
      : `<input name="${field.key}" type="text" value="${escapeHTML(value)}" placeholder="${escapeHTML(field.placeholder)}" autocomplete="off">`;
    return `<label class="field${field.type === "textarea" ? " span-2" : ""}">
      <span class="field-label">${escapeHTML(field.label)}</span>
      ${control}
      <span class="field-hint">${escapeHTML(field.hint)}</span>
    </label>`;
  }

  function renderTargets() {
    const root = $("#page-targets");
    if (!root) return;
    const tiers = PLAN.schools.map(schoolTierHTML).join("");
    const requirements = PLAN.requirements;
    const materials = PLAN.materials.map(materialRowHTML).join("");
    const profileFields = PROFILE_FIELDS.map(profileFieldHTML).join("");
    const profileMissing = profileMissingHTML();
    const stats = profileStats();

    root.innerHTML = `
      ${pageHeadHTML(
        "TARGETS & DOSSIER",
        "目标与档案",
        "目标院校分层、硬性门槛与个人档案放在同一页。学校与方向会随科研兴趣和导师匹配度持续调整；最终以 2029 年招生简章为准。"
      )}
      <section class="section-block" aria-labelledby="schoolsTitle" style="margin-top:0">
        <div class="section-head">
          <div>
            <div class="eyebrow">SCHOOLS</div>
            <h2 id="schoolsTitle">目标院校</h2>
            <p>2028.11 形成选校清单：冲 5–8 / 稳 8–10 / 保 3–5。优先看导师与方向匹配，再排学校层次。</p>
          </div>
          <span class="section-note">以当年招生简章为准</span>
        </div>
        <div class="tier-grid">${tiers}</div>
      </section>

      <div class="targets-layout">
        <div class="requirements-stack">
          ${requirementCardHTML(requirements.eligibility, "list")}
          ${requirementCardHTML(requirements.target, "list")}
          ${requirementCardHTML(requirements.timeline, "timeline")}
          <section class="card materials-card" aria-labelledby="materialsTitle">
            <div class="materials-head">
              <div>
                <div class="eyebrow">MATERIALS</div>
                <h2 id="materialsTitle">申请材料清单</h2>
              </div>
              <span class="count-badge"><span data-material-count>${materialCount()}</span> / ${PLAN.materials.length}</span>
            </div>
            <p class="card-sub">每月最后一周检查一次；材料是长期版本迭代，不是临门一脚。</p>
            <div class="material-list">${materials}</div>
          </section>
        </div>

        <aside class="targets-aside">
          <section class="card profile-card" aria-labelledby="profileTitle">
            <div class="profile-head">
              <div>
                <div class="eyebrow">PROFILE</div>
                <h2 id="profileTitle">个人档案</h2>
              </div>
              <span class="profile-incomplete${stats.missing.length ? "" : " is-complete"}" data-profile-complete>${stats.missing.length ? `待补充 ${stats.missing.length} 项` : "档案已完整"}</span>
            </div>
            <p class="card-sub">未提供的项目标注「待补充」；输入会自动保存到当前浏览器。</p>
            <div class="profile-missing${stats.missing.length ? "" : " is-complete"}" id="profileMissing">${profileMissing}</div>
            <form id="profileForm" class="profile-form" autocomplete="off">
              <div class="profile-grid">${profileFields}</div>
              <div class="profile-foot">
                <span class="profile-save-state">输入会自动保存；也可以点「保存档案」确认。</span>
                <button class="btn btn-primary" type="submit">保存档案</button>
              </div>
            </form>
          </section>

          <section class="card data-card" aria-labelledby="dataTitle">
            <div class="eyebrow">LOCAL FIRST</div>
            <h2 id="dataTitle">数据与备份</h2>
            <p>计划保存在当前浏览器的 localStorage 中，不上传网络。换浏览器或清理缓存前，请先导出备份。</p>
            <div class="data-actions">
              <button class="btn btn-primary" type="button" data-action="export">导出备份</button>
              <button class="btn btn-quiet" type="button" data-action="import">导入备份</button>
              <button class="btn btn-quiet" type="button" data-action="reset">重置进度</button>
            </div>
            <div class="data-meta" id="dataMeta">数据保存在当前浏览器；可随时导出备份。</div>
          </section>
        </aside>
      </div>
    `;
    updateProgressUI(context.week.key);
    if (selectedWeekKey) {
      // 页面切换时只更新可见的周次计数；这里不额外渲染其他页面。
      updateProgressUI(selectedWeekKey);
    }
  }

  function readProfileForm() {
    const form = $("#profileForm");
    if (!form) return null;
    const result = {};
    PROFILE_FIELDS.forEach((field) => {
      const input = form.elements.namedItem(field.key);
      result[field.key] = input ? String(input.value || "") : "";
    });
    return result;
  }

  function saveProfile() {
    const fields = readProfileForm();
    if (!fields) return;
    state.profile = { ...state.profile, ...fields };
    const ok = saveNow({ toastOnError: true });
    renderProfileSummary();
    showToast(ok ? "档案已保存。" : "档案已保存在当前页面，但本地存储不可用。", !ok);
  }

  function applyProfileInput(target) {
    if (!target || !target.name || !PROFILE_FIELD_MAP.has(target.name)) return;
    state.profile[target.name] = target.value;
    renderProfileSummary();
    scheduleSave();
  }

  /* =========================================================
     10. 导入、导出、重置
     ========================================================= */

  function exportState() {
    const payload = {
      app: "本科升学规划台",
      schema: PLAN.version,
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `本科升学规划-备份-${formatYMD(context.today).replace(/\./g, "")}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    showToast("备份已导出。");
  }

  async function importStateFile(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const candidate = parsed && typeof parsed === "object"
        ? (parsed.state && typeof parsed.state === "object" ? parsed.state : parsed)
        : null;
      if (!candidate || (!("profile" in candidate) && !("checks" in candidate) && !("reviews" in candidate) && !("materials" in candidate) && !("achievements" in candidate))) {
        throw new Error("不是有效的保研规划备份");
      }
      const nextState = normalizeState(parsed);
      closeAchievementWindow(true);
      state = nextState;
      selectedTimelineId = null;
      ACHIEVEMENT_KINDS.forEach((kind) => { achievementSelections[kind] = null; });
      selectedWeekKey = context.week.key;
      selectedStageId = context.week.stage ? context.week.stage.id : PLAN.stages[0].id;
      const ok = saveNow();
      navigate(currentPage);
      setSaveStatus(ok ? "saved" : "error");
      showToast(ok ? "备份已导入。" : "备份已载入当前页面，但本地存储不可用。", !ok);
    } catch (error) {
      showToast("导入失败：请选择本程序导出的 JSON 备份文件。", true);
    }
  }

  function resetEverything() {
    closeAchievementWindow(true);
    state = makeDefaultState();
    selectedTimelineId = null;
    ACHIEVEMENT_KINDS.forEach((kind) => { achievementSelections[kind] = null; });
    selectedWeekKey = context.week.key;
    selectedStageId = context.week.stage ? context.week.stage.id : PLAN.stages[0].id;
    const ok = saveNow();
    navigate(currentPage);
    setSaveStatus(ok ? "saved" : "error");
    showToast(ok ? "已重置为初始计划。" : "已重置当前页面，但本地存储不可用。", !ok);
  }

  function openResetDialog() {
    const dialog = $("#resetDialog");
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "open");
    }
  }

  function closeResetDialog() {
    const dialog = $("#resetDialog");
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function handleAction(action) {
    if (action === "export") {
      exportState();
    } else if (action === "import") {
      const input = $("#importFile");
      if (input) input.click();
    } else if (action === "reset") {
      openResetDialog();
    }
  }

  /* =========================================================
     11. 事件绑定与启动
     ========================================================= */

  function bindEvents() {
    const menuButton = $("#menuBtn");
    const scrim = $("#sidebarScrim");
    if (menuButton) {
      menuButton.addEventListener("click", () => {
        const sidebar = $("#sidebar");
        if (sidebar && sidebar.classList.contains("is-open")) closeSidebar();
        else openSidebar();
      });
    }
    if (scrim) scrim.addEventListener("click", closeSidebar);

    document.addEventListener("click", (event) => {
      const mobileNavTrigger = event.target.closest("[data-mobile-nav]");
      if (mobileNavTrigger) {
        go(mobileNavTrigger.dataset.mobileNav);
        return;
      }
      const navTrigger = event.target.closest("[data-nav]");
      if (navTrigger) {
        go(navTrigger.dataset.nav);
        return;
      }
      const actionTrigger = event.target.closest("[data-action]");
      if (actionTrigger) {
        if (actionTrigger.dataset.action === "dismiss-ios-hint") {
          iosHintDismissed = true;
          const tip = actionTrigger.closest(".ios-tip");
          if (tip) tip.remove();
          return;
        }
        handleAction(actionTrigger.dataset.action);
        return;
      }
      const timelineTrigger = event.target.closest("[data-timeline-id]");
      if (timelineTrigger) {
        selectTimelineEvent(timelineTrigger.dataset.timelineId);
        return;
      }
      const timelineGoto = event.target.closest("[data-timeline-goto]");
      if (timelineGoto) {
        selectedTimelineId = timelineGoto.dataset.timelineGoto;
        go("dashboard", { scrollTarget: "sixLineTimeline" });
        return;
      }
      const policyTrigger = event.target.closest("[data-scroll-policy]");
      if (policyTrigger) {
        const policyTarget = $("#policyBasis");
        if (policyTarget) policyTarget.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const windowTrigger = event.target.closest("[data-open-window]");
      if (windowTrigger) {
        openAchievementWindow(windowTrigger.dataset.openWindow, {
          preset: windowTrigger.dataset.windowPreset || ""
        });
        return;
      }
      const closeWindowTrigger = event.target.closest("[data-ach-close]");
      if (closeWindowTrigger) {
        closeAchievementWindow();
        return;
      }
      const newAchievementTrigger = event.target.closest("[data-ach-new]");
      if (newAchievementTrigger) {
        newAchievementRecord();
        return;
      }
      const selectAchievementTrigger = event.target.closest("[data-ach-select]");
      if (selectAchievementTrigger) {
        selectAchievementForEdit(selectAchievementTrigger.dataset.achSelect);
        return;
      }
      const deleteAchievementTrigger = event.target.closest("[data-ach-delete]");
      if (deleteAchievementTrigger) {
        deleteAchievementRecord();
        return;
      }
      const stageTrigger = event.target.closest("[data-stage-tab]");
      if (stageTrigger) {
        selectedStageId = stageTrigger.dataset.stageTab;
        renderRoadmap();
        return;
      }
      const jumpTrigger = event.target.closest("[data-jump-week]");
      if (jumpTrigger) {
        selectedWeekKey = jumpTrigger.dataset.jumpWeek;
        go("weekly");
        return;
      }
      const scrollFocus = event.target.closest("[data-scroll-focus]");
      if (scrollFocus) {
        if (currentPage === "dashboard") {
          const target = $("#weekFocusCard");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          go("dashboard", { scrollTarget: "weekFocusCard" });
        }
        return;
      }
      const gotoReview = event.target.closest("[data-goto-review]");
      if (gotoReview) {
        selectedWeekKey = context.week.key;
        go("weekly", { scrollTarget: "reviewCard" });
        return;
      }
      const dialogTrigger = event.target.closest("[data-dialog]");
      if (dialogTrigger) {
        if (dialogTrigger.dataset.dialog === "confirm") {
          closeResetDialog();
          resetEverything();
        } else {
          closeResetDialog();
        }
        return;
      }
      const backdrop = event.target.closest("#resetDialog");
      if (backdrop && event.target === backdrop) {
        closeResetDialog();
        return;
      }
      const windowLayer = event.target.closest("#achievementLayer");
      if (windowLayer && event.target === windowLayer) {
        closeAchievementWindow();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target.closest("#achievementForm")) {
        markAchievementDirty();
        return;
      }
      const picker = event.target.closest("#weekPicker");
      if (picker) {
        flushSave();
        if (weekMap.has(picker.value)) {
          selectedWeekKey = picker.value;
          renderWeekly();
        }
        return;
      }
      const check = event.target.closest("input[data-check-week]");
      if (check) {
        const weekKey = check.dataset.checkWeek;
        const checkId = check.dataset.checkId;
        if (!weekMap.has(weekKey)) return;
        if (!state.checks[weekKey]) state.checks[weekKey] = {};
        if (check.checked) state.checks[weekKey][checkId] = true;
        else delete state.checks[weekKey][checkId];
        saveNow({ toastOnError: true });
        updateProgressUI(weekKey);
        return;
      }
      const material = event.target.closest("input[data-material]");
      if (material) {
        if (material.checked) state.materials[material.dataset.material] = true;
        else delete state.materials[material.dataset.material];
        saveNow({ toastOnError: true });
        const row = material.closest(".check-row");
        if (row) row.classList.toggle("is-done", material.checked);
        renderMaterialSummary();
      }
    });

    document.addEventListener("input", (event) => {
      if (event.target.closest("#achievementForm")) {
        markAchievementDirty();
        return;
      }
      const reviewInput = event.target.closest("#reviewForm");
      if (reviewInput) {
        saveReviewDraft();
        updateReviewSavedState(selectedWeekKey, null);
        return;
      }
      const profileInput = event.target.closest("#profileForm");
      if (profileInput) {
        applyProfileInput(event.target);
      }
    });

    document.addEventListener("submit", (event) => {
      if (event.target.id === "achievementForm") {
        event.preventDefault();
        saveAchievementForm();
        return;
      }
      if (event.target.id === "reviewForm") {
        event.preventDefault();
        saveReview();
        return;
      }
      if (event.target.id === "profileForm") {
        event.preventDefault();
        saveProfile();
      }
    });

    const importFile = $("#importFile");
    if (importFile) {
      importFile.addEventListener("change", () => {
        const file = importFile.files && importFile.files[0];
        if (file) importStateFile(file).finally(() => {
          importFile.value = "";
        });
      });
    }

    window.addEventListener("hashchange", () => {
      const target = pendingScrollTarget;
      pendingScrollTarget = null;
      navigate(pageFromHash(), { scrollTarget: target });
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (achievementEditor.kind) {
          event.preventDefault();
          closeAchievementWindow();
          return;
        }
        closeSidebar();
        return;
      }
      if (event.key === "Tab" && achievementEditor.kind) {
        const shell = $("#achievementWindow");
        if (!shell) return;
        const focusable = $$('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', shell)
          .filter((element) => element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !shell.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("beforeunload", flushSave);

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1180) closeSidebar();
    });

    const resetDialog = $("#resetDialog");
    if (resetDialog) {
      resetDialog.addEventListener("click", (event) => {
        if (event.target === resetDialog) closeResetDialog();
      });
    }
  }

  function init() {
    bindEvents();
    const initialPage = pageFromHash();
    if (window.location.hash !== `#/${initialPage}`) {
      window.history.replaceState(null, "", `#/${initialPage}`);
    }
    navigate(initialPage);
    setSaveStatus(hasSavedState && storageOK ? "saved" : (storageOK ? "idle" : "error"));
    if (loadNotice) {
      window.setTimeout(() => showToast(loadNotice, true), 500);
    }
    if (!storageOK) {
      window.setTimeout(() => showToast("本地存储不可用：请用「导出」保存进度。", true), 650);
    }
  }

  function registerPwa() {
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/.test(window.location.protocol) || !window.isSecureContext) return;
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch((error) => {
      console.warn(`${APP_NAME}：Service Worker 注册失败`, error);
    });
  }

  init();
  if (document.readyState === "complete") registerPwa();
  else window.addEventListener("load", registerPwa);
})();
