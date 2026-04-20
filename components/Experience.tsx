"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const perkIcons: Record<number, string> = {
  1: "🎓",
  2: "📜",
  3: "🎭",
  4: "🤝",
  5: "🎨",
  6: "🛠️",
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="py-20 w-full text-2xl md:text-6xl lg:text-6xl">
      <h1 className="heading">
        Perks of Registering<span className="text-purple"> in Hackfinity</span>
      </h1>

      <div ref={ref} className="w-full mt-12 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
        {workExperience.map((card, idx) => (
          <motion.div
            key={card.id}
            className="h-full"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <Button
              duration={Math.floor(Math.random() * 10000) + 10000}
              borderRadius="1.75rem"
              style={{
                background: "rgb(4,7,29)",
                backgroundColor:
                  "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
                borderRadius: `calc(1.75rem* 0.96)`,
                height: "100%",
              }}
              className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800 h-full"
            >
              <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
                <div className="text-4xl lg:text-5xl mb-2 lg:mb-0 lg:mr-4 flex-shrink-0">
                  {perkIcons[card.id] || "✨"}
                </div>
                <div className="lg:ms-5">
                  <h1 className="text-start text-xl md:text-2xl font-bold">
                    {card.title}
                  </h1>
                  <p className="text-start text-white-100 mt-3 font-semibold">
                    {card.desc}
                  </p>
                </div>
              </div>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
