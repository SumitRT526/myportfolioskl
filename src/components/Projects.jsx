import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Compresszy (Photo Compress Tool)",
      description: "Advanced photo compression tool with batch processing capabilities. Features smart compression algorithms, format conversion, and real-time preview for optimal file size reduction without quality loss.",
      image: "https://images.unsplash.com/photo-1484807352052-23338990c6c6?w=600&h=400&fit=crop&crop=center",
      tags: ["React", "Canvas API", "JavaScript", "WebWorkers", "PWA"],
      featured: true
    },
    {
      id: 2,
      title: "Narayan Coaching Center (Education Website)",
      description: "Complete educational website for a coaching institute featuring course management, student portal, online assignments, and interactive learning modules with responsive design.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&crop=center",
      tags: ["React", "Node.js", "MongoDB", "Express", "JWT"],
      featured: true
    },
    {
      id: 3,
      title: "Live Cricket Check Score (Sports App / Tool)",
      description: "Real-time cricket score tracking application with live commentary, player statistics, match schedules, and push notifications for cricket enthusiasts.",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=400&fit=crop&crop=center",
      tags: ["React Native", "API Integration", "Firebase", "Real-time DB"],
      featured: true
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Showcasing innovative solutions that blend creativity with cutting-edge technology
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="featured-project glass"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="cta-content glass">
            <h3>Want to see more?</h3>
            <p>These are just a few highlights. I have many more projects in my portfolio.</p>
            <a href="#contact" className="btn-primary">
              Let's Discuss Your Project
              <ExternalLink size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;