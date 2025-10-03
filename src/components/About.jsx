import React from 'react';
import { motion } from 'framer-motion';
import { Code, Sparkles, Brain, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Modern Development",
      description: "Cutting-edge web technologies"
    },
    {
      icon: <Brain size={24} />,
      title: "AI Integration",
      description: "Intelligent solutions"
    },
    {
      icon: <Sparkles size={24} />,
      title: "Creative Design",
      description: "Unique user experiences"
    },
    {
      icon: <Heart size={24} />,
      title: "Human-Centered",
      description: "Authentic & natural feel"
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="text-content glass">
              <p className="about-intro">
                Hello! I'm <strong className="gradient-text">Sumit Kumar</strong>, a passionate web developer 
                who specializes in creating <em>human-like, natural digital experiences</em> that feel 
                authentic and engaging.
              </p>
              
              <p className="about-description">
                As the creative mind behind <strong>PixelBloomWeb</strong>, I blend modern web technologies 
                with AI-powered solutions to craft digital experiences that truly bloom with creativity. 
                My approach focuses on building websites and applications that not only look stunning 
                but also feel intuitive and natural to use.
              </p>

              <p className="about-passion">
                I believe in the power of technology to create meaningful connections between brands 
                and their audiences. Every project I work on is an opportunity to push the boundaries 
                of what's possible on the web, combining innovative functionality with beautiful, 
                accessible design.
              </p>

              <div className="personal-touch">
                <p>
                  When I'm not coding, you'll find me exploring the latest AI tools, contributing to 
                  open-source projects, or experimenting with new design trends that inspire my work.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-highlights"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="highlights-grid">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="highlight-card glass"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="highlight-icon">
                    {item.icon}
                  </div>
                  <h3 className="highlight-title">{item.title}</h3>
                  <p className="highlight-description">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="stats-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number gradient-text">50+</div>
                  <div className="stat-label">Projects Completed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number gradient-text">2+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number gradient-text">100%</div>
                  <div className="stat-label">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;