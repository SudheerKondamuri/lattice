import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import heroChromeSculpture from "@/assets/images/lattice_hero_chrome_1795940333288.jpg";

export function MarketingHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-[1340px] px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial column */}
        <div className="relative z-10 lg:col-span-6">
          <h1
            id="hero-heading"
            className="font-editorial text-[clamp(3.75rem,7.2vw,7.1rem)] leading-[0.93] tracking-[-0.028em] text-[#F5F5F2]"
          >
            Every answer.
            <br />
            Accounted for.
          </h1>

          <p className="mt-7 max-w-[32rem] text-[18px] leading-[1.6] tracking-[-0.005em] text-[#B8B8B4] sm:text-[19.5px]">
            AI customer support grounded in your knowledge, with answers you can
            inspect, correct and improve.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link href="/auth/sign-up" className="lattice-btn-primary">
              <span>Get started</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a href="#product" className="lattice-btn-secondary">
              Explore Lattice
            </a>
          </div>
        </div>

        {/* Right monumental chrome & glass 3D lattice sculpture — 100% static SSR-visible, zero opacity:0 or blend-mode failure */}
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[440px] overflow-hidden bg-[#080808] sm:max-w-[540px] lg:max-w-[650px]">
            <Image
              src={heroChromeSculpture}
              alt="Monumental interlocking brushed titanium, polished chrome, and smoked optical glass lattice sculpture representing connected support knowledge"
              width={650}
              height={650}
              priority
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 540px, 650px"
              referrerPolicy="no-referrer"
              className="block h-auto w-full brightness-[1.15] contrast-[1.06] select-none"
            />
            <div
              aria-hidden="true"
              className="lattice-edge-vignette-hero pointer-events-none absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
