import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Abdul Moiz
            </h2>
            <p className="text-sm text-gray-400 mt-2 leading-6">
              Frontend developer learning modern web development using React and Tailwind CSS.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#home" className="hover:text-white transition">Home</a>
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#projects" className="hover:text-white transition">Projects</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-white font-semibold mb-3">Connect</h3>

            <div className="flex gap-4 text-xl">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:scale-110 transition"
              >
                <i className="fa-brands fa-github"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/abdul-moiz-5108b3391"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:scale-110 transition"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>

              <a
                href="mailto:abdulmoizarain766@gmail.com"
                className="hover:text-white hover:scale-110 transition"
              >
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>

        </div>

        {/* LINE */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* BOTTOM */}
        <div className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Abdul Moiz. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;