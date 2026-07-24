import React from "react";
import promiseIcon from "../images/pocket-promise.png";

const DesktopPricingSection = () => (
  <section className="screen-desktop h-[620px] border-b-2 border-[#179cbd] bg-[#f4f4f3] max-[1024px]:hidden pointer-coarse:hidden" id="pricing">
    <div className="relative ml-[14%] w-[86%] pt-[76px] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <h2 className="m-0 text-[58px] leading-[1.02] font-black tracking-[-0.055em] text-[#526e87]"><span className="text-[#fcbe17]">We value</span> <span className="text-[#179cbd]">transparency,</span><br />so let’s talk about pricing.</h2>
      <a className="absolute top-[98px] right-[192px] rounded-[10px] bg-[#fcbe17] px-[19px] py-[9px] text-[24px] leading-none font-medium text-black shadow-[0_4px_5px_rgb(0_0_0_/_24%)]" href="#contact">View Pricing</a>
      <h3 className="mt-[58px] mb-0 text-[32px] leading-[.98] font-medium tracking-[-0.045em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur.<br />Placerat quisque feugiat porta quam<br />ornare.</h3>
      <p className="mt-[56px] w-[520px] text-[15px] leading-[2.05] font-medium tracking-[-0.035em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <a className="absolute top-[378px] right-[192px] flex h-[98px] w-[458px] items-center justify-between rounded-[12px] bg-[#fcbe17] px-[43px] text-white shadow-[0_4px_5px_rgb(0_0_0_/_24%)]" href="#contact"><span className="text-[64px] leading-none font-extrabold tracking-[-0.06em]">Request</span><small className="text-center text-[30px] leading-[.72] font-medium tracking-[-0.045em] text-black">a<br />quote</small></a>
    </div>
  </section>
);

const TabletPricingSection = () => (
  <section className="screen-tablet relative hidden h-screen min-h-[650px] overflow-hidden border-b-2 border-[#179cbd] bg-[#f4f4f3] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block max-[1100px]:h-[577px] max-[1100px]:min-h-0" id="tablet-pricing">
    <div className="relative ml-[2.6%] w-[94.8%] pt-[7vw]">
      <h2 className="m-0 text-[5.5vw] leading-[1.02] font-black tracking-[-0.055em] text-black">We value <span className="text-[#179cbd]">transparency,</span><br />so let’s talk about pricing.</h2>
      <span className="absolute top-[9.9vw] right-[6%] rounded-[10px] bg-[#fcbe17] px-[1.25vw] py-[0.55vw] text-[1.38vw] leading-none font-medium text-black shadow-[0_4px_5px_rgb(0_0_0_/_24%)]">View Pricing</span>

      <h3 className="mt-[6vw] mb-0 text-[2.75vw] leading-[.98] font-medium tracking-[-0.045em] text-black">Lorem ipsum dolor sit amet<br />consectetur. Placerat quisque<br />feugiat porta quam ornare.</h3>
      <p className="mt-[6vw] w-[45vw] text-[1.38vw] leading-[2.05] font-medium tracking-[-0.035em] text-black">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>

      <div className="absolute top-[27.5vw] left-[54.7%] flex items-center gap-[0.85vw] text-[3.45vw] leading-none font-medium tracking-[-0.045em] text-black"><img className="h-[3.2vw] w-[3vw] object-contain" src={promiseIcon} alt="" />Pocket Promise</div>
      <div className="absolute top-[37.2vw] left-[54.7%] flex h-[9.5vw] w-[35.2vw] items-center rounded-[12px] bg-[#fcbe17] px-[2.35vw] shadow-[0_4px_5px_rgb(0_0_0_/_24%)]"><span className="text-[6.9vw] leading-none font-extrabold tracking-[-0.06em] text-white">Value</span><span className="ml-1 mt-[1.1vw] text-[3.45vw] leading-none font-medium tracking-[-0.045em] text-black">Price</span><span className="ml-auto text-[4vw] leading-none font-black text-[#179cbd]">✓</span></div>
    </div>
  </section>
);

const MobilePricingSection = () => (
  <section className="screen-mobile relative hidden h-screen min-h-[700px] overflow-hidden border-b-2 border-[#179cbd] bg-[#f4f4f3] max-[767px]:block" id="mobile-pricing">
    <div className="mx-auto w-[89%] pt-[8.1vh]">
      <h2 className="m-0 text-[9.8vw] leading-[.98] font-black tracking-[-0.06em] text-black">We value<br /><span className="text-[#179cbd]">transparency,</span><br />so let’s talk about<br />pricing.</h2>
      <span className="mx-auto mt-[3.8vh] block w-max rounded-[12px] bg-[#fcbe17] px-[16px] py-[7px] text-[4.2vw] leading-none font-medium text-black shadow-[0_3px_4px_rgb(0_0_0_/_22%)]">View Pricing</span>
      <h3 className="mt-[3.8vh] mb-0 text-[7vw] leading-[.98] font-medium tracking-[-0.055em] text-black">Lorem ipsum dolor sit amet<br />consectetur. Placerat quisque<br />feugiat porta quam ornare.</h3>
    </div>
    <div className="absolute top-[70.7%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[10vw] leading-none font-medium tracking-[-0.055em] text-black">Pocket Promise</div>
    <div className="absolute top-[79.3%] left-1/2 flex h-[9.8vh] w-[89%] -translate-x-1/2 items-center rounded-[14px] bg-[#fcbe17] px-[7vw] shadow-[0_4px_5px_rgb(0_0_0_/_24%)]"><span className="text-[15vw] leading-none font-extrabold tracking-[-0.07em] text-white">Value</span><span className="ml-1 mt-[2vw] text-[7vw] leading-none font-medium tracking-[-0.055em] text-black">Price</span><span className="ml-auto text-[8vw] leading-none font-black text-[#179cbd]">✓</span></div>
  </section>
);

const PricingSection = () => (
  <>
    <DesktopPricingSection />
    <TabletPricingSection />
    <MobilePricingSection />
  </>
);

export default PricingSection;
