import React, { useEffect, useState } from "react";
import helloWhite from "../images/Say Hello Hover White.png";
import helloBlue from "../images/Say Hello Hover Blue.png";
import helloCircleWhite from "../images/Say Hello Circle White Shadow.png";
import helloCircleBlue from "../images/Say Hello Circle Blue.png";
import helloShadowless from "../images/Say Hello Shadowless.png";
import nextArrow from "../images/Right arrow (2).png";
import nextArrowBlue from "../images/Right arrow blue.png";
import check from "../images/✓.png";

const serviceItems = [
  ["Proactive", "We pride ourselves on our quality of service above everything else. We’ve taken the time to build a cracking little team at Pocket, and we make sure that you feel the benefits of working with a dedicated video production company who are there for you, and dedicated to the success of your project."],
  ["Nerds for Visuals", "Lorem ipsum dolor sit amet consectetur. Fermentum ut laoreet nunc at amet. Pretium sed tristique eu erat dui elementum eu duis. Sem posuere congue pellentesque duis in. Nunc id ridiculus mattis ullamcorper in id accumsan eu habitant. Mollis duis eu tellus aliquam viverra. Amet feugiat et habitasse mauris massa iaculis. Id at."],
  ["Valuable", "Lorem ipsum dolor sit amet consectetur. Varius tempor id nulla aliquet gravida. Quis at auctor quis lectus velit id parturient bibendum. Amet a erat faucibus enim orci. Praesent magna facilisi erat eget dictumst nulla nunc. Scelerisque cras viverra ipsum at accumsan a. Sed sollicitudin lacinia amet arcu volutpat. Id."],
];

const mobileServiceItems = [
  ...serviceItems,
  ["Flexible", "Lorem ipsum dolor sit amet consectetur. Sollicitudin nibh sed nullam commodo volutpat urna. Tristique arcu non sed erat amet facilisi aliquet massa feugiat. Ipsum placerat accumsan sagittis egestas sagittis id volutpat. Mauris est lectus libero at sem. Amet magna euismod tristique interdum pretium. Massa venenatis."],
  ["Normal People", "Lorem ipsum dolor sit amet consectetur. Quis eu aliquam molestie arcu maecenas. Integer volutpat quisque orci facilisis. Et volutpat mauris lacus feugiat tempor. Facilisi risus id egestas eget sit adipiscing nec lectus. Consequat pretium sit in id phasellus vitae mi. Libero tempus ut leo egestas elit. Ut consectetur lacus amet porta."],
  ["Conscious", "Lorem ipsum dolor sit amet consectetur. Gravida eget sem non feugiat iaculis faucibus. Ut enim semper in commodo neque tortor leo eu. Convallis est in leo porttitor tempor vitae etiam urna. Aliquet fusce dolor aliquet sed dictum. Dolor auctor vitae ultricies nisi ridiculus. Est elementum massa ullamcorper et malesuada et tristique."],
];

const tabletLineLayouts = {
  Proactive: {
    first: [
      "We pride ourselves on our quality of service",
      "above everything else. We’ve taken the time to",
      "build a cracking little team at Pocket, and we",
      "make sure that you feel the benefits of working",
      "with a dedicated video production",
      "company who are there for you, and",
      "dedicated to the success",
      "of your project.",
    ],
    second: [
      "We pride ourselves on our quality",
      "of service above everything else.",
      "We’ve taken the time to build a",
      "cracking little team at Pocket, and",
      "we make sure that you feel the",
      "benefits of working with a dedicated",
      "video production company who are",
      "there for you, and dedicated to the",
      "success of your project.",
    ],
  },
  "Nerds for Visuals": {
    first: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Fermentum ut laoreet nunc at amet. Pretium sed",
      "tristique eu erat dui elementum eu duis. Sem",
      "posuere congue pellentesque duis in. Nunc id",
      "ridiculus mattis ullamcorper in id accumsan eu",
      "habitant. Mollis duis eu tellus aliquam viverra.",
      "Amet feugiat et habitasse mauris massa iaculis.",
      "Id at.",
    ],
    second: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Fermentum ut laoreet nunc",
      "at amet. Pretium sed tristique eu erat",
      "dui elementum eu duis. Sem posuere",
      "congue pellentesque duis in. Nunc id",
      "ridiculus mattis ullamcorper in id",
      "accumsan eu habitant. Mollis duis eu",
      "tellus aliquam viverra. Amet feugiat et",
      "habitasse mauris massa iaculis. Id at.",
    ],
  },
  Valuable: {
    first: [
      "Lorem ipsum dolor sit amet consectetur. Varius",
      "tempor id nulla aliquet gravida. Quis at auctor",
      "quis lectus velit id parturient bibendum. Amet a",
      "erat faucibus enim orci. Praesent magna facilisi",
      "erat eget dictumst nulla nunc. Scelerisque cras",
      "viverra ipsum at accumsan a. Sed sollicitudin",
      "lacinia amet arcu volutpat.",
      "Id.",
    ],
    second: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Varius tempor id nulla",
      "aliquet gravida. Quis at auctor quis",
      "lectus velit id parturient bibendum.",
      "Amet a erat faucibus enim orci.",
      "Praesent magna facilisi erat eget",
      "dictumst nulla nunc. Scelerisque cras",
      "viverra ipsum at accumsan a. Sed",
      "sollicitudin lacinia amet arcu volutpat. Id.",
    ],
  },
  Flexible: {
    first: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Sollicitudin nibh sed nullam",
      "commodo volutpat urna. Tristique",
      "arcu non sed erat amet facilisi aliquet",
      "massa feugiat. Ipsum placerat",
      "accumsan sagittis egestas sagittis id",
      "volutpat. Mauris est lectus libero at sem.",
      "Amet magna euismod tristique",
      "interdum pretium. Massa venenatis.",
    ],
    second: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Sollicitudin nibh sed nullam",
      "commodo volutpat urna. Tristique",
      "arcu non sed erat amet facilisi aliquet",
      "massa feugiat. Ipsum placerat",
      "accumsan sagittis egestas sagittis id",
      "volutpat. Mauris est lectus libero at sem.",
      "Amet magna euismod tristique",
      "interdum pretium. Massa venenatis.",
    ],
  },
  "Normal People": {
    first: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Quis eu aliquam molestie",
      "arcu maecenas. Integer volutpat",
      "quisque orci facilisis. Et volutpat mauris",
      "lacus feugiat tempor. Facilisi risus id",
      "egestas eget sit adipiscing nec lectus.",
      "Consequat pretium sit in id phasellus",
      "vitae mi. Libero tempus ut leo egestas",
      "elit. Ut consectetur lacus amet porta.",
    ],
    second: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Quis eu aliquam molestie",
      "arcu maecenas. Integer volutpat",
      "quisque orci facilisis. Et volutpat mauris",
      "lacus feugiat tempor. Facilisi risus id",
      "egestas eget sit adipiscing nec lectus.",
      "Consequat pretium sit in id phasellus",
      "vitae mi. Libero tempus ut leo egestas",
      "elit. Ut consectetur lacus amet porta.",
    ],
  },
  Conscious: {
    first: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Gravida eget sem non",
      "feugiat iaculis faucibus. Ut enim semper",
      "in commodo neque tortor leo eu.",
      "Convallis est in leo porttitor tempor",
      "vitae etiam urna. Aliquet fusce dolor",
      "aliquet sed dictum. Dolor auctor vitae",
      "ultricies nisi ridiculus. Est elementum",
      "massa ullamcorper et malesuada et",
      "tristique.",
    ],
    second: [
      "Lorem ipsum dolor sit amet",
      "consectetur. Gravida eget sem non",
      "feugiat iaculis faucibus. Ut enim semper",
      "in commodo neque tortor leo eu.",
      "Convallis est in leo porttitor tempor",
      "vitae etiam urna. Aliquet fusce dolor",
      "aliquet sed dictum. Dolor auctor vitae",
      "ultricies nisi ridiculus. Est elementum",
      "massa ullamcorper et malesuada et",
      "tristique.",
    ],
  },
};

const TabletLineCopy = ({ lines }) => (
  <p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em] max-[1100px]:mt-5 max-[1100px]:text-[14px] portrait:text-[1.55vw] portrait:leading-[1.2]">
    <span className="portrait:hidden">
      {lines.map((line) => (
        <React.Fragment key={line}>
          <span className="whitespace-nowrap">{line}</span><br />
        </React.Fragment>
      ))}
    </span>
    <span className="hidden portrait:block">{lines.join(" ")}</span>
  </p>
);

const SayHelloBadge = ({ className, onClick, defaultImage = helloWhite, hoverImage = helloBlue }) => (
  <button type="button" className={`group block cursor-pointer border-0 bg-transparent p-0 ${className}`} onClick={onClick}>
    <div className="relative">
      <img className="block w-full transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={defaultImage} alt="Say hello" />
      <img className="absolute inset-0 w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={hoverImage} alt="" aria-hidden="true" />
    </div>
  </button>
);

const MobileSayHelloBadge = ({ onClick }) => (
  <button
    type="button"
    className="relative mx-auto mt-[38px] block aspect-square w-[29vw] cursor-pointer border-0 bg-transparent p-0"
    onClick={onClick}
  >
    <img className="mobile-say-hello--circle absolute inset-0 block h-full w-full object-contain" src={helloCircleWhite} alt="Say hello" />
    <img className="mobile-say-hello--shadowless absolute inset-0 block h-full w-full object-contain" src={helloShadowless} alt="" aria-hidden="true" />
  </button>
);

const CheckMark = () => (
  <img className="ml-[0.14em] inline-block h-[0.55em] w-auto -translate-y-[0.02em] align-middle" src={check} alt="" aria-hidden="true" />
);

const ServicesHeadline = ({ className }) => (
  <h2 className={className}>
    Services - <span className="text-[#179cbd]">Check</span><CheckMark /><br />
    Quality - <span className="text-[#179cbd]">Check</span><CheckMark /><br />
    People - <span className="text-[#179cbd]">Check</span><CheckMark />
  </h2>
);

const DesktopServicesSection = ({ onLetsTalk }) => (
  <section className="screen-desktop h-[678px] bg-[#fcbe17] max-[1024px]:hidden pointer-coarse:hidden" id="services">
    <div className="ml-[14%] w-[86%] pt-[96px] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <div className="flex items-start justify-between">
        <ServicesHeadline className="m-0 text-[64px] leading-[.98] font-black tracking-[-0.055em] text-white" />
        <SayHelloBadge className="mr-[210px] mt-0 w-[122px] drop-shadow-[3px_5px_2px_rgba(0,0,0,0.25)]" onClick={onLetsTalk} />
      </div>
      <div className="mt-[70px] grid grid-cols-[300px_300px_300px] gap-[79px]">
        {serviceItems.map(([title, copy]) => <article key={title}><h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em]">{title}</h3><p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em]">{copy}</p></article>)}
      </div>
    </div>
  </section>
);

const TabletServicesSection = ({ onLetsTalk }) => {
  const [activePage, setActivePage] = useState(0);
  const [transitionFrom, setTransitionFrom] = useState(0);
  const lastPage = mobileServiceItems.length - 3;
  const returningToFirst = activePage === 0 && transitionFrom === 1;
  const useInstantSlideTwoCards = (activePage === 1 && transitionFrom === 0) || returningToFirst;

  useEffect(() => {
    if (!returningToFirst) return undefined;

    const transitionTimer = window.setTimeout(() => setTransitionFrom(0), 1000);
    return () => window.clearTimeout(transitionTimer);
  }, [returningToFirst]);

  return (
    <section className="screen-tablet relative hidden h-screen min-h-[650px] overflow-hidden bg-[#fcbe17] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block" id="tablet-services">
      <div className="relative ml-[2.6%] w-[94.8%] pt-[168px]">
        <ServicesHeadline className="m-0 text-[64px] leading-[.98] font-black tracking-[-0.055em] text-white" />
        <SayHelloBadge className="absolute top-[216px] left-[86.8%] w-[68px]" defaultImage={helloCircleWhite} hoverImage={helloCircleBlue} onClick={onLetsTalk} />
        <div className="relative mt-[78px] overflow-visible">
          <div
            className={`flex transition-[transform,gap] duration-1000 ease-in-out ${activePage === 0 ? "gap-[5.75%]" : "gap-[4.3%]"}`}
            style={{ transform: `translateX(-${activePage * (activePage === 0 ? 35.25 : 28.8)}%)` }}
          >
            {mobileServiceItems.map(([title, copy], index) => {
              const visibilityClass = index === 0
                ? activePage === 0
                  ? "opacity-100"
                  : "opacity-0"
                : useInstantSlideTwoCards && (index === 3 || index === 4)
                  ? "opacity-0"
                : "opacity-100";
              const transition = index === 0
                ? activePage === 0
                  ? "width 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-in-out"
                  : "width 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-in-out 700ms"
                : index === 1 || index === 2
                  ? "width 700ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none";
              const separateLineLayout = tabletLineLayouts[title];
              const textWidthClass = index === 2 ? "w-[87.5%]" : "w-full";

              return (
                <article className={`relative shrink-0 ${activePage === 0 ? "w-[29.5%]" : "w-[24.5%]"} ${visibilityClass}`} key={title} style={{ transition }}>
                  {separateLineLayout ? (
                    <>
                      <div
                        className={returningToFirst
                          ? "tablet-service-lines--reverse-reveal relative z-[1] w-full"
                          : activePage === 0
                            ? "relative w-full"
                            : "pointer-events-none absolute top-0 left-0 invisible"}
                        aria-hidden={activePage !== 0 && !returningToFirst}
                      >
                        <h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em] max-[1100px]:text-[21px] portrait:text-[2.4vw]">{title}</h3>
                        <TabletLineCopy lines={separateLineLayout.first} />
                      </div>
                      <div
                        className={returningToFirst
                          ? "absolute top-0 left-0 w-full"
                          : activePage === 0
                            ? "pointer-events-none absolute top-0 left-0 invisible"
                            : "relative w-full"}
                        aria-hidden={activePage === 0 && !returningToFirst}
                      >
                        <h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em] max-[1100px]:text-[21px] portrait:text-[2.4vw]">{title}</h3>
                        <TabletLineCopy lines={separateLineLayout.second} />
                      </div>
                    </>
                  ) : (
                    <div className={textWidthClass}>
                      <h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em] max-[1100px]:text-[21px] portrait:text-[2.4vw]">{title}</h3>
                      <p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em] max-[1100px]:mt-5 max-[1100px]:text-[14px] portrait:text-[1.55vw] portrait:leading-[1.2]">{copy}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          {useInstantSlideTwoCards && (
            <div className={`pointer-events-none absolute inset-0 ${returningToFirst ? "tablet-service-fixed--fade-out" : ""}`}>
              {[3, 4].map((index) => {
                const [title, copy] = mobileServiceItems[index];
                const fixedLineLayout = tabletLineLayouts[title];

                return (
                  <article
                    className="absolute top-0 w-[24.5%]"
                    key={`fixed-${title}`}
                    style={{ left: index === 3 ? "57.6%" : "86.4%" }}
                  >
                    <h3 className="m-0 text-[24px] leading-none font-medium tracking-[-0.04em] max-[1100px]:text-[21px] portrait:text-[2.4vw]">{title}</h3>
                    {fixedLineLayout
                      ? <TabletLineCopy lines={fixedLineLayout.second} />
                      : <p className="mt-6 text-[16px] leading-[1.16] font-medium tracking-[-0.035em] max-[1100px]:mt-5 max-[1100px]:text-[14px] portrait:text-[1.55vw] portrait:leading-[1.2]">{copy}</p>}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div className="absolute bottom-[42px] left-[2.6%] grid h-[26px] w-[66px] grid-cols-[26px_26px] gap-[14px]">
          <button type="button" aria-label="Previous services" disabled={activePage === 0} className="group relative h-[26px] w-[26px] cursor-pointer border-0 bg-transparent p-0 disabled:invisible" onClick={() => {
            setTransitionFrom(activePage);
            setActivePage(Math.max(0, activePage - 1));
          }}>
            <img className="h-full w-full rotate-180 transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={nextArrow} alt="" />
            <img className="absolute inset-0 h-full w-full rotate-180 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={nextArrowBlue} alt="" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next services" disabled={activePage === lastPage} className="group relative h-[26px] w-[26px] cursor-pointer border-0 bg-transparent p-0 disabled:invisible" onClick={() => {
            setTransitionFrom(activePage);
            setActivePage(Math.min(lastPage, activePage + 1));
          }}>
            <img className="h-full w-full transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={nextArrow} alt="" />
            <img className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={nextArrowBlue} alt="" aria-hidden="true" />
          </button>
      </div>
    </section>
  );
};

const MobileServicesSection = ({ onLetsTalk }) => (
  <section className="screen-mobile relative hidden min-h-[1315px] bg-[#fcbe17] max-[767px]:block" id="mobile-services">
    <div className="mx-auto w-[89%] pt-[52px] pb-[48px]">
      <ServicesHeadline className="m-0 text-[9.5vw] leading-[.93] font-black tracking-[-0.06em] text-white" />
      <div className="mt-[33px] space-y-[23px]">
        {mobileServiceItems.map(([title, copy]) => (
          <article key={title}>
            <h3 className="m-0 text-[6.7vw] leading-none font-medium tracking-[-0.05em]">{title}</h3>
            <p className="mt-[11px] mb-0 text-[4.4vw] leading-[1.17] font-medium tracking-[-0.045em]">{copy}</p>
          </article>
        ))}
      </div>
      <MobileSayHelloBadge onClick={onLetsTalk} />
    </div>
  </section>
);

const ServicesSection = ({ onLetsTalk }) => (
  <>
    <DesktopServicesSection onLetsTalk={onLetsTalk} />
    <TabletServicesSection onLetsTalk={onLetsTalk} />
    <MobileServicesSection onLetsTalk={onLetsTalk} />
  </>
);

export default ServicesSection;
