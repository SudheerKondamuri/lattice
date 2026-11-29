"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Mark } from "@/components/brand";

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#workflow" },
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
    <header
      className={`lattice-header sticky top-0 z-50 w-full ${
        scrolled ? "lattice-header-scrolled" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        {/* Left: Lattice mark + wordmark */}
        <Link
          href="/"
          aria-label="Lattice home"
          className="inline-flex items-center gap-2.5 text-[#F2F1ED] no-underline transition-opacity hover:opacity-85"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center text-[#F2F1ED]">
            <Mark size={20} />
          </span>
          <span className="text-[15px] font-medium tracking-[-0.02em] text-[#F2F1ED]">
            Lattice
          </span>
        </Link>

        {/* Center: Primary anchor links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-normal tracking-[-0.005em] text-[#A1A1A1] no-underline transition-colors duration-150 hover:text-[#F2F1ED]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Quiet auth actions */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/auth/sign-in"
            className="text-[14px] font-normal text-[#A1A1A1] no-underline transition-colors duration-150 hover:text-[#F2F1ED]"
          >
            Sign in
          </Link>
          <Link
            href="/auth/sign-up"
            className="inline-flex h-9 items-center justify-center rounded-[6px] border border-[#363636] bg-[#151515] px-4 text-[13.5px] font-medium tracking-[-0.01em] text-[#F2F1ED] no-underline transition-colors duration-150 hover:border-[#555555] hover:bg-[#1F1F1F]"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#242424] text-[#F2F1ED] transition-colors hover:border-[#363636] hover:bg-[#151515] md:hidden"
        >
          {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="lattice-mobile-nav"
          className="border-t border-[#242424] bg-[#080808] px-5 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#1A1A1A] py-3.5 text-[15px] text-[#D8D7D2] no-underline transition-colors hover:text-[#F2F1ED]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-5 flex flex-col gap-3">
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
  );
}
