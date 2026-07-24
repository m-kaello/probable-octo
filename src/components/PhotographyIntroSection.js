import React from "react";

const DesktopPhotographyIntroSection = () => (
  <section className="screen-desktop h-[780px] bg-[#179cbd] text-white max-[1024px]:hidden pointer-coarse:hidden">
    <div className="ml-[14%] w-[86%] pt-[220px] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <h2 className="m-0 text-[88px] leading-[.92] font-black tracking-[-0.055em]">We <span className="tracking-[-0.14em] text-[#fcbe17]">squeeze</span> quality into<br />every pixel...</h2>
      <div className="mt-[72px] grid grid-cols-[460px_400px] gap-[80px]">
        <p className="m-0 text-[13px] leading-7 font-medium text-[#0b0b0b]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
        <h3 className="m-0 text-[28px] leading-[1.05] font-extrabold tracking-[-0.04em]">See some of our Photography<br />work for different industries<br />below.</h3>
      </div>
    </div>
  </section>
);

const TabletPhotographyIntroSection = () => (
  <section className="screen-tablet hidden h-screen min-h-[650px] bg-[#179cbd] text-white min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block">
    <div className="ml-[2.6%] w-[94%] pt-[29vh]">
      <h2 className="m-0 text-[8vw] leading-[.95] font-black tracking-[-0.055em]">We <span className="tracking-[-0.14em] text-[#fcbe17]">squeeze</span> quality into<br />every pixel...</h2>
      <div className="mt-[8.5vh] grid grid-cols-[43%_38%] gap-[7%]">
        <p className="m-0 text-[1.35vw] leading-[2.05] font-medium text-[#0b0b0b]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
        <h3 className="m-0 text-[2.7vw] leading-[1.05] font-extrabold tracking-[-0.04em]">See some of our Photography<br />work for different industries<br />below.</h3>
      </div>
    </div>
  </section>
);

const MobilePhotographyIntroSection = () => (
  <section className="screen-mobile hidden h-screen min-h-[760px] bg-[#179cbd] text-white max-[767px]:block" id="mobile-photography-intro">
    <div className="w-[90%] pt-[14vh] ml-[5%]">
      <h2 className="m-0 text-[13.5vw] leading-[1.02] font-black tracking-[-0.06em]">We <span className="tracking-[-0.14em] text-[#fcbe17]">squeeze</span><br />quality into<br />every pixel...</h2>
      <p className="mt-[6.8vh] mb-0 text-[4.5vw] leading-[1.55] font-medium tracking-[-0.05em] text-black">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
      <h3 className="mt-[6.4vh] mb-0 text-[7vw] leading-[1.02] font-extrabold tracking-[-0.055em]">See some of our<br />Photography work for<br />different industries below.</h3>
    </div>
  </section>
);

const PhotographyIntroSection = () => (
  <>
    <DesktopPhotographyIntroSection />
    <TabletPhotographyIntroSection />
    <MobilePhotographyIntroSection />
  </>
);

export default PhotographyIntroSection;
