import React, { useEffect, useRef, useState } from "react";
import play from "../images/uil-play-circle.png";
import gatineau from "../images/Gatineau.mp4";
import wraps from "../images/Wraps.mp4";
import littleCooks from "../images/Little Cooks.mp4";
import vida from "../images/Vida.mp4";
import crowdfundingVideo from "../images/Crowdfunding.mp4";
import tvAdsVideo from "../images/Tv Ads.mp4";
import talkBlue from "../images/Lets Talk Hover Blue.png";
import talkYellow from "../images/Lets Talk Hover Yellow.png";
import talkCircleBlue from "../images/Lets Talk Circle Blue.png";
import talkCircleYellow from "../images/Lets Talk Circle Yellow.png";
import previousArrow from "../images/Right arrow.png";
import nextArrow from "../images/Right arrow (1).png";
import mobilePreviousArrow from "../images/Left arrow blue.png";
import mobileNextArrow from "../images/Right arrow blue.png";
import mobileTalkShadowless from "../images/Lets Talk Shadowless.png";

const videos = [
  { title: "Beauty", video: gatineau },
  { title: "Food&Drink", video: wraps },
  { title: "Product", video: littleCooks },
  { title: "Events", video: vida },
  { title: "Crowdfunding", video: crowdfundingVideo },
  { title: "Tv Ads", video: tvAdsVideo },
  { title: "HR", video: gatineau },
  { title: "Education", video: wraps },
  { title: "Explainers", video: littleCooks },
  { title: "Social First", video: vida },
];
const portfolioItems = [...videos, { title: "View All", isViewAll: true }];

const TalkBadge = ({ className, onClick, defaultImage = talkBlue, hoverImage = talkYellow }) => (
  <button type="button" className={`group absolute cursor-pointer border-0 bg-transparent p-0 ${className}`} onClick={onClick}>
    <img className="block w-full transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={defaultImage} alt="Let's talk" />
    <img className="absolute inset-0 w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={hoverImage} alt="" aria-hidden="true" />
  </button>
);

const DesktopArrowButton = ({ direction, onClick, disabled }) => {
  const yellowArrow = direction === "previous" ? previousArrow : nextArrow;
  const blueArrow = direction === "previous" ? mobilePreviousArrow : mobileNextArrow;
  const label = direction === "previous" ? "Previous video" : "Next video";

  return (
    <button type="button" aria-label={label} onClick={onClick} disabled={disabled} className="group relative block h-[23px] w-[23px] disabled:cursor-not-allowed disabled:opacity-45">
      <img className="block h-full w-full transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={yellowArrow} alt="" />
      <img className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={blueArrow} alt="" aria-hidden="true" />
    </button>
  );
};

const PortfolioVideo = ({ className, src, title, isActive }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting && entry.intersectionRatio > 0.25),
      { threshold: [0, 0.25] }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive && isVisible) {
      video.play()?.catch(() => {});
      return;
    }

    video.pause();
    video.muted = true;
    setIsMuted(true);
  }, [isActive, isVisible]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video || !isActive || !isVisible) return;
    const nextMuted = !isMuted;
    video.volume = 1;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    video.play()?.catch(() => {});
  };

  const restartVideo = (event) => {
    if (!isActive || !isVisible) return;
    event.currentTarget.currentTime = 0;
    event.currentTarget.play()?.catch(() => {});
  };

  return (
    <button
      type="button"
      className="block w-full cursor-pointer border-0 bg-transparent p-0"
      aria-label={isMuted ? `Play ${title} video with sound` : `Mute ${title} video`}
      aria-pressed={!isMuted}
      onClick={toggleSound}
    >
      <video ref={videoRef} className={className} src={src} muted={isMuted} loop playsInline preload="metadata" onEnded={restartVideo} />
    </button>
  );
};

const PortfolioCarousel = ({ viewportClass, trackClass, slideClass, titleClass, imageClass, viewAllClass, footer }) => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const pointerStart = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideStep, setSlideStep] = useState(0);
  const [maxSlide, setMaxSlide] = useState(portfolioItems.length - 2);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateStep = () => {
      const track = trackRef.current;
      if (!track?.firstElementChild) return;
      const firstSlide = track.firstElementChild;
      const styles = window.getComputedStyle(track);
      const step = firstSlide.getBoundingClientRect().width + Number.parseFloat(styles.columnGap || styles.gap || "0");
      const maxIndex = portfolioItems.length - 2;
      setSlideStep(step);
      setMaxSlide(maxIndex);
      setActiveSlide((index) => Math.min(index, maxIndex));
    };

    updateStep();
    const observer = new ResizeObserver(updateStep);
    if (viewportRef.current) observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, []);

  const previous = () => setActiveSlide((index) => Math.max(index - 1, 0));
  const next = () => setActiveSlide((index) => Math.min(index + 1, maxSlide));

  const handlePointerDown = (event) => {
    pointerStart.current = event.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (pointerStart.current === null || !slideStep) return;
    if (Math.abs(event.clientX - pointerStart.current) > 4 && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    const baseOffset = -activeSlide * slideStep;
    const requestedOffset = baseOffset + event.clientX - pointerStart.current;
    const minimumOffset = Math.max(-maxSlide * slideStep, baseOffset - slideStep);
    const maximumOffset = Math.min(0, baseOffset + slideStep);
    const boundedOffset = Math.min(maximumOffset, Math.max(minimumOffset, requestedOffset));
    setDragOffset(boundedOffset - baseOffset);
  };

  const handlePointerUp = (event) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    setDragOffset(0);
    setIsDragging(false);
    if (Math.abs(distance) < 24) return;
    if (distance < 0) next();
    else previous();
  };

  return (
    <>
      <div ref={viewportRef} className={`${viewportClass} touch-pan-y`} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStart.current = null; setDragOffset(0); setIsDragging(false); }}>
        <div ref={trackRef} className={`flex ${isDragging ? "" : "transition-transform duration-500 ease-out"} ${trackClass}`} style={{ transform: `translateX(${-activeSlide * slideStep + dragOffset}px)` }}>
          {portfolioItems.map((video, index) => video.isViewAll ? (
            <article className={`${slideClass} flex select-none items-center justify-center`} key={video.title}>
              <button type="button" className={`${viewAllClass} cursor-pointer text-left transition-colors duration-200 hover:text-[#fcbe17] focus:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none`}>View<br />All.</button>
            </article>
          ) : (
            <article className={`${slideClass} select-none`} key={video.title}>
              <h3 className={titleClass}>{video.title}</h3>
              <PortfolioVideo className={imageClass} src={video.video} title={video.title} isActive={index === activeSlide} />
            </article>
          ))}
        </div>
      </div>
      {footer?.({ previous, next, isFirst: activeSlide === 0, isLast: activeSlide === maxSlide })}
    </>
  );
};

const DesktopVideoPortfolioSection = ({ onLetsTalk }) => (
  <section className="screen-desktop h-screen min-h-[700px] overflow-hidden bg-[#f4f4f3] pt-[170px] max-[1024px]:hidden pointer-coarse:hidden">
    <div className="relative ml-[14%] w-[86%]">
      <div className="flex items-center gap-3.5 text-2xl font-medium tracking-[-0.04em] text-[#526e87]"><img className="h-[30px] w-[30px] object-contain" src={play} alt="" />Video Production</div>
      <TalkBadge className="top-[-75px] left-[74%] w-[120px]" onClick={onLetsTalk} />
      <div className="mt-[75px]">
        <PortfolioCarousel
          viewportClass="overflow-hidden"
          trackClass="gap-10"
          slideClass="w-[43.5%] shrink-0"
          titleClass="mb-[36px] text-[60px] leading-none font-black tracking-[-0.055em]"
          imageClass="aspect-[712/400] h-auto w-full rounded-lg object-cover object-center"
          viewAllClass="inline-block -translate-x-[80px] translate-y-[85px] text-[6vw] leading-[1.1] font-black tracking-[-0.025em] text-black underline decoration-[0.06em] underline-offset-[0.18em]"
          footer={({ previous, next, isFirst, isLast }) => <><p className="mt-1 text-[10px] text-[#526e87]">*Drag left or right to view one video at a time. Click to toggle sound</p><div className="mt-2 flex gap-[17px]"><DesktopArrowButton direction="previous" onClick={previous} disabled={isFirst} /><DesktopArrowButton direction="next" onClick={next} disabled={isLast} /></div></>}
        />
      </div>
    </div>
  </section>
);

const TabletVideoPortfolioSection = ({ onLetsTalk }) => (
  <section className="screen-tablet relative hidden h-screen min-h-[700px] overflow-hidden border-b-2 border-[#1d9cc0] bg-[#f4f4f3] pt-[136px] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block">
    <div className="relative ml-[2.6%] w-[97.4%]">
      <div className="flex items-center gap-5 text-[32px] leading-none font-medium tracking-[-0.04em] text-black"><img className="h-[42px] w-[42px] object-contain" src={play} alt="" />Video Production</div>
      <TalkBadge className="top-[-21px] left-[85%] w-[82px]" defaultImage={talkCircleBlue} hoverImage={talkCircleYellow} onClick={onLetsTalk} />
      <div className="mt-[75px]"><PortfolioCarousel viewportClass="overflow-hidden" trackClass="gap-[4.2vw]" slideClass="w-[49.5vw] shrink-0" titleClass="mb-[42px] whitespace-nowrap text-[64px] leading-none font-black tracking-[-0.055em]" imageClass="aspect-[712/400] h-auto w-full rounded-lg object-cover object-center" viewAllClass="-translate-x-[5.3vw] translate-y-[7.5vw] text-[9vw] leading-[1.1] font-black tracking-[-0.06em] text-black underline decoration-[0.06em] underline-offset-[0.18em]" footer={() => <p className="mt-1 text-[13px] text-[#526e87]">*Drag left or right to view one video at a time. Click to toggle sound</p>} /></div>
    </div>
  </section>
);

const MobileVideoPortfolioSection = ({ onLetsTalk }) => (
  <section className="screen-mobile relative hidden min-h-[700px] overflow-hidden border-b-2 border-[#1d9cc0] bg-[#f4f4f3] pt-[9.5vh] pb-[3vh] max-[767px]:block" id="mobile-video-portfolio">
    <div className="ml-[5%] w-[95%]">
      <img className="h-[15vw] w-[15vw] object-contain" src={play} alt="" />
      <h2 className="mt-[2.6vh] text-[9vw] leading-none font-normal tracking-[-0.055em] text-[#526e87]">Video Production</h2>
      <div className="mt-[5.4vh]"><PortfolioCarousel viewportClass="overflow-hidden" trackClass="gap-[4vw]" slideClass="w-[83vw] shrink-0" titleClass="mb-[6vw] text-[9vw] leading-none font-black tracking-[-0.06em] text-[#526e87]" imageClass="aspect-[712/400] w-full rounded-[8px] object-cover" viewAllClass="-translate-x-[39vw] translate-y-[7vw] text-[18vw] leading-[1.1] font-black tracking-[-0.06em] text-black underline decoration-[0.06em] underline-offset-[0.18em]" footer={({ previous, next, isFirst, isLast }) => <div className="mt-[3.2vh] flex items-center whitespace-nowrap"><div className="flex shrink-0 items-center gap-[6.5vw]"><button className="block border-0 bg-transparent p-0" type="button" aria-label="Previous video" onClick={previous} disabled={isFirst}><img className="block h-[7.5vw] w-[7.5vw]" src={mobilePreviousArrow} alt="" /></button><button className="block border-0 bg-transparent p-0" type="button" aria-label="Next video" onClick={next} disabled={isLast}><img className="block h-[7.5vw] w-[7.5vw]" src={mobileNextArrow} alt="" /></button></div><p className="ml-[10vw] text-[3vw] leading-none tracking-[-0.04em] text-[#526e87]">*Drag to play the next Video. Tap to toggle sound</p></div>} /></div>
    </div>
    <button type="button" className="relative mx-auto mt-[9vw] block aspect-square w-[28vw] cursor-pointer border-0 bg-transparent p-0" onClick={onLetsTalk}>
      <img className="mobile-talk--shadow-pulse absolute top-0 left-0 h-[90.91%] w-[90.91%]" src={mobileTalkShadowless} alt="Let's talk" />
    </button>
  </section>
);

const VideoPortfolioSection = ({ onLetsTalk }) => <><DesktopVideoPortfolioSection onLetsTalk={onLetsTalk} /><TabletVideoPortfolioSection onLetsTalk={onLetsTalk} /><MobileVideoPortfolioSection onLetsTalk={onLetsTalk} /></>;

export default VideoPortfolioSection;
