import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  emailjs.init("gJSx8uIemDMlgLgLR");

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
      className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Contact Me
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Let’s connect and build something great together.
        </p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {[
              {
                icon: "fa-envelope",
                text: "abdulmoizarain766@gmail.com",
                color: "text-blue-400"
              },
              {
                icon: "fa-phone",
                text: "03022481495",
                color: "text-green-400"
              },
              {
                icon: "fa-location-dot",
                text: "Karachi, Pakistan",
                color: "text-red-400"
              },
              {
                icon: "fa-linkedin",
                text: "LinkedIn Profile",
                link: "https://www.linkedin.com/in/abdul-moiz-5108b3391",
                color: "text-blue-500"
              }
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 hover:border-blue-500 transition"
              >
                <i
                  className={`fa-solid ${item.icon} ${item.color} text-xl`}
                ></i>

                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {item.text}
                  </a>
                ) : (
                  <p>{item.text}</p>
                )}
              </div>
            ))}

          </div>

          {/* RIGHT SIDE FORM */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 shadow-lg space-y-5"
          >

            {/* NAME */}
            <div className="flex items-center gap-3 border border-gray-600 rounded-lg px-3 focus-within:border-blue-500">
              <i className="fa-solid fa-user text-gray-400"></i>
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
              />
            </div>

            {/* EMAIL */}
            <div className="flex items-center gap-3 border border-gray-600 rounded-lg px-3 focus-within:border-blue-500">
              <i className="fa-solid fa-envelope text-gray-400"></i>
              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
              />
            </div>

            {/* MESSAGE */}
            <div className="flex items-start gap-3 border border-gray-600 rounded-lg px-3 focus-within:border-blue-500">
              <i className="fa-solid fa-message text-gray-400 mt-3"></i>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                required
                className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
              ></textarea>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-medium transition ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* STATUS */}
            {status && (
              <p className="text-center text-sm text-gray-300">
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