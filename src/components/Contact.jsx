import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">05 / CONNECT</p>

        <h2>
          THE NEXT CHAPTER
          <br />
          <span>STARTS HERE.</span>
        </h2>

        <p>
          Have an idea, project, or opportunity?
          Let's create something amazing together.
        </p>

        <p className="contact-address">
          <MapPin size={16} aria-hidden="true" />
          <span>Hazaribagh, Jharkhand, India</span>
        </p>

        <div className="social-links">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub size={24} />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin size={24} />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            title="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;