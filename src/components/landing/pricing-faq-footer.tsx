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
      {/* Simple, predictable pricing */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="mx-auto max-w-[1340px] scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="pricing-heading"
            className="font-editorial text-[clamp(2.85rem,4.9vw,4.4rem)] leading-[0.99] tracking-[-0.022em] text-[#F5F5F2]"
          >
            Simple, predictable pricing.
          </h2>
          <p className="max-w-[30rem] text-[17.5px] leading-[1.55] text-[#B8B8B4] md:pb-1 md:text-right">
            Inspection, corrections, comparison, and branding removal are
            included on both plans.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 overflow-hidden rounded-[12px] border border-[#323232] bg-[#121212] lg:grid-cols-2 lg:divide-x lg:divide-[#323232]">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between p-8 sm:p-11 ${
                index === 1
                  ? "border-t border-[#323232] bg-[#161616] lg:border-t-0"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[24px] font-medium tracking-[-0.015em] text-[#F5F5F2]">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-editorial text-[56px] leading-none tracking-[-0.02em] text-[#F5F5F2] tabular-nums">
                      {plan.price}
                    </span>
                    <span className="font-mono text-[13px] text-[#A3A3A0]">
                      {plan.cadence}
                    </span>
                  </div>
                </div>

                <dl className="mt-8 divide-y divide-[#282828] border-y border-[#282828]">
                  {plan.allowances.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-[15px]"
                    >
                      <dt className="text-[#C4C4C0]">{row.label}</dt>
                      <dd className="font-mono text-[14px] font-medium text-[#F5F5F2] tabular-nums">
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
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 text-[13.5px] text-[#9A9A96] sm:flex-row sm:items-center">
          <p>
            Proposed 14-day trial: 100 replies, 50 checks, 50 source pages, 10
            OCR pages.
          </p>
          <p className="font-mono text-[12px]">
            Documented launch pricing · Billing connects to your backend
          </p>
        </div>
      </section>

      {/* Compact Editorial FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mx-auto max-w-[1340px] scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-editorial text-[clamp(2.5rem,4.3vw,3.7rem)] leading-[1.03] tracking-[-0.02em] text-[#F5F5F2]"
            >
              A few things
              <br />
              worth knowing.
            </h2>
          </div>

          <div className="divide-y divide-[#2C2C2C] border-y border-[#2C2C2C] lg:col-span-8">
            {FAQ_ENTRIES.slice(0, 5).map((item) => {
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
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium tracking-[-0.01em] text-[#F5F5F2] transition-colors hover:text-white"
                    >
                      <span>{item.question}</span>
                      <span
                        className="shrink-0 text-[#B8B8B4]"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pr-8 text-[15.5px] leading-[1.68] text-[#C4C4C0]"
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

      {/* Borderless Expansive Final Call to Action */}
      <section
        aria-labelledby="closing-cta-heading"
        className="relative overflow-hidden border-t border-[#222222] bg-[#080808]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] overflow-hidden md:block"
        >
          <Image
            src={closingSculpture}
            alt=""
            fill
            sizes="(max-width: 1440px) 64vw, 960px"
            referrerPolicy="no-referrer"
            className="object-cover object-right-bottom brightness-[1.12] contrast-[1.06] select-none"
          />
          <div className="lattice-edge-vignette-closing absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1340px] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
          <div className="max-w-[36rem]">
            <h2
              id="closing-cta-heading"
              className="font-editorial text-[clamp(3.1rem,5.8vw,5.25rem)] leading-[0.96] tracking-[-0.024em] text-[#F5F5F2]"
            >
              Support you can
              <br />
              stand behind.
            </h2>

            <p className="mt-5 max-w-[28rem] text-[18px] leading-[1.6] text-[#C4C4C0]">
              Import your docs, inspect every answer, and publish changes on
              your terms.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link href="/auth/sign-up" className="lattice-btn-primary">
                <span>Get started</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/auth/sign-in" className="lattice-btn-secondary">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Refined Architectural Footer with clearly visible oversized Lattice wordmark */}
      <footer className="mx-auto max-w-[1340px] border-t border-[#242424] px-5 pb-10 pt-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link
              href="/"
              aria-label="Lattice home"
              className="inline-flex items-center gap-3 text-[#F5F5F2] no-underline"
            >
              <Mark size={22} />
              <span className="text-[18px] font-semibold tracking-[-0.025em]">
                Lattice
              </span>
            </Link>
            <p className="mt-4 max-w-[28rem] font-mono text-[12.5px] leading-[1.65] text-[#9A9A96]">
              Lattice is currently a working label. Complete live provider,
              billing, and privacy deployment checks before connecting customer
              traffic.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-6 md:justify-items-end">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#8F8F8B]">
                Product
              </p>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <a
                    href="#product"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Meet Lattice
                  </a>
                </li>
                <li>
                  <a
                    href="#compare"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Evaluation
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Workflow
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#8F8F8B]">
                Account
              </p>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <Link
                    href="/auth/sign-up"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Get started
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth/sign-in"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/app"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    Open workspace
                  </Link>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-[#C8C8C4] no-underline transition-colors hover:text-white"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Clearly visible, refined architectural oversized wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden border-t border-[#222222] pt-6"
        >
          <p className="font-editorial select-none text-[clamp(4.5rem,14.5vw,12rem)] leading-[0.84] tracking-[-0.03em] text-[#2F2F2C]">
            Lattice
          </p>
        </div>
      </footer>
    </>
  );
}
