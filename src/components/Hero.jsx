// src/components/Hero.jsx
import React, { useState, useEffect } from "react";
import { Download, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate();

  // Persist dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const buttonVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center p-6 overflow-hidden
      bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-700
      transition-colors duration-700"
    >
      {/* Dark/Light Mode Toggle */}
      <div className="absolute top-6 right-6 z-30">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center gap-2 px-4 py-2 rounded-full shadow-lg 
            bg-white text-indigo-700 dark:bg-gray-800 dark:text-yellow-400
            hover:scale-105 transition transform font-medium"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Left Side Menu */}
      <div className="absolute left-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg
            bg-white text-indigo-700 dark:bg-gray-800 dark:text-yellow-400
            hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
            transition font-semibold"
        >
          {menuOpen ? "Close" : "Menu"} <span>{menuOpen ? "✕" : "☰"}</span>
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ staggerChildren: 0.1 }}
              className="flex flex-col gap-3 mt-2"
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
                  className="px-4 py-2 bg-white dark:bg-gray-800 text-indigo-700 dark:text-yellow-400 rounded-xl shadow-md
                    hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900 transition text-left font-medium"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Side Buttons */}
      <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
        {["experience", "contact"].map((section) => (
          <button
            key={section}
            onClick={() => navigate(`/${section}`)}
            className="px-4 py-2 bg-white dark:bg-gray-800 text-indigo-700 dark:text-yellow-400 rounded-xl shadow-md
              hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900 transition font-medium"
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
        <h1 className="text-6xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">
          Vishal R S
        </h1>
        <p className="text-2xl md:text-3xl mb-8 drop-shadow-md">
          🚀 MERN + Java Full Stack Developer | AI Enthusiast
        </p>
        <div className="flex gap-6 justify-center">
          <button
            onClick={() => navigate("/contact")}
            className="px-8 py-3 bg-white dark:bg-gray-800 text-indigo-700 dark:text-yellow-400 rounded-3xl font-semibold shadow-lg hover:scale-105 transition transform"
          >
            Hire Me
          </button>
          <a
            href="/resume.pdf"
            download
            className="px-8 py-3 bg-transparent border border-white dark:border-yellow-400 rounded-3xl font-semibold
              hover:bg-white hover:text-indigo-700 dark:hover:bg-yellow-400 dark:hover:text-gray-900 transition flex items-center gap-2 transform hover:scale-105"
          >
            <Download size={18} /> Resume
          </a>
        </div>
      </motion.div>

     
    </section>
  );
}

export default Hero;
