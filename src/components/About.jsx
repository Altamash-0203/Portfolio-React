import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.15 },
  },
};

export const About = () => {
  const skills = {
    Languages: [ "JavaScript", "HTML5", "CSS3"],
    "Libraries & Frameworks": [
      "React.js",
      "Redux",
      "Tailwind",
      "Bootstrap",
      "Vite",
    ],
    Tools: ["Git", "Github","Vs Code", "Firebase","Postman"],
  };

  return (
    <motion.section
      id="about"
      className="about"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <motion.h2 variants={fadeInUp}>About Me</motion.h2>

      <div className="about-top">
        <motion.div 
            className="about-image-container" 
            variants={fadeInUp}
             whileHover={{ scale: 1.05, transition: { duration: 0.3, ease: "easeOut" } }}
        >
          <img src="Assets/about-me.jpeg" alt="Aditya" className="about-image" />
        </motion.div>

        <motion.div className="about-content" variants={fadeInUp}>
          <p>
  I am a BCA graduate with hands-on experience in front-end
   development and a growing knowledge of backend technologies. 
   Skilled in React.js, Redux, JavaScript, HTML, CSS, Firebase,
    and Tailwind CSS, focusing on interactive, responsive, and user-friendly web applications.
</p>
<p>
  My goal is to leverage my technical skills and problem-solving
   abilities to create scalable and impactful web solutions.
    I am eager to take on new challenges, learn continuously,
     and contribute to meaningful projects in web development
      and full-stack engineering.
</p>

        </motion.div>
      </div>

      <motion.div className="skills-box" variants={fadeInUp}>
        <h3>Skills</h3>
        <div className="skills-categories">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div key={index} className="skill-category" variants={fadeInUp}>
              <h4>{category}</h4>
              <div className="skills-grid">
                {items.map((skill, idx) => (
                  <motion.div key={idx} className="skill-item" variants={fadeInUp}>
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};