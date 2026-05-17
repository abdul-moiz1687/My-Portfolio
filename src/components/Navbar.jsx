import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, changeTheme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  const navItems = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "experience",
  ];

  return (
    <nav
      className={`fixed top-0 w-full backdrop-blur-xl border-b z-50 transition-all duration-500 ${
        isDark
          ? "bg-slate-900/80 border-slate-700"
          : "bg-purple-50/80 border-purple-200"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex justify-between items-center px-6 py-4 ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        {/* LOGO */}
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="logo"
            className="w-10 h-10 transition-transform duration-300 group-hover:scale-110"
          />
          <h1 className="text-xl font-bold tracking-wide">
            <span className="text-blue-500">Moiz</span>.dev
          </h1>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center font-medium">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="relative group">
              <span
                className={`transition ${
                  isDark
                    ? "group-hover:text-blue-400"
                    : "group-hover:text-purple-600"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </span>

              <span
                className={`absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${
                  isDark ? "bg-blue-500" : "bg-purple-500"
                }`}
              />
            </a>
          ))}

          {/* THEME BUTTON (DESKTOP) */}
          <button
            onClick={changeTheme}
            className={`px-3 py-2 rounded-lg border transition-all duration-300 hover:scale-105 ${
              isDark
                ? "border-slate-600 hover:bg-slate-800 text-white"
                : "border-purple-300 hover:bg-purple-100 text-purple-700"
            }`}
          >
            <i
              className={`fa-solid ${
                isDark
                  ? "fa-sun text-yellow-400"
                  : "fa-moon text-purple-600"
              }`}
            />
          </button>

          {/* CONTACT */}
          <a
            href="#contact"
            className={`px-4 py-2 rounded-lg text-sm transition transform hover:scale-105 shadow-lg ${
              isDark
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-purple-500 hover:bg-purple-600 text-white"
            }`}
          >
            Contact
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span
            className={`w-6 h-0.5 transition ${
              isDark ? "bg-white" : "bg-gray-900"
            } ${open ? "rotate-45 translate-y-1.5" : ""}`}
          />
          <span
            className={`w-6 h-0.5 transition ${
              isDark ? "bg-white" : "bg-gray-900"
            } ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-0.5 transition ${
              isDark ? "bg-white" : "bg-gray-900"
            } ${open ? "-rotate-45 -translate-y-1.5" : ""}`}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`px-6 py-5 space-y-4 ${
            isDark ? "bg-slate-900 text-white" : "bg-purple-50 text-gray-900"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="block hover:text-purple-500 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}

          {/* CONTACT MOBILE */}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className={`block text-center px-4 py-2 rounded-lg text-white ${
              isDark
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-purple-500 hover:bg-purple-600"
            }`}
          >
            Contact
          </a>

          {/* THEME TOGGLE MOBILE (FIXED — ICON, NOT TEXT) */}
          <button
            onClick={changeTheme}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition ${
              isDark
                ? "border-slate-600 hover:bg-slate-800"
                : "border-purple-300 hover:bg-purple-100"
            }`}
          >
            <i
              className={`fa-solid ${
                isDark
                  ? "fa-sun text-yellow-400"
                  : "fa-moon text-purple-600"
              }`}
            />
            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;