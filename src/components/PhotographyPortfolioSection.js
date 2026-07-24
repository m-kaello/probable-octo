import React from "react";
import shutter from "../images/uil-shutter-alt.png";
import photo from "../images/image.png";
import talkBlue from "../images/Lets Talk Hover Blue.png";
import talkYellow from "../images/Lets Talk Hover Yellow.png";
import talkCircleBlue from "../images/Lets Talk Circle Blue.png";
import talkCircleYellow from "../images/Lets Talk Circle Yellow.png";

const categories = ["Beauty", "Food & Drink", "Product", "Events", "Crowdfunding", "Fashion", "People", "Jewellery"];

const TalkBadge = ({ className, onClick, defaultImage = talkBlue, hoverImage = talkYellow }) => (
  <button type="button" className={`group absolute cursor-pointer border-0 bg-transparent p-0 ${className}`} onClick={onClick}>
    <img className="block w-full transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={defaultImage} alt="Let's talk" />
    <img className="absolute inset-0 w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={hoverImage} alt="" aria-hidden="true" />
  </button>
);

const CategoryLabel = ({ category, fixed = false }) => (
  fixed ? (
    <span className="text-[#fcbe17]">View Beauty</span>
  ) : (
    <span className="relative inline-block">
      <span className="absolute inset-y-0 left-0 -translate-x-1 whitespace-nowrap text-[#fcbe17] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-active:translate-x-0 group-active:opacity-100">View {category.replace(" & ", "&")}</span>
      <span className="inline-block transition-all duration-200 ease-out group-hover:-translate-x-1 group-hover:opacity-0 group-active:-translate-x-1 group-active:opacity-0">{category}</span>
    </span>
  )
);

const DesktopPhotographyPortfolioSection = ({ onLetsTalk }) => {
  return (
    <section className="screen-desktop h-[800px] overflow-hidden bg-[#f4f4f3] pt-[128px] max-[1024px]:hidden pointer-coarse:hidden">
      <div className="relative ml-[14%] w-[86%] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
        <div className="flex items-center gap-6 text-[31px] font-medium text-[#526e87]"><img className="h-10 w-10 object-contain" src={shutter} alt="" /> Photography</div>
        <TalkBadge className="-top-[73px] right-[210px] w-[122px] drop-shadow-[3px_5px_2px_rgba(0,0,0,0.25)]" onClick={onLetsTalk} />
        <div className="mt-[59px] grid grid-cols-[284px_1fr] gap-[104px]">
          <nav className="flex flex-col" aria-label="Photography categories">
            {categories.map((category, index) => <a className="group border-b border-[#526e87]/70 py-[9px] text-[30px] leading-[37px] font-extrabold tracking-[-0.045em] text-[#526e87]" href="#contact" key={category}><CategoryLabel category={category} fixed={index === 0} /></a>)}
          </nav>
          <img className="h-[474px] w-full object-cover" src={photo} alt="Beauty product photography on a pink background" />
        </div>
      </div>
    </section>
  );
};

const TabletPhotographyPortfolioSection = ({ onLetsTalk }) => (
  <section className="screen-tablet relative hidden h-screen min-h-[650px] overflow-hidden border-b-2 border-[#fcbe17] bg-[#f4f4f3] pt-[112px] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block">
    <div className="relative ml-[2.6%] w-[97.4%]">
      <div className="flex items-center gap-6 text-[32px] leading-none font-medium tracking-[-0.04em] text-black">
        <img className="h-[42px] w-[42px] object-contain" src={shutter} alt="" />
        Photography
      </div>
      <TalkBadge className="top-[-24px] left-[85%] w-[68px]" defaultImage={talkCircleBlue} hoverImage={talkCircleYellow} onClick={onLetsTalk} />

      <div className="mt-[50px] grid grid-cols-[25.2vw_63vw] gap-[9.3vw]">
        <nav className="flex h-[42vw] flex-col" aria-label="Photography categories">
          {categories.map((category, index) => (
            <span className="group flex flex-1 items-center border-b border-[#526e87]/70 text-[32px] leading-[1.1] font-extrabold tracking-[-0.055em] text-black" key={category}>
              <CategoryLabel category={category} fixed={index === 0} />
            </span>
          ))}
        </nav>
        <img className="aspect-[1.5] h-auto w-full object-cover" src={photo} alt="Beauty product photography on a pink background" />
      </div>
    </div>
  </section>
);

const MobilePhotographyPortfolioSection = () => (
  <section className="screen-mobile hidden h-screen min-h-[850px] overflow-hidden border-t border-[#1d9cc0] bg-[#f4f4f3] pt-[5.2vh] max-[767px]:block" id="mobile-photography-portfolio">
    <div className="mx-auto w-[88%]">
      <img className="h-[12vw] w-[12vw] object-contain" src={shutter} alt="" />
      <h2 className="mt-[2.4vh] mb-0 text-[9vw] leading-none font-normal tracking-[-0.055em] text-[#526e87]">Photography</h2>
      <img className="mt-[6.2vh] aspect-[1.5] w-full object-cover" src={photo} alt="Beauty product photography on a pink background" />
      <nav className="mt-[2.5vh]" aria-label="Photography categories">
        {categories.map((category, index) => (
          <span className="flex h-[4.9vh] items-center border-b border-[#526e87]/70 text-[7vw] leading-none font-extrabold tracking-[-0.055em] text-[#526e87]" key={category}>
            {index === 0 ? "View Beauty" : category}
          </span>
        ))}
      </nav>
    </div>
  </section>
);

const PhotographyPortfolioSection = ({ onLetsTalk }) => (
  <>
    <DesktopPhotographyPortfolioSection onLetsTalk={onLetsTalk} />
    <TabletPhotographyPortfolioSection onLetsTalk={onLetsTalk} />
    <MobilePhotographyPortfolioSection />
  </>
);

export default PhotographyPortfolioSection;
