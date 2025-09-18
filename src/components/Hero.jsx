// src/components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Hi, I’m <span className="text-indigo-400">Abhishek Patel</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            A passionate <span className="text-yellow-300">Frontend Developer</span> 🚀  
            who loves building modern, responsive, and user-friendly web apps with  
            <span className="text-pink-400"> React & TailwindCSS</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/20 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
