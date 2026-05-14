import { useEffect, useState } from "react";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

import ScrollToTop from "./components/ScrollToTop";
import Loader from "./components/Loader";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-[#020617] overflow-hidden">

      <Navbar />

      <Hero />

      <Skills />

      <Projects />

      <Services />

      <About />

      <Contact />

      <Footer />

      <ScrollToTop />

    </div>
  );
}

export default App;