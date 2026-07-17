import React from "react";

const PricingSection = () => (
  <section className="h-[620px] border-b-2 border-[#179cbd] bg-[#f4f4f3]" id="pricing">
    <div className="relative ml-[14%] w-[86%] pt-[76px] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <h2 className="m-0 text-[58px] leading-[1.02] font-black tracking-[-0.055em] text-[#526e87]"><span className="text-[#fcbe17]">We value</span> <span className="text-[#179cbd]">transparency,</span><br />so let’s talk about pricing.</h2>
      <a className="absolute top-[98px] right-[192px] rounded-[10px] bg-[#fcbe17] px-[19px] py-[9px] text-[24px] leading-none font-medium text-black shadow-[0_4px_5px_rgb(0_0_0_/_24%)]" href="#contact">View Pricing</a>
      <h3 className="mt-[58px] mb-0 text-[32px] leading-[.98] font-medium tracking-[-0.045em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur.<br />Placerat quisque feugiat porta quam<br />ornare.</h3>
      <p className="mt-[56px] w-[520px] text-[15px] leading-[2.05] font-medium tracking-[-0.035em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <a className="absolute top-[378px] right-[192px] flex h-[98px] w-[458px] items-center justify-between rounded-[12px] bg-[#fcbe17] px-[43px] text-white shadow-[0_4px_5px_rgb(0_0_0_/_24%)]" href="#contact"><span className="text-[64px] leading-none font-extrabold tracking-[-0.06em]">Request</span><small className="text-center text-[30px] leading-[.72] font-medium tracking-[-0.045em] text-black">a<br />quote</small></a>
    </div>
  </section>
);

export default PricingSection;
