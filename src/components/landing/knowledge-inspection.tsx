"use client";

import Image from "next/image";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { KNOWLEDGE_SOURCES } from "@/components/landing/data";
import knowledgeArchSculpture from "@/assets/images/lattice_knowledge_arch_1795940335197.jpg";

export function KnowledgeAndInspectionSections() {
  const [selectedSourceId, setSelectedSourceId] = useState(
    KNOWLEDGE_SOURCES[0].id,
  );

  const activeSource =
    KNOWLEDGE_SOURCES.find((item) => item.id === selectedSourceId) ??
    KNOWLEDGE_SOURCES[0];

  return (
    <section
      aria-labelledby="knowledge-heading"
      className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Dominant architectural smoked-glass & titanium visual — static SSR reliable */}
        <div className="relative lg:col-span-7">
          <div className="relative w-full overflow-hidden bg-[#080808]">
            <Image
              src={knowledgeArchSculpture}
              alt="Translucent smoked optical glass planes slotted into a brushed titanium lattice truss symbolizing structured, inspectable knowledge"
              width={780}
              height={585}
              sizes="(max-width: 1024px) 100vw, 780px"
              referrerPolicy="no-referrer"
              className="block h-auto w-full brightness-[1.1] contrast-[1.05] select-none"
            />
            <div
              aria-hidden="true"
              className="lattice-edge-vignette-knowledge pointer-events-none absolute inset-0"
            />
          </div>
        </div>

        {/* Crisp editorial copy + high-contrast interactive source switcher */}
        <div className="lg:col-span-5">
          <h2
            id="knowledge-heading"
            className="font-editorial text-[clamp(2.85rem,4.9vw,4.4rem)] leading-[0.99] tracking-[-0.022em] text-[#F5F5F2]"
          >
            Knowledge,
            <br />
            connected.
          </h2>

          <p className="mt-4 text-[18px] leading-[1.55] text-[#B8B8B4]">
            Turn your documents into inspectable knowledge.
          </p>

          <div
            role="tablist"
            aria-label="Supported knowledge source types"
            className="mt-8 flex flex-wrap gap-2.5"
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
                  className={`rounded-[6px] border px-4 py-2 text-[14px] font-medium transition-colors duration-150 ${
                    selected
                      ? "border-[#F5F5F2] bg-[#1F1F1F] text-[#F5F5F2]"
                      : "border-[#323232] bg-[#121212] text-[#B8B8B4] hover:border-[#555555] hover:text-[#F5F5F2]"
                  }`}
                >
                  {source.sourceType}
                </button>
              );
            })}
          </div>

          <div className="mt-7 rounded-[8px] border border-[#2C2C2C] border-l-2 border-l-[#F5F5F2] bg-[#131313] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12.5px]">
              <span className="font-medium text-[#F5F5F2]">
                {activeSource.label}
              </span>
              <span className="text-[#83C9A4]">
                {activeSource.version} · {activeSource.authority}
              </span>
            </div>

            <p className="mt-3.5 text-[16px] leading-[1.68] text-[#ECECE8]">
              “{activeSource.extractedPassage}”
            </p>

            {activeSource.warning ? (
              <p className="mt-4 inline-flex items-start gap-2 text-[13.5px] leading-[1.5] text-[#D6BA83]">
                <AlertTriangle
                  size={15}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{activeSource.warning}</span>
              </p>
            ) : (
              <p className="mt-4 font-mono text-[12.5px] text-[#8F8F8B]">
                {activeSource.extractedSection} · {activeSource.schedule}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
