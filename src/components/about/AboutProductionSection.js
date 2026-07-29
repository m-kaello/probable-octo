import React from "react";
import videoProductionImage from "../../images/About Works 1.png";
import photographyImage from "../../images/About Works 2.png";

const AboutProductionSection = () => (
  <section className="overflow-hidden bg-[#f4f4f3] pb-[126px] text-[#526e87] max-[1600px]:pb-[6.15vw]" aria-labelledby="production-company-heading">
    <div className="grid h-[565px] grid-cols-[60.7%_39.3%] max-[1600px]:h-[27.6vw]">
      <div className="flex items-start pl-[20.7%] pr-[12%] pt-[18px] max-[1600px]:pt-[.9vw]">
        <div className="max-w-[760px]">
          <h2 id="production-company-heading" className="m-0 text-[45px] leading-[.95] font-medium tracking-[-0.06em] max-[1600px]:text-[2.2vw]">
            <span className="whitespace-nowrap">We’re a <strong className="font-extrabold text-[#1d9dbc]">video production</strong></span>
            <br />
            company
          </h2>
          <div className="mt-[58px] text-[21px] leading-[1.15] font-medium tracking-[-0.045em] max-[1600px]:mt-[2.85vw] max-[1600px]:text-[1.1vw]">
            <p className="m-0">As a video production company, we deliver high quality and engaging content for commercial, corporate, and promotional use. We create TV adverts, brand films, promotional videos, crowdfunding campaign videos, and video content for social media. Our professional video team knows how to craft the right elements together to convey your messages and tell your story.</p>
            <p className="mt-[31px] max-[1600px]:mt-[1.5vw]">What are you looking for in a video production company? If it’s a creative team who are trustworthy, knowledgeable, enjoyable to work with and well-priced, then we might just be the right fit for you.</p>
          </div>
        </div>
      </div>
      <img className="h-full w-full object-cover" src={videoProductionImage} alt="Pocket Creatives filming a studio production" />
    </div>

    <div className="-mt-[42px] grid h-[560px] grid-cols-[37.4%_62.6%] max-[1600px]:-mt-[2.05vw] max-[1600px]:h-[27.35vw]">
      <img className="h-full w-full object-cover" src={photographyImage} alt="Pocket Creatives preparing a photography shoot" />
      <div className="flex items-start pl-[20.8%] pr-[10%] pt-[129px] max-[1600px]:pt-[6.3vw]">
        <div className="max-w-[840px]">
          <h2 className="m-0 whitespace-nowrap text-[45px] leading-none font-medium tracking-[-0.06em] max-[1600px]:text-[2.2vw]">
            and a <strong className="font-extrabold text-[#1d9dbc]">photography company too...</strong>
          </h2>
          <div className="mt-[72px] text-[21px] leading-[1.15] font-medium tracking-[-0.045em] max-[1600px]:mt-[3.5vw] max-[1600px]:text-[1.1vw]">
            <p className="m-0">As a photography company, we’re able to squeeze every pixel to deliver images that perform. A photographer must know how to communicate, and view a project from different perspectives, knowing how to create images that jump out and catch attention. We strive to do just that. We offer product photography, people photography and lifestyle photography across a wide range of sectors.</p>
            <p className="mt-[31px] max-[1600px]:mt-[1.5vw]">As a content creation company, we know how to give you the best of both worlds: through the use of video production to tell a story across multiple shots, or where a single photograph has to say it all.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutProductionSection;
