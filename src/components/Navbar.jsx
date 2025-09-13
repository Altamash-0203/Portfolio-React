import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Sling as Hamburger } from "hamburger-react";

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

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Close navbar when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Logo */}
      <motion.div
        className="logo"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Portfolio
      </motion.div>

      {/* Hamburger Icon */}
      <div className="hamburger-wrapper">
        <Hamburger toggled={isOpen} toggle={setIsOpen} color="#e2e8f0" />
      </div>

      {/* Navigation Links */}
      <motion.ul
        className={`nav-links ${isOpen ? "open" : ""}`}
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {[
          { id: "home", label: "Home" },
          { id: "projects", label: "Projects" },
          { id: "about", label: "About" },
          { id: "contact", label: "Contact" },
        ].map((link) => (
          <motion.li
            key={link.id}
            variants={fadeInUp}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(false)} // Close menu on click
          >
            <a href={`#${link.id}`}>{link.label}</a>
          </motion.li>
        ))}
      </motion.ul>
    </motion.nav>
  );
};
