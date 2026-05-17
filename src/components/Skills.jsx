import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { skills } from "../data/data";

function Skills() {

  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="skills"
      className={`py-24 relative overflow-hidden transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-b from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-b from-purple-50 to-white text-gray-900"
      }`}
    >

      {/* BACKGROUND GLOW */}
      <div className={`absolute top-10 left-10 w-72 h-72 blur-3xl rounded-full ${
        theme === "dark"
          ? "bg-blue-600/10"
          : "bg-purple-400/20"
      }`}></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>

        <p className={`text-center mb-12 max-w-xl mx-auto ${
          theme === "dark" ? "text-gray-400" : "text-gray-600"
        }`}>
          Technologies I use to build modern, responsive and interactive web applications.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className={`group p-6 rounded-2xl border backdrop-blur-lg text-center transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 shadow-md hover:shadow-xl ${
                theme === "dark"
                  ? "bg-gray-800/60 border-gray-700 hover:border-blue-500"
                  : "bg-white/60 border-purple-200 hover:border-purple-400"
              }`}
            >

              {/* ICON */}
              <div className="flex justify-center mb-4">
                <i
                  className={`${skill.icon} ${skill.color} text-4xl transition duration-300 group-hover:scale-125`}
                ></i>
              </div>

              {/* NAME */}
              <p className={`font-semibold transition ${
                theme === "dark"
                  ? "text-gray-200 group-hover:text-white"
                  : "text-gray-800 group-hover:text-purple-700"
              }`}>
                {skill.name}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;