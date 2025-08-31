import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function RoleAnimation() {
  const roles = [
    "Java Full Stack Developer",
    "Freelancer",
    "Frontend Developer",
    "Backend Developer",
    "AI Enthusiast",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500); // change role every 2.5s
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="h-10 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={roles[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl mb-8 drop-shadow-md font-semibold"
        >
          🚀 {roles[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default RoleAnimation;
