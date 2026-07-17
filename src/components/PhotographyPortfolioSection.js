import React from "react";
import shutter from "../images/uil-shutter-alt.png";
import photo from "../images/image.png";
import talk from "../images/Lets Talk Hover.png";

const PhotographyPortfolioSection = () => {
  const categories = ["View Beauty", "Food & Drink", "Product", "Events", "Crowdfunding", "Fashion", "People", "Jewellery"];
  return (
    <section className="h-[800px] overflow-hidden bg-[#f4f4f3] pt-[128px]">
      <div className="relative ml-[14%] w-[86%] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
        <div className="flex items-center gap-6 text-[31px] font-medium text-[#526e87]"><img className="h-10 w-10 object-contain" src={shutter} alt="" /> Photography</div>
        <img className="absolute -top-[73px] right-[210px] w-[122px] drop-shadow-[3px_5px_2px_rgba(0,0,0,0.25)]" src={talk} alt="Let's talk" />
        <div className="mt-[59px] grid grid-cols-[284px_1fr] gap-[104px]">
          <nav className="flex flex-col" aria-label="Photography categories">
            {categories.map((category, index) => <a className={`border-b border-[#526e87]/70 py-[9px] text-[30px] leading-[37px] font-extrabold tracking-[-0.045em] ${index === 0 ? "text-[#fcbe17]" : "text-[#526e87]"}`} href="#contact" key={category}>{category}</a>)}
          </nav>
          <img className="h-[474px] w-full object-cover" src={photo} alt="Beauty product photography on a pink background" />
        </div>
      </div>
    </section>
  );
};

export default PhotographyPortfolioSection;
