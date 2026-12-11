"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { SocialToStore } from "./SocialToStore";
import { BentoFeatures } from "./BentoFeatures";
import { StoreShowcase } from "./StoreShowcase";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { TestimonialsAndFaq } from "./TestimonialsAndFaq";
import { FinalCtaAndFooter } from "./FinalCtaAndFooter";
import { StartModal } from "./StartModal";

export function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [prefillHandle, setPrefillHandle] = useState("");

  const handleOpenStart = (handle = "") => {
    setPrefillHandle(handle);
    setModalKey((k) => k + 1);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <Navbar onOpenStart={handleOpenStart} />
      <main>
        <Hero onOpenStart={handleOpenStart} />
        <SocialToStore />
        <BentoFeatures />
        <StoreShowcase onOpenStart={handleOpenStart} />
        <HowItWorks onOpenStart={handleOpenStart} />
        <Pricing onOpenStart={handleOpenStart} />
        <TestimonialsAndFaq />
      </main>
      <FinalCtaAndFooter onOpenStart={handleOpenStart} />
      <StartModal
        key={modalKey}
        open={modalOpen}
        initialHandle={prefillHandle}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
