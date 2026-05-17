import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import profile from "../assets/profile.png";

function Hero() {

  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center pt-20 relative overflow-hidden transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white"
          : "bg-gradient-to-br from-purple-50 via-white to-purple-100 text-gray-900"
      }`}
    >

      {/*  BACKGROUND LAYERS */}
      <div className={`absolute top-20 left-10 w-80 h-80 rounded-full blur-3xl transition-all duration-700 ${
        theme === "dark"
          ? "bg-blue-600/20"
          : "bg-purple-400/30"
      }`}></div>

      <div className={`absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl transition-all duration-700 ${
        theme === "dark"
          ? "bg-purple-600/20"
          : "bg-pink-300/30"
      }`}></div>

      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16 px-6 relative z-10">

        {/* LEFT SIDE */}
        <div className="flex-1 text-center md:text-left">

          <p className={`uppercase tracking-widest text-sm mt-6 mb-4 transition-all duration-500 ${
            theme === "dark"
              ? "text-blue-400"
              : "text-purple-600"
          }`}>
            Frontend Developer
          </p>

          {/* My Name*/}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">

             I’m <span className="text-blue-500">Abdul Moiz</span>
            <br />

            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Building Modern Web Experiences
            </span>

          </h1>

          {/* MY INTRO  */}
          <p className={`mt-6 text-lg max-w-xl mx-auto md:mx-0 leading-relaxed transition-all duration-500 ${
            theme === "dark"
              ? "text-gray-300"
              : "text-gray-700"
          }`}>
            I build responsive and high-performance web applications using
            HTML, CSS, Bootstrap, JavaScript, and modern technologies like
            React, TypeScript, and Firebase — focused on clean UI and real-world solutions.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

            <a
              href="#projects"
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg ${
                theme === "dark"
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-900/40"
                  : "bg-purple-500 hover:bg-purple-600 text-white shadow-purple-300/40"
              }`}
            >
              View Projects
            </a>

            <a
              href="#contact"
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 border ${
                theme === "dark"
                  ? "border-gray-500 hover:border-blue-500"
                  : "border-purple-300 hover:border-purple-500"
              }`}
            >
              Contact Me
            </a>

          </div>

          <p className={`mt-6 mb-6 font-medium text-center md:text-left transition-all duration-500 ${
            theme === "dark"
              ? "text-blue-400"
              : "text-purple-600"
          }`}>
            Currently focused on learning, building, and improving real-world projects.
          </p>

        </div>

        {/* RIGHT SIDE  PROFILE CARD */}
        <div className="flex-1 flex justify-center">

          <div className="relative group">

            {/* OUTER GLOW */}
            <div className={`absolute inset-0 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition duration-500 ${
              theme === "dark"
                ? "bg-gradient-to-r from-blue-500 to-purple-500"
                : "bg-gradient-to-r from-purple-300 to-pink-300"
            }`}></div>

            {/* IMAGE BORDER CARD */}
            <div className={`relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 shadow-2xl transition-all duration-500 group-hover:scale-105 ${
              theme === "dark"
                ? "border-blue-500"
                : "border-purple-400"
            }`}>

              <img
                src={profile}
                alt="profile"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
export default Hero;