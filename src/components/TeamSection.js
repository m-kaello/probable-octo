import React from "react";
import steven from "../images/image 13.png";
import message from "../images/Msg Steven copy.png";
import linkedIn from "../images/linked in.png";

const TeamSection = () => (
  <section className="h-[776px] bg-[#f4f4f3] pt-[102px]">
    <div className="ml-[14%] w-[86%] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <h4 className="m-0 text-[34px] leading-none font-extrabold tracking-[-0.045em] text-[#526e87]">Meet the Team</h4>
      <div className="mt-[48px] grid grid-cols-[454px_560px] gap-[112px]">
        <div className="h-[529px] overflow-hidden rounded-[9px] bg-[#526e87]"><img className="h-full w-full object-cover" src={steven} alt="Steven Mayatt" /></div>
        <div>
          <div className="relative h-[89px] w-[400px] text-center text-[16px] leading-[34px] font-medium text-[#526e87]"><span className="absolute top-0 left-0 w-[86px] rounded-[11px] bg-[#fcbe17] text-white">Steven</span><span className="absolute top-0 left-[140px]">Haider</span><span className="absolute top-0 left-[280px]">Lauren</span><span className="absolute top-[55px] left-[90px]">Ned</span><span className="absolute top-[55px] left-[210px]">Connor</span><span className="absolute top-[55px] left-[330px]">Rauchan</span></div>
          <h2 className="mt-[38px] mb-7 flex items-baseline whitespace-nowrap leading-none font-black tracking-[-0.055em]"><span className="text-[64px] text-[#fcbe17]">Steven</span><span className="ml-2 text-[36px] tracking-[-0.045em] text-[#179cbd]">Mayatt</span></h2>
          <h5 className="m-0 text-[16px] leading-[1.8] font-extrabold tracking-[-0.04em] text-[#526e87]">Managing Director &nbsp;&nbsp;&nbsp; Creative Director &nbsp;&nbsp;&nbsp; Photographer<br />Entrepreneur &nbsp;&nbsp;&nbsp; Marketeer &nbsp;&nbsp;&nbsp; Coffee Drinker</h5>
          <p className="mt-[29px] w-[470px] text-[16px] leading-[2.05] font-medium tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
          <div className="mt-[47px] flex w-[470px] items-center justify-center gap-[50px]"><img className="w-[68px]" src={message} alt="Message Steven" /><img className="h-[45px] w-[45px]" src={linkedIn} alt="LinkedIn" /></div>
        </div>
      </div>
    </div>
  </section>
);

export default TeamSection;
