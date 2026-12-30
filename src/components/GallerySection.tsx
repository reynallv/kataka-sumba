"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { gsap, MOTION_QUERIES, registerGsap } from "@/lib/gsap";
import { GALLERY_ITEMS, GalleryItem } from "@/data/retreat";

const CATEGORIES = ["All", "Architecture", "Interiors", "Landscape", "Dining", "Wellness"];

export function GallerySection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(
          (item) =>
            item.category === filter ||
            (filter === "Architecture" &&
              (item.category === "Materiality" ||
                item.category === "Estate" ||
                item.category === "Pavilions"))
        );

  useEffect(() => {
    registerGsap();
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      const cards = grid.querySelectorAll<HTMLElement>("[data-parallax-speed]");
      const tweens: gsap.core.Tween[] = [];

      cards.forEach((card) => {
        const speed = Number(card.dataset.parallaxSpeed || 0);
        if (!speed) return;
        tweens.push(
          gsap.fromTo(
            card,
            { y: speed },
            {
              y: -speed,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        );
      });

      return () => {
        tweens.forEach((t) => t.kill());
        gsap.set(cards, { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, [filter]);

  return (
    <section
      id="gallery"
      className="relative border-b border-limestone/20 bg-basalt py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-limestone/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              09 — Visual Archive
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-limestone md:text-6xl">
              Light across stone, thatch, and tide.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  filter === cat
                    ? "border-terracotta bg-terracotta text-limestone"
                    : "border-limestone/25 text-sand hover:border-limestone hover:text-limestone"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric editorial grid with staggered parallax speeds */}
        <div ref={gridRef} className="grid gap-8 md:grid-cols-12 md:gap-10">
          {visibleItems.map((item, idx) => {
            const colSpan =
              item.aspect === "wide"
                ? "md:col-span-7"
                : item.aspect === "tall"
                  ? "md:col-span-5"
                  : "md:col-span-6";
            const aspectClass =
              item.aspect === "wide"
                ? "aspect-[16/10]"
                : item.aspect === "tall"
                  ? "aspect-[3/4]"
                  : "aspect-[4/3]";
            const offsetClass = idx % 2 === 1 ? "md:mt-16" : "";

            return (
              <figure
                key={item.id}
                data-parallax-speed={item.speed}
                className={`group ${colSpan} ${offsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(item)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div className={`${aspectClass} w-full overflow-clip bg-obsidian`}>
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-limestone/15 pt-3">
                    <span className="font-display text-lg font-bold text-limestone">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                      {item.category}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-sm md:p-10"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-sand">
                {lightbox.category} — {lightbox.title}
              </div>
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setLightbox(null)}
                className="inline-flex h-10 w-10 items-center justify-center border border-limestone/30 text-limestone hover:border-limestone cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-clip border border-limestone/20 bg-obsidian">
              <img
                src={lightbox.image}
                alt={lightbox.caption}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <p className="text-lg text-limestone/90">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
