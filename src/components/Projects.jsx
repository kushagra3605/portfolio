import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useState } from "react";

import { personalInfo, projects } from "../data/portfolioData";

function Projects() {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p>03 / MISSIONS</p>

        <h2>
          FEATURED <span>PROJECTS</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
          >
            <div
              className={`project-card-inner ${
                openProject === project.id ? "is-flipped" : ""
              }`}
            >
              <div className="project-card-face project-card-front">
                <div className="project-top">
                  <span className="mission-number">
                    MISSION {project.id}
                  </span>

                  <div className="project-actions">
                    <a
                      className="project-github"
                      href={project.github || personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open GitHub for ${project.title}`}
                    >
                      <FaGithub size={21} />
                    </a>

                    <button
                      className="project-toggle"
                      type="button"
                      aria-label={`Show details for ${project.title}`}
                      aria-expanded={openProject === project.id}
                      onClick={() =>
                        setOpenProject(
                          openProject === project.id ? null : project.id,
                        )
                      }
                    >
                      <ArrowUpRight size={24} />
                    </button>
                  </div>
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>

                <p className="project-summary">{project.summary}</p>

                {project.achievement && (
                  <div className="achievement-badge">
                    🏆 {project.achievement}
                  </div>
                )}

                <div className="project-progress" aria-label="Project progress">
                  <motion.div
                    className="project-progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: 0.35 + index * 0.1,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>

              <div className="project-card-face project-card-back">
                <div className="project-top">
                  <span className="mission-number">
                    PROJECT DETAILS
                  </span>

                  <button
                    className="project-toggle"
                    type="button"
                    aria-label={`Hide details for ${project.title}`}
                    aria-expanded={openProject === project.id}
                    onClick={() => setOpenProject(null)}
                  >
                    <ArrowUpRight size={24} />
                  </button>
                </div>

                <ul className="project-description">
                  {project.description.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                <p className="technologies-label">Technologies Used:</p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;