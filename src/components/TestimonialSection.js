import React, { useEffect, useRef, useState } from "react";
import ayumi from "../images/Ayumi.mp4";
import google from "../images/Google_G_logo_1.png";

const reviews = [
  ["I had a such a great time working with Steven and his team! They were very professional and they created a safe space for me which made my job as a model on set easier and more enjoyable. Would definitely love to work with them again. :)", "Winnie Asawakanjanakit"],
  ["Steve & Charlie at Pocket Creatives were fantastic, really first class. Our project involved an older actor and not only did they conduct the pre-shoot with personable, fact-finding efficiency, but they were very considerate, accommodating...", "Crime And Comedy Theatre Co.."],
  ["Very professional company to deal with and delighted with the product videos received. Always a pleasure to deal with Steven and his team.", "John Bond"],
  ["I've shot with Pocket Creatives on a number of occasions as a model and actor. Always delivering amazing results for clients - gorgeous images and a fun and creative environment. I am constantly looking forward to the next opportunity to shoot with...", "Marcus Ramtuhul"],
  ["Really enjoyed working with Pocket Creatives on a video campaign & webinar. Delivery was quick and to high standard. Thank you!", "Klara Niklewicz"],
  ["Pocket Creatives are a great, friendly production company and we love having them use our studios at Tower Bridge Studios. Always a wonderful atmosphere when they are here. Pre-production for the shoot is always very smooth and efficient. A great...", "Michelle Vellacott"]
];

const duplicatedReviews = [...reviews, ...reviews];

const TestimonialVideo = ({ className }) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMutedState = !videoRef.current.muted;
    videoRef.current.volume = 1;
    videoRef.current.muted = nextMutedState;
    setIsMuted(nextMutedState);
    if (!nextMutedState) {
      const playback = videoRef.current.play();
      playback?.catch(() => {});
    }
  };

  return (
    <button className="block w-full cursor-pointer border-0 bg-transparent p-0" type="button" aria-label={isMuted ? "Play testimonial video with sound" : "Mute testimonial video"} aria-pressed={!isMuted} onClick={toggleSound}>
      <video ref={videoRef} className={className} src={ayumi} autoPlay muted={isMuted} loop playsInline preload="metadata" onEnded={(event) => { event.currentTarget.currentTime = 0; event.currentTarget.play()?.catch(() => {}); }} />
    </button>
  );
};

const useTestimonialCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((currentSlide) => {
        if (currentSlide === reviews.length) {
          setIsResetting(true);
          return 0;
        }

        return currentSlide + 1;
      });
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isResetting) return undefined;

    const frame = window.requestAnimationFrame(() => setIsResetting(false));
    return () => window.cancelAnimationFrame(frame);
  }, [isResetting]);

  return { activeSlide, isResetting };
};

const DesktopTestimonialSection = () => {
  const { activeSlide, isResetting } = useTestimonialCarousel();

  return (
  <section className="screen-desktop h-[680px] overflow-hidden bg-[#f4f4f3] pt-[70px] max-[1024px]:hidden pointer-coarse:hidden">
    <div className="mx-[14%] max-[1600px]:mx-[12.5%]">
      <div className="grid grid-cols-[460px_520px] justify-between">
        <div>
          <h2 className="m-0 text-[60px] leading-[1.08] font-black tracking-[-0.055em] text-[#526e87]">Go behind the<br />scenes of our<br /><span className="border-b-4 border-[#179cbd] text-[#179cbd]">5 Star</span> Service</h2>
          <div className="mt-[28px] flex items-center gap-[15px] text-[20px] leading-[1.05] font-extrabold tracking-[-0.04em] text-[#526e87]"><img className="w-9" src={google} alt="Google" /><span>Based on<br />88 reviews</span></div>
        </div>
        <div><p className="m-0 text-[14px] leading-none text-[#526e87]">*Click on Video to toggle sound</p><TestimonialVideo className="mt-2 h-[293px] w-[520px] rounded-[11px] object-cover" /></div>
      </div>
    </div>
    <div className="mt-[49px] overflow-hidden pl-5">
      <div className={`flex w-max gap-[14px] ${isResetting ? "transition-none" : "transition-transform duration-1000 ease-in-out"}`} style={{ transform: `translateX(calc(-${activeSlide} * ((100vw - 120px) / 5 + 14px)))` }}>
        {duplicatedReviews.map(([quote, name], index) => <article className="h-[215px] w-[calc((100vw_-_120px)/5)] shrink-0 rounded-[22px] bg-[#e4e4e4] p-[9px]" key={`${name}-${index}`}><div className="h-[165px] overflow-hidden rounded-[16px] bg-white px-[14px] py-[13px]"><p className="m-0 text-[13px] leading-[1.34] font-medium tracking-[-0.03em] text-black">{quote}</p></div><strong className="mt-[11px] block truncate px-[11px] text-[14px] leading-none font-extrabold tracking-[-0.04em] text-[#526e87]">{name}</strong></article>)}
      </div>
    </div>
  </section>
  );
};

const TabletTestimonialSection = () => {
  const { activeSlide, isResetting } = useTestimonialCarousel();

  return (
  <section className="screen-tablet hidden h-screen min-h-[700px] overflow-hidden bg-[#f4f4f3] pt-[91px] min-[1394px]:h-[750px] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block">
    <div className="ml-[2.6%] grid w-[94.8%] max-w-[1320px] grid-cols-[40%_47.5%] justify-between min-[1394px]:ml-[37px] min-[1394px]:mr-0 min-[1394px]:w-[1320px]">
      <div>
        <h2 className="m-0 text-[80px] leading-[1.08] font-black tracking-[-0.055em] text-black max-[1100px]:text-[58px]">Go behind the<br />scenes of our<br /><span className="border-b-4 border-[#fcbe17] text-[#fcbe17]">5 Star</span> Service</h2>
        <div className="mt-[28px] flex items-center gap-[15px] text-[20px] leading-[1.05] font-extrabold tracking-[-0.04em] text-black"><img className="w-9" src={google} alt="Google" /><span>Based on<br />88 reviews</span></div>
      </div>
      <div>
        <p className="m-0 text-[14px] leading-none text-[#526e87]">*Click on Video to toggle sound</p>
        <TestimonialVideo className="mt-2 aspect-[1.775] h-auto w-full rounded-[11px] object-cover" />
      </div>
    </div>
    <div className="mt-[54px] overflow-hidden pl-5 min-[1394px]:w-[1374px]">
      <div className={`flex w-max gap-[17px] min-[1394px]:[transform:translateX(calc(-var(--slide)*361px))] ${isResetting ? "transition-none" : "transition-transform duration-1000 ease-in-out"}`} style={{ "--slide": activeSlide, transform: `translateX(calc(-${activeSlide} * (24.7vw + 17px)))` }}>
        {duplicatedReviews.map(([quote, name], index) => <article className="h-[230px] w-[24.7vw] shrink-0 rounded-[25px] bg-[#e4e4e4] p-[9px] min-[1394px]:w-[344px]" key={`${name}-${index}`}><div className="h-[174px] overflow-hidden rounded-[16px] bg-white px-[15px] py-[12px]"><p className="m-0 text-[13px] leading-[1.35] font-medium tracking-[-0.03em] text-black">{quote}</p></div><strong className="mt-[12px] block truncate px-[11px] text-[14px] leading-none font-extrabold tracking-[-0.04em] text-[#526e87]">{name}</strong></article>)}
      </div>
    </div>
  </section>
  );
};

const MobileTestimonialSection = () => {
  const [featuredQuote] = reviews[0];
  return (
    <section className="screen-mobile relative hidden h-[1026px] overflow-hidden bg-[#f4f4f3] pt-[20px] max-[767px]:block" id="mobile-testimonials">
      <div className="relative z-10 mx-auto w-[87%]">
        <h2 className="m-0 text-[8vw] leading-[.98] font-black tracking-[-0.06em] text-black">Go behind the scenes of<br />our <span className="border-b-[3px] border-[#179cbd] text-[#179cbd]">5 Star</span> Service</h2>
        <div className="mt-[14px] flex items-center gap-[9px] text-[3.7vw] leading-[.95] font-extrabold tracking-[-0.04em] text-black"><img className="w-[7vw]" src={google} alt="Google" /><span>Based on<br />88 reviews</span></div>
        <p className="mt-[28px] mb-0 text-[3.5vw] leading-none text-[#526e87]">*Tap Video to toggle sound</p>
        <TestimonialVideo className="mt-[5px] aspect-[1.775] w-full rounded-[6px] object-cover" />
      </div>
      <div className="absolute top-[486px] right-0 left-0 h-[442px] bg-[#e4e4e4]">
        <div className="absolute top-[23px] left-[-154px] flex w-max gap-[270px] text-[4.1vw] leading-[1.38] font-medium text-black">
          {reviews.slice(1, 4).map(([quote, name]) => <div className="w-[220px]" key={name}><p className="m-0">{quote}</p><strong className="mt-[68px] block text-[3.4vw] text-[#526e87]">{name}</strong></div>)}
        </div>
      </div>
      <article className="absolute top-[433px] left-1/2 z-20 h-[589px] w-[72%] -translate-x-1/2 rounded-[30px] bg-[#179cbd] px-[10px] pt-[25px]">
        <div className="h-[453px] rounded-[23px] bg-white px-[17px] py-[35px]"><p className="m-0 text-[4.1vw] leading-[1.38] font-medium tracking-[-0.04em] text-black">{featuredQuote}</p></div>
        <strong className="mt-[31px] block px-[13px] text-[4.3vw] leading-[1.04] font-extrabold tracking-[-0.05em] text-white">Winnie<br />Asawakanjanakit</strong>
      </article>
    </section>
  );
};

const TestimonialSection = () => (
  <>
    <DesktopTestimonialSection />
    <TabletTestimonialSection />
    <MobileTestimonialSection />
  </>
);

export default TestimonialSection;
