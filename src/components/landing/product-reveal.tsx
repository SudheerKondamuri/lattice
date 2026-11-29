"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { INSPECTION_CITATIONS } from "@/components/landing/data";

export function ProductRevealSection() {
  const [selectedId, setSelectedId] = useState<string | "handoff">(
    INSPECTION_CITATIONS[0].id,
  );

  const activeCitation =
    selectedId === "handoff"
      ? null
      : INSPECTION_CITATIONS.find((item) => item.id === selectedId) ??
        INSPECTION_CITATIONS[0];

  return (
    <section
      id="product"
      aria-labelledby="meet-lattice-heading"
      className="mx-auto max-w-[1340px] scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2
          id="meet-lattice-heading"
          className="font-editorial text-[clamp(2.9rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.022em] text-[#F5F5F2]"
        >
          Meet Lattice.
        </h2>
        <p className="max-w-[27rem] text-[17.5px] leading-[1.55] text-[#B8B8B4] md:pb-1 md:text-right">
          Every customer reply tied to the exact source passage that produced
          it.
        </p>
      </div>

      {/* Large, crisp, high-contrast product demonstration */}
      <div className="mt-9 overflow-hidden rounded-[12px] border border-[#323232] bg-[#121212]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2C2C] bg-[#171717] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-[13px] text-[#B8B8B4]">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#83C9A4]"
              aria-hidden="true"
            />
            <span className="font-medium text-[#F5F5F2]">Acme Support</span>
            <span className="text-[#525252]">/</span>
            <span>Release 05</span>
          </div>

          <div
            role="group"
            aria-label="Switch customer scenario"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedId("c1")}
              aria-pressed={selectedId !== "handoff"}
              className={`rounded-[6px] border px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                selectedId !== "handoff"
                  ? "border-[#555555] bg-[#242424] text-[#F5F5F2]"
                  : "border-transparent text-[#A3A3A0] hover:text-[#F5F5F2]"
              }`}
            >
              Grounded answer
            </button>
            <button
              type="button"
              onClick={() => setSelectedId("handoff")}
              aria-pressed={selectedId === "handoff"}
              className={`rounded-[6px] border px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                selectedId === "handoff"
                  ? "border-[#555555] bg-[#242424] text-[#F5F5F2]"
                  : "border-transparent text-[#A3A3A0] hover:text-[#F5F5F2]"
              }`}
            >
              Undocumented question
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#2C2C2C] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left: Enlarged customer conversation */}
          <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
            {selectedId !== "handoff" ? (
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[12px] text-[#8F8F8B]">
                    Customer
                  </p>
                  <p className="mt-2.5 text-[22px] font-normal leading-[1.42] tracking-[-0.015em] text-[#F5F5F2] sm:text-[26px]">
                    Can I export conversation transcripts on Starter, and who on
                    our team can download them?
                  </p>
                </div>

                <div className="border-l-2 border-[#4A4A4A] pl-5 sm:pl-6">
                  <p className="font-mono text-[12px] text-[#83C9A4]">
                    Lattice · Cited reply
                  </p>
                  <p className="mt-3 text-[18.5px] leading-[1.68] text-[#ECECE8] sm:text-[20px]">
                    Yes — Starter and Growth workspaces can export full
                    conversation transcripts in CSV or JSON from{" "}
                    <span className="font-medium text-white">
                      Settings → Exports
                    </span>{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedId("c1")}
                      onMouseEnter={() => setSelectedId("c1")}
                      aria-label="Inspect citation 1: Plans and exports v04"
                      aria-pressed={selectedId === "c1"}
                      className={`mx-0.5 inline-flex items-center rounded-[4px] border px-2 py-0.5 font-mono text-[13.5px] leading-none transition-colors ${
                        selectedId === "c1"
                          ? "border-[#83C9A4] bg-[#1B2B22] text-[#83C9A4]"
                          : "border-[#4A4A4A] bg-[#1F1F1F] text-[#F5F5F2] hover:border-[#707070]"
                      }`}
                    >
                      [1]
                    </button>
                    . Downloading exports is restricted to workspace owners{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedId("c2")}
                      onMouseEnter={() => setSelectedId("c2")}
                      aria-label="Inspect citation 2: Workspace permissions v03"
                      aria-pressed={selectedId === "c2"}
                      className={`mx-0.5 inline-flex items-center rounded-[4px] border px-2 py-0.5 font-mono text-[13.5px] leading-none transition-colors ${
                        selectedId === "c2"
                          ? "border-[#83C9A4] bg-[#1B2B22] text-[#83C9A4]"
                          : "border-[#4A4A4A] bg-[#1F1F1F] text-[#F5F5F2] hover:border-[#707070]"
                      }`}
                    >
                      [2]
                    </button>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {INSPECTION_CITATIONS.map((cit) => {
                    const active = selectedId === cit.id;
                    return (
                      <button
                        key={cit.id}
                        type="button"
                        onClick={() => setSelectedId(cit.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-[6px] border px-4 py-2 font-mono text-[13px] transition-colors ${
                          active
                            ? "border-[#F5F5F2] bg-[#222222] text-[#F5F5F2]"
                            : "border-[#343434] bg-[#171717] text-[#B8B8B4] hover:border-[#555555] hover:text-[#F5F5F2]"
                        }`}
                      >
                        <span className="text-[#83C9A4]">{cit.marker}</span>
                        <span>{cit.sourceTitle}</span>
                        <span className="text-[#8F8F8B]">{cit.version}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[12px] text-[#8F8F8B]">
                    Customer
                  </p>
                  <p className="mt-2.5 text-[22px] font-normal leading-[1.42] tracking-[-0.015em] text-[#F5F5F2] sm:text-[26px]">
                    Can you amend our custom MSA indemnity clause for Q3?
                  </p>
                </div>

                <div className="border-l-2 border-[#D6BA83] pl-5 sm:pl-6">
                  <p className="font-mono text-[12px] text-[#D6BA83]">
                    Lattice · Email handoff
                  </p>
                  <p className="mt-3 text-[18.5px] leading-[1.68] text-[#ECECE8] sm:text-[20px]">
                    I did not find an approved source covering custom contract
                    amendments. Share your email and I will forward this thread
                    directly to the support team.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Crisp illuminated supporting passage */}
          <div className="flex flex-col justify-between bg-[#161616] p-7 sm:p-10 lg:col-span-5 lg:p-12">
            {activeCitation ? (
              <div>
                <div className="flex items-center justify-between font-mono text-[12.5px]">
                  <span className="text-[#83C9A4]">
                    {activeCitation.marker} Supporting passage
                  </span>
                  <span className="text-[#B8B8B4]">
                    {activeCitation.version} · {activeCitation.authority}
                  </span>
                </div>

                <h3 className="mt-5 text-[24px] font-medium tracking-[-0.015em] text-[#F5F5F2]">
                  {activeCitation.sourceTitle}
                </h3>
                <p className="mt-1 font-mono text-[13px] text-[#A3A3A0]">
                  {activeCitation.sectionRef}
                </p>

                <blockquote className="mt-7 rounded-[8px] border border-[#2F2F2F] border-l-2 border-l-[#83C9A4] bg-[#1D1D1D] p-6 text-[16.5px] leading-[1.7] text-[#F5F5F2]">
                  “{activeCitation.excerpt}”
                </blockquote>
              </div>
            ) : (
              <div>
                <span className="font-mono text-[12.5px] text-[#D6BA83]">
                  No approved source
                </span>

                <h3 className="mt-5 flex items-center gap-2.5 text-[23px] font-medium tracking-[-0.015em] text-[#F5F5F2]">
                  <Mail
                    size={20}
                    className="text-[#D6BA83]"
                    aria-hidden="true"
                  />
                  <span>support@acme.example</span>
                </h3>

                <p className="mt-4 text-[16.5px] leading-[1.68] text-[#D2D2CE]">
                  Forwards the customer’s email, question, and transcript to
                  your existing support inbox — without guessing or replacing
                  your helpdesk.
                </p>
              </div>
            )}

            <p className="mt-8 border-t border-[#2C2C2C] pt-4 font-mono text-[12px] text-[#8F8F8B]">
              Illustrative workspace preview · Select citations to inspect
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
