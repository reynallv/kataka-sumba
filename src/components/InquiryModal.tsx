"use client";

import React, { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { BRAND, PAVILIONS } from "@/data/retreat";

interface InquiryModalProps {
  open: boolean;
  defaultPavilion?: string;
  onClose: () => void;
}

export function InquiryModal({ open, defaultPavilion, onClose }: InquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pavilion, setPavilion] = useState(defaultPavilion || PAVILIONS[0].name);
  const [season, setSeason] = useState("Dry Season (May – Nov)");
  const [guests, setGuests] = useState("2 Guests");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultPavilion) setPavilion(defaultPavilion);
  }, [defaultPavilion]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-end bg-obsidian/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      onClick={resetAndClose}
    >
      <div
        className="relative flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-limestone/20 bg-obsidian p-6 text-limestone md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between border-b border-limestone/15 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                Private Stay Inquiry
              </p>
              <h2 id="inquiry-title" className="mt-2 font-display text-3xl font-bold">
                Reserve at Kataka
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close reservation inquiry"
              className="inline-flex h-11 w-11 items-center justify-center border border-limestone/25 text-limestone hover:border-limestone cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-10 space-y-6 border border-limestone/20 bg-basalt p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center border border-terracotta text-terracotta">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold">Inquiry recorded</h3>
              <p className="text-lg leading-relaxed text-limestone/90">
                Thank you, {name}. Your private stay inquiry for{" "}
                <strong className="font-semibold text-limestone">{pavilion}</strong> ({guests},{" "}
                {season}) has been prepared for our concierge team.
              </p>
              <p className="font-mono text-xs leading-relaxed text-sand">
                Note: {BRAND.fictionalDisclosure} No live booking or payment has been processed.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="border border-limestone px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-limestone hover:bg-limestone hover:text-obsidian cursor-pointer"
              >
                Return to sanctuary
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <p className="text-base leading-relaxed text-sand">
                Because Kataka Sumba comprises eleven private pavilions, stays are arranged
                individually by our island host team. Share your preferred dates and pavilion below.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    Full Name
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ayu Prameswari"
                    className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone placeholder:text-sand/50 focus:border-terracotta focus:outline-none"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    Email Address
                  </span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone placeholder:text-sand/50 focus:border-terracotta focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                  Preferred Pavilion
                </span>
                <select
                  value={pavilion}
                  onChange={(e) => setPavilion(e.target.value)}
                  className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone focus:border-terracotta focus:outline-none"
                >
                  {PAVILIONS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.areaSqm} m² • {p.capacity})
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    Preferred Season
                  </span>
                  <select
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone focus:border-terracotta focus:outline-none"
                  >
                    <option>Dry Season (May – Nov)</option>
                    <option>Green Monsoon (Dec – Apr)</option>
                    <option>Flexible Dates</option>
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                    Party Size
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone focus:border-terracotta focus:outline-none"
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3–4 Guests</option>
                    <option>5–6 Guests (Estate)</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                  Arrival &amp; Experience Notes
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tambolaka (TMC) transfer, surf guide, hearth dining, dietary notes..."
                  className="w-full border border-limestone/25 bg-basalt px-4 py-3 text-base text-limestone placeholder:text-sand/50 focus:border-terracotta focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-terracotta px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-limestone transition-colors hover:bg-terracotta-dark cursor-pointer"
              >
                Send Private Inquiry
              </button>
            </form>
          )}
        </div>

        <p className="mt-8 border-t border-limestone/15 pt-4 font-mono text-[11px] leading-relaxed text-sand/80">
          {BRAND.email} • {BRAND.phone}
        </p>
      </div>
    </div>
  );
}
