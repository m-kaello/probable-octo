import React, { useState } from "react";
import logo from "../images/logo.png";
import whatsappIcon from "../images/Vector.png";
import menuOpen from "../images/Menu open close.png";
import menuClose from "../images/Menu close.png";
import menuYoutube from "../images/Menu SM YT.png";
import menuVimeo from "../images/Menu SM VIM.png";
import menuInstagram from "../images/Menu SM IN.png";
import menuPinterest from "../images/Menu SM PIN.png";
import menuLinkedIn from "../images/Menu SM LI.png";
import menuFacebook from "../images/Menu SM FB.png";
import menuX from "../images/Menu SM X.png";
import menuTumblr from "../images/Menu SM TMB.png";
import { primary_navigation } from "../data/navigation";

const mobileSocialIcons = [menuYoutube, menuVimeo, menuInstagram, menuPinterest, menuLinkedIn, menuFacebook, menuX, menuTumblr];

const Navigation = ({ desktop = false, tablet = false, compactDesktop = false, currentPage = "Home" }) => {
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const activeLabel = hoveredLabel || currentPage;

  return (
    <div
      className={`mx-auto flex items-center justify-between rounded-[18px] bg-white shadow-[0_8px_24px_rgb(53_67_76_/_14%)] ${desktop ? "h-[78px] w-[48%] pr-[34px] pl-[54px]" : tablet ? "h-[52px] w-[63.4%] pr-[24px] pl-[37px] portrait:h-[39px] portrait:justify-between portrait:pr-[2.35vw] portrait:pl-[3.6vw] portrait:rounded-[13px]" : "h-[52px] w-[48%] pr-[22px] pl-[35px]"}`}
    >
      <img className={desktop ? "block w-[104px]" : tablet ? "block w-[65px] portrait:w-[6.35vw]" : "block w-[65px]"} src={logo} alt="Pocket Creatives" />
      <div
        className={`flex items-center font-medium tracking-[-0.02em] text-[#0b0b0b] ${desktop ? "gap-[45px] text-[18px]" : tablet ? "gap-[32px] text-[14px] portrait:gap-[3.1vw] portrait:text-[1.37vw]" : compactDesktop ? "gap-[44px] text-[12px]" : "gap-[25px] text-[12px]"}`}
      >
        {primary_navigation.map(({ label, href }) => {
          const isActive = label === activeLabel;
          const pillColor = isActive ? "before:bg-[#fcbe17]" : label === "Contact" ? "before:bg-[#32d6ff]" : "";
          const pillSize = desktop
            ? "before:-top-2.5 before:-right-4 before:-bottom-2.5 before:-left-4 before:rounded-[22px]"
            : tablet
              ? "before:-top-[4px] before:-right-[11px] before:-bottom-[4px] before:-left-[11px] before:rounded-[13px] portrait:before:-top-[3px] portrait:before:-right-[8px] portrait:before:-bottom-[3px] portrait:before:-left-[8px] portrait:before:rounded-[10px]"
              : "before:-top-[7px] before:-right-[15px] before:-bottom-[7px] before:-left-[15px] before:rounded-[18px]";

          return (
            <a
              className={`relative isolate z-0 cursor-default before:absolute before:z-[-1] before:content-[''] ${pillSize} ${pillColor} transition-colors duration-150 ease-out`}
              href={href}
              key={label}
              onMouseEnter={() => setHoveredLabel(label)}
              onMouseLeave={() => setHoveredLabel(null)}
            >
              {label}
            </a>
          );
        })}
        <span className={`${desktop ? "h-[34px] w-[34px] p-[4px]" : tablet ? "h-[21px] w-[21px] portrait:h-[2.05vw] portrait:w-[2.05vw]" : "h-[22px] w-[22px]"} group shrink-0 cursor-pointer`}>
          <img className="block max-w-full transition-[filter] duration-150 ease-out group-hover:[filter:brightness(0)_saturate(100%)_invert(68%)_sepia(64%)_saturate(553%)_hue-rotate(92deg)_brightness(91%)_contrast(92%)] group-active:[filter:brightness(0)_saturate(100%)_invert(68%)_sepia(64%)_saturate(553%)_hue-rotate(92deg)_brightness(91%)_contrast(92%)]" src={whatsappIcon} alt="" />
        </span>
      </div>
    </div>
  );
};

const MobileHeaderBar = ({ menuIsOpen, onMenuToggle }) => (
  <div className="relative z-[80] mx-auto hidden h-[17vw] w-[79%] items-center justify-between rounded-[5.4vw] bg-white px-[8.5vw] shadow-[0_8px_16px_rgb(53_67_76_/_14%)] max-[767px]:flex">
    <img className="w-[22vw]" src={logo} alt="Pocket Creatives" />
    <img className="h-[8vw] w-[8vw] object-contain" src={whatsappIcon} alt="WhatsApp" />
    <button className="relative h-[8vw] w-[9.5vw] cursor-pointer border-0 bg-transparent p-0" type="button" aria-expanded={menuIsOpen} aria-label={menuIsOpen ? "Close menu" : "Open menu"} onClick={onMenuToggle}>
      <img className={`absolute top-1/2 left-0 block w-full -translate-y-1/2 transition-all duration-1000 ease-in-out ${menuIsOpen ? "scale-100 opacity-0" : "scale-100 opacity-100"}`} src={menuOpen} alt="" aria-hidden="true" />
      <img className={`absolute top-1/2 left-0 block w-full -translate-y-1/2 transition-all duration-1000 ease-in-out ${menuIsOpen ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} src={menuClose} alt="" aria-hidden="true" />
    </button>
  </div>
);

const Header = ({ currentPage = "Home" }) => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  React.useEffect(() => {
    if (!menuIsOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuIsOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent pt-[18px] pb-[10px] max-[767px]:absolute max-[767px]:pt-[4vw]">
      <div className="max-[1600px]:hidden"><Navigation desktop currentPage={currentPage} /></div>
      <div className="hidden min-[1025px]:block min-[1601px]:hidden pointer-coarse:hidden"><Navigation compactDesktop currentPage={currentPage} /></div>
      <div className="hidden min-[768px]:block min-[1025px]:hidden"><Navigation tablet currentPage={currentPage} /></div>
      <div className="hidden min-[1025px]:pointer-coarse:block"><Navigation tablet currentPage={currentPage} /></div>
      <MobileHeaderBar menuIsOpen={menuIsOpen} onMenuToggle={() => setMenuIsOpen((isOpen) => !isOpen)} />

        <div className={`fixed inset-0 z-[70] hidden h-[100dvh] min-h-full overflow-y-auto bg-[#f4f4f3] transition-opacity duration-500 max-[767px]:block ${menuIsOpen ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none opacity-0"}`} aria-hidden={!menuIsOpen}>
          <nav className="mt-[33vw] border-t border-[#fcbe17]" aria-label="Mobile navigation">
            {primary_navigation.map(({ label, href }) => (
              <a
                className="flex h-[19.6vw] items-center justify-center border-b border-[#fcbe17] text-[4.8vw] font-medium text-black"
                href={href}
                key={label}
                onClick={() => setMenuIsOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mx-auto mt-[9vw] grid w-[59%] grid-cols-5 items-center justify-items-center gap-y-[6vw]">
            {mobileSocialIcons.map((icon, index) => (
              <img className={`h-[4.9vw] w-auto ${index === 5 ? "col-start-2" : ""}`} src={icon} alt={`Social link ${index + 1}`} key={icon} />
            ))}
          </div>
          <div className="mt-[8.5vw] pb-[7vw] text-center text-[3.7vw] leading-[1.18]">
            <strong className="block font-bold text-black">Pocket Creatives</strong>
            <strong className="block font-bold text-[#179cbd]">Video Production &amp; Photography</strong>
          </div>
        </div>
    </header>
  );
};

export default Header;
