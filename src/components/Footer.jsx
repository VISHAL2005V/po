// src/components/Footer.jsx
import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="py-8 bg-gray-800 text-white text-center space-y-4">
      <div className="flex justify-center gap-6">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          <Github size={24} />
        </a>
        <a href="https://www.linkedin.com/in/vishal-r-s-b8075a258/" target="_blank" rel="noreferrer">
          <Linkedin size={24} />
        </a>
        <a href="mailto:youremail@example.com">
          <Mail size={24} />
        </a>
      </div>
      <p className="text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Vishal R S. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
