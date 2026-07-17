import React from "react";
import logo from "../images/logo.png";
import whatsappIcon from "../images/Vector.png";
import { primary_navigation } from "../data/navigation";

const Navigation = ({ desktop = false }) => (
  <div className={`mx-auto flex items-center justify-between rounded-[27px] bg-white shadow-[0_8px_24px_rgb(53_67_76_/_14%)] ${desktop ? "h-[78px] w-[48%] pr-[34px] pl-[54px]" : "h-[52px] w-[48%] pr-[22px] pl-[35px]"}`}>
      <img className={desktop ? "block w-[104px]" : "block w-[65px]"} src={logo} alt="Pocket Creatives" />
      <div className={`flex items-center font-medium tracking-[-0.02em] ${desktop ? "gap-[45px] text-[18px]" : "gap-[25px] text-[12px]"}`}>
        {primary_navigation.map(({ label }) => (
          <span className={label === "Home" ? (desktop ? "rounded-[22px] bg-[#fcbe17] px-[24px] py-2.5" : "rounded-[18px] bg-[#fcbe17] px-[15px] py-[7px]") : label === "Contact" ? (desktop ? "rounded-[22px] bg-[#32d6ff] px-[24px] py-2.5" : "rounded-[18px] bg-[#32d6ff] px-[15px] py-[7px]") : ""} key={label}>{label}</span>
        ))}
        <span className={desktop ? "h-[34px] w-[34px] p-[4px]" : "h-[22px] w-[22px]"}>
          <img className="block max-w-full" src={whatsappIcon} alt="" />
        </span>
      </div>
    </div>
);

const Header = () => (
  <header className="fixed inset-x-0 top-0 z-50 bg-transparent pt-[18px] pb-[10px]">
    <div className="max-[1600px]:hidden"><Navigation desktop /></div>
    <div className="hidden max-[1600px]:block"><Navigation /></div>
  </header>
);

export default Header;
