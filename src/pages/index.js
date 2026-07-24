import React, { useState } from "react";
import HeroSection from "../components/HeroSection";
import WorkIntroSection from "../components/WorkIntroSection";
import VideoPortfolioSection from "../components/VideoPortfolioSection";
import PhotographyIntroSection from "../components/PhotographyIntroSection";
import PhotographyPortfolioSection from "../components/PhotographyPortfolioSection";
import ServicesSection from "../components/ServicesSection";
import TeamSection from "../components/TeamSection";
import TestimonialSection from "../components/TestimonialSection";
import PricingSection from "../components/PricingSection";
import ContactSection from "../components/ContactSection";
import Header from "../components/Header";
import ContactModal from "../components/ContactModal";

const IndexPage = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <div className="min-w-0 overflow-hidden bg-[#f4f4f3] font-[Inter,Arial,Helvetica,sans-serif] text-[#0b0b0b] antialiased min-[1601px]:min-w-[1180px]">
        <main>
          <Header />
          <div className="h-[106px] max-[1600px]:h-[80px]" aria-hidden="true" />
          <HeroSection />
          <WorkIntroSection />
          <VideoPortfolioSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <PhotographyIntroSection />
          <PhotographyPortfolioSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <ServicesSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <TeamSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <TestimonialSection />
          <PricingSection />
          <ContactSection />
        </main>
      </div>
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
};

export default IndexPage;

export const Head = () => (
  <>
    <title>Pocket Creative</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&display=swap"
      rel="stylesheet"
    />
  </>
);
