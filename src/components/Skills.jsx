import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading">
        <p>02 / POWER SYSTEM</p>

        <h2>
          SKILLS & <span>ABILITIES</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <motion.div
            className="skill-category"
            key={category.category}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >
            <div className="skill-number">
              0{index + 1}
            </div>

            <h3>{category.category}</h3>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;