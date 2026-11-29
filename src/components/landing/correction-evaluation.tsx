"use client";

import { useState } from "react";
import { RotateCcw, Check } from "lucide-react";
import {
  applyReleaseAction,
  CORRECTION_STAGES,
  EVALUATION_CASES,
  formatVerdictStatus,
  type CorrectionStageId,
  type HumanVerdict,
  type ReleaseState,
} from "@/components/landing/data";

const VERDICT_OPTIONS: HumanVerdict[] = [
  "Candidate better",
  "Baseline better",
  "Tie",
];

export function CorrectionAndEvaluationSections() {
  const [stageId, setStageId] = useState<CorrectionStageId>("outdated");
  const [verdicts, setVerdicts] = useState<Record<string, HumanVerdict>>({});
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    EVALUATION_CASES[0].id,
  );
  const [releaseState, setReleaseState] = useState<ReleaseState>({
    liveRelease: "04",
    candidateVersion: "05",
    lastActionNote:
      "Release 04 is currently live. Candidate Release 05 is staged for review.",
  });

  const activeStage =
    CORRECTION_STAGES.find((item) => item.id === stageId) ??
    CORRECTION_STAGES[0];

  const activeCase =
    EVALUATION_CASES.find((item) => item.id === selectedCaseId) ??
    EVALUATION_CASES[0];

  const handleVerdictSelect = (verdict: HumanVerdict) => {
    setVerdicts((prev) => ({ ...prev, [activeCase.id]: verdict }));
  };

  return (
    <>
      {/* Section 12: Prominent correction workflow */}
      <section
        aria-labelledby="correction-heading"
        className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="correction-heading"
              className="font-editorial text-[clamp(2.75rem,5vw,4.35rem)] leading-[1.01] tracking-[-0.02em] text-[#F2F1ED]"
            >
              Wrong answers shouldn’t repeat.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-[16px] leading-[1.65] text-[#A1A1A1]">
              When an outdated document causes a bad reply, you do not patch a
              prompt and hope. Trace the turn, repair the authoritative source,
              and rerun linked checks before visitors ever see the update.
            </p>
          </div>
        </div>

        {/* Step rail */}
        <div
          role="tablist"
          aria-label="Correction workflow steps"
          className="mt-12 grid grid-cols-1 border-t border-[#242424] sm:grid-cols-3"
        >
          {CORRECTION_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageId(stage.id)}
                className={`border-b border-[#242424] px-0 py-5 text-left transition-colors sm:px-5 sm:first:pl-0 sm:last:pr-0 ${
                  active
                    ? "border-b-[#F2F1ED] text-[#F2F1ED]"
                    : "text-[#777777] hover:text-[#C8C7C3]"
                }`}
              >
                <div className="flex items-center gap-3 font-mono text-[11.5px]">
                  <span
                    className={
                      stage.id === "outdated" && active
                        ? "text-[#E28C8C]"
                        : stage.id === "checked" && active
                          ? "text-[#83C9A4]"
                          : active
                            ? "text-[#F2F1ED]"
                            : "text-[#5E5E5E]"
                    }
                  >
                    {stage.step}
                  </span>
                  <span className="text-[14px] font-sans font-medium tracking-[-0.01em]">
                    {stage.label}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#8F8F8F]">
                  {stage.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Before / After & Source Repair canvas */}
        <div className="mt-8 overflow-hidden rounded-[10px] border border-[#242424] bg-[#101010]">
          {/* Shared visitor prompt bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] bg-[#0C0C0C] px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                Visitor asked
              </span>
              <span className="text-[14.5px] text-[#F2F1ED]">
                “Can I export conversations on the Starter plan?”
              </span>
            </div>
            <span className="font-mono text-[11.5px] text-[#777777]">
              {activeStage.checkNote}
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#242424] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Customer answer comparison */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Customer-facing reply
                </span>
                <span
                  className={`font-mono text-[11.5px] ${
                    activeStage.answerState === "incorrect"
                      ? "text-[#E28C8C]"
                      : activeStage.answerState === "verified"
                        ? "text-[#83C9A4]"
                        : "text-[#D6BA83]"
                  }`}
                >
                  {activeStage.answerState === "incorrect"
                    ? "Incorrect · Stale rule"
                    : activeStage.answerState === "verified"
                      ? "Corrected · Checked"
                      : "Candidate draft"}
                </span>
              </div>

              <div
                className={`mt-5 rounded-[8px] border p-5 transition-colors duration-200 ${
                  activeStage.answerState === "incorrect"
                    ? "border-[#3B2323] bg-[#140E0E]"
                    : activeStage.answerState === "verified"
                      ? "border-[#1F3429] bg-[#0E1511]"
                      : "border-[#322C1F] bg-[#14120D]"
                }`}
              >
                <p className="text-[16px] leading-[1.7] text-[#ECEBE7]">
                  {activeStage.answerText}
                </p>
              </div>

              {/* Clean before vs after contrast footer */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#1E1E1E] pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] text-[#E28C8C]">
                    Before · v03
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#8F8F8F]">
                    Told Starter customers to upgrade to Growth for CSV/JSON
                    exports.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#83C9A4]">
                    After · v04
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#C8C7C3]">
                    Confirms Starter & Growth export access and states the
                    workspace-owner requirement.
                  </p>
                </div>
              </div>
            </div>

            {/* Linked underlying knowledge source */}
            <div className="bg-[#0D0D0D] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Linked knowledge source
                </span>
                <span className="font-mono text-[11.5px] text-[#A1A1A1]">
                  {activeStage.sourceVersion}
                </span>
              </div>

              <p className="mt-4 font-mono text-[12px] text-[#777777]">
                {activeStage.sourceHeading}
              </p>

              <div
                className={`mt-3 border-l-2 px-4 py-3.5 text-[14px] leading-[1.65] ${
                  activeStage.answerState === "incorrect"
                    ? "border-[#E28C8C] bg-[#161111] text-[#C8C7C3]"
                    : activeStage.answerState === "verified"
                      ? "border-[#83C9A4] bg-[#101613] text-[#E4E3DF]"
                      : "border-[#D6BA83] bg-[#16140F] text-[#E4E3DF]"
                }`}
              >
                {activeStage.sourceExcerpt}
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                {stageId !== "checked" ? (
                  <button
                    type="button"
                    onClick={() =>
                      setStageId(stageId === "outdated" ? "repair" : "checked")
                    }
                    className="lattice-btn-secondary h-9 px-3.5 text-[13px]"
                  >
                    {stageId === "outdated"
                      ? "Improve this answer"
                      : "Run linked check & publish"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStageId("outdated")}
                    className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-[#2C2C2C] px-3.5 text-[13px] text-[#A1A1A1] transition-colors hover:border-[#444444] hover:text-[#F2F1ED]"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Replay from outdated turn</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13: Evaluation and controlled release */}
      <section
        id="compare"
        aria-labelledby="evaluation-heading"
        className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="max-w-[44rem]">
          <h2
            id="evaluation-heading"
            className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
          >
            Know what changes before you publish.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#A1A1A1] sm:text-[17px]">
            Compare candidate revisions side-by-side against your current live
            baseline. Preliminary grading helps triage differences, while human
            verdicts stay separate and explicit before any snapshot goes live.
          </p>
        </div>

        {/* Developer-tool precision evaluation workbench */}
        <div className="mt-12 overflow-hidden rounded-[10px] border border-[#242424] bg-[#101010]">
          {/* Release control strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] bg-[#0C0C0C] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px]">
              <span className="text-[#F2F1ED]">
                LIVE POINTER:{" "}
                <strong className="font-medium text-[#83C9A4]">
                  RELEASE {releaseState.liveRelease}
                </strong>
              </span>
              <span className="text-[#777777]">
                CANDIDATE: RELEASE {releaseState.candidateVersion}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setReleaseState((prev) => applyReleaseAction(prev, "05"))
                }
                aria-pressed={releaseState.liveRelease === "05"}
                className={`h-9 rounded-[6px] border px-3.5 text-[13px] font-medium transition-colors ${
                  releaseState.liveRelease === "05"
                    ? "border-[#83C9A4] bg-[#112018] text-[#83C9A4]"
                    : "border-[#F2F1ED] bg-[#F2F1ED] text-[#080808] hover:bg-white"
                }`}
              >
                {releaseState.liveRelease === "05"
                  ? "Release 05 live"
                  : "Publish Release 05"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setReleaseState((prev) => applyReleaseAction(prev, "04"))
                }
                aria-pressed={releaseState.liveRelease === "04"}
                className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-[#2E2E2E] bg-transparent px-3.5 text-[13px] text-[#D8D7D2] transition-colors hover:border-[#4A4A4A] hover:bg-[#171717]"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Rollback to 04</span>
              </button>
            </div>
          </div>

          <div className="border-b border-[#1E1E1E] bg-[#0E0E0E] px-5 py-2.5 font-mono text-[12px] text-[#A1A1A1] sm:px-6">
            {releaseState.lastActionNote}
          </div>

          {/* Affected questions table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-[#242424] font-mono text-[11px] uppercase tracking-[0.07em] text-[#777777]">
                  <th className="px-5 py-3.5 font-normal sm:px-6">
                    Affected question
                  </th>
                  <th className="px-4 py-3.5 font-normal">Source delta</th>
                  <th className="px-4 py-3.5 font-normal">
                    Preliminary grade
                  </th>
                  <th className="px-5 py-3.5 font-normal sm:px-6">
                    Human verdict
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1D1D]">
                {EVALUATION_CASES.map((item) => {
                  const selected = item.id === activeCase.id;
                  const human = verdicts[item.id];
                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        selected ? "bg-[#151515]" : "hover:bg-[#121212]"
                      }`}
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <button
                          type="button"
                          onClick={() => setSelectedCaseId(item.id)}
                          aria-pressed={selected}
                          className="text-left text-[14px] font-medium text-[#F2F1ED] hover:underline"
                        >
                          {item.question}
                        </button>
                      </td>
                      <td className="px-4 py-4 font-mono text-[12px] text-[#A1A1A1]">
                        {item.sourceDelta}
                      </td>
                      <td className="px-4 py-4 font-mono text-[12px]">
                        <span
                          className={
                            item.preliminaryGrade === "Passed"
                              ? "text-[#83C9A4]"
                              : "text-[#D6BA83]"
                          }
                        >
                          {item.preliminaryGrade}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-[12px] text-[#D8D7D2] sm:px-6">
                        {human ? (
                          <span className="inline-flex items-center gap-1.5 text-[#F2F1ED]">
                            <Check
                              size={12}
                              className="text-[#83C9A4]"
                              aria-hidden="true"
                            />
                            {human}
                          </span>
                        ) : (
                          <span className="text-[#777777]">Unreviewed</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Side-by-side detail + human verdict control */}
          <div className="border-t border-[#242424] bg-[#0C0C0C] p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="border-l border-[#363636] pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                  Baseline · Release 04
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#A1A1A1]">
                  {activeCase.baselineSummary}
                </p>
              </div>
              <div className="border-l border-[#83C9A4] pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#83C9A4]">
                  Candidate · Release 05
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#F2F1ED]">
                  {activeCase.candidateSummary}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1E1E] pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[11.5px] text-[#777777]">
                  Record human verdict:
                </span>
                {VERDICT_OPTIONS.map((option) => {
                  const chosen = verdicts[activeCase.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleVerdictSelect(option)}
                      aria-pressed={chosen}
                      className={`h-8 rounded-[6px] border px-3 text-[12.5px] transition-colors ${
                        chosen
                          ? "border-[#F2F1ED] bg-[#1E1E1E] text-[#F2F1ED]"
                          : "border-[#2A2A2A] bg-[#101010] text-[#A1A1A1] hover:border-[#444444] hover:text-[#F2F1ED]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono text-[12px] text-[#A1A1A1]">
                {formatVerdictStatus(verdicts, activeCase.id)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
