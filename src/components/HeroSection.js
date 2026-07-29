import React, { useEffect, useState } from "react";
import logo from "../images/logo.png";
import mobileLogo from "../images/Pocket-hori 1.png";
import photographer from "../images/AdobeStock_591900500.png";
import filmmaker from "../images/AdobeStock_953789646.png";
import heroVideo from "../images/Hero Video.mp4";
import heart from "../images/heart.png";
import argos from "../images/image 4.png";
import soap from "../images/image 5.png";
import macmillan from "../images/image 6.png";
import kopparberg from "../images/image 7.png";
import ladbrokes from "../images/image 8.png";
import coop from "../images/image 9.png";
import businessInsider from "../images/image 10.png";
import ggm from "../images/image 11.png";
import telegraph from "../images/image 12.png";
import unilever from "../images/unilever.png";
import nursem from "../images/nursem.png";
import colman from "../images/colman.png";
import rightmove from "../images/rightmove.png";
import qvc from "../images/qvc.png";
import masabi from "../images/masabi.png";
import vidaGlow from "../images/vidaglow.png";
import prestigeFlowers from "../images/prestigeflowers.png";
import saputo from "../images/saputo.png";

const clients = [argos, soap, macmillan, kopparberg, ladbrokes, coop, businessInsider, ggm, telegraph];
const alternateClients = [unilever, nursem, colman, rightmove, qvc, masabi, vidaGlow, prestigeFlowers, saputo];

const HeartIcon = () => <img className="mx-[0.08em] inline-block h-[0.76em] w-auto -translate-y-[0.03em] align-middle" src={heart} alt="love" />;

const HeroVideo = ({ className }) => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <button
      className="block w-full cursor-pointer border-0 bg-transparent p-0"
      type="button"
      aria-label={isMuted ? "Play hero video with sound" : "Mute hero video"}
      aria-pressed={!isMuted}
      onClick={() => setIsMuted((muted) => !muted)}
    >
      <video className={className} src={heroVideo} autoPlay muted={isMuted} loop playsInline preload="metadata" onEnded={(event) => { event.currentTarget.currentTime = 0; event.currentTarget.play()?.catch(() => {}); }} />
    </button>
  );
};

export const ClientLogoCarousel = ({ cardClass, imageClass, initialAlternate = false }) => {
  const [showAlternate, setShowAlternate] = useState(initialAlternate);

  useEffect(() => {
    const interval = window.setInterval(() => setShowAlternate((visible) => !visible), 5000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="-mx-3 overflow-hidden px-3 pb-3" aria-label="Client logos">
      <div className="flex gap-6 transition-transform duration-1000 ease-in-out" style={{ transform: showAlternate ? "translateX(calc(-100% - 1.5rem))" : "translateX(0)" }}>
        <div className="grid min-w-full grid-cols-3 gap-3 pb-1">
          {clients.map((client, index) => <div className={cardClass} key={client}><img className={imageClass} src={client} alt={`Client logo ${index + 1}`} /></div>)}
        </div>
        <div className="grid min-w-full grid-cols-3 gap-3 pb-1">
          {alternateClients.map((client, index) => <div className={cardClass} key={client}><img className={imageClass} src={client} alt={`Client logo ${index + 10}`} /></div>)}
        </div>
      </div>
    </div>
  );
};

const MobileHeroSection = () => (
  <section className="screen-mobile hidden max-[767px]:block" id="top">
    <div className="pt-[19vw]">
      <div className="relative mx-auto h-[7.5vw] w-[90.6%] border-b border-[#526e87]">
        <img className="absolute bottom-[1.5vw] left-0 w-[61vw] max-w-full" src={mobileLogo} alt="Pocket Creatives" />
      </div>
      <h1 className="mx-auto mt-[2.6vw] w-[90.6%] text-[7vw] leading-[1.48] font-normal tracking-[-0.055em] text-[#526e87]">A <em className="font-normal text-[#179cbd]">fast</em> &amp; <strong className="font-extrabold text-[#179cbd]">friendly</strong> <strong className="font-extrabold text-black">Video<br />Production</strong> and <strong className="font-extrabold text-black">Photography</strong><br />company with <strong className="font-extrabold text-black">bags of<br />experience</strong> and who <HeartIcon /> what<br />we do. :)</h1>
      <div className="mx-auto mt-[38px] w-[89%] max-[375px]:mt-[30px]"><p className="mb-[8px] text-[13px] leading-none text-[#526e87] max-[375px]:mb-[6px] max-[375px]:text-[11px]">*Tap Video to toggle sound</p><HeroVideo className="aspect-[1.75] w-full rounded-[8px] object-cover" /></div>
      <div className="mx-auto w-[93%] pt-[42px] pb-[82px] max-[375px]:pt-[42px] max-[375px]:pb-[64px]" id="about">
        <h2 className="m-0 text-[27px] leading-[1.35] font-normal tracking-[-0.05em] text-[#526e87] max-[375px]:text-[20px] max-[375px]:leading-[1.6]">As you can see, we’ve<br /><strong className="font-extrabold text-[#fcbe17]">partnered</strong> with a lot of<br />amazing people</h2>
        <h3 className="mt-[46px] mb-[28px] text-[27px] leading-none font-extrabold tracking-[-0.055em] text-[#179cbd] max-[375px]:mt-[30px] max-[375px]:mb-[17px] max-[375px]:text-[20px]">in many different industries:</h3>
        <p className="m-0 text-[17px] leading-[1.48] tracking-[-0.045em] text-[#526e87] max-[375px]:text-[14px] max-[375px]:leading-[1.5]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      </div>
    </div>
  </section>
);

const TabletHeroSection = ({ wideTouch = false }) => (
  <section className={`screen-tablet hidden pt-[65px] ${wideTouch ? "min-[1025px]:pointer-coarse:block" : "min-[768px]:block min-[1025px]:hidden"}`} id={wideTouch ? "tablet-touch-top" : "tablet-top"}>
    <div className="pt-[0px]">
      <div className="relative mx-auto flex h-[84px] w-[83%] items-end border-b border-[#526e87]/60 pb-[14px]"><h2 className="m-0 text-[27px] leading-none font-extrabold tracking-[-0.055em] text-[#526e87]">Pocket Creatives:</h2><span className="absolute right-[169px] bottom-[91px] whitespace-nowrap font-['Comic_Sans_MS','Comic_Sans',cursive] text-[8px] leading-none text-[#ff00fb]">Directors with equipment</span><div className="absolute right-[40px] bottom-0 flex items-end gap-[30px]" aria-hidden="true"><img className="w-[145px]" src={photographer} alt="" /><img className="w-[165px]" src={filmmaker} alt="" /></div></div>
      <h1 className="mx-auto mt-[20px] w-[83%] text-[35px] leading-[1.34] font-normal tracking-[-0.055em] text-[#526e87]">A <em className="font-normal text-[#179cbd]">fast</em> &amp; <strong className="font-extrabold text-[#fcbe17]">friendly</strong> <strong className="font-extrabold text-black">Video Production</strong> and <strong className="font-extrabold text-black">Photography</strong><br />company with <strong className="font-extrabold text-black">bags of experience</strong> &amp; who <HeartIcon /> what we do.</h1>
      <div className="mx-auto mt-[60px] w-[95%]"><p className="mb-[6px] text-[12px] leading-none text-[#526e87]">*Click on Video to toggle sound</p><HeroVideo className="block h-auto w-full rounded-[10px]" /></div>
      <div className="mx-auto grid w-[95%] grid-cols-[48%_44%] gap-[8%] pt-[80px] pb-[112px]" id="tablet-about"><div><h2 className="m-0 text-[28px] leading-[1.35] font-normal tracking-[-0.045em] text-[#526e87]">As you can see, we’ve <strong className="font-extrabold text-[#179cbd]">partnered</strong><br />with a lot of amazing people</h2><h3 className="mt-[24px] mb-[27px] text-[27px] leading-none font-extrabold tracking-[-0.045em] text-black">in many different industries:</h3><p className="max-w-[560px] text-[13px] leading-[2] tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p></div><ClientLogoCarousel cardClass="flex h-[70px] items-center justify-center rounded-[10px] bg-white px-[11px] shadow-[0_3px_4px_rgb(45_60_70_/_28%)]" imageClass="block max-h-[54px] w-auto max-w-full" /></div>
    </div>
  </section>
);

const DesktopHeroSection = () => (
  <section className="screen-desktop hidden pt-[49px] min-[1025px]:block min-[1601px]:hidden pointer-coarse:hidden" id="desktop-top">
    <div className="mx-auto w-[80%] pb-[52px]">
      <div className="relative flex h-[155px] items-end border-b border-[#526e87]/60"><img className="mb-[7px] w-[270px]" src={logo} alt="Pocket Creatives" /><div className="absolute right-0 bottom-0 flex items-end gap-[40px]" aria-hidden="true"><img className="w-[160px]" src={photographer} alt="" /><img className="w-[215px]" src={filmmaker} alt="" /></div></div>
      <h1 className="mt-[20px] text-[37px] leading-[1.46] font-normal tracking-[-0.055em] text-[#526e87]">We’re a <strong className="font-extrabold text-[#fcbe17]">fast</strong> &amp; <strong className="font-extrabold text-[#fcbe17]">friendly</strong> <strong className="font-extrabold text-[#179cbd]">Video Production</strong> and <strong className="font-extrabold text-[#179cbd]">Photography</strong> company<br />with <strong className="font-extrabold text-[#fcbe17]">bags of experience</strong> &amp; who <HeartIcon /> what we do :)</h1>
      <div className="mt-[49px]"><p className="mb-[6px] text-[12px] leading-none text-[#526e87]">*Click on Video to toggle sound</p><HeroVideo className="h-auto w-full rounded-[9px]" /></div>
    </div>
    <div className="border-b-2 border-[#fcbe17] pt-[76px] pb-[112px]" id="tablet-about"><div className="mx-auto grid w-[75%] grid-cols-[46%_44%] gap-[10%]"><div><h2 className="m-0 text-[28px] leading-[1.48] tracking-[-0.045em] text-[#526e87]">As you can see, we’ve <strong className="font-extrabold text-[#fcbe17]">partnered</strong><br />with a lot of amazing people</h2><h3 className="mt-[20px] mb-[23px] text-[27px] leading-none font-extrabold tracking-[-0.05em] text-[#179cbd]">in many different industries:</h3><p className="text-[13px] leading-[2] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p></div><ClientLogoCarousel cardClass="flex h-[70px] items-center justify-center rounded-[10px] bg-white px-[11px] shadow-[0_3px_4px_rgb(45_60_70_/_28%)]" imageClass="max-h-[54px] max-w-full object-contain" /></div></div>
  </section>
);

const HeroSection = () => (
    <>
      <section className="screen-desktop mx-auto w-[80%] pt-[105px] pb-[110px] max-[1600px]:hidden" id="top">
        <div className="mb-14 w-full">
          <div className="relative flex h-[195px] items-end border-b-2 border-[#526e87]">
            <img className="mb-2 block w-[340px] max-w-full" src={logo} alt="Pocket Creatives" />
            <div className="absolute right-[15px] bottom-0 flex items-end gap-[42px]" aria-hidden="true">
              <img className="block w-[260px] max-w-full" src={photographer} alt="" />
              <img className="block w-[320px] max-w-full" src={filmmaker} alt="" />
            </div>
        </div>
        <h1 className="mt-6 text-[49px] leading-[1.46] font-normal tracking-[-0.05em] text-[#526e87]">
          We’re a <strong className="font-extrabold text-[#fcbe17]">fast</strong> &amp; <strong className="font-extrabold text-[#fcbe17]">friendly</strong> <strong className="font-extrabold text-[#179cbd]">Video Production</strong> and <strong className="font-extrabold text-[#179cbd]">Photography</strong> company<br />
          with <strong className="font-extrabold text-[#fcbe17]">bags of experience</strong> &amp; who <HeartIcon /> what we do :)
        </h1>
        </div>
        <div className="w-full">
          <p className="mb-2 text-[14px] leading-none text-[#526e87]">*Click on Video to toggle sound</p>
          <HeroVideo className="block h-auto w-full max-w-full rounded-[11px]" />
        </div>
        <div className="mx-auto grid w-[90%] grid-cols-[660px_1fr] items-center gap-[359px] pt-[105px]" id="about">
      <div>
        <h2 className="m-0 text-[30px] leading-[1.5] font-normal tracking-[-0.04em] text-[#526e87]">As you can see, we’ve <strong className="font-extrabold text-[#fcbe17]">partnered</strong><br />with a lot of amazing people</h2>
        <h3 className="mt-6 mb-[27px] text-[30px] leading-tight font-extrabold tracking-[-0.04em] text-[#179cbd]">in many different industries:</h3>
        <p className="max-w-[550px] text-base leading-9 tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      </div>
      <ClientLogoCarousel cardClass="flex h-[90px] items-center justify-center rounded-xl bg-white px-[15px] py-2.5 shadow-[0_4px_5px_rgb(45_60_70_/_25%)]" imageClass="block max-h-[70px] w-auto max-w-full" />
        </div>
      </section>
      <DesktopHeroSection />
      <TabletHeroSection />
      <TabletHeroSection wideTouch />
      <MobileHeroSection />
    </>
);

export default HeroSection;
