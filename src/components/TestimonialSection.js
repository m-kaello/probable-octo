import React from "react";
import bts from "../images/BTS Vid.png";
import google from "../images/Google_G_logo_1.png";

const reviews = [
  ["I had a such a great time working with Steven and his team! They were very professional and they created a safe space for me which made my job as a model on set easier and more enjoyable. Would definitely love to work with them again. :)", "Winnie Asawakanjanakit"],
  ["Steve & Charlie at Pocket Creatives were fantastic, really first class. Our project involved an older actor and not only did they conduct the pre-shoot with personable, fact-finding efficiency, but they were very considerate, accommodating...", "Crime And Comedy Theatre Co.."],
  ["Very professional company to deal with and delighted with the product videos received. Always a pleasure to deal with Steven and his team.", "John Bond"],
  ["I've shot with Pocket Creatives on a number of occasions as a model and actor. Always delivering amazing results for clients - gorgeous images and a fun and creative environment. I am constantly looking forward to the next opportunity to shoot with...", "Marcus Ramtuhul"],
  ["Really enjoyed working with Pocket Creatives on a video campaign & webinar. Delivery was quick and to high standard. Thank you!", "Klara Niklewicz"],
  ["Pocket Creatives were professional, helpful and a pleasure to work with from planning through to the finished project.", "Natalie Moore"]
];

const TestimonialSection = () => (
  <section className="h-[680px] overflow-hidden bg-[#f4f4f3] pt-[70px]">
    <div className="mx-[14%] max-[1600px]:mx-[12.5%]">
      <div className="grid grid-cols-[460px_520px] justify-between">
        <div>
          <h2 className="m-0 text-[60px] leading-[1.08] font-black tracking-[-0.055em] text-[#526e87]">Go behind the<br />scenes of our<br /><span className="border-b-4 border-[#179cbd] text-[#179cbd]">5 Star</span> Service</h2>
          <div className="mt-[28px] flex items-center gap-[15px] text-[20px] leading-[1.05] font-extrabold tracking-[-0.04em] text-[#526e87]"><img className="w-9" src={google} alt="Google" /><span>Based on<br />88 reviews</span></div>
        </div>
        <div><p className="m-0 text-[14px] leading-none text-[#526e87]">*Click on Video to toggle sound</p><img className="mt-2 h-[293px] w-[520px] rounded-[11px] object-cover" src={bts} alt="Behind the scenes product shoot" /></div>
      </div>
    </div>
    <div className="mt-[49px] ml-5 flex w-max gap-[14px]">
      {reviews.map(([quote, name]) => <article className="h-[215px] w-[calc((100vw_-_120px)/5)] shrink-0 rounded-[22px] bg-[#e4e4e4] p-[9px]" key={name}><div className="h-[165px] overflow-hidden rounded-[16px] bg-white px-[14px] py-[13px]"><p className="m-0 text-[13px] leading-[1.34] font-medium tracking-[-0.03em] text-black">{quote}</p></div><strong className="mt-[11px] block truncate px-[11px] text-[14px] leading-none font-extrabold tracking-[-0.04em] text-[#526e87]">{name}</strong></article>)}
    </div>
  </section>
);

export default TestimonialSection;
