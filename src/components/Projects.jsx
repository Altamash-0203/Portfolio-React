import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Projects = () => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>
      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >

       
        <a
          href="https://fundbook-easy-fundraising.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <motion.div
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="project-image"
              style={{
                backgroundImage: "url(Assets/FundBookLogo.png)",
              }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            />
            <h3>Fundbook Crowdfunding Platform</h3>
            <p>
             A web application where users can raise campaigns, 
             collect funds, comment, and see live donor updates.
            </p>
            <div className="project-tech">
              <span>React</span>
              <span>Firebase</span>
              <span>Tailwind css</span>
            </div>
          </motion.div>
        </a>



        <a
          href="https://book-donalds.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <motion.div
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="project-image"
              style={{
                backgroundImage: "url('Assets/club-logo.png')",
              }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            />
            <h3>BookDonals – Book Club Platform</h3>
            <p>
              A platform where users can explore top books, 
              join or create book clubs, and chat with members.
            </p>
            <div className="project-tech">
              <span>React</span>
              <span>Firebase</span>
              <span>Tailwind css</span>
            </div>
          </motion.div>
        </a>




        <a
          href="https://the-creation-buzz.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <motion.div
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="project-image"
              style={{
                backgroundImage: "url('Assets/home.png')",
              }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            />
            <h3>Creation Buzz – Social Media Content Scheduler</h3>
            <p>
               A web app where users can create and schedule posts, 
               publish a single photo to multiple social media accounts
            </p>
            <div className="project-tech">
              <span>Html</span>
              <span>Css</span>
              <span>Javascript</span>
              <span>Firebase</span>
            </div>
          </motion.div>
        </a>

        <a
          href="https://movie-info-webapp.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <motion.div
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="project-image"
              style={{
                backgroundImage: "url('Assets/Screenshot 2025-09-13 170749.png')",
              }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            />
            <h3>Movie Information Web App</h3>
            <p>
              A dynamic web application that allows users to search 
              for movies and view real-time information using the OMDb API.
            </p>
            <div className="project-tech">
              <span>Html</span>
              <span>Css</span>
              <span>Javascript</span>
              <span>API</span>
            </div>
          </motion.div>
        </a>

      </motion.div>
    </motion.section>
  );
};
