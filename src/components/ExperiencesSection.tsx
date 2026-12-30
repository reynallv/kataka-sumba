"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, MOTION_QUERIES, registerGsap } from "@/lib/gsap";
import { EXPERIENCES } from "@/data/retreat";

export function ExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    // Desktop pinned horizontal scroll gallery
    mm.add(MOTION_QUERIES.desktop, () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate(self) {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              EXPERIENCES.length - 1,
              Math.floor(self.progress * EXPERIENCES.length)
            );
            setActiveSlide(idx);
          },
        },
      });

      return () => {
        tween.kill();
        gsap.set(track, { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="relative overflow-clip border-b border-limestone/20 bg-basalt py-20 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:pt-24 lg:pb-6"
    >
      {/* Header + horizontal progress bar */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-5 md:flex-row md:items-end md:px-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
            05 — Signature Experiences
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold leading-tight text-limestone md:text-4xl xl:text-5xl">
            Days shaped by tide, woodsmoke, and craft.
          </h2>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-sand">
            0{activeSlide + 1} / 0{EXPERIENCES.length}
          </span>
          <div className="h-[1px] w-44 overflow-clip bg-limestone/20">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-terracotta"
            />
          </div>
        </div>
      </div>

      {/* Horizontal Track on Desktop / Vertical Editorial Stack on Mobile */}
      <div
        ref={trackRef}
        className="mt-10 flex flex-col gap-10 px-5 md:px-10 lg:mt-0 lg:w-max lg:flex-row lg:items-stretch lg:gap-7 lg:pr-24"
      >
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="group flex w-full shrink-0 flex-col justify-between border border-limestone/20 bg-obsidian lg:w-[38vw] lg:max-w-[500px]"
          >
            <div className="aspect-[16/10] w-full overflow-clip bg-basalt lg:h-[24vh] lg:aspect-auto">
              <img
                src={exp.image}
                alt={exp.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 p-5 lg:p-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                  <span className="text-terracotta">{exp.number}</span>
                  <span>{exp.timing}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-limestone lg:text-2xl">
                  {exp.title}
                </h3>
                <p className="text-base leading-snug text-limestone/85">
                  {exp.description}
                </p>
              </div>

              <div className="border-t border-limestone/15 pt-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                Setting: {exp.location}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto hidden w-full max-w-[1600px] items-center justify-between px-10 font-mono text-[11px] uppercase tracking-[0.14em] text-sand lg:flex">
        <span>Scroll vertically to traverse coastal experiences</span>
        <span>Wanokaka • Southwest Sumba</span>
      </div>
    </section>
  );
}
