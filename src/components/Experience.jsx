import { motion } from "framer-motion";

const timelineData = [
{
  role: "Full-Stack Web Development (Learning)",
  company: "Masai School",
  date: "2025 – Present",
 description: "Learned HTML, CSS, JavaScript, and React.js by building real-world projects, and currently learning backend development with Node.js and MongoDB."
},
 {
  role: "Bachelor of Computer Applications (BCA)",
  company: "Swami Ramteerth Marathwada University, Nanded",
  date: "2022 – 2025",
  description: "Studied the basics of programming languages (C, C++, Python) and gained a strong theoretical foundation in computer science concepts including databases, operating systems, and networking."
}

,
  {
  role: "12th – Science",
  company: "Shivaji College, Udgir",
  date: "2021 – 2022",
  description: "Completed Higher Secondary Education in Science with 73%, building a strong base in logical thinking and analytical skills."
}
,
];

export const Experience = () => {
  return (
    <motion.section 
      id="experience" 
      className="experience"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2>Education</h2>
      <div className="timeline">
        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="timeline-dot"></div>
            <motion.div 
                className="timeline-content"
                 whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" , transition: {duration: .2}}}
            >
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-date">{item.date}</p>
              <p>{item.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};