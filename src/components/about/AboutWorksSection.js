import React, { useCallback, useEffect, useRef, useState } from "react";

import soapAndGlory from "../../images/Soap and Glory.png";
import smilesAlliance from "../../images/Smiles Alliance.png";
import beautyVideo from "../../images/Ayumi.mp4";
import foodVideo from "../../images/Little Cooks.mp4";

const projects = {
  soap: {
    mediaType: "image",
    media: soapAndGlory,
    label: "Soap And Glory",
    title: "People & Portrait Photography",
    description:
      "Expertly delivered product photography and product videos. From simple pack shots to creative product photography and engaging product video, high quality imagery is designed to entice the viewer and convert to a customer.",
  },

  smiles: {
    mediaType: "image",
    media: smilesAlliance,
    label: "Smiles Alliance",
    title: "People & Portrait Photography",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras gravida metus eget orci iaculis, eu ornare augue auctor. Donec at sagittis magna.",
  },

  hair: {
    mediaType: "video",
    media: beautyVideo,
    label: "HairO Brand Advert",
    title: "Beauty Video Production",
    description:
      "Expertly crafted cosmetics, personal care and beauty video and beauty photography. Creating both usage and creative product content, high quality photography shows your beauty brand in its best light.",
  },

  box: {
    mediaType: "video",
    media: foodVideo,
    label: "The Box Bakery",
    title: "Food Video Production",
    description:
      "Expertly delivered food photography and drinks photography. Focusing on product, packshot, recipe or usage, high quality photography treats your viewer to the optimal view of your brand.",
  },

  product: {
    mediaType: "image",
    media: soapAndGlory,
    label: "Product Photography",
    title: "People & Portrait Photography",
    description:
      "Expertly delivered product photography and product videos. From simple pack shots to creative product photography and engaging product video, high quality imagery is designed to entice the viewer and convert to a customer.",
  },

  hairRepeat: {
    mediaType: "video",
    media: beautyVideo,
    label: "HairO Brand Advert",
    title: "Beauty Video Production",
    description:
      "Expertly crafted cosmetics, personal care and beauty video and beauty photography. Creating both usage and creative product content, high quality photography shows your beauty brand in its best light.",
  },
};

const projectOrder = [
  "soap",
  "hair",
  "smiles",
  "box",
  "product",
  "hairRepeat",
];

const TOTAL_PROJECTS = projectOrder.length;
const ANIMATION_DURATION = 1000;
const AUTOPLAY_DELAY = 5000;

const mod = (number, total) => ((number % total) + total) % total;

/*
  Slot positions:

  -2 = hidden outside the left side
  -1 = visible left card
   0 = featured centre card
   1 = visible right card
   2 = hidden outside the right side
*/
const slotStyles = {
  "-2": {
    transform: "translate3d(calc(-50% - 54vw), -50%, 0)",
    width: "17.45vw",
    height: "35.3vw",
    opacity: 0,
    zIndex: 0,
  },

  "-1": {
    transform: "translate3d(calc(-50% - 22.1vw), -50%, 0)",
    width: "17.45vw",
    height: "35.3vw",
    opacity: 1,
    zIndex: 10,
  },

  "0": {
    transform: "translate3d(-50%, -50%, 0)",
    width: "22.95vw",
    height: "43.7vw",
    opacity: 1,
    zIndex: 30,
  },

  "1": {
    transform: "translate3d(calc(-50% + 22.1vw), -50%, 0)",
    width: "17.45vw",
    height: "35.3vw",
    opacity: 1,
    zIndex: 10,
  },

  "2": {
    transform: "translate3d(calc(-50% + 54vw), -50%, 0)",
    width: "17.45vw",
    height: "35.3vw",
    opacity: 0,
    zIndex: 0,
  },
};

const WorkCard = ({
  project,
  slot,
  featured,
  transitioning,
  onSelect,
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    videoRef.current.muted = true;
  }, [project.media, featured]);

  const toggleVideoSound = () => {
    if (!videoRef.current || !featured) return;

    videoRef.current.muted = !videoRef.current.muted;
  };

  return (
    <article
      className={`
        absolute left-1/2 top-1/2 overflow-hidden
        bg-[#e9e9e7]
        will-change-[transform,width,height,opacity]
        ${
          transitioning
            ? "transition-[transform,width,height,opacity] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "transition-none"
        }
      `}
      style={slotStyles[String(slot)]}
    >
      {project.mediaType === "video" ? (
        <video
          ref={videoRef}
          src={project.media}
          className={`
            absolute inset-0 h-full w-full object-cover
            ${featured ? "cursor-pointer" : "pointer-events-none"}
          `}
          autoPlay
          loop
          muted
          playsInline
          onClick={featured ? toggleVideoSound : undefined}
          aria-label={`${project.title}. Click to toggle sound.`}
        />
      ) : (
        <img
          src={project.media}
          alt={project.label}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div
        className={`
          pointer-events-none absolute inset-x-0 bottom-0
          bg-gradient-to-t
          from-[#ffbd17]
          via-[#ffcf47]/90
          to-transparent
          transition-[padding] duration-[1000ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            featured
              ? "px-[2.45vw] pb-[1.7vw] pt-[12.5vw]"
              : "px-[1.9vw] pb-[1.85vw] pt-[8.5vw]"
          }
        `}
      >
        <span
          className={`
            inline-block bg-[#55c7e4] font-extrabold
            leading-none text-white
            transition-[font-size,padding] duration-[1000ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              featured
                ? "px-[0.6vw] py-[0.2vw] text-[1vw]"
                : "px-[0.5vw] py-[0.15vw] text-[0.78vw]"
            }
          `}
        >
          {project.label}
        </span>

        <h3
          className={`
            mb-0 leading-none font-extrabold
            tracking-[-0.04em] text-black
            transition-[font-size,margin] duration-[1000ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              featured
                ? "mt-[0.7vw] text-[1.12vw]"
                : "mt-[0.6vw] text-[0.84vw]"
            }
          `}
        >
          {project.title}
        </h3>

        <p
          className={`
            mb-0 leading-[1.03] font-medium
            tracking-[-0.035em] text-black
            transition-[font-size,margin] duration-[1000ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              featured
                ? "mt-[1vw] text-[1.03vw]"
                : "mt-[0.7vw] text-[0.78vw]"
            }
          `}
        >
          {project.description}
        </p>
      </div>

      {onSelect && !transitioning && (
        <button
          type="button"
          className="absolute inset-0 z-40 cursor-pointer border-0 bg-transparent p-0"
          onClick={onSelect}
          aria-label={`Move ${project.label} to the centre`}
        />
      )}
    </article>
  );
};

const WorkCarousel = () => {
  const [offset, setOffset] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [direction, setDirection] = useState("forward");

  const isAnimatingRef = useRef(false);
  const transitionTimerRef = useRef(null);

  const getProject = (position) => {
    const projectIndex = mod(offset + position, TOTAL_PROJECTS);
    return projects[projectOrder[projectIndex]];
  };

  const moveCarousel = useCallback((nextDirection = "forward") => {
    // Prevent another movement while the current animation is running.
    if (isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    setDirection(nextDirection);
    setPhase("ready");

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setPhase("moving");
      });
    });

    transitionTimerRef.current = window.setTimeout(() => {
      setOffset((currentOffset) =>
        mod(
          currentOffset + (nextDirection === "forward" ? 1 : -1),
          TOTAL_PROJECTS
        )
      );

      setPhase("idle");
      isAnimatingRef.current = false;
      transitionTimerRef.current = null;
    }, ANIMATION_DURATION);
  }, []);

  useEffect(() => {
    const autoplayInterval = window.setInterval(() => {
      moveCarousel("forward");
    }, AUTOPLAY_DELAY);

    return () => {
      window.clearInterval(autoplayInterval);

      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }

      isAnimatingRef.current = false;
    };
  }, [moveCarousel]);

  const isMoving = phase === "moving";
  const transitioning = phase !== "idle";

  const leftProject = getProject(0);
  const centreProject = getProject(1);
  const rightProject = getProject(2);

  if (!transitioning) {
    return (
      <div className="relative mx-auto mt-[4.5vw] h-[46vw] max-h-[920px] min-h-[650px] w-full overflow-hidden">
        <WorkCard
          project={leftProject}
          slot={-1}
          featured={false}
          transitioning={false}
          onSelect={() => moveCarousel("backward")}
        />

        <WorkCard
          project={centreProject}
          slot={0}
          featured
          transitioning={false}
        />

        <WorkCard
          project={rightProject}
          slot={1}
          featured={false}
          transitioning={false}
          onSelect={() => moveCarousel("forward")}
        />
      </div>
    );
  }

  if (direction === "forward") {
    const incomingProject = getProject(3);

    return (
      <div className="relative mx-auto mt-[4.5vw] h-[46vw] max-h-[920px] min-h-[650px] w-full overflow-hidden">
        {/* Left card exits */}
        <WorkCard
          project={leftProject}
          slot={isMoving ? -2 : -1}
          featured={false}
          transitioning
        />

        {/* Centre card moves left */}
        <WorkCard
          project={centreProject}
          slot={isMoving ? -1 : 0}
          featured={!isMoving}
          transitioning
        />

        {/* Right card becomes featured */}
        <WorkCard
          project={rightProject}
          slot={isMoving ? 0 : 1}
          featured={isMoving}
          transitioning
        />

        {/* New card enters from the right */}
        <WorkCard
          project={incomingProject}
          slot={isMoving ? 1 : 2}
          featured={false}
          transitioning
        />
      </div>
    );
  }

  const incomingProject = getProject(-1);

  return (
    <div className="relative mx-auto mt-[4.5vw] h-[46vw] max-h-[920px] min-h-[650px] w-full overflow-hidden">
      {/* New card enters from the left */}
      <WorkCard
        project={incomingProject}
        slot={isMoving ? -1 : -2}
        featured={false}
        transitioning
      />

      {/* Left card becomes featured */}
      <WorkCard
        project={leftProject}
        slot={isMoving ? 0 : -1}
        featured={isMoving}
        transitioning
      />

      {/* Centre card moves right */}
      <WorkCard
        project={centreProject}
        slot={isMoving ? 1 : 0}
        featured={!isMoving}
        transitioning
      />

      {/* Right card exits */}
      <WorkCard
        project={rightProject}
        slot={isMoving ? 2 : 1}
        featured={false}
        transitioning
      />
    </div>
  );
};

const AboutWorksSection = () => {
  return (
    <section
      className="overflow-hidden bg-[#f4f4f3] py-[112px] text-[#526e87] max-[1600px]:py-[5.5vw]"
      aria-labelledby="about-works-heading"
    >
      <h2
        id="about-works-heading"
        className="m-0 text-center text-[104px] leading-none font-extrabold tracking-[-0.065em] text-[#1d9dbc] max-[1600px]:text-[4.9vw]"
      >
        Our Works
      </h2>

      <WorkCarousel />
    </section>
  );
};

export default AboutWorksSection;