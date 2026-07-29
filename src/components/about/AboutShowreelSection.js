import React, { useRef } from "react";
import placeholderVideo from "../../images/Vida.mp4";

const AboutShowreelSection = () => {
  const videoRef = useRef(null);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    if (!video.muted) {
      video.volume = 1;
      video.play()?.catch(() => {});
    }
  };

  return (
    <section
      className="bg-[#f4f4f3] pt-[119px] pb-[130px] text-black max-[1600px]:pt-[5.8vw] max-[1600px]:pb-[6.35vw]"
      aria-labelledby="about-showreel-heading"
    >
      <div className="mx-auto w-[74.5%] max-w-[1526px]">
        <h2
          id="about-showreel-heading"
          className="m-0 text-[43px] leading-[1.16] font-medium tracking-[-0.045em] max-[1600px]:text-[2.1vw]"
        >
          Want to know a bit more about who we work with, and{" "}
          <strong className="font-extrabold">what makes a ‘Pocket Person’?</strong>
          {" "}Go behind the scenes to see how we work in action...
        </h2>
      </div>

      <div className="mx-auto mt-[92px] w-[81.5%] max-w-[1669px] max-[1600px]:mt-[4.5vw]">
        <video
          ref={videoRef}
          className="block aspect-[2.115/1] w-full cursor-pointer object-cover"
          src={placeholderVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onClick={toggleSound}
          aria-label="Pocket Creatives behind-the-scenes video. Click to toggle sound."
        />
        <p className="mt-[7px] text-[15px] leading-none font-medium tracking-[-0.03em] text-[#526e87] max-[1600px]:text-[0.74vw]">
          *Click on Video to toggle sound
        </p>
      </div>
    </section>
  );
};

export default AboutShowreelSection;
