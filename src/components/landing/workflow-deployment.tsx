"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import {
  resolveWidgetPreviewReply,
  WIDGET_EMBED_SNIPPET,
  WORKFLOW_STAGES,
  type WidgetReply,
} from "@/components/landing/data";

const PRESET_QUESTIONS = [
  "Can I export CSV on Starter?",
  "Who can edit allowed origins?",
  "Can you amend our custom contract?",
];

// Coordinates for a substantial 2-tier continuous architectural lattice circuit:
// Top rail: 01 Import -> 02 Inspect -> 03 Answer
// Bottom return rail: 06 Publish <- 05 Check <- 04 Correct
const NODE_POSITIONS = [
  { x: 200, y: 105 }, // 01 Import
  { x: 600, y: 105 }, // 02 Inspect
  { x: 1000, y: 105 }, // 03 Answer
  { x: 1000, y: 315 }, // 04 Correct
  { x: 600, y: 315 }, // 05 Check
  { x: 200, y: 315 }, // 06 Publish
];

export function WorkflowAndDeploymentSections() {
  const [activeStageIdx, setActiveStageIdx] = useState(3);
  const [copied, setCopied] = useState(false);
  const [questionInput, setQuestionInput] = useState("");
  const [lastAsked, setLastAsked] = useState(
    "Can I export CSV on the Starter plan?",
  );
  const [reply, setReply] = useState<WidgetReply>(() =>
    resolveWidgetPreviewReply("Can I export CSV on the Starter plan?"),
  );

  const activeStage = WORKFLOW_STAGES[activeStageIdx] ?? WORKFLOW_STAGES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WIDGET_EMBED_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const askQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLastAsked(trimmed);
    setReply(resolveWidgetPreviewReply(trimmed));
    setQuestionInput("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    askQuestion(questionInput);
  };

  return (
    <>
      {/* Built to keep improving — Substantial Architectural Lattice Loop Diagram */}
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className="mx-auto max-w-[1340px] scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="workflow-heading"
            className="font-editorial text-[clamp(2.85rem,4.9vw,4.4rem)] leading-[0.99] tracking-[-0.022em] text-[#F5F5F2]"
          >
            Built to keep improving.
          </h2>
          <p className="text-[18px] leading-[1.55] text-[#B8B8B4] md:pb-1">
            One continuous cycle, from knowledge to release.
          </p>
        </div>

        {/* Substantial, high-contrast continuous architectural lattice loop */}
        <div className="mt-10 overflow-hidden rounded-[12px] border border-[#303030] bg-[#111111] p-6 sm:p-10">
          {/* Desktop / Tablet architectural loop schematic */}
          <div className="relative hidden md:block">
            <svg
              viewBox="0 0 1200 420"
              fill="none"
              aria-hidden="true"
              className="block h-auto w-full"
            >
              {/* Outer structural architectural frame truss */}
              <rect
                x="110"
                y="62"
                width="980"
                height="296"
                rx="18"
                stroke="#272727"
                strokeWidth="1.5"
              />
              {/* Main continuous directional loop conduit */}
              <rect
                x="200"
                y="105"
                width="800"
                height="210"
                rx="8"
                stroke="#525252"
                strokeWidth="2.5"
              />
              {/* Subtle internal architectural cross-lattice diagonal bracing */}
              <line x1="200" y1="105" x2="600" y2="315" stroke="#242424" strokeWidth="1.25" />
              <line x1="600" y1="105" x2="200" y2="315" stroke="#242424" strokeWidth="1.25" />
              <line x1="600" y1="105" x2="1000" y2="315" stroke="#242424" strokeWidth="1.25" />
              <line x1="1000" y1="105" x2="600" y2="315" stroke="#242424" strokeWidth="1.25" />

              {/* Bold directional flow chevrons around the continuous clockwise circuit */}
              {/* Top: Import -> Inspect -> Answer */}
              <path d="M 392 97 L 406 105 L 392 113" stroke="#B8B8B4" strokeWidth="2.2" />
              <path d="M 792 97 L 806 105 L 792 113" stroke="#B8B8B4" strokeWidth="2.2" />
              {/* Right vertical descent: Answer -> Correct */}
              <path d="M 992 203 L 1000 217 L 1008 203" stroke="#B8B8B4" strokeWidth="2.2" />
              {/* Bottom return: Correct -> Check -> Publish */}
              <path d="M 808 307 L 794 315 L 808 323" stroke="#B8B8B4" strokeWidth="2.2" />
              <path d="M 408 307 L 394 315 L 408 323" stroke="#B8B8B4" strokeWidth="2.2" />
              {/* Left vertical return: Publish -> Import (continuous loop) */}
              <path d="M 192 217 L 200 203 L 208 217" stroke="#83C9A4" strokeWidth="2.4" />

              {/* Highlight active segment connector */}
              {(() => {
                const curr = NODE_POSITIONS[activeStageIdx];
                const next = NODE_POSITIONS[(activeStageIdx + 1) % 6];
                return (
                  <line
                    x1={curr.x}
                    y1={curr.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="#F5F5F2"
                    strokeWidth="3"
                  />
                );
              })()}

              {/* Center architectural readout plaque */}
              <rect
                x="315"
                y="160"
                width="570"
                height="100"
                rx="8"
                fill="#151515"
                stroke="#3A3A3A"
                strokeWidth="1.5"
              />

              {/* Precision machined medallions at each of the 6 stages */}
              {WORKFLOW_STAGES.map((stage, idx) => {
                const pos = NODE_POSITIONS[idx];
                const isActive = idx === activeStageIdx;
                return (
                  <g key={stage.name}>
                    <rect
                      x={pos.x - 94}
                      y={pos.y - 28}
                      width={188}
                      height={56}
                      rx="7"
                      fill={isActive ? "#F5F5F2" : "#181818"}
                      stroke={isActive ? "#F5F5F2" : "#4A4A4A"}
                      strokeWidth="1.75"
                    />
                    <text
                      x={pos.x - 68}
                      y={pos.y + 5}
                      fill={isActive ? "#525252" : "#8F8F8B"}
                      fontSize="13"
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {stage.index}
                    </text>
                    <text
                      x={pos.x - 36}
                      y={pos.y + 6}
                      fill={isActive ? "#080808" : "#F5F5F2"}
                      fontSize="19"
                      fontWeight="500"
                      fontFamily="var(--font-geist-sans), sans-serif"
                    >
                      {stage.name}
                    </text>
                  </g>
                );
              })}

              {/* Live center readout text rendered completely across 1-2 clean lines */}
              {(() => {
                const words = activeStage.detail.split(" ");
                const lines: string[] = [];
                let current = "";
                for (const word of words) {
                  const candidate = current ? `${current} ${word}` : word;
                  if (candidate.length > 58 && current) {
                    lines.push(current);
                    current = word;
                  } else {
                    current = candidate;
                  }
                }
                if (current) lines.push(current);

                return (
                  <>
                    <text
                      x="600"
                      y="191"
                      textAnchor="middle"
                      fill="#83C9A4"
                      fontSize="12.5"
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {`${activeStage.index} · ${activeStage.name.toUpperCase()}  →  ${activeStage.linksTo.toUpperCase()}`}
                    </text>
                    {lines.slice(0, 2).map((line, lineIdx) => (
                      <text
                        key={lineIdx}
                        x="600"
                        y={218 + lineIdx * 22}
                        textAnchor="middle"
                        fill="#ECECE8"
                        fontSize="14.5"
                        fontFamily="var(--font-geist-sans), sans-serif"
                      >
                        {line}
                      </text>
                    ))}
                  </>
                );
              })()}
            </svg>

            {/* Accessible interactive stage selector bar synced with the architectural diagram */}
            <div
              role="tablist"
              aria-label="Lattice maintenance lifecycle"
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5 border-t border-[#262626] pt-6"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "border-[#F5F5F2] bg-[#222222] text-[#F5F5F2]"
                        : "border-[#2F2F2F] bg-[#161616] text-[#B8B8B4] hover:border-[#4D4D4D] hover:text-[#F5F5F2]"
                    }`}
                  >
                    <span className="font-mono text-[11.5px] text-[#8F8F8B]">
                      {stage.index}
                    </span>
                    <span>{stage.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile compact connected stage loop */}
          <div className="md:hidden">
            <div
              role="tablist"
              aria-label="Lattice maintenance lifecycle mobile"
              className="grid grid-cols-2 gap-2.5"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`flex items-center justify-between rounded-[6px] border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? "border-[#F5F5F2] bg-[#F5F5F2] text-[#080808]"
                        : "border-[#323232] bg-[#171717] text-[#F5F5F2]"
                    }`}
                  >
                    <span className="text-[15px] font-medium">
                      {stage.name}
                    </span>
                    <span
                      className={`font-mono text-[11.5px] ${
                        isActive ? "text-[#525252]" : "text-[#8F8F8B]"
                      }`}
                    >
                      {stage.index}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-[8px] border border-[#2F2F2F] bg-[#171717] p-4">
              <p className="font-mono text-[12px] text-[#83C9A4]">
                {activeStage.index} · {activeStage.name}
              </p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#F5F5F2]">
                {activeStage.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready for your website — Enlarged, crisp embed snippet & live customer widget */}
      <section
        aria-labelledby="deployment-heading"
        className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="deployment-heading"
            className="font-editorial text-[clamp(2.85rem,4.9vw,4.4rem)] leading-[0.99] tracking-[-0.022em] text-[#F5F5F2]"
          >
            Ready for your website.
          </h2>
          <p className="text-[18px] leading-[1.55] text-[#B8B8B4] md:pb-1">
            Embed Lattice directly into your website.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left: Enlarged, effortlessly readable embed snippet */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#323232] bg-[#121212] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#2C2C2C] bg-[#171717] px-6 py-4">
                <span className="font-mono text-[13px] font-medium text-[#D2D2CE]">
                  index.html
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={
                    copied ? "Embed snippet copied" : "Copy embed snippet"
                  }
                  className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-[#444444] bg-[#202020] px-3.5 font-mono text-[12.5px] font-medium text-[#F5F5F2] transition-colors hover:border-[#666666] hover:bg-[#2A2A2A]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={14}
                        className="text-[#83C9A4]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-7 font-mono text-[14.5px] leading-[2] text-[#ECECE8] sm:p-9 sm:text-[15.5px]">
                <code>
                  <span className="text-[#8F8F8B]">&lt;script</span>
                  {"\n  "}
                  <span className="text-[#B8B8B4]">src</span>=
                  <span className="text-[#F5F5F2]">
                    &quot;https://YOUR_FRONTEND/lattice-widget.js&quot;
                  </span>
                  {"\n  "}
                  <span className="text-[#B8B8B4]">data-agent</span>=
                  <span className="text-[#F5F5F2]">
                    &quot;BACKEND_AGENT_UUID&quot;
                  </span>
                  {"\n  "}
                  <span className="text-[#B8B8B4]">defer</span>
                  {"\n"}
                  <span className="text-[#8F8F8B]">&gt;&lt;/script&gt;</span>
                </code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#2C2C2C] bg-[#161616] px-6 py-4 font-mono text-[12.5px] text-[#B8B8B4] sm:px-8">
              <span>Sandboxed iframe</span>
              <span className="text-[#525252]">·</span>
              <span>Allowlisted origins</span>
              <span className="text-[#525252]">·</span>
              <span>Email handoff</span>
            </div>
          </div>

          {/* Right: Enlarged, crisp interactive website widget */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#323232] bg-[#121212] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#2C2C2C] bg-[#171717] px-6 py-4">
                <span className="text-[15px] font-medium text-[#F5F5F2]">
                  Acme Support
                </span>
                <span className="font-mono text-[12px] text-[#83C9A4]">
                  Live widget preview
                </span>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-[8px] border border-[#3E3E3E] bg-[#202020] px-4.5 py-3 text-[15.5px] leading-[1.55] text-[#F5F5F2]">
                    {lastAsked}
                  </div>
                </div>

                <div className="max-w-[94%] rounded-[8px] border border-[#303030] bg-[#181818] px-5 py-4.5">
                  <p className="text-[15.5px] leading-[1.68] text-[#F5F5F2]">
                    {reply.answer}
                  </p>

                  {reply.grounded && reply.citation && (
                    <p className="mt-3.5 border-t border-[#2A2A2A] pt-3 font-mono text-[12.5px] text-[#83C9A4]">
                      Cited: {reply.citation}
                    </p>
                  )}

                  {!reply.grounded && reply.handoffEmail && (
                    <div className="mt-3.5 flex items-center gap-2 border-t border-[#2A2A2A] pt-3 font-mono text-[12.5px] text-[#D6BA83]">
                      <Mail size={14} aria-hidden="true" />
                      <span>Email handoff → {reply.handoffEmail}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {PRESET_QUESTIONS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => askQuestion(preset)}
                      className="rounded-[6px] border border-[#343434] bg-[#171717] px-3.5 py-2 text-[13px] text-[#D2D2CE] transition-colors hover:border-[#555555] hover:text-white"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2.5 border-t border-[#2C2C2C] bg-[#161616] p-4"
            >
              <label htmlFor="widget-preview-input" className="sr-only">
                Ask the preview support widget a question
              </label>
              <input
                id="widget-preview-input"
                type="text"
                value={questionInput}
                onChange={(event) => setQuestionInput(event.target.value)}
                placeholder="Ask about exports, origins, or an undocumented topic…"
                className="h-11 flex-1 rounded-[6px] border border-[#383838] bg-[#0B0B0B] px-4 text-[14.5px] text-[#F5F5F2] placeholder:text-[#888884] focus:border-[#666666] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send preview question"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-[#4A4A4A] bg-[#222222] text-[#F5F5F2] transition-colors hover:bg-[#2E2E2E]"
              >
                <Send size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
