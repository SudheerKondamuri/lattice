"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail, Send } from "lucide-react";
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

export function WorkflowAndDeploymentSections() {
  const [copied, setCopied] = useState(false);
  const [questionInput, setQuestionInput] = useState("");
  const [lastAsked, setLastAsked] = useState(
    "Can I export CSV on the Starter plan?",
  );
  const [reply, setReply] = useState<WidgetReply>(() =>
    resolveWidgetPreviewReply("Can I export CSV on the Starter plan?"),
  );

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
      {/* Section 14: Integrated architectural lifecycle */}
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className="mx-auto max-w-[1240px] scroll-mt-16 border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="workflow-heading"
              className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
            >
              A maintenance loop,
              <br />
              not a one-time setup.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-[16px] leading-[1.65] text-[#A1A1A1]">
              Documentation changes every week. Lattice links ingestion, live
              conversations, corrections, checks, and release pointers into one
              continuous cycle.
            </p>
          </div>
        </div>

        {/* Continuous hairline lattice diagram (horizontal spine on desktop, vertical spine on mobile) */}
        <div className="mt-14 border-y border-[#242424]">
          {/* Connected top architectural lattice track (desktop) */}
          <div
            aria-hidden="true"
            className="hidden border-b border-[#1E1E1E] lg:grid lg:grid-cols-6"
          >
            {WORKFLOW_STAGES.map((stage, idx) => (
              <div
                key={stage.index}
                className={`relative flex items-center px-5 py-3.5 ${
                  idx > 0 ? "border-l border-[#1E1E1E]" : ""
                }`}
              >
                <span className="inline-flex h-2 w-2 rounded-[1px] bg-[#F2F1ED]" />
                <span className="ml-3 h-px flex-1 bg-[#2A2A2A]" />
                {idx < WORKFLOW_STAGES.length - 1 ? (
                  <ArrowRight
                    size={12}
                    strokeWidth={1.6}
                    className="ml-2 text-[#5E5E5E]"
                  />
                ) : (
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.06em] text-[#777777]">
                    Loop
                  </span>
                )}
              </div>
            ))}
          </div>

          <ol className="grid grid-cols-1 divide-y divide-[#1E1E1E] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-6 lg:divide-x lg:divide-[#1E1E1E]">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <li
                key={stage.name}
                className={`flex flex-col justify-between p-5 sm:p-6 ${
                  idx >= 2 ? "sm:border-t sm:border-[#1E1E1E] lg:border-t-0" : ""
                } ${idx % 2 === 1 ? "sm:border-l sm:border-[#1E1E1E]" : ""}`}
              >
                <div>
                  <span className="font-mono text-[11.5px] text-[#777777] tabular-nums">
                    {stage.index}
                  </span>
                  <h3 className="mt-3 text-[19px] font-medium tracking-[-0.015em] text-[#F2F1ED]">
                    {stage.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A1A1A1]">
                    {stage.detail}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#1A1A1A] pt-3.5 font-mono text-[11px] leading-[1.45] text-[#777777]">
                  → {stage.linksTo}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 15: Deployment & Widget Preview */}
      <section
        aria-labelledby="deployment-heading"
        className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="max-w-[40rem]">
          <h2
            id="deployment-heading"
            className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
          >
            From workspace to website.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#A1A1A1] sm:text-[17px]">
            Embed one deferred script tag on your site. The widget mounts inside
            a sandboxed iframe, checks your allowlisted origins, and falls back
            to email handoff whenever a question goes beyond approved docs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Minimal monochrome embed code block */}
          <div className="flex flex-col justify-between rounded-[10px] border border-[#242424] bg-[#101010] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#242424] bg-[#0C0C0C] px-5 py-3.5">
                <span className="font-mono text-[12px] text-[#A1A1A1]">
                  index.html · embed snippet
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={
                    copied ? "Embed snippet copied" : "Copy embed snippet"
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[#2C2C2C] bg-[#151515] px-3 font-mono text-[11.5px] text-[#F2F1ED] transition-colors hover:border-[#444444] hover:bg-[#1E1E1E]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={13}
                        className="text-[#83C9A4]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-[1.85] text-[#D8D7D2]">
                <code>
                  <span className="text-[#777777]">&lt;script</span>
                  {"\n  "}
                  <span className="text-[#A1A1A1]">src</span>=
                  <span className="text-[#F2F1ED]">
                    &quot;https://YOUR_FRONTEND/lattice-widget.js&quot;
                  </span>
                  {"\n  "}
                  <span className="text-[#A1A1A1]">data-agent</span>=
                  <span className="text-[#F2F1ED]">
                    &quot;BACKEND_AGENT_UUID&quot;
                  </span>
                  {"\n  "}
                  <span className="text-[#A1A1A1]">defer</span>
                  {"\n"}
                  <span className="text-[#777777]">&gt;&lt;/script&gt;</span>
                </code>
              </pre>
            </div>

            <dl className="grid grid-cols-1 gap-4 border-t border-[#242424] bg-[#0C0C0C] px-6 py-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#777777]">
                  Isolation
                </dt>
                <dd className="mt-1 text-[13px] text-[#D8D7D2]">
                  Sandboxed iframe
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#777777]">
                  Access control
                </dt>
                <dd className="mt-1 text-[13px] text-[#D8D7D2]">
                  Allowlisted origins
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#777777]">
                  Sessions
                </dt>
                <dd className="mt-1 text-[13px] text-[#D8D7D2]">
                  Opaque visitor tokens
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Interactive website widget preview */}
          <div className="flex flex-col justify-between rounded-[10px] border border-[#242424] bg-[#101010] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#242424] bg-[#0C0C0C] px-5 py-3.5">
                <span className="text-[13.5px] font-medium text-[#F2F1ED]">
                  Acme Support
                </span>
                <span className="font-mono text-[11px] text-[#777777]">
                  Interactive widget preview
                </span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {/* Visitor message */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-[8px] border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-2.5 text-[14px] leading-[1.55] text-[#F2F1ED]">
                    {lastAsked}
                  </div>
                </div>

                {/* Widget grounded reply or email handoff */}
                <div className="max-w-[92%] rounded-[8px] border border-[#242424] bg-[#0B0B0B] px-4 py-3.5">
                  <p className="text-[14px] leading-[1.65] text-[#D8D7D2]">
                    {reply.answer}
                  </p>

                  {reply.grounded && reply.citation && (
                    <p className="mt-3 border-t border-[#1D1D1D] pt-2.5 font-mono text-[11.5px] text-[#83C9A4]">
                      Source: {reply.citation}
                    </p>
                  )}

                  {!reply.grounded && reply.handoffEmail && (
                    <div className="mt-3 flex items-center gap-2 border-t border-[#1D1D1D] pt-2.5 font-mono text-[11.5px] text-[#D6BA83]">
                      <Mail size={13} aria-hidden="true" />
                      <span>Email handoff ready → {reply.handoffEmail}</span>
                    </div>
                  )}
                </div>

                {/* Preset quick test prompts */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {PRESET_QUESTIONS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => askQuestion(preset)}
                      className="rounded-[6px] border border-[#242424] bg-[#0C0C0C] px-2.5 py-1.5 text-[12px] text-[#A1A1A1] transition-colors hover:border-[#3A3A3A] hover:text-[#F2F1ED]"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#242424] bg-[#0C0C0C] p-3.5"
            >
              <label htmlFor="widget-preview-input" className="sr-only">
                Ask the preview support widget a question
              </label>
              <input
                id="widget-preview-input"
                type="text"
                value={questionInput}
                onChange={(event) => setQuestionInput(event.target.value)}
                placeholder="Try asking a question or testing an undocumented topic…"
                className="h-10 flex-1 rounded-[6px] border border-[#242424] bg-[#080808] px-3.5 text-[13.5px] text-[#F2F1ED] placeholder:text-[#666666] focus:border-[#4A4A4A] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send preview question"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[#363636] bg-[#181818] text-[#F2F1ED] transition-colors hover:bg-[#242424]"
              >
                <Send size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
