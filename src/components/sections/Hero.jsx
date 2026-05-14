import profileImage from "../../assets/images/Profile.png";

import { TypeAnimation } from "react-type-animation";

import { motion } from "framer-motion";

function Hero() {

  return (
    <section
      id="home"
      className="min-h-screen pt-40 md:pt-20 flex items-center border-b border-white/10 relative overflow-hidden"
    >

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

      {/* GRID LINES */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          {/* AVAILABLE BADGE */}
          <div className="inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 rounded-full mb-5 backdrop-blur-lg">

            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>

            <p className="text-cyan-400 uppercase tracking-[3px] text-xs font-medium">
              Available For Work
            </p>

          </div>

          {/* HEADING */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-5">

            Hi, I'm{" "}

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
              Sufyan
            </span>

          </h1>

          {/* TYPE ANIMATION */}
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              1500,
              "React Developer",
              1500,
              "MERN Stack Developer",
              1500,
            ]}
            wrapper="h2"
            speed={50}
            deletionSpeed={70}
            repeat={Infinity}
            className="text-2xl md:text-3xl text-gray-300 mb-5 font-semibold"
          />

          {/* DESCRIPTION */}
          <p className="text-gray-400 leading-8 max-w-xl mb-8 text-lg">
            I build modern, responsive and high-performance web
            applications with clean UI, scalable backend systems
            and premium user experiences.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-4">

            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 font-semibold text-black shadow-lg shadow-cyan-500/30"
            >
              Hire Me
            </a>

            <a
              href="#projects"
              className="px-8 py-4 rounded-full border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black hover:scale-105 transition duration-300"
            >
              View Projects
            </a>

          </div>

          {/* STATS */}
          <div className="flex items-center gap-10 mt-10 flex-wrap">

            <div>
              <h3 className="text-3xl font-bold text-white">
                10+
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Projects Built
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">
                MERN
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Stack Developer
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">
                100%
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Responsive UI
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div className="relative">

            {/* OUTER GLOW */}
            <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-3xl"></div>

            {/* IMAGE BORDER */}
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-300 p-1 shadow-2xl shadow-cyan-500/20">

              {/* IMAGE CONTAINER */}
              <div className="w-full h-full rounded-full bg-[#020617] overflow-hidden">

                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full hover:scale-105 transition duration-700"
                />

              </div>

            </div>

            {/* FLOATING BADGES */}
            <div className="absolute top-10 -left-10 px-5 py-3 rounded-full bg-[#0f172a]/90 border border-cyan-500/20 backdrop-blur-lg text-cyan-400 text-sm font-medium shadow-lg">
              React Dev
            </div>

            <div className="absolute bottom-8 -right-10 px-5 py-3 rounded-full bg-[#0f172a]/90 border border-blue-500/20 backdrop-blur-lg text-blue-400 text-sm font-medium shadow-lg">
              MERN Stack
            </div>

            {/* OPEN TO WORK */}
            <div className="absolute bottom-20 left-0 px-5 py-3 rounded-full bg-[#0f172a]/90 border border-green-500/20 backdrop-blur-lg text-green-400 text-sm font-medium shadow-lg">
              ● Open to Work
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;