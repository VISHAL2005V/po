// src/components/Hero.jsx
import React, { useState, useEffect } from "react";
import { Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import RoleAnimation from "./RoleAnimation";
import desktopBg from "./cc.jpg";
import mobileBg from "./p.jpg"; // mobile-specific background

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const navigate = useNavigate();

  const buttonVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  };

  const leftMenuItems = ["about", "skills", "projects"];
  const rightMenuItems = ["experience", "contact"];

  // Listen to window resize for responsive background
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      className="relative h-screen flex flex-col justify-center items-center text-center p-6 overflow-hidden
        bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500
        dark:from-gray-900 dark:via-gray-800 dark:to-gray-700
        transition-colors duration-700
        bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${isDesktop ? desktopBg : mobileBg})` }}
    >
      {/* ===== Hero Content ===== */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 drop-shadow-lg animate-text-gradient">
          Vishal R S
        </h1>

        <div className="text-2xl md:text-3xl mb-12 drop-shadow-md">
          <RoleAnimation />
        </div>

        {/* ===== Mobile Menus Below Content ===== */}
        <div className="flex flex-col md:hidden gap-3 mb-6">
          {leftMenuItems.concat(rightMenuItems).map((section) => (
            <button
              key={section}
              onClick={() => navigate(`/${section}`)}
              className="px-6 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
                text-indigo-700 dark:text-yellow-400 
                rounded-lg font-semibold shadow-md 
                hover:scale-105 transition transform uppercase text-sm"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>

        {/* Call-to-Action Buttons */}
        <div className="flex gap-6 justify-center">
          <button
            onClick={() => navigate("/contact")}
            className="px-5 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
              text-indigo-700 dark:text-yellow-400 
              rounded-lg font-semibold shadow-md 
              hover:scale-105 transition transform"
          >
            Hire Me
          </button>
          <a
            href="/vishal.pdf"
            download="Vishal_Resume.pdf"
            className="px-5 py-3 bg-transparent border border-white dark:border-yellow-400 rounded-lg font-semibold
              text-white dark:text-yellow-400
              hover:bg-white hover:text-indigo-700 
              dark:hover:bg-yellow-400 dark:hover:text-gray-900 
              transition flex items-center gap-2 transform hover:scale-105 shadow-md"
          >
            <Download size={18} /> Resume
          </a>
        </div>
      </motion.div>

      {/* Floating Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-80 h-80 rounded-full opacity-30 blur-3xl bg-pink-400 dark:bg-yellow-400"
        animate={{ x: [0, 250, 0], y: [0, 150, 0] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-25 blur-3xl bg-blue-400 dark:bg-purple-700"
        animate={{ x: [-250, 0, -250], y: [0, -150, 0] }}
        transition={{ duration: 22, repeat: Infinity, repeatType: "mirror" }}
      />
    </section>
  );
}

export default Hero;
