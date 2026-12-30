"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, MOTION_QUERIES, EASE, registerGsap } from "@/lib/gsap";
import { ARCHITECTURE_MATERIALS, FACILITIES } from "@/data/retreat";

export function ArchitectureSection() {
  const archImgRef = useRef<HTMLDivElement>(null);
  const [hoveredFacility, setHoveredFacility] = useState(0);

  useEffect(() => {
    registerGsap();
    const imgBox = archImgRef.current;
    if (!imgBox) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.motionOk, () => {
      gsap.fromTo(
        imgBox,
        { clipPath: "inset(14% 0% 14% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: EASE.smoothOut,
          scrollTrigger: {
            trigger: imgBox,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const currentFacility = FACILITIES[hoveredFacility];

  return (
    <>
      {/* 06. ARCHITECTURE & DESIGN */}
      <section
        id="architecture"
        className="relative border-b border-limestone/20 bg-obsidian py-24 md:py-36"
      >
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Sticky Left Architectural Detail Photograph */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
                06 — Architecture &amp; Materiality
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.03] text-limestone md:text-5xl">
                Dry stone, steep thatch, and passive ocean airflow.
              </h2>

              <div ref={archImgRef} className="mt-8 aspect-[3/4] w-full overflow-clip bg-basalt">
                <img
                  src="/images/architecture-detail.jpg"
                  alt="Hand-stacked Sumba limestone wall meeting weathered teak louvers and indigo ikat cloth"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Material Specification Chapters */}
            <div className="flex flex-col justify-between lg:col-span-7 lg:pl-10">
              <p className="text-2xl leading-relaxed text-limestone/90 md:text-3xl">
                We approached the headland as a shelter rather than a monument. Every structural
                material is either quarried within twenty kilometres or harvested through regional
                artisan guilds, keeping embodied carbon low and indoor-outdoor thresholds porous.
              </p>

              <div className="mt-14 border-t border-limestone/20">
                {ARCHITECTURE_MATERIALS.map((mat) => (
                  <article
                    key={mat.id}
                    className="grid gap-4 border-b border-limestone/20 py-9 md:grid-cols-12"
                  >
                    <div className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta md:col-span-2">
                      {mat.index}
                    </div>
                    <div className="space-y-3 md:col-span-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold text-limestone">
                          {mat.name}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                          {mat.origin}
                        </span>
                      </div>
                      <p className="text-lg leading-relaxed text-limestone/85">{mat.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. FACILITIES & HOSPITALITY */}
      <section className="relative border-b border-limestone/20 bg-basalt py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
                07 — Facilities &amp; Hospitality
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold text-limestone md:text-5xl">
                Spaces for gathering and quiet retreat.
              </h2>
            </div>
            <p className="max-w-md text-lg text-sand">
              Select or hover any space below to inspect its setting and hours.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="border-t border-limestone/20 lg:col-span-7">
              {FACILITIES.map((fac, idx) => {
                const isActive = idx === hoveredFacility;
                return (
                  <button
                    key={fac.id}
                    type="button"
                    onMouseEnter={() => setHoveredFacility(idx)}
                    onFocus={() => setHoveredFacility(idx)}
                    onClick={() => setHoveredFacility(idx)}
                    className={`w-full border-b border-limestone/20 py-7 text-left transition-colors cursor-pointer ${
                      isActive ? "text-limestone" : "text-sand hover:text-limestone"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? "text-terracotta" : "text-sand"
                          }`}
                        >
                          {fac.index}
                        </span>
                        <span className="font-display text-2xl font-bold md:text-3xl">
                          {fac.name}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand tabular-nums">
                        {fac.hours}
                      </span>
                    </div>
                    <p className="mt-2 pl-9 text-lg text-limestone/85">{fac.summary}</p>
                  </button>
                );
              })}
            </div>

            {/* Live Editorial Preview Frame */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="border border-limestone/20 bg-obsidian p-4">
                <div className="aspect-[4/3] w-full overflow-clip bg-basalt">
                  <img
                    src={currentFacility.image}
                    alt={currentFacility.name}
                    className="h-full w-full object-cover transition-opacity duration-300"
                  />
                </div>
                <div className="mt-5 space-y-2 px-1">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta">
                    <span>{currentFacility.index} — Active Space</span>
                    <span>{currentFacility.hours}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-limestone">
                    {currentFacility.name}
                  </h3>
                  <p className="text-base leading-relaxed text-sand">{currentFacility.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
