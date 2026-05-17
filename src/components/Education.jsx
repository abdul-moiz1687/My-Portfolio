import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { educationData } from "../data/data";

function Education() {

  const { theme } = useContext(ThemeContext);

  return (

    <section
      id="education"
      className={`py-24 transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-b from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-b from-purple-50 via-white to-blue-50 text-gray-900"
      }`}
    >

      <div className="max-w-5xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">

          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Education
          </span>

        </h2>

        <p
          className={`text-center mb-12 ${
            theme === "dark"
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          My academic journey and continuous learning path
        </p>

        {/* TIMELINE */}
        <div
          className={`relative border-l ${
            theme === "dark"
              ? "border-gray-700"
              : "border-purple-200"
          }`}
        >

          {educationData.map((item) => (

            <div
              key={item.id}
              className="mb-10 ml-6 relative"
            >

              {/* ICON */}
              <div
                className={`absolute -left-5 top-2 z-20 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 ring-4 ring-gray-900"
                    : "bg-gradient-to-r from-purple-500 to-blue-500 ring-4 ring-purple-100"
                }`}
              >

                <i
                  className={`fa-solid ${item.icon} text-white text-sm`}
                ></i>

              </div>

              {/* CARD */}
              <div
                className={`relative z-10 p-6 rounded-2xl border backdrop-blur-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  theme === "dark"
                    ? "bg-white/10 border-white/10 hover:border-purple-500"
                    : "bg-white border-purple-100 hover:border-purple-400 shadow-md"
                }`}
              >

                <h3
                  className={`text-lg font-semibold transition ${
                    theme === "dark"
                      ? "text-white group-hover:text-purple-400"
                      : "text-gray-900"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-2 ${
                    theme === "dark"
                      ? "text-gray-400"
                      : "text-gray-600"
                  }`}
                >
                  {item.institute}
                </p>

                <p
                  className={`text-sm mt-3 font-medium ${
                    theme === "dark"
                      ? "text-purple-400"
                      : "text-purple-600"
                  }`}
                >
                  {item.year}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;