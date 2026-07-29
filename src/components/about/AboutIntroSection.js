import React from "react";
import messageUs from "../../images/Message us.png";
import thisIsUs from "../../images/This is us.png";
import aboutIntro from "../../images/about-intro.png";

const AboutIntroSection = ({ onLetsTalk }) => (
  <section className="min-h-screen bg-[#1d9dbc] py-[170px] text-black max-[1600px]:py-[9.6vw]" aria-labelledby="about-intro-heading">
    <div className="mx-auto w-[75%] max-w-[1538px]">
      <h2
        id="about-intro-heading"
        className="m-0 max-w-[1450px] text-[76px] leading-[1.12] font-extrabold tracking-[-0.055em] text-white max-[1600px]:text-[4.15vw]"
      >
        Video production and photography at
        <br />
        Pocket Creatives
      </h2>

      <div className="mt-[66px] grid grid-cols-[53%_47%] items-start max-[1600px]:mt-[2.9vw]">
        <div className="max-w-[815px] pr-[55px] text-[19px] leading-[1.95] font-medium tracking-[-0.04em] max-[1600px]:pr-[3.4vw] max-[1600px]:text-[1vw]">
          <p className="m-0">
            Pocket Creatives is a video production and photography team built on
            <br />
            over 16 years of experience in the visual and creative industries. Run
            <br />
            by co-owners <strong className="font-extrabold text-white">Steven, Haider</strong> and{" "}
            <strong className="font-extrabold text-white">Lauren</strong>, our team loves producing
            <br />
            great video and photography, and we like to think that it shows in the
            <br />
            work we deliver.
          </p>
          <p className="m-0">
            We’ve worked hard to assemble a talented team who can deliver high
            <br />
            quality video production services, as well as video and photography
            <br />
            content creation.
          </p>
          <p className="m-0">
            Drop us a mail, we’re a friendly bunch and are more than happy to chat
            <br />
            about what we could offer on your next project!
          </p>

          <button
            type="button"
            className="group mt-[25px] flex h-[76px] w-[76px] cursor-pointer items-center overflow-hidden rounded-full border-0 bg-[#fcbe17] p-0 text-[19px] font-medium whitespace-nowrap text-black transition-[width,transform] duration-300 ease-out hover:w-[220px] hover:-translate-y-1 focus-visible:w-[220px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fcbe17] max-[1600px]:mt-[1.5vw] max-[1600px]:h-[3.7vw] max-[1600px]:w-[3.7vw] max-[1600px]:text-[1vw] max-[1600px]:hover:w-[10.8vw] max-[1600px]:focus-visible:w-[10.8vw]"
            onClick={onLetsTalk}
            aria-label="Message us"
          >
            <img className="block w-[76px] shrink-0 max-[1600px]:w-[3.7vw]" src={messageUs} alt="" />
            <span className="pr-[25px] opacity-0 transition-opacity delay-0 duration-150 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:opacity-100 max-[1600px]:pr-[1.2vw]">
              Message us!
            </span>
          </button>
        </div>

        <div className="relative mt-[3px]">
          <img className="block w-full max-[1600px]:w-[calc(100%+0.65vw)]" src={aboutIntro} alt="The Pocket Creatives team sitting together on a sofa" />
          <img
            className="absolute top-[-69px] left-[-48px] w-[135px] max-[1600px]:top-[-3.8vw] max-[1600px]:left-[-3vw] max-[1600px]:w-[7vw]"
            src={thisIsUs}
            alt="This is us"
          />
        </div>
      </div>
    </div>
  </section>
);

export default AboutIntroSection;
