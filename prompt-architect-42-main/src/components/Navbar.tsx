import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-transparent py-4">
      <div className="container mx-auto flex items-center justify-center space-x-8">
        <a href="#about" className="text-sm font-medium hover:underline">About</a>
        <a href="#skills" className="text-sm font-medium hover:underline">Skills</a>
        <a href="#projects" className="text-sm font-medium hover:underline">Projects</a>
        <a href="#contact" className="text-sm font-medium hover:underline">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;