import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiBootstrap,
} from "react-icons/si";

import { motion } from "framer-motion";

function Skills() {

  const frontendSkills = [
    {
      name: "HTML5",
      icon: <FaHtml5 />,
      color: "text-orange-500",
    },

    {
      name: "CSS3",
      icon: <FaCss3Alt />,
      color: "text-blue-500",
    },

    {
      name: "JavaScript",
      icon: <FaJs />,
      color: "text-yellow-400",
    },

    {
      name: "React",
      icon: <FaReact />,
      color: "text-cyan-400",
    },

    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
      color: "text-cyan-300",
    },

    {
      name: "Bootstrap",
      icon: <SiBootstrap />,
      color: "text-purple-500",
    },
  ];

  const backendSkills = [
    {
      name: "Node.js",
      icon: <FaNodeJs />,
      color: "text-green-500",
    },

    {
      name: "Express.js",
      icon: <SiExpress />,
      color: "text-gray-300",
    },

    {
      name: "MongoDB",
      icon: <SiMongodb />,
      color: "text-green-400",
    },

    {
      name: "MySQL",
      icon: <SiMysql />,
      color: "text-blue-400",
    },

    {
      name: "Python",
      icon: <FaPython />,
      color: "text-yellow-300",
    },
  ];

  return (
    <section
      id="skills"
      className="pt-12 pb-20 border-b border-white/10 relative overflow-hidden"
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* GRID EFFECT */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            My Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            Technologies I Use
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            Modern technologies and tools I use to build
            responsive, scalable and high-performance applications.
          </p>

        </motion.div>

        {/* SKILL GRIDS */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* FRONTEND */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-500/20 transition duration-500 hover:shadow-xl hover:shadow-cyan-500/5"
          >

            <div className="flex items-center justify-between mb-8">

              <h3 className="text-2xl font-semibold text-white">
                Frontend Development
              </h3>

              <span className="text-cyan-400 text-sm border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 rounded-full">
                6 Skills
              </span>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">

              {frontendSkills.map((skill, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#0f172a]/80 hover:bg-cyan-500/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center hover:-translate-y-2 hover:scale-[1.03] transition duration-300 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 group cursor-pointer"
                >

                  <div className={`text-6xl mb-4 ${skill.color} group-hover:scale-110 transition duration-300`}>
                    {skill.icon}
                  </div>

                  <p className="text-gray-300 font-medium">
                    {skill.name}
                  </p>

                </motion.div>

              ))}

            </div>

          </motion.div>

          {/* BACKEND */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-500/20 transition duration-500 hover:shadow-xl hover:shadow-cyan-500/5"
          >

            <div className="flex items-center justify-between mb-8">

              <h3 className="text-2xl font-semibold text-white">
                Backend Development
              </h3>

              <span className="text-cyan-400 text-sm border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 rounded-full">
                5 Skills
              </span>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">

              {backendSkills.map((skill, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#0f172a]/80 hover:bg-cyan-500/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center hover:-translate-y-2 hover:scale-[1.03] transition duration-300 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 group cursor-pointer"
                >

                  <div className={`text-6xl mb-4 ${skill.color} group-hover:scale-110 transition duration-300`}>
                    {skill.icon}
                  </div>

                  <p className="text-gray-300 font-medium">
                    {skill.name}
                  </p>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Skills;