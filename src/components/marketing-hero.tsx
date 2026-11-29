"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import heroSculpture from "@/assets/images/lattice_sculpture_hero_1795936524464.jpg";

export function MarketingHero() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((nx * 10).toFixed(2)),
      y: Number((ny * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto max-w-[1240px] px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial column */}
        <div className="lg:col-span-6 xl:col-span-6">
          <h1
            id="hero-heading"
            className="font-editorial text-[clamp(3.4rem,6.7vw,6.4rem)] leading-[0.94] tracking-[-0.025em] text-[#F2F1ED]"
          >
            Every answer.
            <br />
            Accounted for.
          </h1>

          <p className="mt-7 max-w-[33rem] text-[17px] leading-[1.62] tracking-[-0.005em] text-[#A1A1A1] sm:text-[18.5px]">
            Build AI customer support grounded in your knowledge. Inspect the
            evidence, correct wrong answers, and test changes before they go
            live.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link href="/auth/sign-up" className="lattice-btn-primary">
              <span>Get started</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a href="#workflow" className="lattice-btn-secondary">
              Explore the workflow
            </a>
          </div>

          <div className="mt-14 border-t border-[#1D1D1D] pt-5">
            <ul
              aria-label="Lattice workflow stages"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11.5px] tracking-[0.06em] text-[#777777]"
            >
              {["IMPORT", "INSPECT", "ANSWER", "CORRECT", "CHECK", "PUBLISH"].map(
                (stage) => (
                  <li key={stage}>{stage}</li>
                ),
              )}
            </ul>
          </div>
        </div>

        {/* Right signature 3D lattice sculpture */}
        <div className="relative flex items-center justify-center mix-blend-lighten lg:col-span-6 lg:justify-end xl:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: prefersReducedMotion ? 0 : tilt.x,
              y: prefersReducedMotion ? 0 : tilt.y,
            }}
            transition={{
              opacity: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              x: { type: "spring", stiffness: 120, damping: 24 },
              y: { type: "spring", stiffness: 120, damping: 24 },
            }}
            className="relative aspect-square w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[540px]"
          >
            <div className="lattice-hero-sculpture-mask relative h-full w-full">
              <Image
                src={heroSculpture}
                alt="Interlocking dark brushed titanium and smoked glass three-dimensional lattice sculpture representing connected knowledge and evidence"
                fill
                priority
                sizes="(max-width: 640px) 380px, (max-width: 1024px) 460px, 540px"
                referrerPolicy="no-referrer"
                className="object-contain select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
