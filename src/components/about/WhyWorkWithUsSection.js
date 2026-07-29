import React from "react";

const values = [
  {
    title: "We care about how it feels",
    copy: "Good content matters—but so does the experience. From first chat to final edit, we keep things easy, honest, and collaborative. We listen, we guide, and we make sure the process feels smooth from start to finish.",
  },
  {
    title: "We work around you",
    copy: "Every client’s different, so we don’t approach projects the same way. We’re flexible with pricing, clear about costs, and always happy to find smart ways to make your budget go further.",
  },
  {
    title: "We make visuals that speak",
    copy: "We don’t just shoot pretty pictures. We tell stories. We use styling, locations, and talent to help your brand stand out and feel real. We want to help you surpass expectations and achieve more than simply keeping up with your competition.",
  },
  {
    title: "Values You Can Feel",
    copy: "We treat every client like a partner and stay flexible across industries. We work fast when needed, stay kind always, are helpful, working transparently. We believe in being kind, honest, and easy to work with because that’s how great work gets made.",
  },
];

const WhyWorkWithUsSection = () => (
  <section className="bg-[#fcbe17] pt-[69px] pb-[135px] text-black max-[1600px]:pt-[3.4vw] max-[1600px]:pb-[6.6vw]" aria-labelledby="why-work-heading">
    <div className="mx-auto w-[77.5%] max-w-[1588px]">
      <h2 id="why-work-heading" className="m-0 text-[128px] leading-[.9] font-extrabold tracking-[-0.075em] text-white max-[1600px]:text-[6.25vw]">
        Why work with us?
      </h2>
      <p className="mt-[50px] max-w-[1570px] text-[33px] leading-[1.35] font-medium tracking-[-0.05em] max-[1600px]:mt-[2.45vw] max-[1600px]:text-[1.6vw]">
        We make content that feels real and works hard. You get a team that listens, adapts, and delivers with care, creativity, and no fuss. We’re here to help you stand out without making things complicated.
      </p>

      <div className="mt-[63px] grid min-h-[483px] w-[88.75vw] grid-cols-[340px_340px_340px_408px] gap-[80px] bg-[#1d9dbc] py-[53px] pl-[70px] text-white max-[1600px]:mt-[3.1vw] max-[1600px]:min-h-[23.6vw] max-[1600px]:w-[88.75vw] max-[1600px]:grid-cols-[16.6vw_16.6vw_16.6vw_19.9vw] max-[1600px]:gap-[3.9vw] max-[1600px]:py-[2.6vw] max-[1600px]:pl-[3.4vw]">
        {values.map(({ title, copy }) => (
          <article key={title}>
            <h3 className="m-0 text-[35px] leading-[.94] font-extrabold tracking-[-0.06em] max-[1600px]:text-[1.72vw]">{title}</h3>
            <p className="mt-[43px] text-[21px] leading-[1.08] font-medium tracking-[-0.04em] max-[1600px]:mt-[2.1vw] max-[1600px]:text-[1.03vw]">{copy}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WhyWorkWithUsSection;
