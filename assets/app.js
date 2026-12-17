/* 研途 · 保研规划台 —— 交互与渲染
 * 无依赖、离线优先；所有进度保存在浏览器 localStorage。
 */
(function () {
  "use strict";

  const PLAN = window.BAOYAN_PLAN;
  if (!PLAN) {
    document.body.innerHTML = '<div class="noscript">计划数据未加载，请检查 assets/plan-data.js。</div>';
    return;
  }

  const STORAGE_KEY = "yantu.baoyan.planner.v1";
  const PAGE_IDS = ["dashboard", "weekly", "roadmap", "milestones", "targets"];
  const PAGE_TITLES = {
    dashboard: "总览",
    weekly: "周节奏",
    roadmap: "月度路线",
    milestones: "关键节点",
    targets: "目标与档案"
  };
  const DAY_NAMES = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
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
    { key: "gpa", label: "加权 GPA", placeholder: "待补充", hint: "目标：保持前 3，底线前 5%", type: "input" },
    { key: "rank", label: "年级排名", placeholder: "3 / 180", hint: "当前 3 / 180；每学期核对", type: "input" },
    { key: "cet4", label: "CET-4", placeholder: "待补充", hint: "如允许：2026.12 首考", type: "input" },
    { key: "cet6", label: "CET-6", placeholder: "待补充", hint: "2027.06 首考 500+；最终 550+", type: "input" },
    { key: "languageOther", label: "雅思 / 托福", placeholder: "待补充 / 非必需", hint: "国内保研非必需项", type: "input" },
    { key: "experience", label: "科研 / 竞赛 / 实习", placeholder: "暂无 / 待补充", hint: "项目 0–3、ACM、系统赛、开源之夏 / GSoC 都会沉淀在这里", type: "textarea" },
    { key: "directions", label: "意向方向", placeholder: "待补充", hint: "AI 系统 / LLM Infra / AI-native SE", type: "input" }
  ];
  const PROFILE_FIELD_MAP = new Map(PROFILE_FIELDS.map((field) => [field.key, field]));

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
  }).filter(Boolean);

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

  function makeDefaultState() {
    const timestamp = new Date().toISOString();
    return {
      version: PLAN.version,
      profile: { ...PLAN.profileSeed },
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

  try {
    const rawSaved = localStorage.getItem(STORAGE_KEY);
    if (rawSaved) {
      state = normalizeState(JSON.parse(rawSaved));
      hasSavedState = true;
    }
  } catch (error) {
    loadNotice = "本地数据读取失败，已载入初始计划。";
  }
  if (!state) state = makeDefaultState();

  let selectedWeekKey = context.week.key;
  let selectedStageId = context.week.stage ? context.week.stage.id : PLAN.stages[0].id;
  let currentPage = "dashboard";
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
    return `<div class="key-banner">
      <span>关键周提醒 · ${kinds}</span>
      <button type="button" data-nav="milestones">查看全部节点 →</button>
    </div>`;
  }

  function weekRuleNoteHTML(week) {
    let label = "每月最后一周";
    let text = "更新简历 / 作品集 · 检查排名与 GPA · 调整下月计划。";
    if (week.isBuffer) {
      label = "缓冲周";
      text = "不排新主线，补齐未完成事项，为下月留出空间。";
    } else if (week.weekNo === 4) {
      label = "月度复盘周";
    }
    return `<div class="week-rule-note"><span>${label}：</span><span>${text}</span></div>`;
  }

  function weekChipsHTML(week) {
    const chips = [];
    if (week.isBuffer) chips.push('<span class="pill pill-jade">缓冲周</span>');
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
    else if (page === "milestones") renderMilestones();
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

    if (page === "weekly" && !weekMap.has(selectedWeekKey)) {
      selectedWeekKey = context.week.key;
    }

    renderPage(page);
    updateChrome();
    if (page === "weekly") updateProgressUI(selectedWeekKey);
    document.title = `${PAGE_TITLES[page]} · 研途`;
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
    if (!info.key) return "<span>关键节点已全部结束</span>";
    if (info.type === "active") return "<strong>进行中</strong> 保持节奏，及时复盘";
    return `<strong>${info.days}</strong> 天后开始`;
  }

  function nextKeyAsideHTML() {
    const info = nextKeyInfo();
    if (!info.key) {
      return `<section class="next-key-card">
        <div class="eyebrow">NEXT MILESTONE</div>
        <h3>关键节点已全部收束</h3>
        <p>翻到关键节点页，回看过去三年的节奏。</p>
        <div class="next-key-count"><span>保研季结束，下一程开始。</span></div>
        <button class="text-link" type="button" data-nav="milestones">查看全部关键节点 <span>→</span></button>
      </section>`;
    }
    const key = info.key;
    return `<section class="next-key-card">
      <div class="eyebrow">NEXT MILESTONE</div>
      <div class="next-key-top">
        <span class="next-key-date">${escapeHTML(keyDateLabel(key))}</span>
        <span class="tag tone-${escapeHTML(key.tone)}">${escapeHTML(key.tag)}</span>
      </div>
      <h3>${escapeHTML(key.title)}</h3>
      <p>${escapeHTML(key.detail)}</p>
      <div class="next-key-count">${nextKeyCountHTML()}</div>
      <button class="text-link" type="button" data-nav="milestones">全部关键节点 <span>→</span></button>
    </section>`;
  }

  function rhythmMiniHTML() {
    const todayName = DAY_NAMES[context.today.getDay()];
    const rows = PLAN.weeklyRhythm.map((day) => `<li class="${day.day === todayName ? "is-today" : ""}">
      <span class="rhythm-mini-day">${escapeHTML(day.day)}</span>
      <span class="dot tone-${escapeHTML(day.tone)}"></span>
      <span>${escapeHTML(day.name)}</span>
    </li>`).join("");
    return `<section class="rhythm-mini">
      <div class="rhythm-mini-head">
        <h3>本周节奏</h3>
        <button type="button" data-nav="weekly">完整节奏 →</button>
      </div>
      <ul class="rhythm-mini-list">${rows}</ul>
      <div class="rhythm-mini-foot">每天 30–60 min 英语 · 一周约 12–18h 弹性时间</div>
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
        <div class="stat-label">下一个关键节点</div>
        <div class="stat-value is-text">全部已结束</div>
        <div class="stat-note">可回看关键节点页</div>
      </article>`;
    }
    const key = info.key;
    const titleClass = key.title.length > 9 ? " is-long" : "";
    const statusText = info.type === "active" ? "进行中" : `${info.days} 天`;
    return `<article class="stat-card">
      <div class="stat-label">下一个关键节点</div>
      <div class="stat-value is-text${titleClass}">${escapeHTML(key.title)}</div>
      <div class="stat-note">${statusText} · ${escapeHTML(keyDateLabel(key))}</div>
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

  function renderDashboard() {
    const week = context.week;
    const profile = state.profile;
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
          <span class="hero-missing-label">待补充</span>
          <span>${missing.map((field) => escapeHTML(field.label)).join(" · ")}</span>
          <button type="button" data-nav="targets">去完善 →</button>
        </div>`
      : "";

    const root = $("#page-dashboard");
    if (!root) return;
    root.innerHTML = `
      ${iosInstallTipHTML()}
      <section class="hero" aria-labelledby="heroTitle">
        <svg class="hero-contours" viewBox="0 0 900 520" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="rgba(245,235,216,.075)" stroke-width="1">
            <path d="M-40 380 C 120 300 180 420 330 350 S 580 260 940 340"></path>
            <path d="M-40 410 C 130 330 210 450 360 380 S 620 290 940 370"></path>
            <path d="M-40 440 C 140 360 230 480 390 410 S 660 320 940 400"></path>
            <path d="M-40 470 C 150 390 250 510 420 440 S 700 350 940 430"></path>
            <path d="M-40 120 C 160 60 230 170 420 100 S 700 10 940 85"></path>
          </g>
        </svg>
        <div class="hero-copy">
          <div class="hero-eyebrow"><span class="live-dot"></span>${escapeHTML(heroKicker)}</div>
          <h1 id="heroTitle">把 <em>2029</em> 的 offer，<br>拆成今天的一周。</h1>
          <p class="hero-sub">中南大学 · 软件工程 · 2026 级本科<br>目标：${escapeHTML(PLAN.targetLine)}</p>
          <div class="hero-chips">
            <span class="chip chip-light">${escapeHTML(rankChip)}</span>
            <span class="chip chip-light">${escapeHTML(englishChip)}</span>
            <span class="chip chip-light">AI 系统 / LLM Infra</span>
            <span class="chip chip-light">AI-native 软件工程</span>
          </div>
          ${missingHTML}
          <div class="hero-actions">
            <button class="btn btn-cream" type="button" data-scroll-focus>查看本周清单 <span aria-hidden="true">↓</span></button>
            <button class="btn btn-outline-light" type="button" data-goto-review>打开周复盘</button>
          </div>
          <p class="hero-action-note">周次按周一至周日、以周四所在月份归属作近似排布，实际以校历为准。</p>
        </div>
        <div class="hero-orbit" aria-label="2029 年夏令营倒计时">
          <div class="orbit">
            <div class="orbit-ring ring-1"></div>
            <div class="orbit-ring ring-2"></div>
            <div class="orbit-ring ring-3"></div>
            <span class="orbit-year year-start">2026</span>
            <span class="orbit-year year-end">2029</span>
            <span class="orbit-stamp">目标 · 2030 入学</span>
            ${heroCountdownHTML()}
          </div>
        </div>
      </section>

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
          ${rhythmMiniHTML()}
        </aside>
      </div>

      ${portfolioSectionHTML()}
    `;
    updateProgressUI(week.key);
  }

  /* =========================================================
     6. 周节奏
     ========================================================= */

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
    const days = PLAN.weeklyRhythm.map((day) => dayCardHTML(day, highlightToday)).join("");
    const daily = PLAN.dailyHabits.map((habit) => `<span>${escapeHTML(habit)}</span>`).join('<span class="strip-divider"></span>');
    const priority = PLAN.conflictOrder.map((step, index) => `${index ? '<span class="priority-arrow">›</span>' : ""}<span class="priority-step${index === 0 ? " is-first" : ""}">${escapeHTML(step)}</span>`).join("");
    const rules = PLAN.specialRules.map((rule) => `<div class="rule-card"><h4>${escapeHTML(rule.title)}</h4><p>${escapeHTML(rule.text)}</p></div>`).join("");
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
      ${pageHeadHTML("WEEKLY RHYTHM", "周节奏", "固定节奏 + 最低交付，让每一周都有可验证的推进。考试前两周降项目，竞赛前两周集中训练。")}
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

      <section class="card rhythm-board" aria-labelledby="rhythmTitle">
        <div class="card-head">
          <div>
            <div class="eyebrow">FIXED RHYTHM</div>
            <h2 id="rhythmTitle">每周固定节奏</h2>
            <p class="card-sub">周二 / 周四晚轮换算法、系统与论文；周三晚留给实验室或项目；周六留给整块时间。</p>
          </div>
          <span class="pill pill-soft">${week.key === currentWeek.key ? "当前周" : "所选周"}</span>
        </div>
        <div class="daily-strip"><strong>每日底线</strong>${daily}</div>
        <div class="week-grid">${days}</div>
        <div class="rhythm-bottom">
          <div class="priority-card">
            <h4>冲突排序</h4>
            <div class="priority-ladder">${priority}</div>
            <p class="muted-note">${escapeHTML(PLAN.timeBudget)}</p>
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
    const keyButton = refs.length
      ? `<button type="button" class="week-key" data-jump-week="${escapeHTML(week.key)}" title="${escapeHTML(refs.map((key) => `${key.title}：${key.detail}`).join(" "))}">${escapeHTML(keyShortLabel(refs[0]))}</button>`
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
     8. 关键节点
     ========================================================= */

  function nextMilestoneCardHTML() {
    const info = nextKeyInfo();
    if (!info.key) {
      return `<article class="ms-card ms-next">
        <div class="eyebrow">NEXT</div>
        <h2>关键节点已全部收束</h2>
        <p>回看三年的节奏，把复盘带进下一程。</p>
      </article>`;
    }
    const key = info.key;
    return `<article class="ms-card ms-next">
      <div class="eyebrow">NEXT MILESTONE</div>
      <div class="ms-date">${escapeHTML(keyDateLabel(key))} · ${escapeHTML(formatYMD(key.startDate))} 起</div>
      <h2>${escapeHTML(key.title)}</h2>
      <p>${escapeHTML(key.detail)}</p>
      <div class="ms-next-count">${nextKeyCountHTML()}</div>
    </article>`;
  }

  function englishLineHTML() {
    const rows = keyReminders
      .filter((key) => key.phase === "english")
      .map((key) => {
        const target = key.id === "cet6-first" ? "500+" : "550+";
        return `<li><span class="eng-date">${escapeHTML(key.fromWeek.monthLabel)}</span><span class="eng-name">${escapeHTML(key.title)}</span><span class="eng-target">${target}</span></li>`;
      }).join("");
    return `<article class="ms-card">
      <div class="ms-card-title"><h3>英语线</h3><span>CET-6 · 550+</span></div>
      <ul class="english-line">${rows}</ul>
    </article>`;
  }

  function applicationLineHTML() {
    const rows = [
      ["2029.03", "套磁启动 · 不要等到 4 月"],
      ["2029.04", "夏令营集中投递 · 15–20 个"],
      ["2029.06", "夏令营面试 · 每场 24h 内复盘"],
      ["2029.08", "预推免 · 材料保持更新"],
      ["2029.09", "九推 / 推免系统 · 确认 offer"]
    ].map(([date, text]) => `<li><b>${escapeHTML(date)}</b><span>${escapeHTML(text)}</span></li>`).join("");
    return `<article class="ms-card">
      <div class="ms-card-title"><h3>申请季</h3><span>2029</span></div>
      <ul class="application-line">${rows}</ul>
    </article>`;
  }

  function timelineItemHTML(key) {
    const status = keyStatus(key);
    const dateParts = keyDateParts(key);
    const itemClasses = ["timeline-item", `tone-${key.tone}`];
    if (status.code === "active") itemClasses.push("is-active");
    if (status.code === "past") itemClasses.push("is-past");
    return `<li class="${itemClasses.join(" ")}">
      <div class="timeline-date">
        <span class="t-month${dateParts.crossMonth ? " is-range" : ""}">${escapeHTML(dateParts.month)}</span>
        <span class="t-weeks">${escapeHTML(dateParts.weeks)}</span>
        <span class="t-actual">${escapeHTML(formatYMD(key.startDate))} – ${escapeHTML(formatYMD(key.endDate))}</span>
      </div>
      <div class="timeline-rail"><span class="timeline-marker"></span></div>
      <div class="timeline-body">
        <div class="timeline-top">
          <span class="tag tone-${escapeHTML(key.tone)}">${escapeHTML(key.tag)}</span>
          <span class="status-pill is-${status.code}">${escapeHTML(status.label)}</span>
        </div>
        <h3>${escapeHTML(key.title)}</h3>
        <p>${escapeHTML(key.detail)}</p>
        <button type="button" class="text-link" data-jump-week="${escapeHTML(key.fromWeek.key)}">查看对应周计划 <span>→</span></button>
      </div>
    </li>`;
  }

  function renderMilestones() {
    const root = $("#page-milestones");
    if (!root) return;
    const count = keyReminders.length;
    root.innerHTML = `
      ${pageHeadHTML(
        "MILESTONES",
        "关键节点",
        `${count} 个关键周，标记英语、项目与申请季的关键动作。每场面试后 24 小时内复盘。`
      )}
      <div class="milestone-summary">
        ${nextMilestoneCardHTML()}
        ${englishLineHTML()}
        ${applicationLineHTML()}
      </div>
      <section class="card timeline-card" aria-labelledby="timelineTitle">
        <div class="timeline-head">
          <div>
            <div class="eyebrow">TIMELINE</div>
            <h2 id="timelineTitle">全部关键节点</h2>
          </div>
          <p>状态按今天自动计算；点击任一节点可跳转到对应的周计划。</p>
        </div>
        <ol class="timeline">${keyReminders.map(timelineItemHTML).join("")}</ol>
        <p class="timeline-note">日期由周次换算：周一至周日为一周，归属周四所在月份；第 5 周为缓冲。具体考试、报名、投递与面试时间，以学校、学院与目标院校通知为准。</p>
      </section>
    `;
  }

  /* =========================================================
     9. 目标与档案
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
                <span class="profile-save-state">输入会自动保存；也可以点右侧确认。</span>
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
      app: "研途 · 保研规划台",
      schema: PLAN.version,
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `研途-保研规划-备份-${formatYMD(context.today).replace(/\./g, "")}.json`;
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
      if (!candidate || (!("profile" in candidate) && !("checks" in candidate) && !("reviews" in candidate) && !("materials" in candidate))) {
        throw new Error("不是有效的保研规划备份");
      }
      const nextState = normalizeState(parsed);
      state = nextState;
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
    state = makeDefaultState();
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
      }
    });

    document.addEventListener("change", (event) => {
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
        closeSidebar();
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
      console.warn("研途：Service Worker 注册失败", error);
    });
  }

  init();
  if (document.readyState === "complete") registerPwa();
  else window.addEventListener("load", registerPwa);
})();
