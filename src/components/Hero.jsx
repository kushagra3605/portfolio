import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroImage from "../assets/hero-image.png";

function Hero() {
  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-decorations" aria-hidden="true">
        <div className="hero-geometry hero-geometry-left"></div>
        <div className="hero-geometry hero-geometry-center"></div>
        <div className="hero-geometry hero-geometry-right"></div>
        <div className="hero-bg-circle hero-bg-circle-top"></div>
        <div className="hero-bg-circle hero-bg-circle-left"></div>
        <div className="hero-bg-circle hero-bg-circle-bottom"></div>
      </div>

      <div className="hero-container">

        {/* LEFT SIDE - IMAGE */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          {/* Decorative red circles */}
          <div className="hero-circle hero-circle-large"></div>
          <div className="hero-circle hero-circle-small"></div>

          <div className="hero-image-box">
            <img
              src={heroImage}
              alt="Kushagra Gautam"
              className="hero-image"
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE - TEXT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-tag">
            COMPUTER SCIENCE STUDENT
          </p>

          <h1>
            Hi, I'm <span>Kushagra Gautam.</span>
          </h1>

          <h2>
            Building ideas into
            <br />
            <span>digital experiences.</span>
          </h2>

          <p className="hero-description">
            Computer Science student passionate about programming,
            creative technology, AI, and building meaningful
            digital experiences.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={scrollToProjects}
            >
              View Projects
            </button>

            <a
              href="/resume.pdf"
              download="Kushagra-Gautam-Resume.pdf"
              className="primary-btn"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      >
        <ArrowDown size={20} />
        <span>SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}

export default Hero;