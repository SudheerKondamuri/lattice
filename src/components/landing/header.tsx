"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Mark } from "@/components/brand";

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`lattice-header fixed inset-x-0 top-0 z-50 w-full ${
          scrolled ? "lattice-header-scrolled" : ""
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1340px] items-center justify-between px-5 sm:px-8">
        {/* Left: Strong crisp Lattice logo + wordmark */}
        <Link
          href="/"
          aria-label="Lattice home"
          className="inline-flex items-center gap-3 text-[#F5F5F2] no-underline transition-opacity hover:opacity-85"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center text-[#F5F5F2]">
            <Mark size={24} />
          </span>
          <span className="text-[18px] font-semibold tracking-[-0.025em] text-[#F5F5F2]">
            Lattice
          </span>
        </Link>

        {/* Center: High-readability navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-normal tracking-[-0.005em] text-[#C8C8C4] no-underline transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Crisp auth actions */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/auth/sign-in"
            className="text-[15px] font-normal text-[#C8C8C4] no-underline transition-colors duration-150 hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="/auth/sign-up"
            className="inline-flex h-10 items-center justify-center rounded-[6px] border border-[#4A4A4A] bg-[#1A1A1A] px-5 text-[14.5px] font-medium tracking-[-0.01em] text-[#F5F5F2] no-underline transition-colors duration-150 hover:border-[#707070] hover:bg-[#242424]"
          >
            Get started
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="lattice-mobile-nav"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#383838] bg-[#141414] text-[#F5F5F2] transition-colors hover:border-[#555555] md:hidden"
        >
          {mobileOpen ? (
            <X size={18} strokeWidth={1.75} />
          ) : (
            <Menu size={18} strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="lattice-mobile-nav"
          className="border-t border-[#2C2C2C] bg-[#080808] px-5 pb-7 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#222222] py-3.5 text-[16px] text-[#F5F5F2] no-underline transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/auth/sign-up"
                onClick={() => setMobileOpen(false)}
                className="lattice-btn-primary w-full"
              >
                Get started
              </Link>
              <Link
                href="/auth/sign-in"
                onClick={() => setMobileOpen(false)}
                className="lattice-btn-secondary w-full"
              >
                Sign in
              </Link>
            </div>
          </nav>
        </div>
      )}
      </header>
      <div className="h-[72px] w-full shrink-0" aria-hidden="true" />
    </>
  );
}
