import project1 from "../../assets/projects/project1.avif";
import project2 from "../../assets/projects/project2.avif";
import project3 from "../../assets/projects/project3.avif";

import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

import { motion } from "framer-motion";

function Projects() {

  const projects = [
    {
      title: "Modern Portfolio",
      image: project1,

      description:
        "Responsive developer portfolio built using React and Tailwind CSS with premium UI design.",

      tech: ["React", "Tailwind", "Vite"],

      live: "#",
      github: "#",
    },

    {
      title: "Ecommerce Website",
      image: project2,

      description:
        "Modern ecommerce frontend with responsive product pages and smooth user experience.",

      tech: ["React", "CSS", "JavaScript"],

      live: "#",
      github: "#",
    },

    {
      title: "Admin Dashboard",
      image: project3,

      description:
        "Clean admin dashboard UI with analytics cards, charts and responsive layouts.",

      tech: ["React", "Tailwind", "Node.js"],

      live: "#",
      github: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 border-b border-white/10 relative overflow-hidden"
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* GRID EFFECT */}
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
            My Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            Featured Work
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            A collection of projects showcasing my frontend,
            backend and full stack development skills.
          </p>

        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 transition duration-500 group"
            >

              {/* IMAGE */}
              <div className="overflow-hidden relative">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[230px] object-cover group-hover:scale-110 group-hover:rotate-1 transition duration-700"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition duration-500"></div>

              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-2xl font-semibold text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-6">

                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm hover:bg-cyan-500/20 transition duration-300"
                    >
                      {item}
                    </span>
                  ))}

                </div>

                {/* BUTTONS */}
                <div className="flex items-center gap-4 flex-wrap">

                  <a
                    href={project.live}
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 text-black font-semibold shadow-lg shadow-cyan-500/20"
                  >

                    <FiExternalLink />

                    Live Demo

                  </a>

                  <a
                    href={project.github}
                    className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 hover:border-cyan-500/30 hover:text-cyan-400 hover:bg-cyan-500/5 transition duration-300 text-white"
                  >

                    <FaGithub />

                    GitHub

                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;