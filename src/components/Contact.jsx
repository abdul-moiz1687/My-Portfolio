import React, { useContext, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ThemeContext } from "../context/ThemeContext";

function Contact() {
  const { theme } = useContext(ThemeContext);

  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  emailjs.init("gJSx8uIemDMlgLgLR");

  const isDark = theme === "dark";

  const accentGradient = isDark
    ? "from-blue-500 to-blue-600"
    : "from-purple-400 to-purple-500";

  const hoverBorder = isDark
    ? "hover:border-blue-500"
    : "hover:border-purple-400";

  const iconBg = isDark ? "bg-blue-500/20" : "bg-purple-500/20";

  const iconColor = isDark ? "text-blue-500" : "text-purple-500";

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_q66nnwp",
        "template_uknxajq",
        form.current,
        "gJSx8uIemDMlgLgLR"
      )
      .then(() => {
        setStatus("Message sent successfully ✅");
        form.current.reset();
        setLoading(false);
      })
      .catch(() => {
        setStatus("Failed to send message ❌");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className={`py-24 transition-all duration-500 ${
        isDark ? "bg-black text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span
            className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}
          >
            Contact Me
          </span>
        </h2>

        <p
          className={`text-center mb-14 ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Let’s connect and build something meaningful together.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT SIDE */}
          <div className="space-y-5">

            {/* EMAIL */}
            <a
              href="mailto:abdulmoizarain766@gmail.com"
              className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? `bg-white/5 border-white/10 ${hoverBorder}`
                  : `bg-gray-50 border-gray-200 ${hoverBorder}`
              }`}
            >
              <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
                <i className={`fa-solid fa-envelope ${iconColor} text-lg`} />
              </div>

              <div>
                <p className="font-semibold">Email</p>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  abdulmoizarain766@gmail.com
                </p>
              </div>
            </a>

            {/* PHONE */}
            <a
              href="tel:03022481495"
              className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? `bg-white/5 border-white/10 ${hoverBorder}`
                  : `bg-gray-50 border-gray-200 ${hoverBorder}`
              }`}
            >
              <div className={`w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center`}>
                <i className="fa-solid fa-phone text-green-500 text-lg" />
              </div>

              <div>
                <p className="font-semibold">Phone</p>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  03022481495
                </p>
              </div>
            </a>

            {/* LOCATION */}
            <div
              className={`flex items-center gap-4 p-5 rounded-2xl border ${
                isDark ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <i className="fa-solid fa-location-dot text-red-500 text-lg" />
              </div>

              <div>
                <p className="font-semibold">Location</p>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Karachi, Pakistan
                </p>
              </div>
            </div>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/abdul-moiz-5108b3391"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? `bg-white/5 border-white/10 ${hoverBorder}`
                  : `bg-gray-50 border-gray-200 ${hoverBorder}`
              }`}
            >
              <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
                <i className={`fa-brands fa-linkedin ${iconColor} text-lg`} />
              </div>

              <div>
                <p className="font-semibold">LinkedIn</p>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  View Profile
                </p>
              </div>
            </a>
          </div>

          {/* FORM */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className={`p-8 rounded-2xl border space-y-5 ${
              isDark ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-200"
            }`}
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className={`w-full p-4 rounded-xl outline-none border transition ${
                isDark
                  ? "bg-black border-gray-700 text-white placeholder-gray-500 focus:border-blue-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-400"
              }`}
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className={`w-full p-4 rounded-xl outline-none border transition ${
                isDark
                  ? "bg-black border-gray-700 text-white placeholder-gray-500 focus:border-blue-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-400"
              }`}
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className={`w-full p-4 rounded-xl outline-none border resize-none transition ${
                isDark
                  ? "bg-black border-gray-700 text-white placeholder-gray-500 focus:border-blue-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-400"
              }`}
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-medium transition-all duration-300 ${
                loading
                  ? "bg-gray-500 cursor-not-allowed text-white"
                  : isDark
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:scale-[1.02] text-white"
                  : "bg-gradient-to-r from-purple-400 to-purple-500 hover:scale-[1.02] text-white"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* STATUS */}
            {status && (
              <p
                className={`text-sm text-center ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {status}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;