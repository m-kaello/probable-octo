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

const Footer = () => (
  <footer className="relative border-t border-white/55 text-white">
    <div className="absolute -top-[85px] right-[28px] flex h-[64px] w-[164px] items-center justify-center rounded-[19px] bg-white"><img className="w-[100px]" src={logo} alt="Pocket Creatives" /></div>
    <div className="h-[103px] border-b border-white/55">
      <div className="mx-auto w-[990px] pt-[19px] min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
        <strong className="mb-[17px] block text-[23px] leading-none font-extrabold text-black">QuickLinks</strong>
        <nav className="flex gap-[30px] whitespace-nowrap text-[15px] font-medium uppercase" aria-label="Footer navigation">
          {footer_navigation.map(({ label, href }) => (
            <a href={href} key={label}>{label}</a>
          ))}
        </nav>
      </div>
    </div>
    <div className="mx-auto flex h-[59px] w-[990px] items-center justify-between min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
        <div className="flex items-center gap-[24px]">
          {social_icons.map((icon, index) => (
            <img className="h-[24px] w-auto" src={icon} alt={`Social link ${index + 1}`} key={icon} />
          ))}
        </div>
        <span className="text-[16px]">Designed &amp; Built By SeekSocial 2024</span>
    </div>
  </footer>
);

export default Footer;
