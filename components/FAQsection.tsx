"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const faqData: FAQItem[] = [
    {
      question: "When is Hackfinity being held?",
      answer:
        "Hackfinity 2024 will be held on December 3-4, 2024, at SRM Institute of Science and Technology, Chennai.",
    },
    {
      question: "Who can participate in Hackfinity?",
      answer:
        "Hackfinity is open to students from all academic backgrounds. Participants can join individually or in teams of 1 to 4 members.",
    },
    {
      question: "When does the hackathon registration close?",
      answer:
        "Registration for Hackfinity opens on November 10, 2024, and closes on December 2, 2024, at 11:59 PM (GMT+5:30).",
    },
    {
      question: "Will I need a team to participate?",
      answer:
        "You're absolutely welcome to participate solo! However, it's important to note that only teams can submit hackathon projects. A team can consist of 1 to 4 members. If you're looking for a team or additional team members, we've allocated time on Day 1 of the hackathon specifically for team formation. We strongly encourage participants to collaborate with others and form teams during this period. Teaming up allows you to incorporate diverse skillsets and perspectives into your project, enhancing your overall experience!",
    },
    {
      question: "Do all of my team members have to register for hackfinity?",
      answer:
        "Yes! Anyone who wish to participate in hackfinity must register individually.",
    },
    {
      question:
        "How many challenge statements can a team submit their project under?",
      answer:
        "A team can submit their project under 1 challenge statement only during each hackathon.",
    },
    {
      question:
        "What happens to the projects developed during the hackathon after the event?",
      answer:
        "Participants will wholly own the intellectual property rights to the projects they develop during the hackathon. There are no obligations for participants to share, license, or commercialize their projects. Your creations are yours to explore and develop as you see fit.",
    },
    {
      question: "What are the judging criteria for the hackathon?",
      answer:
        "Projects will be judged based on the following criteria: creativity, technical complexity, design, and impact. We encourage participants to think creatively and develop projects that are innovative, technically sound, and have a positive impact on society.",
    },
    {
      question: "Who can I contact if I have any questions?",
      answer:
        "Contact the Hackfinty team on the official Event Discord or at livewires@srmist.edu.in for further clarifications!",
    },
  ];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const toggleFAQ = (index: number): void => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div
      ref={ref}
      className="text-white p-8 rounded-2xl w-full max-w-3xl mx-auto glass glow-border"
      id="faq"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-semibold text-center mb-8"
      >
        Frequently Asked Questions
      </motion.h2>

      {faqData.map((item, index) => (
        <motion.div
          key={index}
          onClick={() => toggleFAQ(index)}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          whileHover={{ scale: 1.02 }}
          className="cursor-pointer border border-white/[0.1] rounded-xl p-5 mb-3 transition-all duration-300 hover:border-purple/40 hover:shadow-[0_0_15px_rgba(203,172,249,0.08)]"
          style={{
            background:
              expandedIndex === index
                ? "rgba(203, 172, 249, 0.05)"
                : "transparent",
          }}
        >
          <div className="flex items-center justify-between">
            <motion.h3 layout className="text-lg font-medium pr-4">
              {item.question}
            </motion.h3>
            {/* Toggle icon */}
            <motion.div
              animate={{ rotate: expandedIndex === index ? 45 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-purple text-xl font-light flex-shrink-0 w-6 h-6 flex items-center justify-center"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 1V15M1 8H15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </div>

          <AnimatePresence initial={false}>
            {expandedIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="text-gray-400 mt-3 leading-relaxed text-sm">
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default FAQSection;
