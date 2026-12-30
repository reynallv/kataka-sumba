"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap, MOTION_QUERIES, EASE, registerGsap } from "@/lib/gsap";
import { BRAND, NAV_LINKS } from "@/data/retreat";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface FooterCurtainProps {
  onOpenInquiry: (pavilionName?: string) => void;
}

export function FooterCurtain({ onOpenInquiry }: FooterCurtainProps) {
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const arcsRef = useRef<SVGGElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    registerGsap();
    const footer = footerRef.current;
    const wrapper = wrapperRef.current;
    if (!footer || !wrapper) return;

    const mm = gsap.matchMedia();

    // Direct Palosanto 9-track scrubbed curtain footer reveal (desktop only)
    mm.add(MOTION_QUERIES.desktop, () => {
      const socialLinks = footer.querySelectorAll<HTMLElement>("[data-footer-link]");
      const ctas = footer.querySelectorAll<HTMLElement>("[data-footer-cta]");
      const newsTitle = footer.querySelector<HTMLElement>("[data-footer-title]");
      const formWrap = footer.querySelector<HTMLElement>("[data-footer-form]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(wrapper, { yPercent: -50 }, { yPercent: 0, duration: 1, ease: "none" }, 0)
        .fromTo(socialLinks, { yPercent: 100 }, { yPercent: 0, duration: 0.12, ease: "none" }, 0.85)
        .fromTo(ctas, { yPercent: 100 }, { yPercent: 0, duration: 0.35, ease: "none" }, 0.6)
        .fromTo(newsTitle, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: EASE.smoothOut }, 0.35)
        .fromTo(formWrap, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: EASE.smoothOut }, 0.22)
        .fromTo(wordmarkRef.current, { "--y": "70%" }, { "--y": "0%", duration: 0.8, ease: EASE.smoothOut }, 0)
        .fromTo(arcsRef.current, { "--y": "25%" }, { "--y": "0%", duration: 0.8, ease: EASE.smoothOut }, 0)
        .fromTo(endRef.current, { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: EASE.smoothOut }, 0);

      return () => {
        tl.kill();
        gsap.set([wrapper, socialLinks, ctas, newsTitle, formWrap, wordmarkRef.current, arcsRef.current, endRef.current], {
          clearProps: "all",
        });
      };
    });

    return () => mm.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="footer-curtain bg-limestone text-ink lg:min-h-screen"
    >
      <div
        ref={wrapperRef}
        className="mx-auto flex min-h-screen max-w-[1600px] flex-col justify-between gap-8 px-5 pt-22 pb-5 md:px-10 lg:h-screen lg:gap-3"
      >
        {/* Top Row: Editorial Navigation with sibling-dimming hover */}
        <nav
          aria-label="Footer navigation"
          className="group/nav flex flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-6 font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href, -40);
              }}
              className="overflow-clip transition-opacity duration-300 group-hover/nav:opacity-40 hover:!opacity-100"
            >
              <span data-footer-link className="inline-block py-1">
                {link.label}
              </span>
            </a>
          ))}
        </nav>

        {/* Action Bar: Primary Reservation CTA + Direct Contact */}
        <div className="grid gap-4 overflow-clip md:grid-cols-2">
          <button
            type="button"
            data-footer-cta
            onClick={() => onOpenInquiry()}
            className="flex items-center justify-between bg-ink px-8 py-6 font-mono text-xs uppercase tracking-[0.16em] text-limestone transition-colors hover:bg-terracotta cursor-pointer"
          >
            <span>Request a Private Stay</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={`mailto:${BRAND.email}`}
            data-footer-cta
            className="flex items-center justify-between border border-ink px-8 py-6 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-limestone"
          >
            <span>{BRAND.email}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Newsletter / Seasonal Dispatches */}
        <div className="mx-auto w-full max-w-2xl space-y-4 text-center">
          <div className="overflow-clip">
            <h3 data-footer-title className="font-serif text-3xl font-normal text-ink md:text-4xl">
              Seasonal dispatches from the Wanokaka headland.
            </h3>
          </div>

          <div data-footer-form>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 border border-ink px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ink">
                <Check className="h-4 w-4 text-terracotta" />
                <span>Added to Kataka seasonal dispatches (demo)</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col border border-ink sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for seasonal dispatches"
                  className="flex-1 bg-transparent px-5 py-4 text-lg text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="border-t border-ink px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-limestone sm:border-t-0 sm:border-l cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Oversized Monumental Wordmark + Wireframe Horizon Arcs */}
        <div className="overflow-clip">
          <div
            ref={wordmarkRef}
            className="footer-svg-parallax flex flex-wrap items-baseline justify-between gap-4 font-display text-[clamp(3.2rem,11vw,10.5rem)] font-extrabold leading-[0.82] tracking-[-0.04em] uppercase text-ink"
          >
            <span>KATAKA</span>
            <span className="font-serif text-[clamp(1.6rem,4vw,3.8rem)] font-light italic tracking-normal">
              Sumba
            </span>
          </div>

          <div className="mt-4 h-20 w-full overflow-clip md:h-28">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <g
                ref={arcsRef}
                className="footer-svg-parallax"
                fill="none"
                stroke="#14120f"
                strokeWidth="3"
              >
                <circle cx="300" cy="250" r="220" />
                <circle cx="900" cy="250" r="220" />
                <ellipse cx="900" cy="250" rx="115" ry="220" />
                <line x1="0" y1="118" x2="1200" y2="118" strokeWidth="1" />
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div
          ref={endRef}
          className="flex flex-col justify-between gap-3 border-t border-ink/15 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted md:flex-row md:items-center"
        >
          <span>{BRAND.region}</span>
          <span>Fictional Boutique Concept • Real West Sumba Geography</span>
        </div>
      </div>
    </footer>
  );
}
