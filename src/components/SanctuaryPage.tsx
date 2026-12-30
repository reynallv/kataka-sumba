"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroAndIntro } from "./HeroAndIntro";
import { DestinationSection } from "./DestinationSection";
import { StaySection } from "./StaySection";
import { ExperiencesSection } from "./ExperiencesSection";
import { ArchitectureSection } from "./ArchitectureSection";
import { NumbersSection } from "./NumbersSection";
import { GallerySection } from "./GallerySection";
import { LocationSection } from "./LocationSection";
import { FooterCurtain } from "./FooterCurtain";
import { InquiryModal } from "./InquiryModal";

export function SanctuaryPage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedPavilion, setSelectedPavilion] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (pavilionName?: string) => {
    setSelectedPavilion(pavilionName);
    setInquiryOpen(true);
  };

  return (
    <>
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <main>
        <HeroAndIntro onOpenInquiry={handleOpenInquiry} />
        <DestinationSection />
        <StaySection onOpenInquiry={handleOpenInquiry} />
        <ExperiencesSection />
        <ArchitectureSection />
        <NumbersSection />
        <GallerySection />
        <LocationSection />
      </main>
      <FooterCurtain onOpenInquiry={handleOpenInquiry} />
      <InquiryModal
        open={inquiryOpen}
        defaultPavilion={selectedPavilion}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
}
