import profileImage from "../../assets/images/Profile.png";

import {
  FaUserGraduate,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";

import { motion } from "framer-motion";

function About() {

  const aboutCards = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "Building responsive and modern full stack web applications with clean UI and scalable backend systems.",
    },

    {
      icon: <FaBriefcase />,
      title: "Projects Experience",
      description:
        "Experienced in creating portfolio websites, dashboards, ecommerce UIs and responsive web interfaces.",
    },

    {
      icon: <FaUserGraduate />,
      title: "Learning & Growth",
      description:
        "Continuously learning new technologies and improving development skills to build better digital products.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 border-b border-white/10 relative overflow-hidden"
    >

      {/* GLOW */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            Who I Am
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            Passionate full stack developer focused on building
            modern, responsive and user-friendly web applications.
          </p>

        </motion.div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <div className="relative">

              {/* GLOW */}
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>

              {/* IMAGE BORDER */}
              <div className="relative w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-700 p-1 shadow-2xl shadow-cyan-500/20">

                <div className="w-full h-full rounded-3xl overflow-hidden bg-[#020617]">

                  <img
                    src={profileImage}
                    alt="About"
                    className="w-full h-full object-contain hover:scale-105 transition duration-700"
                  />

                </div>

              </div>

            </div>

          </motion.div>

          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Full Stack Developer passionate about creating premium digital experiences.
            </h3>

            <p className="text-gray-400 leading-8 text-lg mb-8">
              I specialize in building modern frontend interfaces,
              scalable backend systems and responsive full stack
              applications using technologies like React, Tailwind CSS,
              Node.js and MongoDB.
            </p>

            {/* CARDS */}
            <div className="space-y-5">

              {aboutCards.map((card, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-5 hover:border-cyan-500/30 transition duration-300 hover:bg-cyan-500/5 hover:-translate-y-2"
                >

                  {/* ICON */}
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl shrink-0">

                    {card.icon}

                  </div>

                  {/* TEXT */}
                  <div>

                    <h4 className="text-xl font-semibold text-white mb-2">
                      {card.title}
                    </h4>

                    <p className="text-gray-400 leading-7">
                      {card.description}
                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default About;