"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import {
  applyReleaseAction,
  EVALUATION_CASES,
  formatVerdictStatus,
  type HumanVerdict,
  type ReleaseState,
} from "@/components/landing/data";

const VERDICT_OPTIONS: HumanVerdict[] = [
  "Candidate better",
  "Baseline better",
  "Tie",
];

export function CorrectionAndEvaluationSections() {
  const [corrected, setCorrected] = useState(true);
  const [verdicts, setVerdicts] = useState<Record<string, HumanVerdict>>({});
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    EVALUATION_CASES[0].id,
  );
  const [releaseState, setReleaseState] = useState<ReleaseState>({
    liveRelease: "04",
    candidateVersion: "05",
    lastActionNote: "Release 04 live · Release 05 staged for review.",
  });

  const activeCase =
    EVALUATION_CASES.find((item) => item.id === selectedCaseId) ??
    EVALUATION_CASES[0];

  const handleVerdictSelect = (verdict: HumanVerdict) => {
    setVerdicts((prev) => ({ ...prev, [activeCase.id]: verdict }));
  };

  return (
    <>
      {/* Make it right — vivid neutral-surface before-and-after transformation */}
      <section
        aria-labelledby="correction-heading"
        className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[42rem] text-center">
          <h2
            id="correction-heading"
            className="font-editorial text-[clamp(3rem,5.4vw,4.8rem)] leading-[0.98] tracking-[-0.022em] text-[#F5F5F2]"
          >
            Make it right.
          </h2>
          <p className="mt-4 text-[18px] leading-[1.55] text-[#B8B8B4]">
            Correct wrong answers instead of letting them repeat.
          </p>

          <div className="mt-7 inline-flex items-center rounded-[6px] border border-[#323232] bg-[#121212] p-1">
            <button
              type="button"
              onClick={() => setCorrected(false)}
              aria-pressed={!corrected}
              className={`rounded-[4px] px-4 py-2 text-[14px] font-medium transition-colors ${
                !corrected
                  ? "bg-[#222222] text-[#E28C8C]"
                  : "text-[#A3A3A0] hover:text-[#F5F5F2]"
              }`}
            >
              Outdated reply
            </button>
            <button
              type="button"
              onClick={() => setCorrected(true)}
              aria-pressed={corrected}
              className={`rounded-[4px] px-4 py-2 text-[14px] font-medium transition-colors ${
                corrected
                  ? "bg-[#222222] text-[#83C9A4]"
                  : "text-[#A3A3A0] hover:text-[#F5F5F2]"
              }`}
            >
              Corrected reply
            </button>
          </div>
        </div>

        {/* Clean neutral before/after transformation (zero muddy brown/green tint washes) */}
        <div className="mt-10 border-y border-[#2A2A2A] py-10">
          <p className="font-mono text-[13.5px] text-[#A3A3A0]">
            Customer asked:{" "}
            <span className="text-[#F5F5F2]">
              “Can I export conversations on the Starter plan?”
            </span>
          </p>

          <div className="mt-7 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
            {/* Before: Outdated */}
            <div
              className={`flex flex-col justify-between rounded-[10px] border bg-[#121212] p-8 transition-all duration-200 sm:p-10 lg:col-span-5 ${
                !corrected
                  ? "border-[#E28C8C] opacity-100"
                  : "border-[#2A2A2A] border-t-2 border-t-[#E28C8C]/70 opacity-75"
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[12.5px]">
                  <span className="font-medium text-[#E28C8C]">
                    Before · Plans v03
                  </span>
                  <span className="text-[#A3A3A0]">Outdated rule</span>
                </div>

                <p
                  className={`mt-6 text-[21px] leading-[1.48] tracking-[-0.012em] sm:text-[23px] ${
                    corrected
                      ? "text-[#B8B8B4] line-through decoration-[#E28C8C]/70"
                      : "text-[#F5F5F2]"
                  }`}
                >
                  “CSV and JSON conversation exports require the Growth plan.
                  Upgrade in Billing to enable downloads.”
                </p>
              </div>

              <div className="mt-8 border-t border-[#262626] pt-4">
                <button
                  type="button"
                  onClick={() => setCorrected(true)}
                  className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-[#E28C8C] transition-colors hover:text-[#F5F5F2]"
                >
                  <span>Improve this answer</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center crisp transition arrow */}
            <div
              aria-hidden="true"
              className="hidden items-center justify-center lg:col-span-2 lg:flex"
            >
              <div className="flex w-full items-center">
                <span className="h-px flex-1 bg-[#3A3A3A]" />
                <span
                  className={`mx-3 inline-flex h-11 w-11 items-center justify-center rounded-[6px] border transition-colors ${
                    corrected
                      ? "border-[#83C9A4] bg-[#181818] text-[#83C9A4]"
                      : "border-[#4A4A4A] bg-[#161616] text-[#F5F5F2]"
                  }`}
                >
                  <ArrowRight size={18} strokeWidth={1.75} />
                </span>
                <span className="h-px flex-1 bg-[#3A3A3A]" />
              </div>
            </div>

            {/* After: Corrected */}
            <div
              className={`flex flex-col justify-between rounded-[10px] border bg-[#151515] p-8 transition-all duration-200 sm:p-10 lg:col-span-5 ${
                corrected
                  ? "border-[#83C9A4] opacity-100"
                  : "border-[#2A2A2A] border-t-2 border-t-[#83C9A4]/60 opacity-70"
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[12.5px]">
                  <span className="font-medium text-[#83C9A4]">
                    After · Plans v04
                  </span>
                  <span className="text-[#83C9A4]">Checked · Release 05</span>
                </div>

                <p className="mt-6 text-[21px] leading-[1.48] tracking-[-0.012em] text-[#F5F5F2] sm:text-[23px]">
                  “Starter and Growth workspaces can both export conversations
                  as CSV or JSON from{" "}
                  <span className="border-b-2 border-[#83C9A4] pb-0.5 text-white">
                    Settings → Exports
                  </span>
                  . Exports are restricted to workspace owners.”
                </p>
              </div>

              <p className="mt-8 border-t border-[#2A2A2A] pt-4 font-mono text-[12.5px] text-[#83C9A4]">
                Saved as a linked regression check before publish
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Check before you ship — focused, high-contrast comparison & release pointer */}
      <section
        id="compare"
        aria-labelledby="evaluation-heading"
        className="mx-auto max-w-[1340px] scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="evaluation-heading"
              className="font-editorial text-[clamp(2.85rem,4.9vw,4.4rem)] leading-[0.99] tracking-[-0.022em] text-[#F5F5F2]"
            >
              Check before you ship.
            </h2>
            <p className="mt-4 text-[18px] leading-[1.55] text-[#B8B8B4]">
              Test changes before they reach your customers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setReleaseState((prev) => applyReleaseAction(prev, "05"))
              }
              aria-pressed={releaseState.liveRelease === "05"}
              className={`h-11 rounded-[6px] border px-5 text-[14px] font-medium transition-colors ${
                releaseState.liveRelease === "05"
                  ? "border-[#83C9A4] bg-[#1A2620] text-[#83C9A4]"
                  : "border-[#F5F5F2] bg-[#F5F5F2] text-[#080808] hover:bg-white"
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
              className="inline-flex h-11 items-center gap-2 rounded-[6px] border border-[#3E3E3E] bg-[#141414] px-5 text-[14px] text-[#F5F5F2] transition-colors hover:border-[#606060] hover:bg-[#1E1E1E]"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Rollback to 04</span>
            </button>
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[12px] border border-[#323232] bg-[#121212]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2C2C] bg-[#171717] px-6 py-4 sm:px-8">
            <div
              role="tablist"
              aria-label="Evaluation test cases"
              className="flex flex-wrap items-center gap-2"
            >
              {EVALUATION_CASES.slice(0, 2).map((item) => {
                const active = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCaseId(item.id)}
                    className={`rounded-[6px] border px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                      active
                        ? "border-[#555555] bg-[#242424] text-[#F5F5F2]"
                        : "border-transparent text-[#A3A3A0] hover:text-[#F5F5F2]"
                    }`}
                  >
                    {item.question}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[13px] font-medium text-[#83C9A4]">
              LIVE: RELEASE {releaseState.liveRelease}
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#2C2C2C] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-8 sm:p-10">
              <div className="flex items-center justify-between font-mono text-[12.5px]">
                <span className="text-[#B8B8B4]">Baseline · Release 04</span>
                <span className="text-[#8F8F8B]">{activeCase.sourceDelta}</span>
              </div>
              <p className="mt-4 text-[18.5px] leading-[1.65] text-[#B8B8B4]">
                {activeCase.baselineSummary}
              </p>
            </div>

            <div className="border-l-0 bg-[#171717] p-8 sm:p-10">
              <div className="flex items-center justify-between font-mono text-[12.5px]">
                <span className="font-medium text-[#83C9A4]">
                  Candidate · Release 05
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#83C9A4]">
                  <Check size={14} aria-hidden="true" />
                  Preliminary: {activeCase.preliminaryGrade}
                </span>
              </div>
              <p className="mt-4 text-[18.5px] leading-[1.65] text-[#F5F5F2]">
                {activeCase.candidateSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2C2C2C] bg-[#101010] px-6 py-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 font-mono text-[12.5px] text-[#B8B8B4]">
                Human verdict:
              </span>
              {VERDICT_OPTIONS.map((option) => {
                const chosen = verdicts[activeCase.id] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleVerdictSelect(option)}
                    aria-pressed={chosen}
                    className={`h-9 rounded-[6px] border px-3.5 text-[13px] font-medium transition-colors ${
                      chosen
                        ? "border-[#F5F5F2] bg-[#242424] text-[#F5F5F2]"
                        : "border-[#383838] bg-[#161616] text-[#C8C8C4] hover:border-[#595959] hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[12.5px] text-[#C8C8C4]">
              {verdicts[activeCase.id]
                ? formatVerdictStatus(verdicts, activeCase.id)
                : releaseState.lastActionNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
