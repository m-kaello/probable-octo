import React from "react";
import hello from "../images/Say Hello Hover.png";

const ServicesSection = () => (
  <section className="h-[678px] bg-[#fcbe17]" id="services">
    <div className="ml-[14%] w-[86%] pt-[96px] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <div className="flex items-start justify-between">
        <h2 className="m-0 text-[64px] leading-[.98] font-black tracking-[-0.055em] text-white">Services - <span className="text-[#179cbd]">Check ✓</span><br />Quality - <span className="text-[#179cbd]">Check ✓</span><br />People - <span className="text-[#179cbd]">Check ✓</span></h2>
        <img className="mr-[210px] mt-0 w-[122px] drop-shadow-[3px_5px_2px_rgba(0,0,0,0.25)]" src={hello} alt="Say hello" />
      </div>
      <div className="mt-[70px] grid grid-cols-[300px_300px_300px] gap-[79px]">
        <article><h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em]">Proactive</h3><p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em]">We pride ourselves on our quality of service above everything else. We’ve taken the time to build a cracking little team at Pocket, and we make sure that you feel the benefits of working with a dedicated video production company who are there for you, and dedicated to the success of your project.</p></article>
        <article><h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em]">Nerds for Visuals</h3><p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em]">Lorem ipsum dolor sit amet consectetur. Fermentum ut laoreet nunc at amet. Pretium sed tristique eu erat dui elementum eu duis. Sem posuere congue pellentesque duis in. Nunc id ridiculus mattis ullamcorper in id accumsan eu habitant. Mollis duis eu tellus aliquam viverra. Amet feugiat et habitasse mauris massa iaculis. Id at.</p></article>
        <article><h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em]">Valuable</h3><p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em]">Lorem ipsum dolor sit amet consectetur. Varius tempor id nulla aliquet gravida. Quis at auctor quis lectus velit id parturient bibendum. Amet a erat faucibus enim orci. Praesent magna facilisi erat eget dictumst nulla nunc. Scelerisque cras viverra ipsum at accumsan a. Sed sollicitudin lacinia amet arcu volutpat. Id.</p></article>
      </div>
    </div>
  </section>
);

export default ServicesSection;
