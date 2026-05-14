import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
  FaServer,
} from "react-icons/fa";

import { motion } from "framer-motion";

function Services() {

  const services = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      description:
        "Modern and responsive frontend websites using React, Tailwind CSS and clean UI design.",
    },

    {
      icon: <FaServer />,
      title: "Backend Development",
      description:
        "Scalable backend systems, REST APIs and database integration using Node.js and MongoDB.",
    },

    {
      icon: <FaLaptopCode />,
      title: "Full Stack Projects",
      description:
        "Complete full stack web applications with premium frontend and powerful backend functionality.",
    },

    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description:
        "Mobile-friendly and fully responsive websites optimized for all screen sizes and devices.",
    },
  ];

  return (
    <section
      id="services"
      className="pt-8 pb-20 border-b border-white/10 relative overflow-hidden"
    >

      {/* GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            My Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            What I Offer
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl leading-8">
            Professional web development services focused on
            modern UI, scalability and performance.
          </p>

        </motion.div>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-500/30 hover:-translate-y-3 hover:scale-[1.02] transition duration-500 hover:shadow-xl hover:shadow-cyan-500/10 group"
            >

              {/* ICON */}
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition duration-300">

                {service.icon}

              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-semibold text-white mb-4">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-400 leading-7">
                {service.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;