"use client";

import { FaChevronDown } from "react-icons/fa6";
import { motion } from "framer-motion";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <div className="pb-20 pt-36 relative">
      {/* Floating particles */}
      <div className="particles-container">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[30vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-40 top-28 h-[40vh] w-[20vw]" fill="blue" />
      </div>

      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative my-15 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[100vw] mt-[60px] lg:mt-[2px] lg:mb-[2px] flex flex-col items-center justify-center">
          {/* Floating SDG Logo */}
          <motion.div
            className="flex gap-40 mb-10"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src="/SDG.png" alt="SDG Logo" className="w-auto h-24 mx-2 drop-shadow-[0_0_15px_rgba(203,172,249,0.3)]" />
          </motion.div>

          <motion.p
            className="uppercase font-semibold tracking-widest text-xs lg:text-xl text-center text-blue-100 max-w-120"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Powered by SRMIST & Team LiveWires
          </motion.p>

          <TextGenerateEffect
            words="Hackfinity - Innovate for Quality Education"
            className="text-center text-4xl md:text-6xl lg:text-6xl"
          />

          <motion.p
            className="text-center md:tracking-wider mb-[40px] lg:mb-[10px] text-sm md:text-lg lg:text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            December 3-4, 2024 | FSH, SRMIST
          </motion.p>

          {/* Event Concluded Badge */}
          <motion.div
            className="flex mt-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <div className="relative inline-flex overflow-hidden rounded-full p-[1px]" style={{ animation: "pulse-glow 2s ease-in-out infinite" }}>
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full cursor-default items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white backdrop-blur-3xl gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Event Successfully Concluded
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 cursor-pointer"
        style={{ animation: "bounce-down 2s infinite" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white-200 text-xs tracking-widest uppercase">Scroll</span>
          <FaChevronDown className="text-purple text-sm" />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
