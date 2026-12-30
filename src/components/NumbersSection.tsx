"use client";

import React, { useEffect, useRef } from "react";
import { gsap, MOTION_QUERIES, registerGsap } from "@/lib/gsap";
import { NUMBERS_METRICS } from "@/data/retreat";

export function NumbersSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const bg = bgRef.current;
    const media = mediaRef.current;
    if (!bg || !media) return;

    const mm = gsap.matchMedia();

    // Direct Palosanto Numbers mechanic: scale 0.08 → 1.0 (1.25), then opacity 1 → 0.16 (0.75)
    mm.add(MOTION_QUERIES.motionOk, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bg,
          start: "top bottom",
          end: () => `top+=${2 * media.clientHeight} bottom`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(media, { scale: 0.08 }, { scale: 1, ease: "none", duration: 1.25 }).fromTo(
        media,
        { opacity: 1 },
        { opacity: 0.18, ease: "none", duration: 0.75 }
      );

      return () => {
        tl.kill();
        gsap.set(media, { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="numbers" className="relative w-full bg-obsidian">
      {/* Sticky full-bleed ocean backdrop */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
        <div ref={mediaRef} className="numbers-bg-sticky">
          <img
            src="/images/numbers-ocean.jpg"
            alt="Twilight Indian Ocean swells breaking against a West Sumba limestone reef"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/35" />
        </div>
      </div>

      {/* Foreground metrics with +100vh top runway so the zoom finishes before numbers overlap */}
      <div className="relative z-10 mx-auto max-w-[1300px] px-5 pt-[calc(100vh+5rem)] pb-28 md:px-10 md:pt-[calc(100vh+9rem)] md:pb-36">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
            08 — Numbers &amp; Identity
          </p>
        </div>

        <div className="divide-y divide-limestone/30 border-y border-limestone/30">
          {NUMBERS_METRICS.map((m) => (
            <div
              key={m.id}
              className="flex flex-col items-center justify-between gap-6 py-14 text-center md:flex-row md:py-16 md:text-left"
            >
              <div className="flex items-baseline gap-6">
                <span className="inline-flex h-8 w-10 items-center justify-center rounded-full border border-limestone/60 font-mono text-xs text-limestone">
                  {m.badge}
                </span>
                <span className="font-serif text-[clamp(4rem,10vw,8.5rem)] font-light leading-none tabular-nums text-limestone">
                  {m.value}
                </span>
              </div>

              <div className="max-w-md space-y-2 md:text-right">
                <p className="text-xl leading-snug text-limestone/95 md:text-2xl">{m.label}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                  {m.provenance}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
