import React, { useState } from "react";

const slideOffsets = ["0vw", "47.85vw", "102.05vw", "142.24vw"];

const OurStorySection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const previousSlide = () => {
    setActiveSlide((currentSlide) => Math.max(0, currentSlide - 1));
  };

  const nextSlide = () => {
    setActiveSlide((currentSlide) => Math.min(slideOffsets.length - 1, currentSlide + 1));
  };

  return (
    <section
      className="relative h-[960px] overflow-hidden bg-[#f4f4f3] text-[#526e87]"
      aria-labelledby="our-story-heading"
    >
      <div
        className="absolute inset-y-0 left-0 w-[235vw] transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${slideOffsets[activeSlide]})` }}
      >
        <h2
          id="our-story-heading"
          className="absolute top-[174px] left-[19.2vw] m-0 text-[90px] leading-[.9] font-bold tracking-[-0.07em] text-[#1d9dbc]"
        >
          Our Story
        </h2>

        <p className="absolute top-[292px] left-[19.2vw] m-0 w-[535px] text-[30px] leading-[1.2] font-medium tracking-[-0.055em]">
          <strong className="font-bold">Pocket Creatives launched</strong> in the winter
          <br />
          of 2017, formed as a limited company
          <br />
          following the team working under the
          <br />
          name of Steven Mayatt Creative since
          <br />
          2015. Pocket is the next step in our
          <br />
          evolution.
        </p>

        <div
          className="absolute top-[448px] left-[15.4vw] h-[4px] w-[220vw] bg-[#526e87]"
          style={{ transform: "translateY(180px)" }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[437px] h-[25px] w-[25px] bg-[#526e87] [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"
          style={{
            left: "calc(15.4vw - 12.5px)",
            transform: "translateY(180px)",
          }}
          aria-hidden="true"
        />

        <div
          className="absolute top-[357px] left-[30.65vw] flex h-[183px] w-[183px] items-center justify-center rounded-full bg-[#fcbe17] text-[59px] leading-none font-bold tracking-[-0.06em] text-white"
          style={{ transform: "translateY(180px)" }}
        >
          2017
        </div>

        <p
          className="absolute top-[252px] left-[84.1vw] m-0 w-[390px] text-[14px] leading-[1.28] font-bold tracking-[-0.045em]"
          style={{ transform: "translateY(180px)" }}
        >
          <span className="block" style={{ whiteSpace: "nowrap" }}>But photography and video production was always the</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>passion, and he burnt all the hours in the day running a</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>small, innovative corporate video production company</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>alongside called Screensaver which could boast clients</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>such as Tower Bridge, the Museum of London and the</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>National Portrait Gallery. This paved the way to progress</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>full time into the production world and merged into</span>
          <span className="block" style={{ whiteSpace: "nowrap" }}>Tailwind Media into 2010.</span>
        </p>

        <div
          className="absolute top-[419px] left-[68.35vw] h-[62px] w-[62px] rounded-full bg-[#1d9dbc]"
          style={{ transform: "translateY(180px)" }}
          aria-hidden="true"
        />
        <p
          className="absolute top-[506px] left-[58.25vw] m-0 w-[387px] text-[14px] leading-[1.28] font-bold tracking-[-0.045em]"
          style={{ transform: "translateY(180px)" }}
        >
          Steven’s professional history started in broadcasting,
          <br />
          supporting mainstream television programmes such as
          <br />
          BBC’s Watchdog, Crimewatch and Horizon and leading a
          <br />
          10-person team running 24/7 to make this happen.
        </p>

        <div
          className="absolute top-[419px] left-[94.7vw] h-[62px] w-[62px] rounded-full bg-[#1d9dbc]"
          style={{ transform: "translateY(180px)" }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[599px] left-[126.05vw] h-[62px] w-[62px] rounded-full bg-[#1d9dbc]"
          aria-hidden="true"
        />

        <p className="absolute top-[470px] left-[141.95vw] m-0 w-[366px] text-[14px] leading-[1.28] font-bold tracking-[-0.045em] text-black">
          2015 saw the creation of SMC, after Steven wanted to
          <br />
          take a different direction, by offering both video and
          <br />
          photography. Haider Romero Perez and Lauren Hodge
          <br />
          were invited to join, bringing a wealth of skill,
          <br />
          enthusiasm, and drive and within 2 years have become
          <br />
          co-owners of the newly incorporated <u>Pocket Creatives.</u>
        </p>

        <div
          className="absolute top-[599px] left-[152.85vw] h-[62px] w-[62px] rounded-full bg-[#1d9dbc]"
          aria-hidden="true"
        />
        <div
          className="absolute top-[599px] left-[179.45vw] h-[62px] w-[62px] rounded-full bg-[#1d9dbc]"
          aria-hidden="true"
        />
        <p className="absolute top-[688px] left-[113.1vw] m-0 w-[404px] text-[14px] leading-[1.28] font-bold tracking-[-0.045em] text-black">
          For 6 years, Steven oversaw the production team,
          <br />
          making impressive in-roads into the UK corporate video
          <br />
          market, working with some of the country’s biggest
          <br />
          names. Highlights would include a huge change
          <br />
          campaign for Arcadia; helping to update the internal
          <br />
          communications video magazine for electronics giant
          <br />
          Philips, working with pop star Olly Murs for the Pringles
          <br />
          25th birthday adverts, and overseeing a multitude of
          <br />
          projects for Tesco, Currys PC World and Groupon to
          <br />
          name just a few.
        </p>

        <p className="absolute top-[688px] left-[168.6vw] m-0 w-[422px] text-[14px] leading-[1.28] font-bold tracking-[-0.045em] text-black">
          “SMC provided a wonderful opportunity to meet new
          <br />
          business owners and establish ourselves in new
          <br />
          markets, offering new video and photography services
          <br />
          and building a friendly and creative business where
          <br />
          we’re building long-term working relationships with our
          <br />
          clients. Pocket Creatives couldn’t have been launched
          <br />
          without the faith and trust shown in us by our clients,
          <br />
          and we look forward to growing alongside them over the
          <br />
          years to come.”
        </p>

        <p className="absolute top-[286px] left-[197.4vw] m-0 w-[650px] text-[30px] leading-[1.2] font-medium tracking-[-0.055em] text-black">
          <span className="block whitespace-nowrap">
            Now, embarking on our 6th year in
          </span>
          <span className="block whitespace-nowrap">
            business together, we’ve reached one
          </span>
          <span className="block whitespace-nowrap">
            milestone after the next. We boast an
          </span>
          <span className="block whitespace-nowrap">
            enviable client list, with impressive client
          </span>
          <span className="block whitespace-nowrap">
            retention numbers and have built a
          </span>
          <span className="block whitespace-nowrap">
            genuinely wonderful team around us.
          </span>
        </p>
        <div className="absolute top-[537px] left-[208.65vw] flex h-[183px] w-[183px] items-center justify-center rounded-full bg-[#1d9dbc] text-[58px] leading-none font-bold tracking-[-0.06em] text-white">
          2025
        </div>
      </div>

      <div className="absolute bottom-[40px] left-[16.55vw] z-10 flex items-center gap-[32px]">
        <button
          type="button"
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border-0 bg-transparent text-[23px] leading-none text-black transition-colors hover:bg-[#1d9dbc] disabled:cursor-default disabled:opacity-0"
          onClick={previousSlide}
          disabled={activeSlide === 0}
          aria-label="Previous story slide"
        >
          ←
        </button>
        <button
          type="button"
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border-0 bg-transparent text-[23px] leading-none text-black transition-colors hover:bg-[#1d9dbc] disabled:cursor-default disabled:opacity-0"
          onClick={nextSlide}
          disabled={activeSlide === slideOffsets.length - 1}
          aria-label="Next story slide"
        >
          →
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Story slide {activeSlide + 1} of {slideOffsets.length}
      </p>
    </section>
  );
};

export default OurStorySection;
