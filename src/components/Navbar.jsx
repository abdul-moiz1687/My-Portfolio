import { useState } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-lg border-b border-white/10 z-50">
      
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-white">

        {/* LOGO + NAME */}
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <h1 className="text-xl font-bold tracking-wide">
            <span className="text-blue-400">Moiz</span>.dev
          </h1>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center text-gray-200 font-medium">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
          <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
          <a href="#education" className="hover:text-blue-400 transition">Education</a>
          <a href="#experience" className="hover:text-blue-400 transition">Experience</a>
          {/* <a href="#contact" className="hover:text-blue-400 transition">Contact</a> */}

          <a
            href="#contact"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm transition"
          >
            Contact Me
          </a>
        </div>

        {/* HAMBURGER ICON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition duration-300 ${
              open ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>

          <span
            className={`block w-6 h-0.5 bg-white transition duration-300 ${
              open ? "opacity-0" : ""
            }`}
          ></span>

          <span
            className={`block w-6 h-0.5 bg-white transition duration-300 ${
              open ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>

      </div>

      {/* MOBILE MENU WITH SLIDE */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/80 backdrop-blur-lg px-6 py-4 text-gray-200 space-y-4">

          <a href="#home" className="block">Home</a>
          <a href="#about" className="block">About</a>
          <a href="#skills" className="block">Skills</a>
          <a href="#projects" className="block">Projects</a>
          <a href="#education" className="block">Education</a>
          <a href="#experience" className="block">Experience</a>
          <a href="#contact" className="block">Contact</a>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;

