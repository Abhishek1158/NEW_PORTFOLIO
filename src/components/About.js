import React from "react";
import "boxicons/css/boxicons.min.css";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold">About Me</h2>
        <p className="mt-4 text-lg text-gray-700 leading-relaxed">
          I'm a passionate software developer with a love for creating interactive and user-friendly web applications.
         With a **strong problem-solving mindset**, I thrive  
          in tackling complex coding challenges and optimizing performance.
        </p>

          {/* Skills & Expertise */}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {["Web Development", "React.js", "Node.js", "C","C++", "SQL", "MongoDB"].map((skill, index) => (
          <div key={index} className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md text-lg font-semibold">
            {skill}
          </div>
        ))}
      </div>

        {/* Social Media Section */}
        <div className="flex justify-center gap-4 mt-6">
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"  className="text-3xl transition-transform transform hover:scale-110 floating-icon">
            <i className="bx bxl-instagram bx-tada text-4xl "></i>
          </a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="text-3xl transition-transform transform hover:scale-110 floating-icon">
            <i className="bx bxl-facebook bx-tada text-4xl"></i>
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-3xl transition-transform transform hover:scale-110 floating-icon">
            <i className="bx bxl-twitter bx-tada text-4xl"></i>
          </a>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-3xl transition-transform transform hover:scale-110 floating-icon">
            <i className="bx bxl-github bx-tada text-4xl"></i>
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-3xl transition-transform transform hover:scale-110 floating-icon">
            <i className="bx bxl-linkedin bx-tada text-4xl"></i>
          </a>
        </div>

        {/* Contact Button */}
        <div className="mt-6">
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-2 px-6 py-2 text-lg font-semibold text-white bg-blue-600 rounded-full transition-transform transform hover:scale-105"
          >
            <i className="bx bxl-gmail"></i> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
