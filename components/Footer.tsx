"use client";

import { FaLocationArrow, FaChevronUp } from "react-icons/fa6";
import { FaDiscord, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

import MagicButton from "./MagicButton";

const socialLinks = [
  {
    id: 1,
    icon: <FaDiscord />,
    href: "https://discord.gg/AbfuxXNYZ7",
    label: "Discord",
  },
  {
    id: 2,
    icon: <FaInstagram />,
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
  {
    id: 3,
    icon: <FaWhatsapp />,
    href: "https://chat.whatsapp.com/GboONBqyNvRH1xaKxzgeNi",
    label: "WhatsApp",
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full pt-20 pb-10 relative" id="contact">
      {/* Gradient divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-purple/50 to-transparent mb-16" />

      {/* Background grid */}
      <div className="z-[-1] w-full absolute left-0 -bottom-72 min-h-96">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50"
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Join Hackfinity to make{" "}
          <span className="text-purple">quality education</span> for all.
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          Stay updated by joining the conversation on Discord, WhatsApp, and
          Instagram.
        </p>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdhmV0XuK2jxgJNUtnXb7dJxz9vXU7FqwVzLlFBMuIVhGlDxw/viewform">
          <MagicButton
            title="Register Now"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>

        {/* Social Media Links */}
        <div className="flex items-center gap-4 mt-10">
          {socialLinks.map((social) => (
            <motion.a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 cursor-pointer flex justify-center items-center glass rounded-xl text-white text-lg
                border border-white/10 transition-all duration-300 hover:border-purple/50 hover:text-purple
                hover:shadow-[0_0_20px_rgba(203,172,249,0.2)]"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-[70px]">
          <h1 className="heading lg:max-w-[45vw]">Contact</h1>
          <p className="text-white-200 md:mt-10 my-2 text-center font-extrabold">
            For any queries, feel free to reach out to us.
          </p>
          <p className="text-white-200 mt-5 text-center">
            Alex Job - 7448573606
          </p>
          <p className="text-white-200 text-center">
            Mohammed Vaseem - 8608252352
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <div className="flex justify-center mt-12">
        <motion.button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-5 py-3 rounded-full glass border border-white/10 text-sm text-white-200
            hover:border-purple/50 hover:text-purple transition-all duration-300 cursor-pointer
            hover:shadow-[0_0_15px_rgba(203,172,249,0.15)]"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaChevronUp className="text-xs" />
          Back to Top
        </motion.button>
      </div>

      {/* Bottom bar */}
      <div className="flex mt-10 md:flex-row flex-col justify-center items-center">
        <p className="md:text-base text-sm md:font-normal font-light text-white-200/60">
          © 2024–2025 Hackfinity. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
