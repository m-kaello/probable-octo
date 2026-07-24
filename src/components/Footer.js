import React from "react";
import logo from "../images/image 1.png";
import facebook from "../images/SM FB.png";
import instagram from "../images/SM IN.png";
import linkedin from "../images/SM LI.png";
import pinterest from "../images/SM PIN.png";
import tumblr from "../images/SM TMB.png";
import vimeo from "../images/SM VIM.png";
import x from "../images/SM X.png";
import youtube from "../images/SM YT.png";
import { footer_navigation } from "../data/navigation";

const social_icons = [youtube, vimeo, instagram, pinterest, linkedin, facebook, x, tumblr];

const SocialIcon = ({ icon, index, imageClassName }) => (
  <button className="group cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none" type="button" aria-label={`Social link ${index + 1}`}>
    <img
      className={`${imageClassName} transition-[filter] duration-150 group-hover:[filter:brightness(0)_saturate(100%)_invert(82%)_sepia(84%)_saturate(1250%)_hue-rotate(342deg)_brightness(103%)_contrast(98%)] group-active:[filter:brightness(0)_saturate(100%)_invert(82%)_sepia(84%)_saturate(1250%)_hue-rotate(342deg)_brightness(103%)_contrast(98%)] group-focus-visible:[filter:brightness(0)_saturate(100%)_invert(82%)_sepia(84%)_saturate(1250%)_hue-rotate(342deg)_brightness(103%)_contrast(98%)]`}
      src={icon}
      alt=""
      aria-hidden="true"
    />
  </button>
);

const DesktopFooter = () => (
  <footer className="screen-desktop relative border-t border-white/55 text-white max-[1024px]:hidden pointer-coarse:hidden">
    <div className="absolute -top-[85px] right-[28px] flex h-[64px] w-[164px] items-center justify-center rounded-[19px] bg-white"><img className="w-[100px]" src={logo} alt="Pocket Creatives" /></div>
    <div className="h-[103px] border-b border-white/55">
      <div className="mx-auto w-[990px] pt-[19px] min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
        <strong className="mb-[17px] block text-[23px] leading-none font-extrabold text-black">QuickLinks</strong>
        <nav className="flex gap-[30px] whitespace-nowrap text-[15px] font-medium uppercase" aria-label="Footer navigation">
          {footer_navigation.map(({ label, href }) => (
            <a className="transition-colors duration-150 hover:text-[#fcbe17]" href={href} key={label}>{label}</a>
          ))}
        </nav>
      </div>
    </div>
    <div className="mx-auto flex h-[59px] w-[990px] items-center justify-between min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
        <div className="flex items-center gap-[24px]">
          {social_icons.map((icon, index) => (
            <SocialIcon icon={icon} index={index} imageClassName="h-[24px] w-auto" key={icon} />
          ))}
        </div>
        <span className="text-[16px]">Designed &amp; Built By SeekSocial 2024</span>
    </div>
  </footer>
);

const TabletFooter = () => (
  <footer className="screen-tablet relative hidden h-[198px] border-t border-white/55 text-white min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block max-[1100px]:h-[132px]">
    <div className="relative h-[126px] border-b border-white/55 max-[1100px]:h-[84px]">
      <div className="ml-[8.5%] pt-[24px] max-[1100px]:ml-[8%] max-[1100px]:pt-[16px]">
        <strong className="mb-[25px] block text-[30px] leading-none font-extrabold tracking-[-0.045em] text-black max-[1100px]:mb-[17px] max-[1100px]:text-[20px]">QuickLinks</strong>
        <nav className="flex gap-[40px] whitespace-nowrap text-[18px] font-medium uppercase max-[1100px]:gap-[27px] max-[1100px]:text-[12px]" aria-label="Footer navigation">
          {footer_navigation.slice(0, 7).map(({ label, href }) => (
            <a className="transition-colors duration-150 hover:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none" href={href} key={label}>{label}</a>
          ))}
        </nav>
      </div>
      <div className="absolute top-[25px] right-[7.7%] flex h-[78px] w-[198px] items-center justify-center rounded-[22px] bg-white max-[1100px]:top-[17px] max-[1100px]:right-[7%] max-[1100px]:h-[52px] max-[1100px]:w-[132px] max-[1100px]:rounded-[15px]"><img className="w-[112px] max-[1100px]:w-[75px]" src={logo} alt="Pocket Creatives" /></div>
    </div>
    <div className="ml-[8.5%] mr-[7.7%] flex h-[72px] items-center justify-between max-[1100px]:ml-[8%] max-[1100px]:mr-[7%] max-[1100px]:h-[48px]">
      <div className="flex items-center gap-[25px] max-[1100px]:gap-[17px]">
        {social_icons.map((icon, index) => <SocialIcon icon={icon} index={index} imageClassName="h-[25px] w-auto max-[1100px]:h-[17px]" key={icon} />)}
      </div>
      <span className="text-[18px] max-[1100px]:text-[12px]">Designed &amp; Built By SeekSocial 2024</span>
    </div>
  </footer>
);

const MobileFooter = () => (
  <footer className="screen-mobile hidden border-t border-white/55 text-white max-[767px]:block">
    <div className="relative h-[265px] border-b border-white/55 px-[4.5%] pt-[20px]">
      <strong className="block text-[24px] leading-none font-extrabold tracking-[-0.055em] text-black">QuickLinks</strong>
      <nav className="mt-[24px] grid grid-cols-4 gap-x-[18px] gap-y-[18px] text-[16px] leading-none font-medium uppercase" aria-label="Footer navigation">
        {footer_navigation.slice(0, 7).map(({ label }) => <span className="cursor-pointer transition-colors duration-150 hover:text-[#fcbe17]" key={label}>{label}</span>)}
      </nav>
      <div className="absolute bottom-[34px] left-1/2 flex h-[68px] w-[173px] -translate-x-1/2 items-center justify-center rounded-[19px] bg-white"><img className="w-[100px]" src={logo} alt="Pocket Creatives" /></div>
    </div>
    <div className="min-h-[181px] px-[4.5%] pt-[35px]">
      <div className="flex max-w-[330px] flex-wrap items-center gap-x-[25px] gap-y-[22px]">
        {social_icons.map((icon, index) => <SocialIcon icon={icon} index={index} imageClassName="h-[22px] w-auto" key={icon} />)}
      </div>
      <span className="mt-[25px] block text-[4.2vw]">Designed &amp; Built By SeekSocial 2024</span>
    </div>
  </footer>
);

const Footer = () => (
  <>
    <DesktopFooter />
    <TabletFooter />
    <MobileFooter />
  </>
);

export default Footer;
