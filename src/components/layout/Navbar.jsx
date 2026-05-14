import { useEffect, useState } from "react";

import {
  HiMenuAlt3,
  HiX,
} from "react-icons/hi";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {

    const sections = document.querySelectorAll("section");

    const handleScroll = () => {

      sections.forEach((section) => {

        const top = window.scrollY;

        const offset = section.offsetTop - 120;

        const height = section.offsetHeight;

        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
          setActiveSection(id);
        }

      });

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-[99999] bg-[#020617]/95 backdrop-blur-xl border-b border-white/10">

      {/* CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-[80px] flex items-center justify-between">

        {/* LOGO */}
        <a
          href="#home"
          className="text-2xl md:text-3xl font-bold text-white tracking-wide shrink-0"
        >
          Sufyan<span className="text-cyan-400">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden md:flex items-center gap-10 font-medium">

          <li>
            <a
              href="#home"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "home"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "skills"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "projects"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#services"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "services"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#about"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "about"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className={`transition duration-300 hover:text-cyan-400 ${
                activeSection === "contact"
                  ? "text-cyan-400"
                  : "text-gray-300"
              }`}
            >
              Contact
            </a>
          </li>

        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* DESKTOP BUTTON */}
          <a
            href="#contact"
            className="hidden md:flex items-center justify-center px-7 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 text-black font-semibold shadow-lg shadow-cyan-500/20"
          >
            Hire Me
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center text-white text-[34px] z-[100000]"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden absolute top-[80px] left-0 w-full h-[calc(100vh-80px)] bg-[#020617] border-t border-white/10 overflow-y-auto z-[99999] transition-all duration-300 ${
          menuOpen
            ? "opacity-100 py-6"
            : "h-0 opacity-0 py-0"
        }`}
      >

        <div className="flex flex-col px-6 gap-6 font-medium">

          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "home"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            Home
          </a>

          <a
            href="#skills"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "skills"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            Skills
          </a>

          <a
            href="#projects"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "projects"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            Projects
          </a>

          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "services"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            Services
          </a>

          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "about"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            About
          </a>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className={`transition duration-300 ${
              activeSection === "contact"
                ? "text-cyan-400"
                : "text-gray-300"
            }`}
          >
            Contact
          </a>

          {/* MOBILE BUTTON */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-7 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300 text-black font-semibold text-center"
          >
            Hire Me
          </a>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;