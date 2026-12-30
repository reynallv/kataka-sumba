"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, EASE, registerGsap } from "@/lib/gsap";
import { PAVILIONS } from "@/data/retreat";

interface StaySectionProps {
  onOpenInquiry: (pavilionName?: string) => void;
}

export function StaySection({ onOpenInquiry }: StaySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const active = PAVILIONS[activeIndex];

  useEffect(() => {
    registerGsap();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (imageWrapRef.current) {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(0 0 12% 0)", scale: 1.04 },
        { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 0.75, ease: EASE.editorialOut }
      );
    }
    if (detailRef.current) {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, ease: EASE.editorialOut }
      );
    }
  }, [activeIndex]);

  return (
    <section
      id="stay"
      className="relative border-b border-limestone/20 bg-obsidian py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-limestone/20 pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              04 — The Stay • Eleven Private Pavilions
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] text-limestone md:text-6xl">
              Four architectural expressions of the coast.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-sand">
            Every pavilion is sited independently on the headland for acoustic privacy, ocean cross
            breezes, and uninterrupted twilight views.
          </p>
        </div>

        {/* Asymmetric editorial selector + showcase */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column: Architectural index list */}
          <div className="flex flex-col border-t border-limestone/20 lg:col-span-4">
            {PAVILIONS.map((pav, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pav.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group flex w-full flex-col gap-2 border-b border-limestone/20 px-4 py-6 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-basalt text-limestone"
                      : "bg-transparent text-sand hover:bg-basalt/50 hover:text-limestone"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className={isSelected ? "text-terracotta" : "text-sand"}>
                      {pav.code}
                    </span>
                    <span className="tabular-nums">{pav.areaSqm} m²</span>
                  </div>
                  <div className="font-display text-2xl font-bold leading-tight">
                    {pav.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
                    {pav.category}
                  </div>
                </button>
              );
            })}

            <div className="mt-8 hidden border border-limestone/15 bg-basalt/60 p-6 font-mono text-xs leading-relaxed text-sand lg:block">
              All stays include private Tambolaka (TMC) round-trip transfers, daily coastal hearth
              breakfast, laundry, and a dedicated Wanokaka island host.
            </div>
          </div>

          {/* Right column: Full editorial presentation of active pavilion */}
          <div className="lg:col-span-8">
            <div className="overflow-clip bg-basalt">
              <div ref={imageWrapRef} className="aspect-[16/10] w-full overflow-clip">
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div ref={detailRef} className="mt-8 grid gap-8 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta">
                  <span>{active.code}</span>
                  <span>•</span>
                  <span>{active.elevation}</span>
                </div>
                <h3 className="font-display text-3xl font-bold text-limestone md:text-4xl">
                  {active.name}
                </h3>
                <p className="text-xl leading-relaxed text-limestone/90">{active.summary}</p>
                <p className="border-l border-terracotta pl-4 text-base italic text-sand">
                  {active.architecturalNote}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(active.name)}
                    className="inline-flex items-center gap-2 bg-terracotta px-6 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-limestone transition-colors hover:bg-terracotta-dark cursor-pointer"
                  >
                    <span>Inquire for {active.name}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="space-y-6 border-t border-limestone/15 pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <dl className="grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-sand">Interior + Deck</dt>
                    <dd className="mt-1 text-base font-medium tabular-nums text-limestone">
                      {active.areaSqm} m²
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-sand">Capacity</dt>
                    <dd className="mt-1 text-base font-medium text-limestone">
                      {active.capacity}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="uppercase tracking-[0.12em] text-sand">Configuration</dt>
                    <dd className="mt-1 text-sm text-limestone">{active.bedConfig}</dd>
                  </div>
                </dl>

                <div className="border-t border-limestone/15 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    Distinctive Features
                  </p>
                  <ul className="mt-3 space-y-2 text-base text-limestone/90">
                    {active.amenities.map((a) => (
                      <li key={a} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-terracotta" aria-hidden="true" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
