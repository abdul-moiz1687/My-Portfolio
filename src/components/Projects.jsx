import { projects } from "../data/data";

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My Projects
        </h2>

        <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">
          A collection of projects showcasing my frontend skills, UI design, and real-world implementations.
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((proj, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3"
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

                <h3 className="text-xl font-semibold group-hover:text-blue-400 transition">
                  {proj.title}
                </h3>

                <p className="text-gray-300 mt-3 text-sm leading-6">
                  {proj.desc}
                </p>

                {/* BUTTON */}
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-5 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm transition"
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