import React, { useRef } from "react";
import aboutLogo from "../../images/about-logo.png";
import emailIcon from "../../images/email-vector.png";
import aboutVideo from "../../images/Gatineau.mp4";

const AboutHeroSection = ({ onLetsTalk }) => {
  const videoRef = useRef(null);

  const toggleVideoSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
  };

  return (
    <section
      className="mx-auto w-[61.5%] max-w-[1240px] pt-[218px] pb-[100px] max-[1600px]:w-[61.3%] max-[1600px]:pt-[180px] max-[1024px]:w-[78%] max-[1024px]:pt-[145px] max-[767px]:w-[88%] max-[767px]:pt-[32vw] max-[767px]:pb-[14vw]"
      aria-labelledby="about-heading"
    >
      <h1
        id="about-heading"
        className="m-0 text-[104px] leading-[.88] font-normal tracking-[-0.065em] text-[#526e87] max-[1600px]:text-[6.2vw] max-[1024px]:text-[8vw] max-[767px]:text-[12.5vw] max-[767px]:leading-[.94]"
      >
        About us at
      </h1>
      <img
        className="mt-[16px] block w-[91.5%] max-[767px]:mt-[4vw] max-[767px]:w-full"
        src={aboutLogo}
        alt="Pocket Creatives"
      />

      <div className="mt-[66px] grid grid-cols-[1.08fr_1fr] items-center gap-[7.6%] max-[1600px]:mt-[4vw] max-[1024px]:gap-[5%] max-[767px]:mt-[10vw] max-[767px]:grid-cols-1 max-[767px]:gap-[9vw]">
        <div>
          <video
            ref={videoRef}
            className="aspect-[1.68/1] w-full cursor-pointer border border-[#526e87] object-cover"
            src={aboutVideo}
            autoPlay
            loop
            muted
            playsInline
            onClick={toggleVideoSound}
            aria-label="Pocket Creatives showreel. Click to toggle sound."
          />
          <p className="mt-[4px] text-[14px] leading-none text-[#526e87] max-[767px]:mt-[2vw] max-[767px]:text-[3.2vw]">
            *Click on Video to toggle sound
          </p>
        </div>

        <div className="flex flex-col items-end text-right max-[767px]:items-start max-[767px]:text-left">
          <p className="m-0 max-w-[455px] text-[18px] leading-[1.9] font-normal tracking-[-0.025em] text-[#526e87] max-[1600px]:text-[1.05vw] max-[1024px]:text-[1.65vw] max-[767px]:max-w-none max-[767px]:text-[4.3vw] max-[767px]:leading-[1.6]">
            Find out more about our production team, what we stand
            <br className="max-[767px]:hidden" /> for and why you would choose us for your next video
            <br className="max-[767px]:hidden" /> production or photography shoot.
          </p>
          <div className="group relative mt-[37px] max-[1600px]:mt-[2.25vw] max-[767px]:mt-[7vw]">
            <div
              id="about-chat-tooltip"
              className="pointer-events-none absolute bottom-[calc(100%-7px)] left-[calc(100%+10px)] z-10 w-[180px] translate-y-1 whitespace-nowrap rounded-[16px] bg-[#55c7e4] px-[9px] py-[9px] text-center text-[8px] leading-none text-black opacity-0 shadow-[4px_5px_6px_rgb(53_67_76_/_48%)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-[1024px]:hidden"
              role="tooltip"
            >
              <span
                className="absolute right-full bottom-[-5px] h-0 w-0 border-t-[13px] border-r-[11px] border-t-[#55c7e4] border-r-transparent"
                aria-hidden="true"
              />
              No pressure, we’re just here to help 😊
            </div>
            <button
              type="button"
              className="flex h-[59px] items-center gap-[18px] bg-[#32d6ff] px-[24px] text-[18px] font-normal text-black shadow-[4px_4px_5px_rgb(53_67_76_/_55%)] transition-transform hover:-translate-y-0.5 max-[1600px]:h-[3.55vw] max-[1600px]:px-[1.45vw] max-[1600px]:text-[1.05vw] max-[1024px]:h-[5vw] max-[1024px]:px-[2vw] max-[1024px]:text-[1.55vw] max-[767px]:h-[14vw] max-[767px]:gap-[4vw] max-[767px]:px-[6vw] max-[767px]:text-[4.2vw]"
              onClick={onLetsTalk}
              aria-describedby="about-chat-tooltip"
            >
              <img className="h-auto w-[20px] max-[1600px]:w-[1.2vw] max-[1024px]:w-[1.8vw] max-[767px]:w-[5vw]" src={emailIcon} alt="" />
              I’D LIKE TO CHAT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;
