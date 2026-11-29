"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, Mail } from "lucide-react";
import {
  INSPECTION_CITATIONS,
  KNOWLEDGE_SOURCES,
} from "@/components/landing/data";

export function KnowledgeAndInspectionSections() {
  const [selectedSourceId, setSelectedSourceId] = useState(
    KNOWLEDGE_SOURCES[0].id,
  );
  const [selectedCitationId, setSelectedCitationId] = useState<
    string | "handoff"
  >(INSPECTION_CITATIONS[0].id);

  const activeSource =
    KNOWLEDGE_SOURCES.find((item) => item.id === selectedSourceId) ??
    KNOWLEDGE_SOURCES[0];

  const activeCitation =
    selectedCitationId === "handoff"
      ? null
      : INSPECTION_CITATIONS.find((item) => item.id === selectedCitationId) ??
        INSPECTION_CITATIONS[0];

  return (
    <>
      {/* Section 10: Knowledge foundation */}
      <section
        aria-labelledby="knowledge-heading"
        className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-4">
            <h2
              id="knowledge-heading"
              className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
            >
              Start with what
              <br />
              you know.
            </h2>

            <p className="mt-5 text-[16px] leading-[1.65] text-[#A1A1A1]">
              Import websites and sitemaps with daily checking, upload PDFs with
              bounded OCR, or bring Markdown, plain text, and CSV/XLSX Q&A
              sheets. Every document is normalized into versioned passages you
              can inspect before it answers a single customer.
            </p>

            {/* Source selector list */}
            <div
              role="tablist"
              aria-label="Supported knowledge source types"
              className="mt-8 divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]"
            >
              {KNOWLEDGE_SOURCES.map((source) => {
                const selected = source.id === activeSource.id;
                return (
                  <button
                    key={source.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedSourceId(source.id)}
                    className={`flex w-full items-center justify-between py-4 text-left transition-colors duration-150 ${
                      selected
                        ? "text-[#F2F1ED]"
                        : "text-[#8A8A8A] hover:text-[#D5D4D0]"
                    }`}
                  >
                    <div>
                      <p className="text-[14.5px] font-medium">{source.label}</p>
                      <p className="mt-0.5 font-mono text-[11.5px] text-[#777777]">
                        {source.sourceType} · {source.version}
                      </p>
                    </div>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.6}
                      className={`transition-transform duration-150 ${
                        selected
                          ? "translate-x-0 text-[#F2F1ED]"
                          : "-translate-x-1 text-[#444444]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right custom technical transformation workbench */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[10px] border border-[#242424] bg-[#101010]">
              <div className="grid grid-cols-1 divide-y divide-[#242424] md:grid-cols-2 md:divide-x md:divide-y-0">
                {/* Raw source document */}
                <div className="bg-[#0C0C0C] p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                      Raw input
                    </span>
                    <span className="font-mono text-[11px] text-[#777777]">
                      {activeSource.sourceType}
                    </span>
                  </div>

                  <p className="mt-3 truncate font-mono text-[12.5px] text-[#D8D7D2]">
                    {activeSource.location}
                  </p>

                  <pre className="mt-5 overflow-x-auto rounded-[6px] border border-[#1E1E1E] bg-[#080808] p-4 font-mono text-[12px] leading-[1.7] text-[#A1A1A1]">
                    <code>{activeSource.rawPreview.join("\n")}</code>
                  </pre>

                  {activeSource.warning ? (
                    <div className="mt-4 flex items-start gap-2.5 rounded-[6px] border border-[#332B1D] bg-[#14110B] px-3.5 py-3 text-[12.5px] leading-[1.5] text-[#D6BA83]">
                      <AlertTriangle
                        size={14}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{activeSource.warning}</span>
                    </div>
                  ) : (
                    <p className="mt-4 font-mono text-[11.5px] text-[#777777]">
                      {activeSource.chunks} passages extracted · {activeSource.schedule}
                    </p>
                  )}
                </div>

                {/* Structured inspectable passage */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                      Indexed passage
                    </span>
                    <span className="font-mono text-[11px] text-[#83C9A4]">
                      {activeSource.authority}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-[12px] text-[#A1A1A1]">
                    {activeSource.extractedSection}
                  </p>

                  <div className="mt-4 border-l-2 border-[#F2F1ED] bg-[#161616] px-4 py-3.5">
                    <p className="text-[14px] font-medium text-[#F2F1ED]">
                      {activeSource.extractedHeading}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#D8D7D2]">
                      {activeSource.extractedPassage}
                    </p>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#1E1E1E] pt-5">
                    {activeSource.metadataPairs.map((pair) => (
                      <div key={pair.key}>
                        <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#777777]">
                          {pair.key}
                        </dt>
                        <dd className="mt-1 font-mono text-[12.5px] text-[#E4E3DF]">
                          {pair.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Answer inspection & source provenance */}
      <section
        aria-labelledby="inspection-heading"
        className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="max-w-[42rem]">
          <h2
            id="inspection-heading"
            className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
          >
            See where every answer comes from.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#A1A1A1] sm:text-[17px]">
            Select any citation to inspect the exact supporting passage and
            version. When a topic is not covered in approved documentation,
            Lattice hands off by email instead of improvising.
          </p>
        </div>

        {/* Interactive editorial inspection demonstration */}
        <div className="mt-12 grid grid-cols-1 border-y border-[#242424] lg:grid-cols-12">
          {/* Left: Support conversation */}
          <div className="py-8 lg:col-span-7 lg:border-r lg:border-[#242424] lg:pr-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11.5px] text-[#777777]">
                CUSTOMER DIALOGUE · LIVE CITATION INSPECTOR
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCitationId("c1")}
                  aria-pressed={selectedCitationId !== "handoff"}
                  className={`rounded-[6px] border px-3 py-1 text-[12px] transition-colors ${
                    selectedCitationId !== "handoff"
                      ? "border-[#363636] bg-[#1B1B1B] text-[#F2F1ED]"
                      : "border-[#242424] text-[#8A8A8A] hover:text-[#F2F1ED]"
                  }`}
                >
                  Grounded reply
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCitationId("handoff")}
                  aria-pressed={selectedCitationId === "handoff"}
                  className={`rounded-[6px] border px-3 py-1 text-[12px] transition-colors ${
                    selectedCitationId === "handoff"
                      ? "border-[#363636] bg-[#1B1B1B] text-[#F2F1ED]"
                      : "border-[#242424] text-[#8A8A8A] hover:text-[#F2F1ED]"
                  }`}
                >
                  Undocumented question
                </button>
              </div>
            </div>

            {selectedCitationId !== "handoff" ? (
              <div className="mt-7 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                    Question
                  </p>
                  <p className="mt-2 text-[17px] leading-[1.55] text-[#F2F1ED]">
                    Can we export chat transcripts on Starter, and can any
                    operator download them?
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                    Answer
                  </p>
                  <p className="mt-2 text-[16px] leading-[1.75] text-[#D8D7D2]">
                    Yes — Starter and Growth workspaces can both export
                    conversation transcripts in CSV or JSON from{" "}
                    <span className="text-[#F2F1ED]">Settings → Exports</span>{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedCitationId("c1")}
                      onMouseEnter={() => setSelectedCitationId("c1")}
                      aria-label="Inspect citation 1: Plans and exports v04"
                      aria-pressed={selectedCitationId === "c1"}
                      className={`mx-0.5 inline-flex items-center rounded-[4px] border px-1.5 py-0.5 font-mono text-[12px] leading-none transition-colors ${
                        selectedCitationId === "c1"
                          ? "border-[#83C9A4] bg-[#132019] text-[#83C9A4]"
                          : "border-[#303030] bg-[#151515] text-[#D8D7D2] hover:border-[#555555]"
                      }`}
                    >
                      [1]
                    </button>
                    . Downloading transcripts is restricted to workspace owners,
                    while operators can inspect threads and prepare draft
                    corrections{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedCitationId("c2")}
                      onMouseEnter={() => setSelectedCitationId("c2")}
                      aria-label="Inspect citation 2: Workspace permissions v03"
                      aria-pressed={selectedCitationId === "c2"}
                      className={`mx-0.5 inline-flex items-center rounded-[4px] border px-1.5 py-0.5 font-mono text-[12px] leading-none transition-colors ${
                        selectedCitationId === "c2"
                          ? "border-[#83C9A4] bg-[#132019] text-[#83C9A4]"
                          : "border-[#303030] bg-[#151515] text-[#D8D7D2] hover:border-[#555555]"
                      }`}
                    >
                      [2]
                    </button>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {INSPECTION_CITATIONS.map((cit) => {
                    const active = selectedCitationId === cit.id;
                    return (
                      <button
                        key={cit.id}
                        type="button"
                        onClick={() => setSelectedCitationId(cit.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-[6px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                          active
                            ? "border-[#F2F1ED] bg-[#181818] text-[#F2F1ED]"
                            : "border-[#242424] bg-[#101010] text-[#A1A1A1] hover:border-[#363636] hover:text-[#F2F1ED]"
                        }`}
                      >
                        <span className="text-[#83C9A4]">{cit.marker}</span>
                        <span>{cit.sourceTitle}</span>
                        <span className="text-[#777777]">{cit.version}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-7 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                    Question
                  </p>
                  <p className="mt-2 text-[17px] leading-[1.55] text-[#F2F1ED]">
                    Can you amend our custom MSA indemnity clause for Q3?
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#777777]">
                    Answer
                  </p>
                  <p className="mt-2 text-[16px] leading-[1.75] text-[#D8D7D2]">
                    I did not find an approved source covering custom contract
                    amendments. Share your email below and I will forward this
                    conversation summary to your support team directly.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Linked evidence provenance panel */}
          <div className="border-t border-[#242424] py-8 lg:col-span-5 lg:border-t-0 lg:pl-10">
            {activeCitation ? (
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11.5px] text-[#83C9A4]">
                    SOURCE PROVENANCE · {activeCitation.marker}
                  </span>
                  <span className="font-mono text-[11.5px] text-[#777777]">
                    {activeCitation.version} · {activeCitation.updatedAt}
                  </span>
                </div>

                <h3 className="mt-4 text-[20px] font-medium tracking-[-0.015em] text-[#F2F1ED]">
                  {activeCitation.sourceTitle}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[#777777]">
                  {activeCitation.sectionRef} · {activeCitation.authority}
                </p>

                <blockquote className="mt-6 border-l-2 border-[#83C9A4] bg-[#121614] px-4 py-4 text-[14.5px] leading-[1.7] text-[#E4E3DF]">
                  “{activeCitation.excerpt}”
                </blockquote>

                <p className="mt-5 font-mono text-[11.5px] text-[#777777]">
                  Highlighted text matched verbatim from immutable release
                  snapshot.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11.5px] text-[#D6BA83]">
                    NO APPROVED PASSAGE FOUND
                  </span>
                  <span className="font-mono text-[11.5px] text-[#777777]">
                    Email handoff
                  </span>
                </div>

                <div className="mt-5 rounded-[8px] border border-[#242424] bg-[#101010] p-5">
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#F2F1ED]">
                    <Mail
                      size={15}
                      strokeWidth={1.75}
                      className="text-[#D6BA83]"
                      aria-hidden="true"
                    />
                    <span>Handoff routed to support@acme.example</span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#A1A1A1]">
                    Includes the visitor’s contact address, full transcript, and
                    the page URL where the question originated — without
                    replacing your existing inbox.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
