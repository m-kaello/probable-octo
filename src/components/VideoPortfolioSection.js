import React from "react";
import play from "../images/uil-play-circle.png";
import beauty from "../images/Beauty Slider.png";
import food from "../images/Food Drink Slider.png";
import product from "../images/Product Slider.png";
import talk from "../images/Lets Talk Hover.png";
import previousArrow from "../images/Right arrow.png";
import nextArrow from "../images/Right arrow (1).png";

const VideoPortfolioSection = () => (
  <section className="h-screen min-h-[700px] overflow-hidden bg-[#f4f4f3] pt-[130px]">
    <div className="relative ml-[14%] w-[86%] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <div className="flex items-center gap-3.5 text-2xl font-medium tracking-[-0.04em] text-[#526e87]">
        <img className="h-[30px] w-[30px] object-contain" src={play} alt="" />
        Video Production
      </div>
      <img className="absolute top-[-75px] left-[74%] w-[120px]" src={talk} alt="Let's talk" />
      <div className="mt-[65px] grid grid-cols-[43.5%_43.5%_1fr] gap-10">
        <article>
          <h3 className="mb-[36px] text-[60px] leading-none font-black tracking-[-0.055em]">Beauty</h3>
          <img className="aspect-[712/400] h-auto w-full rounded-lg object-cover object-center" src={beauty} alt="Beauty video project" />
          <p className="mt-1 text-[10px] text-[#526e87]">*Drag to play the next Video, Click to toggle sound</p>
          <div className="mt-2 flex gap-[17px]">
            <button type="button" aria-label="Previous video"><img className="h-[23px] w-[23px]" src={previousArrow} alt="" /></button>
            <button type="button" aria-label="Next video"><img className="h-[23px] w-[23px]" src={nextArrow} alt="" /></button>
          </div>
        </article>
        <article>
          <h3 className="mb-[36px] text-[60px] leading-none font-black tracking-[-0.055em]">Food&amp;Drink</h3>
          <img className="aspect-[712/400] h-auto w-full rounded-lg object-cover object-center" src={food} alt="Food and drink video project" />
        </article>
        <article>
          <h3 className="mb-[36px] whitespace-nowrap text-[60px] leading-none font-black tracking-[-0.055em]">Product</h3>
          <img className="h-[20.8vw] w-full rounded-l-lg object-cover object-left" src={product} alt="Product video project" />
        </article>
      </div>
    </div>
  </section>
);

export default VideoPortfolioSection;
