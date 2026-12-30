"use client";

import React from "react";
import { MapPin, Plane, Compass } from "lucide-react";
import { BRAND, LOCATION_LANDMARKS } from "@/data/retreat";

export function LocationSection() {
  return (
    <section
      id="location"
      className="relative z-10 border-b border-limestone/20 bg-obsidian py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Access & Travel Details */}
          <div className="space-y-8 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              10 — Location &amp; Access
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.03] text-limestone md:text-5xl">
              Wanokaka Headland, West Sumba.
            </h2>
            <p className="text-xl leading-relaxed text-limestone/90">
              Located in East Nusa Tenggara, Sumba lies one hour southeast of Bali by direct
              regional flight into Tambolaka Airport (TMC). From the terminal, our private 4x4
              transfer follows limestone ridges and teak valleys south to the Indian Ocean coast.
            </p>

            <div className="grid gap-4 border-y border-limestone/20 py-6 font-mono text-xs sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Plane className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <p className="uppercase tracking-[0.14em] text-limestone">Air Arrival</p>
                  <p className="mt-1 text-sand">Bali (DPS) → Tambolaka (TMC), 55 min daily</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <p className="uppercase tracking-[0.14em] text-limestone">Coordinates</p>
                  <p className="mt-1 text-sand">{BRAND.coordinates}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                Surrounding Landmarks (Researched West &amp; Southwest Sumba)
              </p>
              <ul className="mt-4 divide-y divide-limestone/15 border-t border-limestone/15">
                {LOCATION_LANDMARKS.map((lm) => (
                  <li key={lm.name} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline">
                    <div>
                      <span className="font-display text-lg font-bold text-limestone">
                        {lm.name}
                      </span>
                      <p className="text-sm text-sand">{lm.note}</p>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-terracotta">
                      {lm.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Architectural Topographic Map of Sumba */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="border border-limestone/20 bg-basalt p-6 md:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                <span className="inline-flex items-center gap-2 text-limestone">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  Pulau Sumba • East Nusa Tenggara
                </span>
                <span>Indian Ocean • Savu Sea</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-clip border border-limestone/15 bg-obsidian">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Stylized geographic map of Sumba Island showing Tambolaka Airport, Waikabubak, Weekuri Lagoon, and Kataka Sumba on the Wanokaka south coast"
                >
                  {/* Coordinate grid hairlines */}
                  <g stroke="rgba(234,229,220,0.08)" strokeWidth="1">
                    <line x1="160" y1="0" x2="160" y2="500" />
                    <line x1="320" y1="0" x2="320" y2="500" />
                    <line x1="480" y1="0" x2="480" y2="500" />
                    <line x1="640" y1="0" x2="640" y2="500" />
                    <line x1="0" y1="125" x2="800" y2="125" />
                    <line x1="0" y1="250" x2="800" y2="250" />
                    <line x1="0" y1="375" x2="800" y2="375" />
                  </g>

                  {/* Stylized Sumba Island Silhouette */}
                  <path
                    d="M 110 215 C 145 165, 225 145, 315 150 C 405 155, 480 120, 565 165 C 635 202, 705 268, 700 325 C 695 375, 625 405, 555 375 C 485 345, 410 315, 310 325 C 230 335, 165 295, 118 258 C 102 245, 98 232, 110 215 Z"
                    fill="#181614"
                    stroke="rgba(234,229,220,0.45)"
                    strokeWidth="1.5"
                  />

                  {/* Route line from TMC to Wanokaka */}
                  <path
                    d="M 185 190 Q 235 240 278 295"
                    fill="none"
                    stroke="#c45a32"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Landmarks */}
                  <g fontFamily="monospace" fontSize="11" fill="#c8bfb0">
                    {/* Weekuri */}
                    <circle cx="132" cy="222" r="3.5" fill="#eae5dc" />
                    <text x="84" y="206">WEEKURI</text>

                    {/* Tambolaka TMC */}
                    <circle cx="185" cy="190" r="4" fill="#eae5dc" />
                    <text x="196" y="185">TAMBOLAKA (TMC)</text>

                    {/* Waikabubak */}
                    <circle cx="268" cy="236" r="3.5" fill="#eae5dc" />
                    <text x="280" y="232">WAIKABUBAK</text>

                    {/* Waingapu */}
                    <circle cx="532" cy="198" r="3.5" fill="#eae5dc" />
                    <text x="544" y="196">WAINGAPU (WGP)</text>

                    {/* Kataka Sumba Sanctuary */}
                    <circle cx="278" cy="295" r="16" fill="rgba(196,90,50,0.18)" stroke="#c45a32" />
                    <circle cx="278" cy="295" r="5" fill="#c45a32" />
                    <text x="300" y="300" fill="#eae5dc" fontWeight="bold">
                      KATAKA SUMBA • WANOKAKA
                    </text>
                  </g>

                  {/* Ocean labels */}
                  <text x="340" y="60" fontFamily="monospace" fontSize="11" fill="rgba(234,229,220,0.35)" letterSpacing="4">
                    SUMBA STRAIT
                  </text>
                  <text x="280" y="455" fontFamily="monospace" fontSize="11" fill="rgba(234,229,220,0.35)" letterSpacing="4">
                    INDIAN OCEAN
                  </text>
                </svg>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                <span>10,909 km² Island • 4 Regencies</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Wanokaka+West+Sumba+Indonesia"
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-limestone"
                >
                  Open Wanokaka in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
