"use client";

import React, { useEffect, useRef } from "react";
import { gsap, MOTION_QUERIES, registerGsap } from "@/lib/gsap";
import { DESTINATION_FACTS } from "@/data/retreat";

export function DestinationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryImgRef = useRef<HTMLImageElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      // Smooth background atmosphere shift: Obsidian → Smoked Basalt
      gsap.fromTo(
        section,
        { backgroundColor: "#0a0908" },
        {
          backgroundColor: "#161412",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          },
        }
      );

      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { yPercent: -10, scale: 1.12 },
          {
            yPercent: 10,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { y: 70 },
          {
            y: -70,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="destination"
      ref={sectionRef}
      className="relative border-b border-limestone/20 bg-basalt py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
                03 — The Destination • West Sumba
              </p>
              <h2 className="font-display text-4xl font-bold leading-[1.02] text-limestone md:text-6xl">
                {DESTINATION_FACTS.headline}
              </h2>
              <p className="text-2xl leading-snug text-limestone/95">{DESTINATION_FACTS.lead}</p>
              <div className="space-y-5 text-lg leading-relaxed text-sand">
                {DESTINATION_FACTS.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* Verified Sumba Geography Table */}
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-limestone/20 pt-8">
              {DESTINATION_FACTS.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    {item.label}
                  </dt>
                  <dd className="font-display text-2xl font-bold tabular-nums text-limestone md:text-3xl">
                    {item.value}
                  </dd>
                  <dd className="font-mono text-[11px] text-sand/80">{item.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right layered parallax visual composition */}
          <div className="relative lg:col-span-7 lg:pl-8">
            <div className="aspect-[4/5] w-full overflow-clip bg-obsidian md:aspect-[16/13]">
              <img
                ref={primaryImgRef}
                src="/images/destination-sumba.jpg"
                alt="West Sumba limestone headland, coastal palms, and turquoise lagoon"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping secondary detail frame */}
            <div
              ref={secondaryImgRef}
              className="mt-6 w-full border border-limestone/20 bg-obsidian p-3 lg:absolute lg:-bottom-10 lg:-left-6 lg:mt-0 lg:w-[300px]"
            >
              <div className="aspect-[4/3] overflow-clip">
                <img
                  src="/images/villa-savanna.jpg"
                  alt="Rolling limestone savanna hills of West Sumba in morning mist"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
                Wanokaka Coastal Ridge • South-Facing Evergreen Slope
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
