import React, { useState } from "react";
import Header from "../components/Header";
import ContactModal from "../components/ContactModal";
import AboutHeroSection from "../components/about/AboutHeroSection";
import AboutIntroSection from "../components/about/AboutIntroSection";
import AboutWorksSection from "../components/about/AboutWorksSection";
import AboutProductionSection from "../components/about/AboutProductionSection";
import WhyWorkWithUsSection from "../components/about/WhyWorkWithUsSection";
import AboutShowreelSection from "../components/about/AboutShowreelSection";
import ClientsSection from "../components/about/ClientsSection";
import OurStorySection from "../components/about/OurStorySection";
import ContactSection from "../components/ContactSection";

const AboutPage = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen min-w-0 overflow-hidden bg-[#f4f4f3] font-[Inter,Arial,Helvetica,sans-serif] text-[#526e87] antialiased">
        <main>
          <Header currentPage="About" />
          <AboutHeroSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <AboutIntroSection onLetsTalk={() => setIsContactModalOpen(true)} />
          <AboutWorksSection />
          <AboutProductionSection />
          <WhyWorkWithUsSection />
          <AboutShowreelSection />
          <ClientsSection />
          <OurStorySection />
          <ContactSection />
        </main>
      </div>
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
};

export default AboutPage;

export const Head = () => (
  <>
    <title>About | Pocket Creatives</title>
    <meta
      name="description"
      content="Find out more about the Pocket Creatives production team and what we stand for."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&display=swap"
      rel="stylesheet"
    />
  </>
);
