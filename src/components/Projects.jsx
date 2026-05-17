import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { projects } from "../data/data";

function Projects() {

  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="projects"
      className={`py-24 transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white"
          : "bg-gradient-to-br from-purple-50 via-white to-blue-50 text-gray-900"
      }`}
    >

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">

          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            My Projects
          </span>

        </h2>

        <p
          className={`text-center mb-12 max-w-xl mx-auto ${
            theme === "dark"
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          A collection of projects showcasing my frontend skills, UI design, and real-world implementations.
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((proj, index) => (

            <div
              key={index}
              className={`group rounded-2xl overflow-hidden border transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl ${
                theme === "dark"
                  ? "bg-white/10 border-white/10 hover:border-purple-500"
                  : "bg-white border-purple-100 hover:border-purple-400 shadow-md"
              }`}
            >

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />

              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3
                  className={`text-xl font-semibold transition ${
                    theme === "dark"
                      ? "group-hover:text-purple-400"
                      : "group-hover:text-purple-600"
                  }`}
                >
                  {proj.title}
                </h3>

                <p
                  className={`mt-3 text-sm leading-6 ${
                    theme === "dark"
                      ? "text-gray-300"
                      : "text-gray-600"
                  }`}
                >
                  {proj.desc}
                </p>

                {/* BUTTON */}
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-block mt-5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    theme === "dark"
                      ? "bg-blue-600 hover:bg-purple-600 text-white"
                      : "bg-purple-500 hover:bg-purple-600 text-white"
                  }`}
                >
                  View Project
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;