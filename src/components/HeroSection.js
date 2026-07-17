import React from "react";
import logo from "../images/logo.png";
import photographer from "../images/AdobeStock_591900500.png";
import filmmaker from "../images/AdobeStock_953789646.png";
import heroVideo from "../images/Hero video.png";
import argos from "../images/image 4.png";
import soap from "../images/image 5.png";
import macmillan from "../images/image 6.png";
import kopparberg from "../images/image 7.png";
import ladbrokes from "../images/image 8.png";
import coop from "../images/image 9.png";
import businessInsider from "../images/image 10.png";
import ggm from "../images/image 11.png";
import telegraph from "../images/image 12.png";

const clients = [argos, soap, macmillan, kopparberg, ladbrokes, coop, businessInsider, ggm, telegraph];

const HeroSection = () => (
    <>
      <section className="mx-auto w-[80%] pt-[105px] pb-[110px] max-[1600px]:hidden" id="top">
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
          with <strong className="font-extrabold text-[#fcbe17]">bags of experience</strong> &amp; who <span className="text-[#ff1e00]">♥</span> what we do :)
        </h1>
        </div>
        <div className="w-full">
          <img className="block h-auto w-full max-w-full rounded-[11px]" src={heroVideo} alt="Outdoor video production shoot on a sunny street" />
        </div>
        <div className="mx-auto grid w-[90%] grid-cols-[660px_1fr] items-center gap-[359px] pt-[105px]" id="about">
      <div>
        <h2 className="m-0 text-[30px] leading-[1.5] font-normal tracking-[-0.04em] text-[#526e87]">As you can see, we’ve <strong className="font-extrabold text-[#fcbe17]">partnered</strong><br />with a lot of amazing people</h2>
        <h3 className="mt-6 mb-[27px] text-[30px] leading-tight font-extrabold tracking-[-0.04em] text-[#179cbd]">in many different industries:</h3>
        <p className="max-w-[550px] text-base leading-9 tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {clients.map((client, index) => <div className="flex h-[90px] items-center justify-center rounded-xl bg-white px-[15px] py-2.5 shadow-[0_4px_5px_rgb(45_60_70_/_25%)]" key={client}><img className="block max-h-[70px] w-auto max-w-full" src={client} alt={`Client logo ${index + 1}`} /></div>)}
      </div>
        </div>
      </section>
      <section className="hidden pt-[49px] max-[1600px]:block" id="tablet-top">
        <div className="mx-auto w-[80%] pb-[52px]">
          <div className="relative flex h-[155px] items-end border-b border-[#526e87]/60"><img className="mb-[7px] w-[270px]" src={logo} alt="Pocket Creatives" /><div className="absolute right-0 bottom-0 flex items-end gap-[40px]" aria-hidden="true"><img className="w-[160px]" src={photographer} alt="" /><img className="w-[215px]" src={filmmaker} alt="" /></div></div>
          <h1 className="mt-[20px] text-[37px] leading-[1.46] font-normal tracking-[-0.055em] text-[#526e87]">We’re a <strong className="font-extrabold text-[#fcbe17]">fast</strong> &amp; <strong className="font-extrabold text-[#fcbe17]">friendly</strong> <strong className="font-extrabold text-[#179cbd]">Video Production</strong> and <strong className="font-extrabold text-[#179cbd]">Photography</strong> company<br />with <strong className="font-extrabold text-[#fcbe17]">bags of experience</strong> &amp; who <span className="text-[#ff1e00]">♥</span> what we do :)</h1>
          <img className="mt-[49px] h-auto w-full rounded-[9px]" src={heroVideo} alt="Outdoor video production shoot on a sunny street" />
        </div>
        <div className="border-b-2 border-[#fcbe17] pt-[76px] pb-[112px]" id="tablet-about">
          <div className="mx-auto grid w-[75%] grid-cols-[46%_44%] gap-[10%]">
            <div><h2 className="m-0 text-[28px] leading-[1.48] tracking-[-0.045em] text-[#526e87]">As you can see, we’ve <strong className="font-extrabold text-[#fcbe17]">partnered</strong><br />with a lot of amazing people</h2><h3 className="mt-[20px] mb-[23px] text-[27px] leading-none font-extrabold tracking-[-0.05em] text-[#179cbd]">in many different industries:</h3><p className="text-[13px] leading-[2] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p></div>
            <div className="grid grid-cols-3 gap-[10px]">{clients.map((client, index) => <div className="flex h-[70px] items-center justify-center rounded-[10px] bg-white px-[11px] shadow-[0_3px_4px_rgb(45_60_70_/_28%)]" key={client}><img className="max-h-[54px] max-w-full object-contain" src={client} alt={`Client logo ${index + 1}`} /></div>)}</div>
          </div>
        </div>
      </section>
    </>
);

export default HeroSection;
