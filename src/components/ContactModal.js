import React, { useEffect } from "react";

const ContactModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    if (isOpen) window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, onClose]);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-[7px] max-[767px]:p-[9px] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <button className="absolute inset-0 cursor-default border-0 bg-transparent p-0" type="button" aria-label="Close contact form" onClick={onClose} disabled={!isOpen} />
      <section className={`relative z-[1] h-[61vh] w-[62.5vw] min-w-[900px] max-w-[1280px] overflow-y-auto rounded-[16px] bg-[#1d9cc0] px-[6.3%] py-[7.5vh] shadow-[0_5px_8px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out min-[768px]:-translate-y-[26px] max-[767px]:h-[calc(100vh-28px)] max-[767px]:min-h-0 max-[767px]:w-[calc(100vw-18px)] max-[767px]:shrink-0 max-[767px]:min-w-0 max-[767px]:px-[5%] max-[767px]:pt-[9.3vh] max-[767px]:pb-[3.7vh] ${isOpen ? "translate-x-0" : "translate-x-[140%]"}`} role="dialog" aria-modal="true" aria-label="Contact us">
        <button type="button" className="absolute right-[12px] top-[9px] text-[24px] leading-none font-light text-black transition-colors duration-150 hover:text-[#fcbe17] max-[767px]:top-[3.1vh] max-[767px]:right-[5.7%] max-[767px]:text-[9vw]" aria-label="Close contact form" onClick={onClose}>×</button>
        <div className="grid min-h-full grid-cols-2 gap-[19%] max-[767px]:grid-cols-1 max-[767px]:content-start max-[767px]:gap-[4.2vh]">
          <div>
            <h2 className="m-0 max-w-[520px] text-[4.25vw] leading-[.93] font-black tracking-[-0.06em] text-white max-[767px]:hidden">Have a<br /><span className="whitespace-nowrap">project you</span><br />want to<br />discuss?</h2>
            <h2 className="m-0 hidden text-[9.8vw] leading-[.98] font-black tracking-[-0.06em] text-white max-[767px]:block">Have a project you<br />want to discuss?</h2>
            <div className="mt-[5vh] flex max-w-[520px] items-start gap-4 text-[15px] leading-[1.6] font-medium tracking-[-0.04em] text-black max-[767px]:mt-[4.4vh] max-[767px]:max-w-none max-[767px]:gap-[5.5vw] max-[767px]:text-[5vw] max-[767px]:leading-[1.18]">
              <span className="mt-[0.55em] block size-[15px] shrink-0 bg-white max-[767px]:mt-[0.2em] max-[767px]:size-[3.7vw] max-[767px]:border max-[767px]:border-black" aria-hidden="true" />
              <p className="m-0 max-[767px]:hidden"><span className="whitespace-nowrap">Lorem ipsum dolor sit amet consectetur.</span><br /><span className="whitespace-nowrap">Nulla purus rhoncus at mattis. Et ac vitae</span><br /><span className="whitespace-nowrap">ornare volutpat.</span></p>
              <p className="m-0 hidden max-[767px]:block">Lorem ipsum dolor sit amet consectetur. Nulla purus rhoncus at mattis. Et ac vitae ornare volutpat.</p>
            </div>
          </div>
          <form className="max-[767px]:flex max-[767px]:min-h-[58vh] max-[767px]:flex-col" onSubmit={(event) => event.preventDefault()}>
            <label className="mb-[13px] block text-[15px] leading-none font-medium tracking-[-0.04em] text-black max-[767px]:mb-[2.5vh] max-[767px]:text-[5vw]">Full Name*
              <input className="mt-[7px] block h-[34px] w-full border border-black bg-white px-3 text-[12px] text-[#526e87] outline-none max-[767px]:mt-[1.25vh] max-[767px]:h-[5.6vh] max-[767px]:px-[2.2vw] max-[767px]:text-[4vw]" placeholder="Full Name" />
            </label>
            <label className="mb-[13px] block text-[15px] leading-none font-medium tracking-[-0.04em] text-black max-[767px]:mb-[2.5vh] max-[767px]:text-[5vw]">Contact Number*
              <input className="mt-[7px] block h-[34px] w-full border border-black bg-white px-3 text-[12px] text-[#526e87] outline-none max-[767px]:mt-[1.25vh] max-[767px]:h-[5.6vh] max-[767px]:px-[2.2vw] max-[767px]:text-[4vw]" placeholder="Contact Number" />
            </label>
            <label className="mb-[13px] block text-[15px] leading-none font-medium tracking-[-0.04em] text-black max-[767px]:mb-[2.5vh] max-[767px]:text-[5vw]">Email Address*
              <input type="email" className="mt-[7px] block h-[34px] w-full border border-black bg-white px-3 text-[12px] text-[#526e87] outline-none max-[767px]:mt-[1.25vh] max-[767px]:h-[5.6vh] max-[767px]:px-[2.2vw] max-[767px]:text-[4vw]" placeholder="Email Address" />
            </label>
            <label className="block text-[15px] leading-none font-medium tracking-[-0.04em] text-black max-[767px]:text-[5vw]">Message
              <textarea className="mt-[7px] block h-[68px] w-full resize-none border border-black bg-white p-3 text-[12px] text-[#526e87] outline-none max-[767px]:mt-[1.25vh] max-[767px]:h-[11.2vh] max-[767px]:p-[1.2vw] max-[767px]:text-[4vw]" placeholder="Message" />
            </label>
            <div className="mt-[31px] flex justify-end max-[767px]:mt-auto max-[767px]:pt-[3.7vh]"><button type="submit" className="rounded-[10px] bg-[#fcbe17] px-[22px] py-[7px] text-[15px] leading-none font-medium text-white max-[767px]:h-[5vh] max-[767px]:min-w-[26.5vw] max-[767px]:rounded-[15px] max-[767px]:px-[5vw] max-[767px]:py-0 max-[767px]:text-[5vw] max-[767px]:text-black">Send</button></div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactModal;
