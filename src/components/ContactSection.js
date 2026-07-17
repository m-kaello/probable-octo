import React from "react";
import Footer from "./Footer";

const ContactSection = () => (
  <section className="bg-[#179cbd] text-white" id="contact">
    <div className="relative mx-auto h-[496px] w-[990px] pt-[68px] min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
      <h2 className="m-0 text-[52px] leading-[1.02] font-medium tracking-[-0.055em]">
        We love talking about what we<br />
        do, so if you have a project,<br />
        get in touch.
      </h2>
      <div className="mt-[48px] flex gap-[48px] text-[24px] leading-[1.45] font-extrabold tracking-[-0.045em] text-black">
        <div className="flex w-[334px] flex-col gap-[30px]">
          <a className="underline underline-offset-4" href="mailto:team@pocketcreatives.co.uk">team@pocketcreatives.co.uk</a>
          <strong>020 3633 8494</strong>
        </div>
        <div>
          <strong className="underline underline-offset-4">Wow Workspaces Battersea<br />Unit 3, 7-9 Ingate Place<br />Battersea, London SW8 3NS</strong>
        </div>
      </div>
      <form className="absolute bottom-[29px] left-0 text-[16px]">
        <label className="mb-[6px] block" htmlFor="email">Sign up to our Newsletter</label>
        <div className="flex items-center gap-[47px]">
          <input className="h-[38px] w-[334px] border border-black bg-[#f4f4f3] px-2 text-[13px] text-[#526e87]" id="email" type="email" placeholder="Your Email Address" />
          <button className="cursor-pointer border-0 bg-transparent text-[16px] text-white underline underline-offset-2" type="submit">Subscribe</button>
        </div>
      </form>
    </div>
    <Footer />
  </section>
);

export default ContactSection;
