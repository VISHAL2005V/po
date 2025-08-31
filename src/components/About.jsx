// src/components/About.jsx
import React from "react";

function About() {
  return (
    <section id="about" className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">About Me</h2>
      <p className="text-lg text-gray-700 text-center mb-6">
        I am a passionate <strong>Full Stack Developer</strong> with expertise in 
        <strong> MERN Stack</strong> and <strong>Java Full Stack Development</strong>. 
        Skilled in React.js, Node.js, Tailwind CSS, and Java, I enjoy building scalable full-stack projects and AI-powered applications.
      </p>

      <div className="grid md:grid-cols-2 gap-8 text-center">
        {/* College */}
        <div className="p-6 shadow rounded-xl bg-white">
          <h3 className="text-xl font-semibold mb-2">🎓 College</h3>
          <p className="text-gray-700">B.Tech IT – Mahendra Engineering College</p>
        </div>

        {/* School */}
        <div className="p-6 shadow rounded-xl bg-white">
          <h3 className="text-xl font-semibold mb-2">🏫 School</h3>
          <p className="text-gray-700">12th – Sree Vidhya Vikas Matric HR. Sec School</p>
        </div>
      </div>
    </section>
  );
}

export default About;
