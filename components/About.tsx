"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const stats = [
  { value: 200, suffix: "+", label: "Participants" },
  { value: 24, suffix: "h", label: "Non-Stop Hacking" },
  { value: 25, suffix: "K", label: "Prize Pool (₹)" },
  { value: 17, suffix: "", label: "SDGs Covered" },
];

const AnimatedCounter = ({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setCount(0);
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-3xl md:text-4xl font-bold gradient-text">
      {count}
      {suffix}
    </span>
  );
};

const Grid = () => {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <div>
      {/* About Section */}
      <section id="about">
        <BentoGrid className="w-full py-10">
          <BentoGridItem
            id={6}
            title="Overview"
            description={
              <>
                <p style={{ marginBottom: "1rem", marginTop: "1rem" }}>
                  Welcome to Hackfinity – the next big stop on our journey
                  toward quality education for all!
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  Prepare for an electrifying 24-hour hackathon experience as we
                  gather bright minds from around the world at SRMIST. Hosted by
                  SRM Institute and Team Livewires, this event is set to ignite
                  innovation, collaboration, and impact on a global scale.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  Join us for a whirlwind of activity, featuring inspiring
                  keynote speeches, hands-on mentor hours, and friendly but
                  intense competition. With tracks focused on making education
                  more accessible, engaging, and powered by AI, Hackfinity
                  promises a showcase of groundbreaking projects aimed at
                  reshaping how we learn and teach.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  Get ready to team up, think big, and tackle some of the most
                  pressing challenges in education. Whether you&apos;re here to win
                  part of the 25 thousand INR prize pool or to connect with
                  like-minded innovators, Hackfinity is the place to share ideas
                  and create something extraordinary.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  So gather your tools, bring your brightest ideas, and let&apos;s
                  build a future where education is truly for everyone!
                </p>
              </>
            }
            className="lg:col-span-6 md:col-span-3 md:row-span-1 glow-border"
            titleClassName="justify-center md:max-w-full max-w-full text-center"
          />
        </BentoGrid>

        {/* Animated Stats Row */}
        <div ref={statsRef} className="w-full py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center gap-2 p-6 rounded-2xl glass"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
              >
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  inView={isInView}
                />
                <span className="text-white-200 text-sm text-center font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Grid;
