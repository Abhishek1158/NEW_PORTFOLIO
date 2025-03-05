// import { Link } from "react-scroll";
import React from "react";


const Navbar = () => {
  return (
    <nav className="fixed w-full bg-gray-700 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Portfolio</h1>
        <div className="space-x-6">
        <a href="#home" className="hover:text-gray-500">Home</a>
        <a href="#about" className="hover:text-gray-400">About</a>
        <a href="#skills" className="hover:text-gray-400">Skills</a>
        <a href="#projects" className="hover:text-gray-400">Projects</a>
        <a href="#contact" className="hover:text-gray-400">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
