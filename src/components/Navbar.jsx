// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = ({
  leftMenuItems = ["about", "skills", "projects"],
  rightMenuItems = ["experience", "contact"],
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const navigate = useNavigate();
  const location = useLocation();

  // Listen to window resize
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const buttonVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  };

  // Filter leftMenuItems if on Hero page
  const filteredLeftMenu = location.pathname === "/" 
    ? leftMenuItems.filter(item => item.toLowerCase() !== "about") 
    : leftMenuItems;

  return (
    <>
      {/* ===== Desktop Left Menu ===== */}
      {isDesktop && (
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-3 rounded-lg shadow-md
              bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
              text-indigo-700 dark:text-yellow-400
              hover:bg-indigo-700 hover:text-white 
              dark:hover:bg-yellow-400 dark:hover:text-gray-900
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
                {filteredLeftMenu.map((section, idx) => (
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
                      hover:bg-indigo-700 hover:text-white 
                      dark:hover:bg-yellow-400 dark:hover:text-gray-900
                      transition transform hover:scale-105 font-semibold"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ===== Desktop Right Menu ===== */}
      {isDesktop && (
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
          {rightMenuItems.map((section) => (
            <button
              key={section}
              onClick={() => navigate(`/${section}`)}
              className="px-5 py-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md
                text-indigo-700 dark:text-yellow-400 
                rounded-lg shadow-md tracking-wide uppercase text-sm
                hover:bg-indigo-700 hover:text-white 
                dark:hover:bg-yellow-400 dark:hover:text-gray-900
                transition transform hover:scale-105 font-semibold"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>
      )}

      {/* ===== Mobile Hamburger Menu ===== */}
      {!isDesktop && (
        <>
          <div className="absolute top-6 right-6 z-20">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-3 bg-white/90 dark:bg-gray-800/80 rounded-lg shadow-md
                text-indigo-700 dark:text-yellow-400
                hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
                transition transform hover:scale-105 font-semibold"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ type: "spring", stiffness: 150 }}
                className="absolute top-16 left-0 w-full bg-white/90 dark:bg-gray-800/80 backdrop-blur-md flex flex-col items-center gap-4 py-6 shadow-lg z-10"
              >
                {filteredLeftMenu.concat(rightMenuItems).map((section) => (
                  <button
                    key={section}
                    onClick={() => {
                      navigate(`/${section}`);
                      setMenuOpen(false);
                    }}
                    className="px-6 py-3 bg-indigo-100 dark:bg-gray-700 rounded-lg text-indigo-700 dark:text-yellow-400 font-semibold
                      hover:bg-indigo-700 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-gray-900
                      transition transform hover:scale-105 w-3/4 text-center"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
};

export default Navbar;
