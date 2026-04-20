"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";

const Approach = () => {
  return (
    <section id="tracks" className="w-full pt-20">
      <h1 className="heading">
        Themes <br />
        <br />{" "}
        <span className="text-purple mt-8 text-4xl font-regular animate-pulse">
          Tech Driven Solutions for Quality Education
        </span>
        <br />
        <br />
        <span className="text-white mt-18 text-xl font-regular">
          <span className="hidden md:inline">( Hover to Discover the Tracks )</span>
          <span className="inline md:hidden">( Tap to Discover the Tracks )</span>
        </span>
      </h1>
      <div className="my-10 flex flex-col lg:flex-row items-center justify-center w-full gap-4">
        <Card
          title={[
            "Inclusive &",
            <br key="line-break" />,
            "Accessible Education",
          ]}
          icon={<AceternityIcon order="Track 1" />}
          des="Design tools or platforms that ensure equitable learning opportunities for all, including differently-abled students and those in underserved communities. These solutions should break down educational barriers, fostering inclusivity and accessibility."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900 rounded-3xl overflow-hidden"
          />
        </Card>
        <Card
          title="Gamified Learning Experiences"
          icon={<AceternityIcon order="Track 2" />}
          des="Design solutions that make education engaging through games and interactive platforms, transforming learning into a fun experience."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-pink-900 rounded-3xl overflow-hidden"
            colors={[
              [255, 166, 158],
              [221, 255, 247],
            ]}
            dotSize={2}
          />
        </Card>
        <Card
          title="AI-Enhanced Learning Tools"
          icon={<AceternityIcon order="Track 3" />}
          des="Create AI-powered assistants and personalized tools that support tailored learning journeys for students."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600 rounded-3xl overflow-hidden"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  icon,
  children,
  des,
}: {
  title: React.ReactNode;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) => {
  const [active, setActive] = React.useState(false);

  const handleInteraction = () => {
    setActive((prev) => !prev);
  };

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={handleInteraction}
      className="border border-black/[0.2] group/canvas-card flex items-center justify-center
        dark:border-white/[0.2] max-w-sm w-full mx-auto p-4 relative lg:h-[35rem] rounded-3xl cursor-pointer
        transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(203,172,249,0.15)]"
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 px-10">
        <div
          className={`text-center absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] 
            transition duration-200 min-w-40 mx-auto flex items-center justify-center ${
              active ? "-translate-y-4 opacity-0" : ""
            }`}
        >
          {icon}
        </div>
        <h2
          className={`dark:text-white text-center text-2xl max-w-120 mx-auto
            relative z-10 text-black mt-4 font-bold transition duration-200 ${
              active
                ? "opacity-100 text-white -translate-y-2"
                : "opacity-0"
            }`}
        >
          {title}
        </h2>
        <p
          className={`text-sm relative z-10 mt-4 text-center transition duration-200 ${
            active
              ? "opacity-100 text-white -translate-y-2"
              : "opacity-0"
          }`}
          style={{ color: "#E4ECFF" }}
        >
          {des}
        </p>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button className="relative inline-flex overflow-hidden rounded-full p-[1px]">
        <span
          className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
            bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
        />
        <span
          className="inline-flex h-full w-full cursor-pointer items-center 
            justify-center rounded-full bg-slate-950 px-5 py-2 text-purple backdrop-blur-3xl font-bold text-2xl"
        >
          {order}
        </span>
      </button>
    </div>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
