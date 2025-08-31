// src/components/Skills.jsx
import React from "react";
import { motion } from "framer-motion";

function Skills() {
  return (
    <section id="skills" className="py-16 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

        {/* Frontend */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4 text-center">🎨 Frontend</h3>
          <ul className="space-y-2 text-gray-700 font-medium text-center">
            {["HTML", "CSS", "Tailwind CSS", "Bootstrap", "JavaScript", "TypeScript", "ReactJS"].map((skill) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                key={skill}
                className="p-2 bg-gray-50 rounded-lg shadow-sm"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Backend */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4 text-center">⚙️ Backend</h3>
          <ul className="space-y-2 text-gray-700 font-medium text-center">
            {["Java", "Spring Boot", "Node.js", "Express.js", "SQL", "MongoDB"].map((skill) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                key={skill}
                className="p-2 bg-gray-50 rounded-lg shadow-sm"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4 text-center">🛠 Tools & Utilities</h3>
          <ul className="space-y-2 text-gray-700 font-medium text-center">
            {[
              "Git / GitHub",
              "Postman / Insomnia",
              "NPM / Yarn",
              "Docker (basic)",
              "VS Code / IntelliJ IDEA",
              "Figma / Adobe XD",
              "API Integration",
              "Python (basic)",
              "Chrome DevTools",
              "Firebase / MongoDB Atlas / MySQL"
            ].map((tool) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                key={tool}
                className="p-2 bg-gray-50 rounded-lg shadow-sm"
              >
                {tool}
              </motion.li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Skills;
