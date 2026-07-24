import React from "react";
import steven from "../images/image 13.png";
import messageBlue from "../images/Msg Steven Blue.png";
import messageYellow from "../images/Msg Steven Yellow.png";
import linkedInGray from "../images/linked in gray.png";
import linkedInBlue from "../images/linked in blue.png";

const HoverIcon = ({ className, defaultImage, hoverImage, alt, onClick, href }) => {
  const content = (
    <>
      <img className="block h-full w-full object-contain transition-opacity duration-200 group-hover:opacity-0 group-active:opacity-0" src={defaultImage} alt={alt} />
      <img className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100" src={hoverImage} alt="" aria-hidden="true" />
    </>
  );

  const sharedClassName = `group relative block ${className}`;

  if (href) {
    return <a className={sharedClassName} href={href} target="_blank" rel="noopener noreferrer" aria-label={alt}>{content}</a>;
  }

  return <button className={`${sharedClassName} cursor-pointer border-0 bg-transparent p-0`} type="button" onClick={onClick} aria-label={alt}>{content}</button>;
};

const MobileMessageBlink = ({ onClick }) => (
  <button className="relative h-[15vw] w-[15vw] cursor-pointer border-0 bg-transparent p-0" type="button" onClick={onClick} aria-label="Message Steven">
    <img className="mobile-message--blue absolute inset-0 block h-full w-full object-contain" src={messageBlue} alt="Message Steven" />
    <img className="mobile-message--yellow absolute inset-0 block h-full w-full object-contain" src={messageYellow} alt="" aria-hidden="true" />
  </button>
);

const DesktopTeamSection = ({ onLetsTalk }) => (
  <section className="screen-desktop h-[776px] bg-[#f4f4f3] pt-[102px] max-[1024px]:hidden pointer-coarse:hidden">
    <div className="ml-[14%] w-[86%] max-[1600px]:ml-[12.5%] max-[1600px]:w-[87.5%]">
      <h4 className="m-0 text-[34px] leading-none font-extrabold tracking-[-0.045em] text-[#526e87]">Meet the Team</h4>
      <div className="mt-[48px] grid grid-cols-[454px_560px] gap-[112px]">
        <div className="h-[529px] overflow-hidden rounded-[9px] bg-[#526e87]"><img className="h-full w-full object-cover" src={steven} alt="Steven Mayatt" /></div>
        <div className="-mt-[68px]">
          <div className="relative h-[89px] w-[400px] text-center text-[16px] leading-[34px] font-medium text-[#526e87]"><span className="absolute top-0 left-0 w-[86px] rounded-[11px] bg-[#fcbe17] text-white transition-colors duration-200 hover:bg-[#179cbd]">Steven</span><span className="absolute top-0 left-[122px] rounded-[11px] px-[18px] transition-colors duration-200 hover:bg-[#179cbd] hover:text-white">Haider</span><span className="absolute top-0 left-[262px] rounded-[11px] px-[18px] transition-colors duration-200 hover:bg-[#179cbd] hover:text-white">Lauren</span><span className="absolute top-[55px] left-[72px] rounded-[11px] px-[18px] transition-colors duration-200 hover:bg-[#179cbd] hover:text-white">Ned</span><span className="absolute top-[55px] left-[192px] rounded-[11px] px-[18px] transition-colors duration-200 hover:bg-[#179cbd] hover:text-white">Connor</span><span className="absolute top-[55px] left-[312px] rounded-[11px] px-[18px] transition-colors duration-200 hover:bg-[#179cbd] hover:text-white">Rauchan</span></div>
          <h2 className="mt-[38px] mb-7 flex items-baseline whitespace-nowrap leading-none font-black tracking-[-0.055em]"><span className="text-[64px] text-[#fcbe17]">Steven</span><span className="ml-2 text-[36px] tracking-[-0.045em] text-[#179cbd]">Mayatt</span></h2>
          <h5 className="m-0 text-[16px] leading-[1.8] font-extrabold tracking-[-0.04em] text-[#526e87]">Managing Director &nbsp;&nbsp;&nbsp; Creative Director &nbsp;&nbsp;&nbsp; Photographer<br />Entrepreneur &nbsp;&nbsp;&nbsp; Marketeer &nbsp;&nbsp;&nbsp; Coffee Drinker</h5>
          <p className="mt-[29px] w-[470px] text-[16px] leading-[2.05] font-medium tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
          <div className="mt-[47px] flex w-[470px] items-center justify-center gap-[50px]"><HoverIcon className="h-[68px] w-[68px]" defaultImage={messageBlue} hoverImage={messageYellow} alt="Message Steven" onClick={onLetsTalk} /><HoverIcon className="h-[45px] w-[45px]" defaultImage={linkedInGray} hoverImage={linkedInBlue} alt="Steven Mayatt on LinkedIn" href="https://www.linkedin.com/in/stevenmayatt/" /></div>
        </div>
      </div>
    </div>
  </section>
);

const TabletTeamSection = ({ onLetsTalk }) => {
  const [selectedName, setSelectedName] = React.useState("Steven");
  const teamNames = ["Steven", "Haider", "Lauren"];

  return (
    <section className="screen-tablet hidden h-screen min-h-[650px] overflow-hidden bg-[#f4f4f3] pt-[170px] min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block">
    <div className="ml-[2.6%] w-[94.8%]">
      <div className="grid grid-cols-[50%_50%] items-center">
        <h4 className="m-0 text-[34px] leading-none font-extrabold tracking-[-0.045em] text-black">Meet the Team</h4>
        <div className="flex items-center gap-[50px] text-[16px] leading-[34px] font-medium text-black">
          {teamNames.map((name, index) => {
            const isSelected = selectedName === name;
            return (
              <button
                type="button"
                className={`${index > 0 ? "-mx-[18px] " : ""}h-[34px] cursor-pointer rounded-[11px] border-0 px-[18px] text-[16px] font-medium transition-colors duration-200 focus-visible:outline-none ${isSelected ? "bg-[#fcbe17] text-white" : "bg-transparent text-black hover:bg-[#179cbd] hover:text-white active:bg-[#179cbd] active:text-white focus-visible:bg-[#179cbd] focus-visible:text-white"}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedName(name)}
                key={name}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-[47px] grid grid-cols-[40.3%_1fr] gap-[9.7%]">
        <div className="h-[515px] overflow-hidden rounded-[9px] bg-[#526e87]"><img className="h-full w-full object-cover" src={steven} alt="Steven Mayatt" /></div>
        <div className="pt-[32px]">
          <h2 className="m-0 flex items-baseline whitespace-nowrap leading-none font-black tracking-[-0.055em]"><span className="text-[64px] text-[#fcbe17]">Steven</span><span className="ml-2 text-[36px] tracking-[-0.045em] text-[#179cbd]">Mayatt</span></h2>
          <h5 className="mt-[34px] mb-0 text-[16px] leading-[1.8] font-extrabold tracking-[-0.04em] text-black">Managing Director &nbsp;&nbsp;&nbsp; Creative Director &nbsp;&nbsp;&nbsp; Photographer<br />Entrepreneur &nbsp;&nbsp;&nbsp; Marketeer &nbsp;&nbsp;&nbsp; Coffee Drinker</h5>
          <p className="mt-[29px] text-[16px] leading-[2.05] font-medium tracking-[-0.025em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
          <div className="mt-[47px] flex items-center justify-center gap-[50px]"><HoverIcon className="h-[68px] w-[68px]" defaultImage={messageBlue} hoverImage={messageYellow} alt="Message Steven" onClick={onLetsTalk} /><HoverIcon className="h-[45px] w-[45px]" defaultImage={linkedInGray} hoverImage={linkedInBlue} alt="Steven Mayatt on LinkedIn" href="https://www.linkedin.com/in/stevenmayatt/" /></div>
        </div>
      </div>
    </div>
  </section>
  );
};

const MobileTeamSection = ({ onLetsTalk }) => {
  const [selectedName, setSelectedName] = React.useState("Steven");
  const teamNames = ["Steven", "Haider", "Lauren"];

  return (
    <section className="screen-mobile hidden min-h-screen bg-[#f4f4f3] pt-[15.4vh] pb-[11vh] max-[767px]:block" id="mobile-team">
      <div className="mx-auto w-[90%]">
        <h4 className="m-0 text-[9.2vw] leading-none font-extrabold tracking-[-0.055em] text-[#526e87]">Meet the Team</h4>
        <div className="mt-[5.1vh] grid grid-cols-3 items-center text-center text-[4.6vw] leading-none font-medium text-[#526e87]">
          {teamNames.map((name) => {
            const isSelected = selectedName === name;
            return (
              <button
                type="button"
                className={`h-[9vw] w-[23.5vw] justify-self-center cursor-pointer rounded-[2.5vw] border-0 p-0 text-[4.6vw] leading-none font-medium transition-colors duration-200 focus-visible:outline-none ${isSelected ? "bg-[#fcbe17] text-white" : "bg-transparent text-[#526e87] hover:bg-[#179cbd] hover:text-white active:bg-[#179cbd] active:text-white focus-visible:bg-[#179cbd] focus-visible:text-white"}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedName(name)}
                key={name}
              >
                {name}
              </button>
            );
          })}
        </div>
      <div className="mt-[5.1vh] grid grid-cols-[48%_48%] gap-[4%]">
        <div className="aspect-[221/259] overflow-hidden rounded-[8px]"><img className="h-full w-full object-cover" src={steven} alt="Steven Mayatt" /></div>
        <div className="pt-[7.5vw]">
          <h2 className="m-0 leading-[.82] font-black tracking-[-0.065em]"><span className="block text-[11.5vw] text-[#fcbe17]">Steven</span><span className="block text-[7vw] text-[#179cbd]">Mayatt</span></h2>
          <div className="mt-[10vw] flex items-center gap-[8vw]"><MobileMessageBlink onClick={onLetsTalk} /><HoverIcon className="h-[12.5vw] w-[12.5vw]" defaultImage={linkedInGray} hoverImage={linkedInBlue} alt="Steven Mayatt on LinkedIn" href="https://www.linkedin.com/in/stevenmayatt/" /></div>
        </div>
      </div>
      <h5 className="mt-[8.5vw] mb-0 text-[4.5vw] leading-[1.55] font-extrabold tracking-[-0.055em] text-[#526e87]">Managing Director &nbsp;&nbsp; Creative Director<br />Photographer &nbsp;&nbsp; Entrepreneur &nbsp;&nbsp; Marketeer<br />Coffee Drinker</h5>
      <p className="mt-[10vw] mb-0 text-[4.5vw] leading-[1.55] font-medium tracking-[-0.055em] text-[#526e87]">Lorem ipsum dolor sit amet consectetur. Placerat quisque feugiat porta quam ornare. In nec lacinia consectetur placerat vestibulum sem odio. In feugiat elit fames eget lobortis turpis scelerisque tincidunt. Enim.</p>
    </div>
  </section>
  );
};

const TeamSection = ({ onLetsTalk }) => (
  <>
    <DesktopTeamSection onLetsTalk={onLetsTalk} />
    <TabletTeamSection onLetsTalk={onLetsTalk} />
    <MobileTeamSection onLetsTalk={onLetsTalk} />
  </>
);

export default TeamSection;
