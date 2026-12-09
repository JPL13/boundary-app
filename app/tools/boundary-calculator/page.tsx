'use client';

import { useState } from "react";
import type { FormEvent } from "react";
import { BoundaryEngine } from "@/utils/boundaryEngine";
import type { AssessmentResult } from "@/types/boundary";
import Link from "next/link";

export default function BoundaryCalculatorPage() {
  const [triggerEvent, setTriggerEvent] = useState("");
  const [result, setResult] = useState<AssessmentResult | null>(null);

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
        <span className="masthead-note">LOCAL / RULE-BASED</span>
      </header>

      <section className="workspace" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">FIELD TOOL <span>01</span></p>
          <h1 id="page-title">Boundary check</h1>
          <p className="lede">
            Describe the situation. Sort what belongs to you from what doesn’t,
            then choose one clear next step.
          </p>
          <p className="related-tool-link">
            Need words for a response? <Link href="/tools/boundary-scripts">Draft a boundary script →</Link>
          </p>
        </div>

        <form className="command-form" onSubmit={handleAnalyze}>
          <label htmlFor="situation">
            <span className="prompt-mark" aria-hidden="true">&gt;_</span>
            SITUATION
          </label>
          <textarea
            id="situation"
            name="situation"
            value={triggerEvent}
            onChange={(event) => setTriggerEvent(event.target.value)}
            placeholder="What happened, and what are you finding yourself trying to manage?"
            rows={4}
            required
            aria-describedby="privacy-note"
          />
          <div className="form-footer">
            <p id="privacy-note">This prototype doesn’t save or submit your entry.</p>
            <button type="submit">RUN CHECK <span aria-hidden="true">↵</span></button>
          </div>
        </form>

        <section className="readout" aria-labelledby="readout-title" aria-live="polite" aria-atomic="true">
          <div className="readout-head">
            <h2 id="readout-title">READOUT</h2>
            <span>{result ? "COMPLETE" : "WAITING FOR INPUT"}</span>
          </div>
          {result ? (
            <div className="result-body">
              <div className="ownership-card">
                <div>
                  <p className="metric-kicker">TARGET METRIC</p>
                  <p className="metric-title">Task ownership</p>
                </div>
                <div className="ownership-result">
                  <span className="owner">{result.owner}</span>
                  <span className="percentage">({result.ownershipPercentage}%)</span>
                </div>
              </div>

              <div className="cpu-card">
                <div className="cpu-head">
                  <div>
                    <p className="metric-kicker">Background CPU load</p>
                    <p className="metric-title">Estimated mental friction</p>
                  </div>
                  <p className={`cpu-value${result.cpuLoad > 80 ? " is-high" : ""}`}>{result.cpuLoad}%</p>
                </div>
                <div
                  className="load-track"
                  role="meter"
                  aria-label="Estimated background CPU load"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={result.cpuLoad}
                  aria-valuetext={`${result.cpuLoad}% estimated background load`}
                >
                  <span className={`load-fill${result.cpuLoad > 80 ? " is-high" : ""}`} style={{ width: `${result.cpuLoad}%` }} />
                </div>
                <div className="cpu-scale" aria-hidden="true">
                  <span>0%</span><span>50%</span><span>100%</span>
                </div>
              </div>

              <div className="result-block">
                <p className="result-label">RECOMMENDED PROTOCOL / {result.systemAction}</p>
                <p>{result.actionableStep}</p>
              </div>
              <div className="mindset-block">
                <p className="result-label">MINDSET SHIFT</p>
                <p>{result.mindsetShift}</p>
              </div>
            </div>
          ) : (
            <p className="empty-state">
              <span aria-hidden="true">//</span> Add a situation above to generate a reflection.
            </p>
          )}
          <p className="readout-foot">Keyword-based estimates for reflection, not measurements or verdicts. Use your judgment.</p>
        </section>

        <footer className="footer">
          <span>BOUNDARY_CHECK / v0.1</span>
          <span>YOUR NEXT MOVE IS YOURS.</span>
        </footer>
      </section>
    </main>
  );
}
