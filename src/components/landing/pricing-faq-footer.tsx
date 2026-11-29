"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Mark } from "@/components/brand";
import { FAQ_ENTRIES, PRICING_PLANS } from "@/components/landing/data";
import closingSculpture from "@/assets/images/lattice_sculpture_closing_1795936524789.jpg";

export function PricingFaqAndFooterSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ENTRIES[0].id);

  return (
    <>
      {/* Section 16: Simple, predictable pricing */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="mx-auto max-w-[1240px] scroll-mt-16 border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              id="pricing-heading"
              className="font-editorial text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.03] tracking-[-0.02em] text-[#F2F1ED]"
            >
              Simple, predictable pricing.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pb-1">
            <p className="max-w-[34rem] text-[16px] leading-[1.65] text-[#A1A1A1]">
              Metered by completed customer AI replies, quality-check cases, and
              indexed source pages. Inspection, comparison, corrections, and
              branding removal are included on both plans.
            </p>
          </div>
        </div>

        {/* Clean 2-column architectural comparison */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[10px] border border-[#242424] bg-[#101010] lg:grid-cols-2 lg:divide-x lg:divide-[#242424]">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between p-7 sm:p-10 ${
                index === 1
                  ? "border-t border-[#242424] bg-[#131313] lg:border-t-0"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#F2F1ED]">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-editorial text-[48px] leading-none tracking-[-0.02em] text-[#F2F1ED] tabular-nums">
                      {plan.price}
                    </span>
                    <span className="font-mono text-[12px] text-[#777777]">
                      {plan.cadence}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-[#A1A1A1]">
                  {plan.summary}
                </p>

                <dl className="mt-8 divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
                  {plan.allowances.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-[14px]"
                    >
                      <dt className="text-[#A1A1A1]">{row.label}</dt>
                      <dd className="font-mono text-[13px] text-[#F2F1ED] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8">
                <Link
                  href={plan.ctaHref}
                  className={
                    plan.emphasized
                      ? "lattice-btn-primary w-full"
                      : "lattice-btn-secondary w-full"
                  }
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[13px] leading-[1.6] text-[#777777] sm:flex-row sm:items-center">
          <p>
            Proposed 14-day trial: 100 completed replies, 50 quality-check
            cases, 50 source pages, and 10 OCR pages.
          </p>
          <p className="font-mono text-[11.5px] text-[#777777]">
            Documented launch pricing · Live billing comes from your connected
            backend
          </p>
        </div>
      </section>

      {/* Section 17: Editorial FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mx-auto max-w-[1240px] scroll-mt-16 border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-editorial text-[clamp(2.4rem,4.2vw,3.5rem)] leading-[1.04] tracking-[-0.02em] text-[#F2F1ED]"
            >
              A few things
              <br />
              worth knowing.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#A1A1A1]">
              Direct answers on how Lattice handles sources, corrections,
              evaluations, and widget handoffs.
            </p>
          </div>

          <div className="divide-y divide-[#242424] border-y border-[#242424] lg:col-span-8">
            {FAQ_ENTRIES.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16.5px] font-medium tracking-[-0.01em] text-[#F2F1ED] transition-colors hover:text-white"
                    >
                      <span>{item.question}</span>
                      <span
                        className="shrink-0 text-[#777777]"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#A1A1A1]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 18: Final Call to Action with signature closing Lattice visual */}
      <section
        aria-labelledby="closing-cta-heading"
        className="relative mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      >
        <div className="relative overflow-hidden rounded-[10px] border border-[#242424] bg-[#080808]">
          {/* Signature closing brushed-titanium sculpture emerging from right darkness */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] mix-blend-lighten md:block"
          >
            <div className="lattice-closing-sculpture-mask relative h-full w-full">
              <Image
                src={closingSculpture}
                alt=""
                fill
                sizes="(max-width: 1240px) 62vw, 760px"
                referrerPolicy="no-referrer"
                className="object-cover object-right-bottom opacity-95 select-none"
              />
            </div>
          </div>

          <div className="relative z-10 max-w-[36rem] p-8 sm:p-12 lg:p-16">
            <h2
              id="closing-cta-heading"
              className="font-editorial text-[clamp(2.75rem,5vw,4.35rem)] leading-[1.01] tracking-[-0.02em] text-[#F2F1ED]"
            >
              Support you can
              <br />
              stand behind.
            </h2>

            <p className="mt-5 max-w-[30rem] text-[16.5px] leading-[1.65] text-[#A1A1A1]">
              Import your documentation, inspect the passages behind every
              answer, and publish customer support changes on your terms.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link href="/auth/sign-up" className="lattice-btn-primary">
                <span>Get started</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/auth/sign-in" className="lattice-btn-secondary">
                Sign in to workspace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 19: Minimal architectural footer */}
      <footer className="mx-auto max-w-[1240px] border-t border-[#1A1A1A] px-5 pb-12 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Lattice home"
              className="inline-flex items-center gap-2.5 text-[#F2F1ED] no-underline"
            >
              <Mark size={18} />
              <span className="text-[15px] font-medium tracking-[-0.02em]">
                Lattice
              </span>
            </Link>
            <p className="mt-4 max-w-[26rem] text-[13.5px] leading-[1.65] text-[#777777]">
              Website-first AI customer support grounded in inspectable
              knowledge, versioned corrections, and controlled releases.
            </p>
            <p className="mt-3 max-w-[26rem] font-mono text-[11.5px] leading-[1.6] text-[#666666]">
              Lattice is currently a working label. Complete live provider,
              billing, and privacy deployment checks before connecting customer
              traffic.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:justify-items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                Product
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="#product"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Workspace
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#compare"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Evaluation & releases
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#777777]">
                Workspace
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link
                    href="/auth/sign-up"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Create account
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth/sign-in"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/app"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    Open app
                  </Link>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-[#A1A1A1] no-underline transition-colors hover:text-[#F2F1ED]"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Restrained architectural oversized wordmark closing */}
        <div
          aria-hidden="true"
          className="mt-16 overflow-hidden border-t border-[#161616] pt-8"
        >
          <p className="font-editorial select-none text-[clamp(4.2rem,14vw,11.5rem)] leading-[0.82] tracking-[-0.03em] text-[#141414]">
            Lattice
          </p>
        </div>
      </footer>
    </>
  );
}
