'use client';

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import styles from "./tool.module.css";

type Language = "en" | "zh";
type Relationship = "work" | "family" | "social";
type Capacity = "low" | "medium" | "high";
type ReplyTone = "warm" | "clear" | "brief";
type ToolInput = { scenario: string; relationship: Relationship; capacity: Capacity; rule: string };
type Copy = {
  eyebrow: string; title: string; intro: string; language: string; english: string; chinese: string;
  stepOne: string; scenarioLabel: string; scenarioHint: string; scenarioPlaceholder: string;
  relationshipLabel: string; capacityLabel: string; ruleLabel: string; ruleHint: string;
  work: string; family: string; social: string; low: string; medium: string; high: string;
  generate: string; presetLabel: string; presets: string[]; scenarioMax: string; ruleMax: string;
  privacy: string; localOnly: string; resultTitle: string; waiting: string; draftsReady: string; contextLabel: string;
  nextStep: string; owns: string; notOwns: string; defaultRule: string; editable: string;
  tones: Record<ReplyTone, string>; copy: string; copied: string; copyFailed: string; downloadFailed: string; cardTitle: string;
  copyCard: string; downloadPng: string; downloaded: string; noResult: string; editNote: string;
  crossTools: string; boundaryCheck: string; currentTool: string; footer: string;
  nextToolsTitle: string; nextToolsLead: string; boundaryStep: string; boundaryDescription: string; boundaryLink: string;
  sandboxStep: string; sandboxDescription: string; sandboxLink: string;
  start: string; warmTail: Record<Relationship, Record<Capacity, string>>;
  clearTail: Record<Relationship, Record<Capacity, string>>;
  briefTail: Record<Relationship, Record<Capacity, string>>;
  recommendation: Record<Relationship, Record<Capacity, string>>;
  defaultRules: Record<Relationship, Record<Capacity, string>>;
  cardOwns: string; cardNotOwns: string; about: string; warning: string;
};

const COPY: Record<Language, Copy> = {
  en: {
    eyebrow: "FIELD TOOL 03 · BOUNDARY SCRIPTS",
    title: "Find words for your boundary.",
    intro: "Describe the situation, choose the context that fits, and shape a response you can make your own.",
    language: "Language", english: "English", chinese: "中文",
    stepOne: "STEP 01 / SITUATION & CONTEXT", scenarioLabel: "What is happening?",
    scenarioHint: "Your situation appears separately above and is not repeated inside each draft. The tool does not interpret its meaning.",
    scenarioPlaceholder: "Describe the request, pressure, or situation you want to respond to…",
    relationshipLabel: "Relationship context", capacityLabel: "Your current bandwidth",
    ruleLabel: "Your boundary or limit (optional)",
    ruleHint: "A short phrase works best. You can edit it in the card below.",
    work: "Work / client / collaboration", family: "Family / relatives", social: "Friends / social group",
    low: "Tight — little room to take on more", medium: "Moderate — some room with clear limits", high: "Open — room for a bounded conversation",
    generate: "DRAFT RESPONSES", presetLabel: "TRY A STARTING SCENARIO",
    presets: ["Last-minute extra work", "Unsolicited family advice", "Pressure to join a group plan"],
    scenarioMax: "characters", ruleMax: "characters", privacy: "PRIVACY",
    localOnly: "This stays in your browser. It is not saved or sent to a server.",
    resultTitle: "RESPONSE DRAFTS", waiting: "WAITING FOR INPUT", draftsReady: "Response drafts are ready to edit.",
    contextLabel: "SITUATION YOU DESCRIBED", nextStep: "A POSSIBLE NEXT STEP", owns: "YOUR PART",
    notOwns: "OUTSIDE YOUR CONTROL", defaultRule: "A POSSIBLE BOUNDARY",
    editable: "Each draft is editable. Treat it as a starting point and adjust it to the relationship and situation.",
    tones: { warm: "WARM & OPEN", clear: "CLEAR & FIRM", brief: "SHORT & DIRECT" },
    copy: "Copy", copied: "Copied to clipboard.", copyFailed: "Could not copy. Select and copy the text manually.", downloadFailed: "Could not create the PNG. Try again or copy the note instead.",
    cardTitle: "BOUNDARY NOTE", copyCard: "COPY NOTE", downloadPng: "DOWNLOAD PNG",
    downloaded: "PNG card downloaded.", noResult: "Choose a starting scenario above, then draft responses to preview an example.",
    editNote: "You can edit this boundary before copying or exporting it.",
    crossTools: "RELATED TOOLS", boundaryCheck: "Boundary Check", currentTool: "Boundary Scripts",
    nextToolsTitle: "WHERE TO GO NEXT", nextToolsLead: "A reply is easier to send when your boundary and fallback plan are clear.",
    boundaryStep: "Before drafting — clarify the boundary",
    boundaryDescription: "Get a keyword-based reflection on likely task ownership, estimated mental load, and one possible next step.",
    boundaryLink: "Open Boundary Check →",
    sandboxStep: "After drafting — consider possible outcomes",
    sandboxDescription: "Estimate the impact and likelihood of the situation, then list resources and fallback options you could draw on.",
    sandboxLink: "Open Uncertainty Sandbox ↗",
    footer: "BOUNDARY_SCRIPTS / v0.1 · LOCAL / RULE-BASED",
    start: "I hear you. ",
    warmTail: {
      work: {
        low: "I don't have room to take on more work right now. If this is a priority, let's decide what should move.",
        medium: "I can consider this once we clarify the scope, timing, and what should take priority.",
        high: "I have some room to discuss it. Let's agree on the scope and timing before I commit.",
      },
      family: {
        low: "I can't talk this through right now. I need to step away and come back to it if I choose.",
        medium: "I'm open to a conversation, but I need time to make my own decision.",
        high: "I can talk this through, as long as there's room for me to decide for myself.",
      },
      social: {
        low: "I'm going to pass this time. Please go ahead without me.",
        medium: "I may be able to join. I'll check my plans and let you know without pressure.",
        high: "I'm open to it. Let's settle the details first so I can decide.",
      },
    },
    clearTail: {
      work: {
        low: "I can't take on additional work right now. Please reassign it or move the deadline.",
        medium: "I can take this on only if we reset the scope, priorities, and deadline first.",
        high: "I can take on a defined piece once we agree in writing on scope and timing.",
      },
      family: {
        low: "I'm not discussing this today. I'll end the conversation if it continues.",
        medium: "I've heard your view. I'm making this decision myself, and I'm not debating it.",
        high: "I'm willing to discuss it, but the final decision is mine.",
      },
      social: {
        low: "I'm not available. Please don't keep asking.",
        medium: "I haven't agreed to this. I'll decide after I check what works for me.",
        high: "I'm open to considering it, but I need the details before I agree.",
      },
    },
    briefTail: {
      work: {
        low: "I can't take on more work right now.", medium: "I need clear scope and timing before I agree.",
        high: "I'm open to a defined request. Please send the scope and timing.",
      },
      family: {
        low: "I'm not available for this conversation right now.", medium: "I need time to decide for myself.",
        high: "I'm open to talking, but the choice is mine.",
      },
      social: {
        low: "I'll pass this time.", medium: "I'll check and get back to you.", high: "I'm open to it. Send me the details.",
      },
    },
    recommendation: {
      work: {
        low: "Decline or defer, then name what would need to change before you reconsider.",
        medium: "Ask to clarify the scope and trade-offs before committing.",
        high: "Discuss a limited option, and confirm the terms before you say yes.",
      },
      family: {
        low: "Pause the conversation and return only if and when you want to.",
        medium: "State your limit, then take time to decide without pressure.",
        high: "Talk it through if useful while keeping the decision with you.",
      },
      social: {
        low: "Decline without taking responsibility for the group's reaction.",
        medium: "Check your own plans and preferences before answering.",
        high: "Explore the plan, then agree only to the parts that work for you.",
      },
    },
    defaultRules: {
      work: {
        low: "I won't take on extra work without revisiting priorities.", medium: "I need clear scope and timing before I agree.",
        high: "I'm open to a bounded request with agreed terms.",
      },
      family: {
        low: "I can pause or leave a conversation that feels overwhelming.", medium: "I decide what advice or help I accept.",
        high: "I can listen without handing over the decision.",
      },
      social: {
        low: "I can decline plans when I don't have the capacity.", medium: "I answer after checking what works for me.",
        high: "I can join on terms that work for me.",
      },
    },
    cardOwns: "I can choose my response, limits, and next step.",
    cardNotOwns: "I cannot control another person's feelings, decisions, or reaction.",
    about: "About this situation", warning: "These are rule-based prompts, not an assessment or professional advice. Edit before sending.",
  },
  zh: {
    eyebrow: "工具 03 · 边界回应草稿",
    title: "为你的边界找到合适的话。",
    intro: "描述情况，选择关系和精力状态，再把回应改成适合自己的表达。",
    language: "语言", english: "English", chinese: "中文",
    stepOne: "步骤 01 / 情况与关系", scenarioLabel: "发生了什么？",
    scenarioHint: "你描述的情况会单独显示在上方，不会在每条草稿中重复。工具不会解读其含义。",
    scenarioPlaceholder: "描述你想回应的请求、压力或情况……",
    relationshipLabel: "关系场景", capacityLabel: "你目前的精力余量",
    ruleLabel: "你的边界或限制（选填）", ruleHint: "简短表达即可，可在下方卡片中修改。",
    work: "工作 / 客户 / 合作", family: "家人 / 亲友", social: "朋友 / 社交圈",
    low: "紧张 — 暂时不太能承担更多", medium: "一般 — 有明确边界时可以考虑", high: "尚可 — 可以进行有限度的沟通",
    generate: "生成回应草稿", presetLabel: "试试常见情况",
    presets: ["临时增加工作", "家人给出未请求的建议", "被催着参加群体活动"],
    scenarioMax: "字", ruleMax: "字", privacy: "隐私",
    localOnly: "内容仅保留在当前浏览器中，不会保存或发送到服务器。",
    resultTitle: "回应草稿", waiting: "等待输入", draftsReady: "回应草稿已生成，可以继续编辑。",
    contextLabel: "你描述的情况", nextStep: "可考虑的下一步", owns: "你能决定的部分",
    notOwns: "你无法控制的部分", defaultRule: "可考虑的边界",
    editable: "每条草稿都可以编辑。请结合关系和实际情况调整后再使用。",
    tones: { warm: "温和而开放", clear: "清晰而坚定", brief: "简短直接" },
    copy: "复制", copied: "已复制到剪贴板。", copyFailed: "复制失败，请手动选择并复制文本。", downloadFailed: "PNG 卡片生成失败，请重试或直接复制记录内容。",
    cardTitle: "边界记录卡", copyCard: "复制记录卡", downloadPng: "下载 PNG",
    downloaded: "PNG 卡片已下载。", noResult: "选择上方的常见情况，再生成回应草稿，查看示例。",
    editNote: "复制或导出之前，可以修改这份边界记录。",
    crossTools: "相关工具", boundaryCheck: "边界检查", currentTool: "边界回应草稿",
    nextToolsTitle: "下一步可以去哪", nextToolsLead: "先理清边界和备用方案，再决定如何回应。",
    boundaryStep: "起草回应前 · 先理清边界",
    boundaryDescription: "查看基于关键词生成的参考建议，包括任务归属、预估心理负担和可考虑的下一步。",
    boundaryLink: "打开边界检查 →",
    sandboxStep: "写好回应后 · 考虑可能结果",
    sandboxDescription: "估计当前情况的影响程度和发生可能性，再列出可用资源和备用方案。",
    sandboxLink: "打开不确定性沙盒 ↗",
    footer: "BOUNDARY_SCRIPTS / v0.1 · 本地运行 / 规则式提示",
    start: "我理解。",
    warmTail: {
      work: {
        low: "我现在没有余力接更多工作。如果这是优先事项，我们需要先商量哪些任务可以调整。",
        medium: "把范围、时间和优先级说清楚后，我可以再考虑。",
        high: "我有一些余力可以讨论。正式答应前，我们先确认范围和时间。",
      },
      family: {
        low: "我现在不方便继续聊，需要先停一下。之后是否再谈由我决定。",
        medium: "我愿意沟通，但需要时间自己做决定。",
        high: "我可以聊聊，但希望保留自己做决定的空间。",
      },
      social: {
        low: "这次我就不参加了，你们可以先安排。",
        medium: "我可能可以参加，先确认自己的安排，再告诉你。",
        high: "我愿意了解一下，先把具体安排说清楚。",
      },
    },
    clearTail: {
      work: {
        low: "我目前不能再接工作。请重新分配，或调整截止时间。",
        medium: "需要先重新确认范围、优先级和截止时间，我才能答应。",
        high: "确认书面范围和时间后，我可以接一项明确的工作。",
      },
      family: {
        low: "我今天不继续讨论这件事。如果话题继续，我会先离开。",
        medium: "我听到了你的看法。这个决定由我自己做，我不打算继续争论。",
        high: "我愿意沟通，但最终决定由我来做。",
      },
      social: {
        low: "我没法参加，请不要继续催我。",
        medium: "我还没有答应。确认适不适合我之后再回复。",
        high: "我可以考虑，但需要先知道具体安排。",
      },
    },
    briefTail: {
      work: {
        low: "我现在不能再接工作。", medium: "确认范围和时间后我再答复。",
        high: "把具体范围和时间发给我，我再考虑。",
      },
      family: {
        low: "我现在不方便聊这件事。", medium: "我需要时间自己决定。",
        high: "我可以聊聊，但决定由我来做。",
      },
      social: {
        low: "这次我不参加了。", medium: "我确认后再回复。", high: "把安排发给我，我看看。",
      },
    },
    recommendation: {
      work: {
        low: "先拒绝或延后，并说清楚什么条件改变后可以重新考虑。",
        medium: "先确认范围和代价，再决定是否答应。",
        high: "讨论有限范围的方案，确认条件后再答应。",
      },
      family: {
        low: "先暂停对话；是否重启由你决定。",
        medium: "说明自己的限制，留时间在没有压力的情况下做决定。",
        high: "如果沟通对你有帮助，可以继续聊，但决定权在你。",
      },
      social: {
        low: "表达无法参加，不必替群体的反应负责。",
        medium: "先确认自己的安排和意愿，再回复。",
        high: "了解安排后，只答应适合自己的部分。",
      },
    },
    defaultRules: {
      work: {
        low: "调整优先级前，我不会再接额外工作。", medium: "确认范围和时间后，我再答应。",
        high: "条件明确、范围有限时，我愿意讨论。",
      },
      family: {
        low: "感到压力过大时，我可以暂停或离开对话。", medium: "我决定接受哪些建议或帮助。",
        high: "我可以倾听，但决定仍由我自己做。",
      },
      social: {
        low: "精力不够时，我可以拒绝活动。", medium: "确认适合自己后，我再答复。",
        high: "安排适合我时，我可以参加。",
      },
    },
    cardOwns: "我可以决定如何回应、设定限制以及下一步怎么做。",
    cardNotOwns: "我无法控制他人的感受、决定或反应。",
    about: "关于这件事", warning: "这些是基于规则生成的提示，不是评估或专业建议。请按实际情况修改。",
  },
};

const PRESETS: Array<{ relationship: Relationship; scenario: Record<Language, string>; rule: Record<Language, string> }> = [
  {
    relationship: "work",
    scenario: {
      en: "A last-minute request adds work that wasn't in the agreed scope.",
      zh: "临近截止时间，有人临时要求我做一项原先约定范围之外的工作。",
    },
    rule: {
      en: "I need to revisit priorities before taking on extra work.",
      zh: "增加工作前，需要先重新确认优先级。",
    },
  },
  {
    relationship: "family",
    scenario: {
      en: "A family member keeps giving advice about a decision I've already made.",
      zh: "家人反复对我已经做出的决定提出建议。",
    },
    rule: {
      en: "I decide what advice I accept.",
      zh: "我决定接受哪些建议。",
    },
  },
  {
    relationship: "social",
    scenario: {
      en: "Friends keep pressuring me to join a plan I don't have energy for.",
      zh: "朋友一直催我参加一个目前没有精力参与的活动。",
    },
    rule: {
      en: "I can decline plans when I don't have the capacity.",
      zh: "精力不够时，我可以拒绝活动。",
    },
  },
];

function makeReplies(relationship: Relationship, capacity: Capacity, copy: Copy) {
  return [
    copy.start + copy.warmTail[relationship][capacity],
    copy.clearTail[relationship][capacity],
    copy.briefTail[relationship][capacity],
  ];
}

function makeProtocolText(input: ToolInput, language: Language, copy: Copy, recommendation: string, boundary: string) {
  const isEnglish = language === "en";
  return [
    copy.cardTitle,
    (isEnglish ? "Situation: " : "情况：") + input.scenario.trim(),
    (isEnglish ? "Next step: " : "下一步：") + recommendation,
    (isEnglish ? "My part: " : "我能决定的部分：") + copy.cardOwns,
    (isEnglish ? "Outside my control: " : "我无法控制的部分：") + copy.cardNotOwns,
    (isEnglish ? "My boundary: " : "我的边界：") + boundary,
    "lunajlee.com / Boundary Check · " + new Date().toLocaleDateString(isEnglish ? "en-US" : "zh-CN"),
  ].join("\n\n");
}

export default function BoundaryScriptsTool() {
  const [language, setLanguage] = useState<Language>("en");
  const [scenario, setScenario] = useState("");
  const [relationship, setRelationship] = useState<Relationship>("work");
  const [capacity, setCapacity] = useState<Capacity>("medium");
  const [rule, setRule] = useState("");
  const [hasDraft, setHasDraft] = useState(false);
  const [editedReplies, setEditedReplies] = useState<string[] | null>(null);
  const [status, setStatus] = useState("");
  const copy = COPY[language];

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);

  const recommendation = copy.recommendation[relationship][capacity];
  const boundary = rule.trim() || copy.defaultRules[relationship][capacity];
  const input = useMemo<ToolInput>(() => ({ scenario, relationship, capacity, rule }), [scenario, relationship, capacity, rule]);
  const generatedReplies = hasDraft ? makeReplies(relationship, capacity, copy) : [];
  const replies = editedReplies ?? generatedReplies;

  function invalidateDraft() {
    setHasDraft(false);
    setEditedReplies(null);
    setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!scenario.trim()) return;
    setHasDraft(true);
    setEditedReplies(null);
    setStatus(copy.draftsReady);
  }

  function applyPreset(index: number) {
    const preset = PRESETS[index];
    setScenario(preset.scenario[language]);
    setRelationship(preset.relationship);
    setRule(preset.rule[language]);
    invalidateDraft();
  }

  function switchLanguage(next: Language) {
    setLanguage(next);
    setEditedReplies(null);
    setStatus("");
  }

  async function copyText(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
    }
  }

  function exportPng() {
    if (!hasDraft) return;
    const canvas = document.createElement("canvas");
    const width = 1200;
    const padding = 76;
    const innerWidth = width - padding * 2;
    const lines = [
      { text: copy.cardTitle, font: "600 40px Arial, sans-serif", color: "#e5ebe6", gap: 34 },
      { text: copy.contextLabel, font: "600 17px monospace", color: "#a4c78a", gap: 16 },
      { text: scenario.trim(), font: "400 24px Arial, sans-serif", color: "#e5ebe6", gap: 30 },
      { text: copy.nextStep, font: "600 17px monospace", color: "#a4c78a", gap: 14 },
      { text: recommendation, font: "400 24px Arial, sans-serif", color: "#e5ebe6", gap: 30 },
      { text: copy.owns, font: "600 17px monospace", color: "#a4c78a", gap: 14 },
      { text: copy.cardOwns, font: "400 24px Arial, sans-serif", color: "#e5ebe6", gap: 28 },
      { text: copy.notOwns, font: "600 17px monospace", color: "#a4c78a", gap: 14 },
      { text: copy.cardNotOwns, font: "400 24px Arial, sans-serif", color: "#e5ebe6", gap: 28 },
      { text: copy.defaultRule, font: "600 17px monospace", color: "#a4c78a", gap: 14 },
      { text: boundary, font: "400 24px Arial, sans-serif", color: "#e5ebe6", gap: 40 },
      { text: "lunajlee.com / Boundary Check", font: "400 16px monospace", color: "#87948d", gap: 0 },
    ];
    const measuring = canvas.getContext("2d");
    if (!measuring) return;
    let height = padding;
    for (const line of lines) {
      measuring.font = line.font;
      const words = line.text.split(/\s+/);
      let current = "";
      let rowCount = 1;
      for (const word of words) {
        const trial = current ? current + " " + word : word;
        if (measuring.measureText(trial).width > innerWidth && current) {
          rowCount += 1;
          current = word;
        } else current = trial;
      }
      const lineHeight = line.font.startsWith("600 17px") ? 27 : line.font.startsWith("400 16px") ? 25 : line.font.startsWith("600 40px") ? 52 : 37;
      height += rowCount * lineHeight + line.gap;
    }
    canvas.width = width;
    canvas.height = height + padding;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0b0d0d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#a4c78a";
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);
    let y = padding + 10;
    for (const line of lines) {
      ctx.font = line.font;
      ctx.fillStyle = line.color;
      const words = line.text.split(/\s+/);
      let current = "";
      const rowHeight = line.font.startsWith("600 17px") ? 27 : line.font.startsWith("400 16px") ? 25 : line.font.startsWith("600 40px") ? 52 : 37;
      for (const word of words) {
        const trial = current ? current + " " + word : word;
        if (ctx.measureText(trial).width > innerWidth && current) {
          ctx.fillText(current, padding, y);
          y += rowHeight;
          current = word;
        } else current = trial;
      }
      if (current) {
        ctx.fillText(current, padding, y);
        y += rowHeight;
      }
      y += line.gap;
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatus(copy.downloadFailed);
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "boundary-note.png";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(copy.downloaded);
    }, "image/png");
  }

  const relationshipOptions: Array<{ value: Relationship; label: string }> = [
    { value: "work", label: copy.work }, { value: "family", label: copy.family }, { value: "social", label: copy.social },
  ];
  const capacityOptions: Array<{ value: Capacity; label: string }> = [
    { value: "low", label: copy.low }, { value: "medium", label: copy.medium }, { value: "high", label: copy.high },
  ];
  const replyTones: ReplyTone[] = ["warm", "clear", "brief"];

  return (
    <main className={styles.terminal}>
      <header className={styles.masthead}>
        <Link href="/tools/boundary-calculator" className={styles.wordmark} aria-label="Boundary Check">
          <span className={styles.statusDot} aria-hidden="true" />BOUNDARY_CHECK
        </Link>
        <nav className={styles.headerNav} aria-label={copy.crossTools}>
          <Link href="/tools/boundary-calculator">01 / {copy.boundaryCheck}</Link>
          <Link href="/tools/boundary-scripts" aria-current="page">03 / {copy.currentTool}</Link>
        </nav>
        <span className={styles.mastheadNote}>LOCAL / RULE-BASED</span>
      </header>

      <section className={styles.workspace} aria-labelledby="page-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <div className={styles.titleRow}>
            <div>
              <h1 id="page-title">{copy.title}</h1>
              <p className={styles.lede}>{copy.intro}</p>
            </div>
            <div className={styles.languageSwitch} role="group" aria-label={copy.language}>
              <button type="button" className={language === "en" ? styles.languageActive : ""} aria-pressed={language === "en"} onClick={() => switchLanguage("en")}>{copy.english}</button>
              <button type="button" className={language === "zh" ? styles.languageActive : ""} aria-pressed={language === "zh"} onClick={() => switchLanguage("zh")}>{copy.chinese}</button>
            </div>
          </div>
        </div>

        <form className={styles.commandForm} onSubmit={handleSubmit}>
          <div className={styles.sectionHeading}>
            <p className={styles.stepLabel}>{copy.stepOne}</p>
            <h2>{copy.scenarioLabel}</h2>
          </div>
          <div className={styles.presets} role="group" aria-label={copy.presetLabel}>
            <span>{copy.presetLabel}</span>
            {PRESETS.map((preset, index) => (
              <button key={index} type="button" onClick={() => applyPreset(index)}>{copy.presets[index]}</button>
            ))}
          </div>
          <label className={styles.fieldLabel} htmlFor="scenario">{copy.scenarioLabel}</label>
          <textarea
            id="scenario"
            name="scenario"
            value={scenario}
            onChange={(event) => { setScenario(event.target.value); invalidateDraft(); }}
            placeholder={copy.scenarioPlaceholder}
            maxLength={360}
            rows={4}
            required
            aria-describedby="scenario-hint scenario-count"
          />
          <div className={styles.fieldMeta}>
            <p id="scenario-hint">{copy.scenarioHint}</p>
            <span id="scenario-count">{scenario.length} / 360 {copy.scenarioMax}</span>
          </div>

          <div className={styles.controlGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="relationship">{copy.relationshipLabel}</label>
              <select id="relationship" value={relationship} onChange={(event) => { setRelationship(event.target.value as Relationship); invalidateDraft(); }}>
                {relationshipOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor="capacity">{copy.capacityLabel}</label>
              <select id="capacity" value={capacity} onChange={(event) => { setCapacity(event.target.value as Capacity); invalidateDraft(); }}>
                {capacityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor="boundary-rule">{copy.ruleLabel}</label>
              <input
                id="boundary-rule"
                type="text"
                value={rule}
                onChange={(event) => { setRule(event.target.value); invalidateDraft(); }}
                placeholder={copy.ruleHint}
                maxLength={160}
                aria-describedby="rule-hint rule-count"
              />
              <div className={styles.inputMeta}><span id="rule-hint">{copy.ruleHint}</span><span id="rule-count">{rule.length} / 160 {copy.ruleMax}</span></div>
            </div>
          </div>

          <div className={styles.formFooter}>
            <div className={styles.privacyNote}>
              <span className={styles.resultLabel}>{copy.privacy}</span>
              <p>{copy.localOnly}</p>
            </div>
            <button className={styles.primaryButton} type="submit">{copy.generate}<span aria-hidden="true">↵</span></button>
          </div>
        </form>

        <section className={styles.readout} aria-labelledby="readout-title">
          <div className={styles.readoutHead}>
            <h2 id="readout-title">{copy.resultTitle}</h2>
            <span>{hasDraft ? "03 / READY TO EDIT" : copy.waiting}</span>
          </div>
          {hasDraft ? (
            <div className={styles.resultBody}>
              <div className={styles.resultBlock}>
                <p className={styles.resultLabel}>{copy.contextLabel}</p>
                <p className={styles.contextText}>{scenario}</p>
              </div>
              <div className={styles.recommendationBlock}>
                <p className={styles.resultLabel}>{copy.nextStep}</p>
                <p>{recommendation}</p>
              </div>
              <div className={styles.scriptSection}>
                <div className={styles.scriptHeading}>
                  <h3>{copy.tones.warm}, {copy.tones.clear}, {copy.tones.brief}</h3>
                  <p>{copy.editable}</p>
                </div>
                <div className={styles.scriptList}>
                  {replyTones.map((tone, index) => (
                    <article className={styles.scriptItem} key={tone}>
                      <div className={styles.scriptTop}>
                        <label htmlFor={"reply-" + tone}>{copy.tones[tone]}</label>
                        <button type="button" onClick={() => copyText(replies[index])}>{copy.copy}</button>
                      </div>
                      <textarea
                        id={"reply-" + tone}
                        value={replies[index]}
                        rows={4}
                        onChange={(event) => {
                          const next = [...(editedReplies ?? generatedReplies)];
                          next[index] = event.target.value;
                          setEditedReplies(next);
                        }}
                      />
                    </article>
                  ))}
                </div>
              </div>
              <section className={styles.protocolCard} aria-labelledby="protocol-title">
                <div className={styles.protocolHeader}>
                  <div>
                    <p className={styles.resultLabel}>{copy.cardTitle}</p>
                    <h3 id="protocol-title">{language === "en" ? "A note for yourself" : "给自己的边界记录"}</h3>
                  </div>
                  <span>FIELD TOOL 03</span>
                </div>
                <div className={styles.protocolRows}>
                  <div><span>{copy.contextLabel}</span><p>{scenario}</p></div>
                  <div><span>{copy.nextStep}</span><p>{recommendation}</p></div>
                  <div><span>{copy.owns}</span><p>{copy.cardOwns}</p></div>
                  <div><span>{copy.notOwns}</span><p>{copy.cardNotOwns}</p></div>
                  <div><label htmlFor="card-rule">{copy.defaultRule}</label><textarea id="card-rule" value={boundary} maxLength={160} onChange={(event) => { setRule(event.target.value); setEditedReplies(null); }} rows={2} /></div>
                </div>
                <p className={styles.protocolEditNote}>{copy.editNote}</p>
                <p className={styles.protocolWarning}>{copy.warning}</p>
                <div className={styles.actions}>
                  <button type="button" onClick={() => copyText(makeProtocolText(input, language, copy, recommendation, boundary))}>{copy.copyCard}</button>
                  <button type="button" onClick={exportPng}>{copy.downloadPng}</button>
                </div>
              </section>
            </div>
          ) : (
            <p className={styles.emptyState}><span aria-hidden="true">//</span> {copy.noResult}</p>
          )}
          <p className={styles.readoutFoot}>{copy.warning}</p>
        </section>

        <p className={styles.statusMessage} role="status" aria-live="polite">{status}</p>

        <nav className={styles.relatedTools} aria-label={copy.nextToolsTitle}>
          <p className={styles.relatedEyebrow}>{copy.nextToolsTitle}</p>
          <p className={styles.relatedLead}>{copy.nextToolsLead}</p>
          <div className={styles.relatedGrid}>
            <Link className={styles.relatedCard} href="/tools/boundary-calculator">
              <strong>{copy.boundaryStep}</strong>
              <span>{copy.boundaryDescription}</span>
              <em>{copy.boundaryLink}</em>
            </Link>
            <a className={styles.relatedCard} href="https://uncertainty-sandbox.vercel.app/" target="_blank" rel="noreferrer">
              <strong>{copy.sandboxStep}</strong>
              <span>{copy.sandboxDescription}</span>
              <em>{copy.sandboxLink}</em>
            </a>
          </div>
        </nav>

        <footer className={styles.footer}>
          <span>{copy.footer}</span>
          <span>YOUR NEXT MOVE IS YOURS.</span>
        </footer>
      </section>
    </main>
  );
}
