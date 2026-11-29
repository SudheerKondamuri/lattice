"use client";

import { useState } from "react";
import { Check, FileText, Globe, Sheet } from "lucide-react";

type WorkspaceTab = "evidence" | "correction" | "release";

const WORKSPACE_TABS: Array<{ id: WorkspaceTab; label: string }> = [
  { id: "evidence", label: "Answer & evidence" },
  { id: "correction", label: "Linked correction" },
  { id: "release", label: "Release 05 check" },
];

const WORKSPACE_SOURCES = [
  {
    title: "Plans & exports",
    meta: "Website · v04 · Primary",
    icon: Globe,
    active: true,
  },
  {
    title: "Workspace permissions",
    meta: "Website · v03 · Primary",
    icon: Globe,
    active: true,
  },
  {
    title: "Workspace migration guide",
    meta: "PDF · v03 · 1 OCR notice",
    icon: FileText,
    active: false,
  },
  {
    title: "Support policy Q&A",
    meta: "XLSX · v02 · 38 rows",
    icon: Sheet,
    active: false,
  },
];

export function ProductRevealSection() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("evidence");

  return (
    <section
      id="product"
      aria-labelledby="meet-lattice-heading"
      className="mx-auto max-w-[1240px] scroll-mt-16 border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
    >
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2
            id="meet-lattice-heading"
            className="font-editorial text-[clamp(2.75rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] text-[#F2F1ED]"
          >
            Meet Lattice.
          </h2>
        </div>
        <div className="lg:col-span-6 lg:pb-1.5">
          <p className="max-w-[34rem] text-[16px] leading-[1.65] text-[#A1A1A1] sm:text-[17px]">
            One calm workspace connecting your knowledge sources, customer
            conversations, corrections, and staged releases — so every answer
            can be traced back to the exact passage that produced it.
          </p>
        </div>
      </div>

      {/* Art-directed dark workspace frame */}
      <div className="mt-12 overflow-hidden rounded-[10px] border border-[#242424] bg-[#101010]">
        {/* Top workspace bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] bg-[#0D0D0D] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 font-mono text-[12px] text-[#A1A1A1]">
            <span className="text-[#F2F1ED]">acme-support</span>
            <span className="text-[#363636]">/</span>
            <span>release-05</span>
            <span className="hidden text-[#363636] sm:inline">·</span>
            <span className="hidden text-[#777777] sm:inline">
              Illustrative workspace demonstration
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Workspace preview views"
            className="flex items-center gap-1 rounded-[6px] border border-[#242424] bg-[#080808] p-1"
          >
            {WORKSPACE_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[4px] px-3 py-1.5 text-[12.5px] transition-colors duration-150 ${
                    selected
                      ? "bg-[#1B1B1B] text-[#F2F1ED]"
                      : "text-[#777777] hover:text-[#D0CFCB]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-pane workspace body */}
        <div className="grid grid-cols-1 divide-y divide-[#242424] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left rail: Knowledge sources */}
          <div className="bg-[#0D0D0D] p-5 sm:p-6 lg:col-span-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                Indexed sources
              </p>
              <span className="font-mono text-[11px] text-[#777777] tabular-nums">
                4 active
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {WORKSPACE_SOURCES.map((source) => {
                const Icon = source.icon;
                return (
                  <li
                    key={source.title}
                    className={`rounded-[6px] border px-3 py-2.5 ${
                      source.active
                        ? "border-[#2F2F2F] bg-[#151515]"
                        : "border-transparent bg-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <Icon
                        size={14}
                        strokeWidth={1.6}
                        className="mt-0.5 shrink-0 text-[#777777]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-[#F2F1ED]">
                          {source.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[#777777]">
                          {source.meta}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-[#1F1F1F] pt-4">
              <p className="font-mono text-[11px] text-[#777777]">
                Daily website check
              </p>
              <p className="mt-1 text-[12.5px] text-[#A1A1A1]">
                Last verified 06:00 UTC · 0 broken URLs
              </p>
            </div>
          </div>

          {/* Center pane: Conversation turn */}
          <div className="p-5 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#1E1E1E] pb-3.5">
              <span className="font-mono text-[11.5px] text-[#777777]">
                CONVERSATION #418 · WEBSITE WIDGET
              </span>
              <span className="font-mono text-[11.5px] text-[#83C9A4]">
                Grounded · 2 citations
              </span>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                  Visitor
                </p>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#F2F1ED]">
                  Can I export our conversation transcripts on the Starter plan,
                  and who on our team is allowed to run an export?
                </p>
              </div>

              <div className="border-l border-[#363636] pl-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                  Lattice · Release 05
                </p>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#D8D7D2]">
                  Yes. Both Starter and Growth workspaces can export full
                  conversation transcripts in CSV or JSON from{" "}
                  <span className="text-[#F2F1ED]">Settings → Exports</span>{" "}
                  <span className="font-mono text-[12px] text-[#83C9A4]">
                    [1]
                  </span>
                  . Running an export is restricted to workspace owners{" "}
                  <span className="font-mono text-[12px] text-[#83C9A4]">
                    [2]
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1E1E] pt-4 text-[12.5px] text-[#A1A1A1]">
              <span className="font-mono text-[11.5px] text-[#777777]">
                Fallback: support@acme.example
              </span>
              <span className="font-mono text-[11.5px] text-[#A1A1A1]">
                Origin: app.acme.example
              </span>
            </div>
          </div>

          {/* Right pane: Dynamic inspector */}
          <div className="bg-[#0D0D0D] p-5 sm:p-6 lg:col-span-4">
            {activeTab === "evidence" && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Retrieved evidence
                </p>

                <div className="mt-4 space-y-4">
                  <div className="rounded-[6px] border border-[#242424] bg-[#141414] p-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#F2F1ED]">[1] Plans & exports</span>
                      <span className="text-[#777777]">v04 · Authoritative</span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#C8C7C3]">
                      “Starter and Growth workspaces can export full
                      conversation transcripts in CSV or JSON from Settings →
                      Exports.”
                    </p>
                  </div>

                  <div className="rounded-[6px] border border-[#242424] bg-[#141414] p-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#F2F1ED]">
                        [2] Workspace permissions
                      </span>
                      <span className="text-[#777777]">v03 · Authoritative</span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#C8C7C3]">
                      “Transcript exports and origin allowlist changes are
                      restricted to workspace owners.”
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "correction" && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Correction history · #418
                </p>

                <div className="mt-4 space-y-3.5">
                  <div className="rounded-[6px] border border-[#2B2020] bg-[#151111] p-3.5">
                    <p className="font-mono text-[11px] text-[#E28C8C]">
                      Replaced · Plans & exports v03
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A1A1A1] line-through decoration-[#5E3A3A]">
                      CSV and JSON transcript downloads require an active Growth
                      subscription.
                    </p>
                  </div>

                  <div className="rounded-[6px] border border-[#1E2E26] bg-[#101613] p-3.5">
                    <p className="font-mono text-[11px] text-[#83C9A4]">
                      Approved snippet · v04
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#E4E3DF]">
                      Starter and Growth workspaces can both export full
                      transcripts as CSV or JSON. Restricted to workspace owners.
                    </p>
                  </div>

                  <p className="font-mono text-[11.5px] text-[#777777]">
                    Saved as linked regression case · rerun before publish
                  </p>
                </div>
              </div>
            )}

            {activeTab === "release" && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                  Release 05 snapshot checks
                </p>

                <ul className="mt-4 divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
                  <li className="flex items-center justify-between py-3 text-[13px]">
                    <span className="text-[#D8D7D2]">Starter export access</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#83C9A4]">
                      <Check size={13} aria-hidden="true" />
                      Verified
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-3 text-[13px]">
                    <span className="text-[#D8D7D2]">Owner-only restriction</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#83C9A4]">
                      <Check size={13} aria-hidden="true" />
                      Verified
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-3 text-[13px]">
                    <span className="text-[#D8D7D2]">Deleted 2024 SLA PDF</span>
                    <span className="font-mono text-[11.5px] text-[#A1A1A1]">
                      Ineligible
                    </span>
                  </li>
                </ul>

                <p className="mt-4 text-[13px] leading-[1.6] text-[#A1A1A1]">
                  Human verdicts stay separate from preliminary grading. Release
                  04 remains pinned for instant rollback.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
