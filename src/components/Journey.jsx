import { motion } from "framer-motion";
import { journey } from "../data/portfolioData";

function Journey() {
  return (
    <section id="journey" className="section journey-section">
      <div className="section-heading">
        <p>04 / THE TRAINING ARC</p>

        <h2>
          MY <span>JOURNEY</span>
        </h2>
      </div>

      <div className="timeline">
        {journey.map((item, index) => (
          <motion.div
            className="timeline-item"
            key={item.year}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -40 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="timeline-year">
              {item.year}
            </div>

            <div className="timeline-content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Journey;