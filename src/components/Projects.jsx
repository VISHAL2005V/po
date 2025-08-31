// src/components/Projects.jsx
import React from "react";

function Projects() {
  const projects = [
    { title: "Nutrition Meter", tech: "React, Node, MySQL", link: "#", size: "large" },
    { title: "AI Health Assistant", tech: "React, Python, ML", link: "#", size: "medium" },
    { title: "Face Attendance System", tech: "React, OpenCV", link: "#", size: "small" },
    { title: "AI Smart Farm Guard", tech: "YOLOv8, IoT", link: "#", size: "large" },
    { title: "Sentiment Analyzer", tech: "React, ML, Node.js", link: "#", size: "medium" },
    { title: "College Fee Management System", tech: "React, Flask, MySQL", link: "#", size: "small" },
  ];

  return (
    <section id="projects" className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
        {projects.map((project) => {
          let cardHeight = "h-64";
          if (project.size === "medium") cardHeight = "h-52";
          if (project.size === "small") cardHeight = "h-40";

          return (
            <div
              key={project.title}
              className={`p-6 bg-white shadow rounded-xl flex flex-col justify-between ${cardHeight}`}
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.tech}</p>
              </div>
              <a
                href={project.link}
                className="text-indigo-600 font-medium hover:underline mt-auto"
              >
                View Project →
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
