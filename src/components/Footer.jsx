import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Footer() {
  const { theme } = useContext(ThemeContext);

  return (
    <footer
      className={`pt-14 pb-8 transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-b from-gray-900 to-black"
          : "bg-gray-50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>
            <h2
              className={`text-2xl font-bold transition ${
                theme === "dark" ? "text-white" : "text-gray-900"
              } hover:text-purple-400`}
            >
              Abdul Moiz
            </h2>

            <p
              className={`text-sm mt-2 leading-6 ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Frontend developer learning modern web development using React and Tailwind CSS.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3
              className={`font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-sm">
              {["Home", "About", "Projects", "Contact"].map((item, i) => (
                <a
                  key={i}
                  href={`#${item.toLowerCase()}`}
                  className={`transition hover:translate-x-1 ${
                    theme === "dark"
                      ? "text-gray-400 hover:text-purple-400"
                      : "text-gray-600 hover:text-purple-600"
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h3
              className={`font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Connect
            </h3>

            <div className="flex gap-5 text-xl">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className={`transition hover:scale-110 ${
                  theme === "dark"
                    ? "text-gray-400 hover:text-purple-400"
                    : "text-gray-600 hover:text-purple-600"
                }`}
              >
                <i className="fa-brands fa-github"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/abdul-moiz-5108b3391"
                target="_blank"
                rel="noreferrer"
                className={`transition hover:scale-110 ${
                  theme === "dark"
                    ? "text-gray-400 hover:text-purple-400"
                    : "text-gray-600 hover:text-purple-600"
                }`}
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>

              <a
                href="mailto:abdulmoizarain766@gmail.com"
                className={`transition hover:scale-110 ${
                  theme === "dark"
                    ? "text-gray-400 hover:text-purple-400"
                    : "text-gray-600 hover:text-purple-600"
                }`}
              >
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>

        </div>

        {/* LINE */}
        <div
          className={`my-8 border-t ${
            theme === "dark" ? "border-gray-800" : "border-gray-200"
          }`}
        ></div>

        {/* BOTTOM */}
        <div
          className={`text-center text-xs ${
            theme === "dark" ? "text-gray-500" : "text-gray-600"
          }`}
        >
          © {new Date().getFullYear()} Abdul Moiz. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;