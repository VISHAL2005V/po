// src/components/Hero.jsx
import React, { useState } from "react";
import { Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import RoleAnimation from "./RoleAnimation";
import bgImage from "./cc.jpg";
function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const buttonVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
    
     <section
     
  className="relative h-screen flex flex-col justify-center items-center text-center p-6 overflow-hidden
    bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500
    dark:from-gray-900 dark:via-gray-800 dark:to-gray-700
    transition-colors duration-700
    bg-cover bg-center bg-no-repeat
    sm:bg-cover sm:bg-center sm:bg-no-repeat"
  style={{ backgroundImage: `url(${bgImage})` }}
>

      {/* Left Side Menu */}
      <div className=" mt-10 absolute left-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 p-3 rounded-lg shadow-md
            bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
            text-indigo-700 dark:text-yellow-400
            hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
            transition transform hover:scale-105 font-semibold"
        >
          {menuOpen ? "Close" : "Menu"} <span>{menuOpen ? "✕" : "☰"}</span>
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -70 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="flex flex-col gap-3 mt-3"
            >
              {["about", "skills", "projects"].map((section, idx) => (
                <motion.button
                  key={section}
                  variants={buttonVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => {
                    navigate(`/${section}`);
                    setMenuOpen(false);
                  }}
                  className="px-5 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md 
                    text-indigo-700 dark:text-yellow-400 
                    rounded-lg shadow-md tracking-wide uppercase text-sm
                    hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
                    transition transform hover:scale-105 font-semibold"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Side Buttons */}
      <div className="mt-10 absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
        {["experience", "contact"].map((section) => (
          <button
            key={section}
            onClick={() => navigate(`/${section}`)}
            className="px-5 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
              text-indigo-700 dark:text-yellow-400 
              rounded-lg shadow-md tracking-wide uppercase text-sm
              hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
              transition transform hover:scale-105 font-semibold"
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </button>
        ))}
      </div>

      {/* Background Floating Shapes */}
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

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <h1 className="mb-20 text-4xl md:text-7xl font-extrabold mb-4 drop-shadow-lg animate-text-gradient">
          Vishal R S
        </h1>
        <p className="mb-20  text-2xl md:text-3xl mb-8 drop-shadow-md">
          <RoleAnimation />
        </p>
        <div className=" flex gap-6 justify-center">
          <button 
            onClick={() => navigate("/contact")}
            className="mt-20 px-8 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
              text-indigo-700 dark:text-yellow-400 
              rounded-lg font-semibold shadow-md hover:scale-105 transition transform "
          >
            Hire Me
          </button>
          <a 
            href="/vishal.pdf"
            download="Vishal_Resume.pdf"
            className="mt-20 px-8 py-3 bg-transparent border border-white dark:border-yellow-400 rounded-lg font-semibold
              hover:bg-white hover:text-indigo-700 dark:hover:bg-yellow-400 dark:hover:text-gray-900 
              transition flex items-center gap-2 transform hover:scale-105 shadow-md"
          >
            <Download size={18} /> Resume
          </a>
        </div>
      </motion.div>
    </section>
    </>
  );
}

export default Hero;
