import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p>01 / CHARACTER PROFILE</p>

        <h2>
          ABOUT <span>ME</span>
        </h2>
      </div>

      <div className="about-grid">
        <motion.div
          className="profile-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="profile-line">
            <span>NAME</span>
            <strong>Kushagra Gautam</strong>
          </div>

          <div className="profile-line">
            <span>ROLE</span>
            <strong>Computer Science Student</strong>
          </div>

          <div className="profile-line">
            <span>CLASS</span>
            <strong>Creative Developer</strong>
          </div>

          <div className="profile-line">
            <span>STATUS</span>
            <strong className="red-text">Active & Learning</strong>
          </div>
        </motion.div>

        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p>
            I'm a Computer Science student passionate about technology,
            programming and building creative digital experiences.
          </p>

          <p>
            My interests range from web development and artificial
            intelligence to Linux systems, automation and graphic design.
            I enjoy transforming ideas into practical projects and
            continuously exploring new technologies.
          </p>

          <p className="quote">
            "Every developer has a story. This is mine, and I'm still
            writing the next chapter."
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;