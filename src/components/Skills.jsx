import { skills } from "../data/data";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Skills & Technologies
        </h2>

        <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">
          Technologies I use to build modern, responsive and interactive web applications.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-gray-800/60 backdrop-blur-lg p-6 rounded-2xl border border-gray-700 hover:border-blue-500 shadow-md hover:shadow-2xl transition transform hover:-translate-y-3 hover:scale-105 text-center"
            >
              
              {/* ICON */}
              <div className="flex justify-center mb-4">
                <i
                  className={`${skill.icon} ${skill.color} text-4xl transition duration-300 group-hover:scale-125`}
                ></i>
              </div>

              {/* NAME */}
              <p className="font-semibold text-gray-200 group-hover:text-white">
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