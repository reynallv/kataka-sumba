"use client";

import React, { useEffect, useRef } from "react";
import SplitType from "split-type";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, MOTION_QUERIES, EASE, registerGsap } from "@/lib/gsap";
import { BRAND } from "@/data/retreat";

interface HeroAndIntroProps {
  onOpenInquiry: (pavilionName?: string) => void;
}

export function HeroAndIntro({ onOpenInquiry }: HeroAndIntroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const srcSlotRef = useRef<HTMLDivElement>(null);
  const morphMediaRef = useRef<HTMLDivElement>(null);
  const fadeOutGroupRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const asideWrapRef = useRef<HTMLDivElement>(null);
  const dstSlotRef = useRef<HTMLDivElement>(null);
  const compassCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    registerGsap();

    const heroEl = heroRef.current;
    const introEl = introRef.current;
    const srcSlot = srcSlotRef.current;
    const dstSlot = dstSlotRef.current;
    const mediaEl = morphMediaRef.current;
    const asideEl = asideRef.current;
    const asideWrap = asideWrapRef.current;
    if (!heroEl || !introEl || !srcSlot || !dstSlot || !mediaEl || !asideEl || !asideWrap) return;

    let split1: SplitType | null = null;
    let split2: SplitType | null = null;
    let compassRaf = 0;

    // Measure SVG non-scaling-stroke pill paths
    const measurePills = () => {
      heroEl.querySelectorAll<SVGCircleElement>(".svg-pill circle").forEach((circle) => {
        const r = circle.getBoundingClientRect();
        const scaled =
          circle.getTotalLength() * (Math.hypot(r.width, r.height) / Math.hypot(100, 100));
        circle.style.setProperty("--l", scaled.toFixed(2));
      });
    };
    measurePills();

    // Procedural scroll-reactive coastal compass canvas (inspired by Palosanto's canvas figure)
    const canvas = compassCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      let angle = 0;
      const drawCompass = () => {
        if (!ctx) return;
        const targetAngle = (window.scrollY / 280) * Math.PI * 0.5;
        angle += (targetAngle - angle) * 0.08;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.strokeStyle = "rgba(234,229,220,0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating meridian ellipses
        for (let i = 0; i < 3; i++) {
          const a = angle + (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.ellipse(0, 0, Math.max(4, Math.abs(Math.cos(a)) * 42), 42, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = "#c45a32";
        ctx.beginPath();
        ctx.moveTo(-48, 0);
        ctx.lineTo(48, 0);
        ctx.stroke();
        ctx.restore();
        compassRaf = requestAnimationFrame(drawCompass);
      };
      compassRaf = requestAnimationFrame(drawCompass);
    }

    const mm = gsap.matchMedia();

    // Entrance choreography (runs on all viewports when motion is allowed)
    mm.add(MOTION_QUERIES.motionOk, () => {
      const runEntrance = () => {
        if (titleLine1Ref.current) {
          split1 = new SplitType(titleLine1Ref.current, { types: "chars" });
        }
        if (titleLine2Ref.current) {
          split2 = new SplitType(titleLine2Ref.current, { types: "chars" });
        }

        const tl = gsap.timeline();
        if (heroBgRef.current) {
          tl.fromTo(
            heroBgRef.current,
            { scale: 1.12, opacity: 0.55 },
            { scale: 1, opacity: 1, duration: 1.6, ease: EASE.editorialOut },
            0
          );
        }
        if (split1?.chars) {
          tl.fromTo(
            split1.chars,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.025,
              ease: EASE.editorialOut,
            },
            0.15
          );
        }
        if (split2?.chars) {
          tl.fromTo(
            split2.chars,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.02,
              ease: EASE.editorialOut,
            },
            0.32
          );
        }
        tl.fromTo(
          mediaEl,
          { "--p": 1 },
          { "--p": 0, duration: 0.85, ease: EASE.editorialInOut },
          0.55
        );
        tl.fromTo(
          heroEl.querySelectorAll(".svg-pill"),
          { "--line-p": 0, opacity: 0 },
          { "--line-p": 1, opacity: 1, duration: 0.85, stagger: 0.08, ease: EASE.editorialInOut },
          0.65
        );
      };

      document.fonts.ready.then(runEntrance);

      return () => {
        split1?.revert();
        split2?.revert();
      };
    });

    // Desktop-only signature Palosanto Hero → Sticky Aside morph & DOM reparenting
    mm.add(MOTION_QUERIES.desktop, () => {
      const proxy = { pos: 0 };
      introEl.classList.add("disable-all");

      const heroTl = gsap.timeline({
        paused: true,
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const heroRect = heroEl.getBoundingClientRect();
            heroEl.style.setProperty("--y", `${heroRect.top}px`);

            if (mediaEl.parentElement === srcSlot) {
              const s = srcSlot.getBoundingClientRect();
              const d = dstSlot.getBoundingClientRect();
              const dx = (d.left - s.left) * proxy.pos;
              const dy = (d.top - s.top) * proxy.pos;
              mediaEl.style.setProperty("--x", `${dx.toFixed(1)}px`);
              mediaEl.style.setProperty("--y", `${dy.toFixed(1)}px`);
            }

            const pastMid = self.progress > 0.5;
            heroEl.classList.toggle("disable-all", pastMid);
            introEl.classList.toggle("disable-all", !pastMid);
          },
          onLeave() {
            dstSlot.appendChild(mediaEl);
          },
          onEnterBack() {
            srcSlot.appendChild(mediaEl);
          },
        },
      });

      heroTl
        .fromTo(
          heroEl,
          { "--progress": 0 },
          { "--progress": 1, ease: EASE.smoothInOut, duration: 0.65 },
          0
        )
        .fromTo(
          fadeOutGroupRef.current,
          { opacity: 1 },
          { opacity: 0, ease: EASE.smoothOut, duration: 0.45 },
          0
        )
        .fromTo(
          heroBgRef.current,
          { opacity: 1, scale: 1 },
          { opacity: 0.12, scale: 1.08, ease: "none", duration: 0.9 },
          0
        )
        .fromTo(
          mediaEl,
          {
            width: () => srcSlot.offsetWidth,
            height: () => srcSlot.offsetHeight,
            "--border": 1,
          },
          {
            width: () => dstSlot.offsetWidth,
            height: () => dstSlot.offsetHeight,
            "--border": 0,
            ease: EASE.smoothInOut,
            duration: 1,
          },
          0
        )
        .fromTo(proxy, { pos: 0 }, { pos: 1, ease: EASE.smoothInOut, duration: 0.8 }, 0.2);

      // Section 02 Swiss hairline & masked link choreography (--p1..--p5)
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: asideEl,
          start: "top top",
          end: () => `top+=${asideWrap.offsetHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      introTl
        .fromTo(asideEl, { "--p1": 0 }, { "--p1": 1, ease: EASE.smoothOut, duration: 1.0 }, 0)
        .fromTo(asideEl, { "--p2": 0 }, { "--p2": 1, ease: EASE.smoothOut, duration: 0.5 }, 0.15)
        .fromTo(asideEl, { "--p3": 0 }, { "--p3": 1, ease: EASE.smoothOut, duration: 0.4 }, 0.35)
        .fromTo(asideEl, { "--p4": 0 }, { "--p4": 1, ease: EASE.smoothOut, duration: 0.5 }, 0.15)
        .fromTo(asideEl, { "--p5": 0 }, { "--p5": 1, ease: EASE.smoothOut, duration: 0.35 }, 0.4);

      return () => {
        heroTl.kill();
        introTl.kill();
        if (mediaEl.parentElement !== srcSlot) {
          srcSlot.appendChild(mediaEl);
        }
        heroEl.classList.remove("disable-all");
        introEl.classList.remove("disable-all");
        gsap.set([heroEl, mediaEl, asideEl], { clearProps: "all" });
      };
    });

    return () => {
      cancelAnimationFrame(compassRaf);
      mm.revert();
    };
  }, []);

  return (
    <div id="top" className="relative">
      {/* 01. CINEMATIC HERO */}
      <section ref={heroRef} className="hero-section">
        <div className="hero-sticky flex flex-col justify-between">
          {/* Full-bleed architectural coastal background */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
            <img
              ref={heroBgRef}
              src="/images/hero-cliff.jpg"
              alt="Kataka Sumba limestone cliff pavilion overlooking the Indian Ocean at golden dusk"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/40" />
          </div>

          {/* Top breathing space for fixed navbar */}
          <div className="h-20" />

          {/* Asymmetric editorial hero composition */}
          <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10">
            <div className="hero-scroll-away mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-limestone/20 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
              <span>{BRAND.region}</span>
              <span>{BRAND.coordinates}</span>
            </div>

            <h1 className="font-display font-extrabold uppercase tracking-[-0.03em] text-limestone">
              <span className="hero-scroll-away block overflow-clip whitespace-nowrap text-[clamp(2.4rem,9.4vw,9.2rem)] leading-[0.88]">
                <span ref={titleLine1Ref} className="inline-block">
                  Kataka
                </span>
              </span>

              <span className="hero-scroll-away mt-3 flex flex-wrap items-center gap-4 text-[clamp(2.4rem,7.2vw,6.8rem)] leading-[0.9] md:gap-6">
                <span className="hero-split-left overflow-clip font-serif font-light italic tracking-normal">
                  <span ref={titleLine2Ref} className="inline-block">
                    West Sumba
                  </span>
                </span>

                {/* Inline Coastal Frame that morphs & reparents into Section 02 Aside */}
                <span
                  ref={srcSlotRef}
                  className="relative inline-block h-[76px] w-[132px] shrink-0 align-middle md:h-[104px] md:w-[184px]"
                >
                  <div
                    ref={morphMediaRef}
                    className="hero-morph-media z-30 overflow-clip bg-basalt"
                  >
                    <img
                      src="/images/villa-cliff.jpg"
                      alt="Limestone pavilion interior framing the Indian Ocean"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </span>

                <span className="hero-split-right hidden font-display text-[clamp(1.6rem,4vw,3.8rem)] font-bold text-limestone/90 xl:inline-block">
                  11 Pavilions
                </span>
              </span>
            </h1>

            <div
              ref={fadeOutGroupRef}
              className="mt-8 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end"
            >
              <div className="space-y-5">
                <p className="max-w-xl text-xl leading-snug text-limestone/95 md:text-2xl">
                  An architectural coastal sanctuary carved from coral limestone and alang-alang
                  thatch above the unbroken swells of Wanokaka.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {["Wanokaka Cliffs", "Indian Ocean", "Private Retreat"].map((label) => (
                    <span
                      key={label}
                      className="svg-pill px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-limestone"
                    >
                      <span>{label}</span>
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <circle cx="50" cy="50" r="49" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="inline-flex items-center gap-3 bg-terracotta px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-limestone transition-colors hover:bg-terracotta-dark cursor-pointer"
                >
                  <span>Reserve a Pavilion</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 pb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-sand md:px-10">
            <span className="inline-flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              Scroll to descend the headland
            </span>
            <span className="hidden sm:inline">01 / 11</span>
          </div>
        </div>
      </section>

      {/* 02. BRAND INTRODUCTION (Overlaps Hero by -150vh on desktop, receives reparented media) */}
      <section
        id="story"
        ref={introRef}
        className="intro-section flex flex-col border-b border-limestone/20 bg-transparent lg:flex-row"
      >
        {/* Sticky Left Column (3 equal 1/3vh architectural bands on desktop) */}
        <aside ref={asideRef} className="w-full shrink-0 lg:w-[410px] xl:w-[450px]">
          <div ref={asideWrapRef} className="intro-aside-sticky flex flex-col">
            {/* Band 1: Target slot for reparented Hero image */}
            <div
              ref={dstSlotRef}
              className="intro-aside-video h-[260px] w-full bg-transparent lg:h-[33.333svh]"
            >
              {/* Mobile fallback image since desktop physically reparents morphMedia here */}
              <img
                src="/images/villa-cliff.jpg"
                alt="Headland Cliff Pavilion"
                className="h-full w-full object-cover lg:hidden"
              />
            </div>

            {/* Band 2: Sanctuary coordinates & quick jumps */}
            <div className="intro-aside-meta relative grid grid-cols-2 gap-y-5 p-6 font-mono text-[11px] uppercase tracking-[0.14em] text-limestone/90 lg:h-[33.333svh] lg:content-between lg:p-8">
              <div className="intro-mask-item">
                <span className="text-sand">Latitude</span>
              </div>
              <div className="intro-mask-item text-right">
                <span>9°45&apos;18&quot; S</span>
              </div>
              <div className="intro-mask-item">
                <span className="text-sand">Longitude</span>
              </div>
              <div className="intro-mask-item text-right">
                <span>119°23&apos;42&quot; E</span>
              </div>
              <div className="intro-mask-item">
                <span className="text-sand">Elevation</span>
              </div>
              <div className="intro-mask-item text-right">
                <span>38m Coral Cliff</span>
              </div>
              <div className="intro-mask-item">
                <span className="text-sand">Season</span>
              </div>
              <div className="intro-mask-item text-right">
                <span>May – Nov Dry</span>
              </div>
            </div>

            {/* Band 3: Scroll-reactive compass canvas & ethos index */}
            <div className="flex border-t border-limestone/15 lg:h-[33.333svh] lg:border-t-0" style={{ opacity: "var(--p3, 1)" }}>
              <div className="intro-figures-divider relative flex flex-1 items-center justify-center p-6">
                <canvas
                  ref={compassCanvasRef}
                  width={120}
                  height={120}
                  aria-label="Scroll-reactive meridian compass"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2 p-6 font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                <span className="text-terracotta">Kataka Lindiwatu</span>
                <span className="leading-relaxed text-limestone/85">
                  Named for the stone bridge of Sumbanese oral tradition.
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Scrolling Right Editorial Column */}
        <div className="flex-1 lg:pt-[75vh]">
          <article className="space-y-10 px-6 py-16 md:px-14 lg:px-16 lg:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              02 — Philosophy &amp; Origin
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.05] text-limestone md:text-5xl">
              Built where coral limestone meets the southern swell.
            </h2>
            <div className="space-y-6 text-xl leading-[1.55] text-limestone/90 md:text-2xl">
              <p>
                Kataka Sumba begins with restraint. Across fourteen hectares of coastal headland in
                Wanokaka, only eleven pavilions touch the ridge, each positioned to follow wind
                corridors, old banyan trees, and the natural fall of the limestone shelf.
              </p>
              <p>
                Rather than importing resort ornament, every wall is dry-stacked from local stone
                and crowned with steep alang-alang thatch engineered by Sumbanese roof builders.
                Doors slide away completely so the Indian Ocean horizon becomes the fourth wall of
                the room.
              </p>
              <p>
                Days here follow tide charts and wood-fire embers: dawn reef paddles, afternoon
                visits to West Sumba weaving cooperatives, and quiet evenings beneath an unpolluted
                southern hemisphere sky.
              </p>
            </div>
          </article>

          <article className="border-t border-limestone/20 px-6 py-14 md:px-14 lg:px-16">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                  Editorial Note on Concept &amp; Geography
                </p>
                <p className="text-lg leading-relaxed text-limestone/85">
                  {BRAND.fictionalDisclosure} Every geographical metric, seasonal pattern, and
                  cultural reference reflects documented facts of Sumba Island.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="shrink-0 self-start border border-limestone/35 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-limestone transition-colors hover:border-terracotta hover:bg-terracotta cursor-pointer"
              >
                Speak with a Host
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
