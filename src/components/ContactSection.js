import React from "react";
import Footer from "./Footer";

const mapsUrl = "https://www.google.com/maps/place/Wow+Workspaces+Battersea/@51.4747323,-0.1483113,17z/data=!4m10!1m2!2m1!1zd293K3dvcmtzcGFjZXMrYmF0dGVyc2VhK3VuaXQrMywrNy05K2luZ2F0ZStwbGFjZStiYXR0ZXJzZWEsK2xvbmRvbitzdzgrM25z!3m6!1s0x487605d159bea539:0x11717a6079c03b81!8m2!3d51.4747303!4d-0.1457391!15sCkt3b3crd29ya3NwYWNlcytiYXR0ZXJzZWErdW5pdCszLCs3LTkraW5nYXRlK3BsYWNlK2JhdHRlcnNlYSwrbG9uZG9uK3N3OCszbnNaSyJJd293IHdvcmtzcGFjZXMgYmF0dGVyc2VhIHVuaXQgMyA3IDkgaW5nYXRlIHBsYWNlIGJhdHRlcnNlYSBsb25kb24gc3c4IDNuc5IBD2J1c2luZXNzX2NlbnRlcpoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQyc3hTVlJWY0ZwWk1tUkdXRE5CZDFWSGJFaGlTRnBWV1RCU1dFNVZSUkFC4AEA-gEECE8QRg!16s%2Fg%2F11sq5dgb08?entry=ttu&g_ep=EgoyMDI2MDcyMC4wIKXMDSoASAFQAw%3D%3D";

const DesktopContactSection = () => (
  <section className="screen-desktop bg-[#179cbd] text-white max-[1024px]:hidden pointer-coarse:hidden" id="contact">
    <div className="relative mx-auto h-[496px] w-[990px] pt-[68px] min-[1601px]:mx-[42px] min-[1601px]:w-[calc(100%_-_84px)]">
      <h2 className="m-0 text-[52px] leading-[1.02] font-medium tracking-[-0.055em]">
        We love talking about what we<br />
        do, so if you have a project,<br />
        get in touch.
      </h2>
      <div className="mt-[48px] flex gap-[48px] text-[24px] leading-[1.45] font-extrabold tracking-[-0.045em] text-black">
        <div className="flex w-[334px] flex-col gap-[30px]">
          <a className="underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17]" href="mailto:team@pocketcreatives.co.uk">team@pocketcreatives.co.uk</a>
          <strong>020 3633 8494</strong>
        </div>
        <div>
          <a className="block cursor-pointer font-extrabold underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none" href={mapsUrl} target="_blank" rel="noopener noreferrer">Wow Workspaces Battersea<br />Unit 3, 7-9 Ingate Place<br />Battersea, London SW8 3NS</a>
        </div>
      </div>
      <form className="absolute bottom-[29px] left-0 text-[16px]">
        <label className="mb-[6px] block" htmlFor="email">Sign up to our Newsletter</label>
        <div className="flex items-center gap-[47px]">
          <input className="h-[38px] w-[334px] border border-black bg-[#f4f4f3] px-2 text-[13px] text-[#526e87]" id="email" type="email" placeholder="Your Email Address" />
          <button className="cursor-pointer border-0 bg-transparent text-[16px] text-white underline underline-offset-2 transition-colors duration-150 hover:text-[#fcbe17]" type="submit">Subscribe</button>
        </div>
      </form>
    </div>
    <Footer />
  </section>
);

const TabletContactSection = () => (
  <section className="screen-tablet hidden bg-[#179cbd] text-white min-[768px]:block min-[1025px]:hidden min-[768px]:pointer-coarse:block" id="tablet-contact">
    <div className="relative ml-[8.5%] h-[608px] w-[83%] pt-[80px] max-[1100px]:ml-[8%] max-[1100px]:h-[405px] max-[1100px]:pt-[59px]">
      <h2 className="m-0 text-[64px] leading-[1.01] font-medium tracking-[-0.055em] max-[1100px]:text-[43px]">We love talking about what we<br />do, so if you have a project,<br />get in touch.</h2>
      <div className="mt-[65px] grid grid-cols-[380px_1fr] gap-[84px] text-[24px] leading-[1.45] font-extrabold tracking-[-0.045em] text-black max-[1100px]:mt-[43px] max-[1100px]:grid-cols-[253px_1fr] max-[1100px]:gap-[56px] max-[1100px]:text-[16px]">
        <div className="flex flex-col gap-[30px]">
          <a className="underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none" href="mailto:team@pocketcreatives.co.uk">team@pocketcreatives.co.uk</a>
          <strong>020 3633 8494</strong>
        </div>
        <a className="w-max cursor-pointer text-left text-[inherit] leading-[inherit] font-extrabold tracking-[inherit] underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none" href={mapsUrl} target="_blank" rel="noopener noreferrer">Wow Workspaces Battersea<br />Unit 3, 7-9 Ingate Place<br />Battersea, London SW8 3NS</a>
      </div>
      <form className="absolute top-[493px] left-0 text-[16px] max-[1100px]:top-[328px] max-[1100px]:text-[11px]" onSubmit={(event) => event.preventDefault()}>
        <label className="mb-[9px] block max-[1100px]:mb-[6px]" htmlFor="tablet-email">Sign up to our Newsletter</label>
        <div className="flex items-center gap-[57px] max-[1100px]:gap-[38px]">
          <input className="h-[45px] w-[406px] border border-black bg-[#f4f4f3] px-[10px] text-[14px] text-[#526e87] max-[1100px]:h-[30px] max-[1100px]:w-[270px] max-[1100px]:px-[7px] max-[1100px]:text-[9px]" id="tablet-email" type="email" placeholder="Your Email Address" />
          <button className="cursor-pointer border-0 bg-transparent p-0 text-[18px] text-white underline underline-offset-2 transition-colors duration-150 hover:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none max-[1100px]:text-[12px]" type="submit">Subscribe</button>
        </div>
      </form>
    </div>
    <Footer />
  </section>
);

const MobileContactSection = () => (
  <section className="screen-mobile hidden bg-[#179cbd] text-white max-[767px]:block" id="mobile-contact">
    <div className="min-h-[638px] px-[4.5%] pt-[55px]">
      <h2 className="m-0 text-[7.4vw] leading-[.98] font-medium tracking-[-0.06em]">We love talking about what<br />we do, so if you have a<br />project, get in touch.</h2>
      <a className="mt-[37px] block w-max text-[6.3vw] leading-[1.03] font-extrabold tracking-[-0.06em] text-black underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17]" href="mailto:team@pocketcreatives.co.uk">team<br />@pocketcreatives.co.uk</a>
      <a className="mt-[35px] block cursor-pointer text-[6.3vw] leading-[1.14] font-extrabold tracking-[-0.06em] text-black underline underline-offset-4 transition-colors duration-150 hover:text-[#fcbe17] active:text-[#fcbe17] focus-visible:text-[#fcbe17] focus-visible:outline-none" href={mapsUrl} target="_blank" rel="noopener noreferrer">Wow Workspaces Battersea<br />Unit 3, 7-9 Ingate Place<br />Battersea, London SW8 3NS</a>
      <strong className="mt-[36px] block text-[6.3vw] leading-none font-extrabold tracking-[-0.06em] text-black">020 3633 8494</strong>
      <form className="mt-[52px] text-[4.2vw]" onSubmit={(event) => event.preventDefault()}>
        <label className="mb-[14px] block" htmlFor="mobile-email">Sign up to our Newsletter</label>
        <input className="h-[40px] w-full border border-black bg-[#f4f4f3] px-[9px] text-[3.7vw] text-[#526e87]" id="mobile-email" type="email" placeholder="Your Email Address" />
        <button className="mt-[23px] block border-0 bg-transparent p-0 text-[4.5vw] text-white underline underline-offset-2 transition-colors duration-150 hover:text-[#fcbe17]" type="submit">Subscribe</button>
      </form>
    </div>
    <Footer />
  </section>
);

const ContactSection = () => (
  <>
    <DesktopContactSection />
    <TabletContactSection />
    <MobileContactSection />
  </>
);

export default ContactSection;
