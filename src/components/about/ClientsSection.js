import React, { useEffect, useState } from "react";
import { ClientLogoCarousel } from "../HeroSection";

const featuredClients = ["The Telegraph", "James Read Tan", "Prestige Flowers"];

const ClientsSection = () => {
  const [featuredClientIndex, setFeaturedClientIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFeaturedClientIndex((currentIndex) => (currentIndex + 1) % featuredClients.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="bg-[#1d9dbc] pt-[289px] pb-[165px] text-white max-[1600px]:pt-[14.1vw] max-[1600px]:pb-[8vw]"
      aria-labelledby="clients-heading"
    >
    <div className="mx-auto w-[77.5%] max-w-[1588px]">
      <h2
        id="clients-heading"
        className="m-0 text-[128px] leading-[.9] font-extrabold tracking-[-0.07em] max-[1600px]:text-[6.25vw]"
      >
        Who We Work With
      </h2>

      <div className="mt-[57px] grid grid-cols-[720px_675px] items-start gap-[120px] max-[1600px]:mt-[2.78vw] max-[1600px]:grid-cols-[35.15vw_33vw] max-[1600px]:gap-[5.85vw]">
        <div className="pl-[75px] text-[21px] leading-[1.2] font-medium tracking-[-0.045em] max-[1600px]:pl-[3.65vw] max-[1600px]:text-[1.03vw]">
          <p className="m-0">
            <span className="block whitespace-nowrap">We have provided video and photography services to a huge variety of</span>
            <span className="block whitespace-nowrap">clients in our history, from crowdfunders and startups through to more</span>
            <span className="block whitespace-nowrap">established names and global businesses. We love that mix, and being</span>
            <span className="block whitespace-nowrap">entrusted with the visuals for clients of any size is extremely satisfying.</span>
          </p>
          <p className="mt-[27px] mb-0 max-[1600px]:mt-[1.32vw]">
            <span className="block whitespace-nowrap">We work with most clients directly, and we’re also able to provide our</span>
            <span className="block whitespace-nowrap">services to agencies and other creative companies who don’t have</span>
            <span className="block whitespace-nowrap">access to video and photography services in house.</span>
          </p>
          <p className="mt-[31px] mb-0 max-[1600px]:mt-[1.5vw]">
            <span className="block whitespace-nowrap">We’re very proud to have worked with known clients</span>
            <span className="block whitespace-nowrap">
              such as{" "}
              <span
                className="inline-flex h-[28px] w-[174px] items-center justify-center whitespace-nowrap bg-[#fcbe17] px-[7px] font-extrabold text-black max-[1600px]:h-[1.37vw] max-[1600px]:w-[8.5vw]"
                aria-live="polite"
              >
                {featuredClients[featuredClientIndex]}
              </span>{" "}
              and many more emerging names that
            </span>
            <span className="block whitespace-nowrap">you’ll come to know very soon.</span>
          </p>
        </div>

        <div>
          <ClientLogoCarousel
            initialAlternate
            cardClass="flex h-[108px] items-center justify-center rounded-[14px] bg-white px-[24px] py-[12px] shadow-[0_4px_5px_rgb(45_60_70_/_35%)] max-[1600px]:h-[5.28vw] max-[1600px]:rounded-[0.7vw] max-[1600px]:px-[1.17vw] max-[1600px]:py-[0.58vw]"
            imageClass="block max-h-[78px] w-auto max-w-full object-contain max-[1600px]:max-h-[3.8vw]"
          />
          <div className="-mt-[6px] -mr-[4px] flex justify-end">
            <a
              className="flex h-[108px] w-[214px] items-center justify-center rounded-[14px] bg-[#fcbe17] px-[23px] text-right text-[20px] leading-[1.03] font-extrabold tracking-[-0.05em] text-black shadow-[0_4px_5px_rgb(45_60_70_/_35%)] max-[1600px]:h-[5.28vw] max-[1600px]:w-[10.45vw] max-[1600px]:rounded-[0.7vw] max-[1600px]:px-[1.12vw] max-[1600px]:text-[0.98vw]"
              href="/#mobile-testimonials"
            >
              <span>
                You can see what
                <br />
                they say about
                <br />
                us <u>here</u>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default ClientsSection;
