import profile from "../assets/profile.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pt-20 relative overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-600 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16 px-6 relative z-10">

        {/* LEFT */}
        <div className="flex-1 text-center md:text-left">

          <p className="text-blue-400 uppercase tracking-widest text-sm mb-4">
            Frontend Developer
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Hi, I’m <span className="text-blue-500">Abdul Moiz</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Building Modern Web Experiences
            </span>
          </h1>

          <p className="text-gray-300 mt-6 text-lg max-w-xl mx-auto md:mx-0 leading-relaxed">
            I build responsive and high-performance web applications using
            HTML, CSS, Bootstrap, JavaScript, and modern technologies like
            React, TypeScript, and Firebase — focused on clean UI and real-world solutions.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition transform hover:scale-105 shadow-lg"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-gray-500 hover:border-blue-500 rounded-lg font-medium transition transform hover:scale-105"
            >
              Contact Me
            </a>

          </div>

    <p className="text-blue-400 font-medium text-center md:text-left mt-6">
  Currently focused on learning, building, and improving real-world projects.
</p>

<div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"></div>

        </div>

        {/* RIGHT */}
        <div className="flex-1 flex justify-center">

          <div className="relative group">

            {/* GLOW RING */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-2xl opacity-30 group-hover:opacity-50 transition"></div>

            {/* IMAGE */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">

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