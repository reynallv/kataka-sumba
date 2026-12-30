"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/retreat";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface NavbarProps {
  onOpenInquiry: (pavilionName?: string) => void;
}

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href, -40);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-obsidian/90 backdrop-blur-md border-b border-limestone/15"
            : "bg-gradient-to-b from-obsidian/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1600px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            onClick={(e) => handleNav(e, "#top")}
            className="flex items-baseline gap-3 text-limestone"
          >
            <span className="font-display text-lg font-extrabold tracking-[0.14em] uppercase">
              {BRAND.shortName}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-sand sm:inline">
              West Sumba
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-limestone/90 transition-colors hover:text-limestone"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="hidden items-center gap-2 border border-limestone/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-limestone transition-colors duration-200 hover:border-terracotta hover:bg-terracotta hover:text-limestone sm:inline-flex cursor-pointer"
            >
              <span>Reserve</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center border border-limestone/30 text-limestone lg:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pt-24 pb-10 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-2 border-t border-limestone/15 pt-6">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="flex items-baseline justify-between border-b border-limestone/10 py-3.5 text-limestone"
            >
              <span className="font-display text-2xl font-bold">{link.label}</span>
              <span className="font-mono text-xs text-sand">0{idx + 1}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry();
            }}
            className="flex w-full items-center justify-center gap-2 bg-terracotta px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-limestone cursor-pointer"
          >
            <span>Request a Private Stay</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <p className="font-mono text-[11px] text-sand">
            {BRAND.coordinates} • {BRAND.region}
          </p>
        </div>
      </div>
    </>
  );
}
