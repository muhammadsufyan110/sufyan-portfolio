import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">

      {/* GLOW */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">

        {/* TOP */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 pb-10 border-b border-white/10">

          {/* LOGO + TEXT */}
          <div>

            <h2 className="text-4xl font-bold text-white mb-4">
              Sufyan<span className="text-cyan-400">.</span>
            </h2>

            <p className="text-gray-400 max-w-md leading-7">
              Passionate full stack developer building modern,
              responsive and premium web applications with clean UI
              and scalable backend systems.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-gray-300 font-medium">

            <a
              href="#home"
              className="hover:text-cyan-400 transition duration-300"
            >
              Home
            </a>

            <a
              href="#skills"
              className="hover:text-cyan-400 transition duration-300"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="hover:text-cyan-400 transition duration-300"
            >
              Projects
            </a>

            <a
              href="#services"
              className="hover:text-cyan-400 transition duration-300"
            >
              Services
            </a>

            <a
              href="#contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </a>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">

          {/* COPYRIGHT */}
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 Sufyan. All rights reserved. Built with React &
            Tailwind CSS.
          </p>

          {/* SOCIALS */}
          <div className="flex items-center gap-4">

            <a
              href="#"
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-green-500 hover:text-black hover:border-green-500 transition duration-300"
            >
              <FaWhatsapp />
            </a>

            {/* BACK TO TOP */}
            <a
              href="#home"
              className="w-12 h-12 rounded-2xl bg-cyan-500 text-black flex items-center justify-center hover:scale-110 transition duration-300 shadow-lg shadow-cyan-500/30"
            >
              <FaArrowUp />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;