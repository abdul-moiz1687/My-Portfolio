import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function About() {

  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="about"
      className={`py-24 relative overflow-hidden transition-all duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-b from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-b from-purple-50 to-white text-gray-900"
      }`}
    >

      {/* background glow */}
      <div className={`absolute top-10 left-10 w-72 h-72 blur-3xl rounded-full ${
        theme === "dark" ? "bg-blue-600/10" : "bg-purple-400/20"
      }`}></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        {/* CONTENT */}
        <p className={`leading-8 text-lg max-w-3xl mx-auto text-center ${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}>
          Hi! I’m Abdul Moiz, currently enrolled in Modern Web Application Development at SMIT, Zaiton Ashraf IT Park. 
          I have hands-on experience with HTML, CSS, Bootstrap, JavaScript, Firebase, and TypeScript, and I’m currently building projects using React.
        </p>

        <p className={`leading-8 text-lg max-w-3xl mx-auto text-center mt-6 ${
          theme === "dark" ? "text-gray-400" : "text-gray-600"
        }`}>
          I enjoy creating clean, responsive, and user-friendly web applications. My focus is on improving UI/UX and 
          building real-world projects that strengthen my development skills and problem-solving ability.
        </p>

      </div>
    </section>
  );
}

export default About;