import React from "react";
import downArrow from "../images/Down arrow.png";

// Keep each screen's markup independent so responsive refinements do not
// unintentionally change another layout.
const DesktopWorkIntroSection = () => (
  <section className="screen-desktop relative h-screen min-h-[650px] bg-[#fcbe17] max-[1024px]:hidden pointer-coarse:hidden" id="work">
      <h2 className="absolute top-[30%] left-[19%] m-0 text-[6vw] leading-[.96] font-black tracking-[-0.06em] text-white">Take a look at some<br />of our video work...</h2>
      <p className="absolute top-[60%] left-[19%] m-0 w-[45%] text-[1vw] leading-[2.15] font-medium">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta<br />quam ornare. In nec lacinia consectetur placerat vestibulum sem odio.<br />In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <img className="work-intro-arrow--desktop absolute top-[59%] left-[58%] w-[11vw]" src={downArrow} alt="" aria-hidden="true" />
  </section>
);

const TabletWorkIntroSection = () => (
  <section className="screen-tablet relative hidden h-screen min-h-[650px] bg-[#fcbe17] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block" id="tablet-work">
      <h2 className="absolute top-[30%] left-[8.5%] m-0 text-[8vw] leading-[.96] font-black tracking-[-0.06em] text-white">Take a look at some<br />of our video work...</h2>
      <p className="absolute top-[60%] left-[8.5%] m-0 w-[58%] text-[1.25vw] leading-[2.15] font-medium">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta<br />quam ornare. In nec lacinia consectetur placerat vestibulum sem odio.<br />In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <img className="work-intro-arrow--tablet absolute top-[58.5%] left-[59%] w-[15vw]" src={downArrow} alt="" aria-hidden="true" />
  </section>
);

const MobileWorkIntroSection = () => (
  <section className="screen-mobile relative hidden h-screen min-h-[650px] bg-[#fcbe17] max-[767px]:block" id="mobile-work">
      <h2 className="absolute top-[12.5%] left-[5%] m-0 text-[13.5vw] leading-[1.03] font-black tracking-[-0.06em] text-white">Take a look at<br />some of our<br />video work...</h2>
      <p className="absolute top-[40.5%] left-[5%] m-0 w-[90%] text-[4.7vw] leading-[1.48] font-medium tracking-[-0.04em]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <div className="absolute top-[69%] left-[26%] h-[calc(92px+10vw)] w-[47%] overflow-hidden" aria-hidden="true">
        <img className="work-intro-arrow--mobile block w-full" src={downArrow} alt="" />
      </div>
  </section>
);

const WorkIntroSection = () => (
  <>
    <DesktopWorkIntroSection />
    <TabletWorkIntroSection />
    <MobileWorkIntroSection />
  </>
);

export default WorkIntroSection;
