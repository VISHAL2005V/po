// src/components/Experience.jsx
import React from "react";

function Experience() {
  const experiences = [
    {
      role: "Java Full Stack Intern",
      company: "Revamp Academy",
      details: [
        "Built and deployed 3+ full stack apps using Java, Spring Boot, and MySQL.",
        "Improved API response time by 30% using REST and optimized queries.",
        "Participated in agile sprints, reducing bugs by 20% via peer reviews.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "TECH VOLT",
      details: [
        "Developed responsive e-commerce site using React + Tailwind CSS.",
        "Integrated 5+ APIs for product listing and category filtering.",
        "Improved UX and reduced load time by 40%.",
      ],
    },
    {
      role: "Web Developer",
      company: "NITHRA Apps",
      details: [
        "Created 'Nutrition Meter' app used by 300+ users for health tracking.",
        "Built AI Health Assistant backend with 1000+ smart suggestions.",
        "Developed Face Recognition Attendance System with >95% accuracy.",
        "Led React frontend for a Sentiment Analyzer (500+ inputs/min).",
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
      <div className="max-w-5xl mx-auto space-y-6">
        {experiences.map((exp) => (
          <div key={exp.role} className="p-6 bg-white rounded-xl shadow">
            <h3 className="text-xl font-semibold">{exp.role} – {exp.company}</h3>
            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
              {exp.details.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
