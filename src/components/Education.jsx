import React from "react";
import { educationData } from "../data/data";

function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Education
        </h2>

        <p className="text-gray-400 text-center mb-12">
          My academic journey and continuous learning path
        </p>

        {/* Timeline */}
        <div className="relative border-l border-gray-700">

          {educationData.map((item) => (
            <div key={item.id} className="mb-10 ml-6 relative">

              {/* ICON (FIXED LIKE EXPERIENCE) */}
              <div className="absolute -left-5 top-2 z-20 w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center ring-4 ring-gray-900 shadow-lg">
                <i className={`fa-solid ${item.icon} text-white text-sm`}></i>
              </div>

              {/* CARD */}
              <div className="relative z-10 bg-gray-800/60 backdrop-blur-lg p-6 rounded-xl border border-gray-700 hover:border-blue-500 shadow-md hover:shadow-xl transition">

                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-1">
                  {item.institute}
                </p>

                <p className="text-sm text-blue-400 mt-2">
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