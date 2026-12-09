'use client';

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { BoundaryEngine } from "@/utils/boundaryEngine";
import type { AssessmentResult } from "@/types/boundary";
import Link from "next/link";

type Language = "en" | "zh";

const COPY = {
  en: {
    language: "Language", english: "English", chinese: "中文", mode: "LOCAL / RULE-BASED", eyebrow: "FIELD TOOL",
    title: "Boundary check", intro: "Describe the situation. Sort what belongs to you from what doesn’t, then choose one clear next step.",
    related: "Need words for a response?", relatedLink: "Draft a boundary script →", situation: "SITUATION",
    placeholder: "What happened, and what are you finding yourself trying to manage?", privacy: "This prototype doesn’t save or submit your entry.",
    run: "RUN CHECK", readout: "READOUT", complete: "COMPLETE", waiting: "WAITING FOR INPUT", targetMetric: "TARGET METRIC",
    ownership: "Task ownership", cpu: "Background CPU load", friction: "Estimated mental friction", meter: "Estimated background CPU load", meterValue: (value: number) => `${value}% estimated background load`,
    recommended: "RECOMMENDED PROTOCOL", mindset: "MINDSET SHIFT", empty: "Add a situation above to generate a reflection.",
    foot: "Keyword-based estimates for reflection, not measurements or verdicts. Use your judgment.", footer: "YOUR NEXT MOVE IS YOURS.",
    owners: { USER: "YOU", CHILD: "CHILD", SPOUSE: "PARTNER", COLLEAGUE: "COWORKER", FAMILY: "FAMILY", OTHER: "OTHER", UNKNOWN: "UNKNOWN" },
    actions: { TAKE_CONTROL: "TAKE CONTROL", DELEGATE_AND_DROP: "DELEGATE AND DROP", SET_BOUNDARY: "SET A BOUNDARY", EMOTIONAL_DETACHMENT: "STEP BACK" },
  },
  zh: {
    language: "语言", english: "English", chinese: "中文", mode: "本地运行 / 规则生成", eyebrow: "实用工具",
    title: "边界检查", intro: "描述发生的情况，分清哪些属于你，再选择一个明确的下一步。",
    related: "需要组织回应的话语？", relatedLink: "起草一段边界表达 →", situation: "情况描述",
    placeholder: "发生了什么？你觉得自己正在试图处理哪些事情？", privacy: "这是一个原型工具，不会保存或提交你的输入。",
    run: "开始分析", readout: "分析结果", complete: "已完成", waiting: "等待输入", targetMetric: "分析维度",
    ownership: "任务归属", cpu: "后台 CPU 占用", friction: "预估的心理负担", meter: "预估后台心理负担", meterValue: (value: number) => `预估心理负担 ${value}%`,
    recommended: "建议步骤", mindset: "换个角度看", empty: "请先描述情况，再生成一份参考建议。",
    foot: "结果根据关键词生成，仅供思考参考，并非测量结果或判断。请结合实际情况自行决定。", footer: "下一步，由你决定。",
    owners: { USER: "你", CHILD: "孩子", SPOUSE: "伴侣", COLLEAGUE: "同事", FAMILY: "家人", OTHER: "其他人", UNKNOWN: "暂不确定" },
    actions: { TAKE_CONTROL: "采取行动", DELEGATE_AND_DROP: "交还责任", SET_BOUNDARY: "设定边界", EMOTIONAL_DETACHMENT: "适当抽离" },
  },
} as const;

const CHINESE_REFLECTIONS: Record<AssessmentResult["owner"], { step: string; mindset: string }> = {
  USER: { step: "找出一个你能掌控的具体问题。先做一个小尝试，收集反馈，再决定下一步。", mindset: "开始之前不必预想所有可能的结果。一次小尝试可以用实际信息减少猜测。" },
  CHILD: { step: "先说清楚你愿意提供哪些支持，然后给孩子空间去完成任务并面对结果。", mindset: "你可以支持孩子，但不必替孩子承担努力或结果。让适合其年龄的责任由孩子承担。" },
  FAMILY: { step: "清楚表达你的界限。如果对话仍在继续，可以换个话题或暂时离开。", mindset: "你可以关心家人，也可以拒绝自己并未请求的建议、批评或压力。" },
  SPOUSE: { step: "说明你的需要，以及界限被越过时你会怎么做。把重点放在自己的回应，而不是控制对方。", mindset: "你无法替另一位成年人做决定，但可以决定自己能接受什么，以及如何回应。" },
  COLLEAGUE: { step: "明确说明工作时间的界限。完成约定的职责后，把项目风险和职场人际问题交给相应负责人处理。", mindset: "同事的选择和职场氛围不由你掌控。专注于已约定的工作，以及自己能坚持的界限。" },
  OTHER: { step: "找出一个你能掌控的具体行动，然后先采取行动，不必先设法管理他人的反应。", mindset: "把注意力放在你可以直接影响的部分。" },
  UNKNOWN: { step: "找出一个你能掌控的具体行动，然后先采取行动，不必先设法管理他人的反应。", mindset: "把注意力放在你可以直接影响的部分。" },
};

export default function BoundaryCalculatorPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [triggerEvent, setTriggerEvent] = useState("");
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const copy = COPY[language];

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);

  function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!triggerEvent.trim()) return;
    setResult(BoundaryEngine.evaluateTask({
      triggerEvent: triggerEvent.trim(),
      perceivedImpact: "",
      primarySubject: "",
    }));
  }

  return (
    <main className="terminal">
      <header className="masthead">
        <a href="/" className="wordmark" aria-label="Boundary Check home">
          <span className="status-dot" aria-hidden="true" />
          BOUNDARY_CHECK
        </a>
        <div className="masthead-tools">
          <div className="language-switch" role="group" aria-label={copy.language}>
            <button type="button" aria-pressed={language === "en"} className={language === "en" ? "language-active" : ""} onClick={() => setLanguage("en")}>{copy.english}</button>
            <button type="button" aria-pressed={language === "zh"} className={language === "zh" ? "language-active" : ""} onClick={() => setLanguage("zh")}>{copy.chinese}</button>
          </div>
          <span className="masthead-note">{copy.mode}</span>
        </div>
      </header>

      <section className="workspace" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">{copy.eyebrow} <span>01</span></p>
          <h1 id="page-title">{copy.title}</h1>
          <p className="lede">{copy.intro}</p>
          <p className="related-tool-link">
            {copy.related} <Link href="/tools/boundary-scripts">{copy.relatedLink}</Link>
          </p>
        </div>

        <form className="command-form" onSubmit={handleAnalyze}>
          <label htmlFor="situation">
            <span className="prompt-mark" aria-hidden="true">&gt;_</span>
            {copy.situation}
          </label>
          <textarea
            id="situation"
            name="situation"
            value={triggerEvent}
            onChange={(event) => setTriggerEvent(event.target.value)}
            placeholder={copy.placeholder}
            rows={4}
            required
            aria-describedby="privacy-note"
          />
          <div className="form-footer">
            <p id="privacy-note">{copy.privacy}</p>
            <button type="submit">{copy.run} <span aria-hidden="true">↵</span></button>
          </div>
        </form>

        <section className="readout" aria-labelledby="readout-title" aria-live="polite" aria-atomic="true">
          <div className="readout-head">
            <h2 id="readout-title">{copy.readout}</h2>
            <span>{result ? copy.complete : copy.waiting}</span>
          </div>
          {result ? (
            <div className="result-body">
              <div className="ownership-card">
                <div>
                  <p className="metric-kicker">{copy.targetMetric}</p>
                  <p className="metric-title">{copy.ownership}</p>
                </div>
                <div className="ownership-result">
                  <span className="owner">{copy.owners[result.owner]}</span>
                  <span className="percentage">({result.ownershipPercentage}%)</span>
                </div>
              </div>

              <div className="cpu-card">
                <div className="cpu-head">
                  <div>
                    <p className="metric-kicker">{copy.cpu}</p>
                    <p className="metric-title">{copy.friction}</p>
                  </div>
                  <p className={`cpu-value${result.cpuLoad > 80 ? " is-high" : ""}`}>{result.cpuLoad}%</p>
                </div>
                <div
                  className="load-track"
                  role="meter"
                  aria-label={copy.meter}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={result.cpuLoad}
                  aria-valuetext={copy.meterValue(result.cpuLoad)}
                >
                  <span className={`load-fill${result.cpuLoad > 80 ? " is-high" : ""}`} style={{ width: `${result.cpuLoad}%` }} />
                </div>
                <div className="cpu-scale" aria-hidden="true">
                  <span>0%</span><span>50%</span><span>100%</span>
                </div>
              </div>

              <div className="result-block">
                <p className="result-label">{copy.recommended} / {copy.actions[result.systemAction]}</p>
                <p>{language === "en" ? result.actionableStep : CHINESE_REFLECTIONS[result.owner].step}</p>
              </div>
              <div className="mindset-block">
                <p className="result-label">{copy.mindset}</p>
                <p>{language === "en" ? result.mindsetShift : CHINESE_REFLECTIONS[result.owner].mindset}</p>
              </div>
            </div>
          ) : (
            <p className="empty-state">
              <span aria-hidden="true">//</span> {copy.empty}
            </p>
          )}
          <p className="readout-foot">{copy.foot}</p>
        </section>

        <footer className="footer">
          <span>BOUNDARY_CHECK / v0.1</span>
          <span>{copy.footer}</span>
        </footer>
      </section>
    </main>
  );
}
