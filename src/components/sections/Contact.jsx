import { useState } from "react";

import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    setLoading(true);

    emailjs
      .send(
        "service_4buqizf",
        "template_3488iiq",
        formData,
        "sqgoYtotumEaktlGK"
      )

      .then(() => {

        alert("Message Sent Successfully 🚀");

        setFormData({
          from_name: "",
          from_email: "",
          message: "",
        });

        setLoading(false);

      })

      .catch((error) => {

        console.log(error);

        alert("Something went wrong ❌");

        setLoading(false);

      });

  };

  return (
    <section
      id="contact"
      className="py-20 border-b border-white/10 relative overflow-hidden"
    >

      {/* GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <div className="mb-14 text-center">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            Contact Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            Let’s Work Together
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-8">
            Have a project idea or want to work together?
            Feel free to contact me anytime.
          </p>

        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT SIDE */}
          <div className="space-y-5">

            {/* EMAIL */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-5 hover:border-cyan-500/30 transition duration-300">

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                <FaEnvelope />

              </div>

              <div>

                <h3 className="text-white font-semibold text-lg">
                  Email
                </h3>

                <p className="text-gray-400">
                  yourmail@gmail.com
                </p>

              </div>

            </div>

            {/* PHONE */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-5 hover:border-cyan-500/30 transition duration-300">

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                <FaPhoneAlt />

              </div>

              <div>

                <h3 className="text-white font-semibold text-lg">
                  Phone
                </h3>

                <p className="text-gray-400">
                  +92 300 1234567
                </p>

              </div>

            </div>

            {/* WHATSAPP */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-5 hover:border-cyan-500/30 transition duration-300">

              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">

                <FaWhatsapp />

              </div>

              <div>

                <h3 className="text-white font-semibold text-lg">
                  WhatsApp
                </h3>

                <p className="text-gray-400">
                  +92 300 1234567
                </p>

              </div>

            </div>

            {/* LOCATION */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-5 hover:border-cyan-500/30 transition duration-300">

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">

                <FaMapMarkerAlt />

              </div>

              <div>

                <h3 className="text-white font-semibold text-lg">
                  Location
                </h3>

                <p className="text-gray-400">
                  Pakistan
                </p>

              </div>

            </div>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-4 pt-3">

              <a
                href="/"
                className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-black transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="/"
                className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-black transition duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="/"
                className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-green-500 hover:text-black transition duration-300"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >

            {/* NAME */}
            <div className="mb-5">

              <label className="block text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 transition duration-300"
              />

            </div>

            {/* EMAIL */}
            <div className="mb-5">

              <label className="block text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 transition duration-300"
              />

            </div>

            {/* MESSAGE */}
            <div className="mb-6">

              <label className="block text-gray-300 mb-2">
                Message
              </label>

              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Write your message..."
                className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 transition duration-300 resize-none"
              ></textarea>

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300 text-black font-semibold shadow-lg shadow-cyan-500/20"
            >

              {loading ? "Sending..." : "Send Message"}

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;