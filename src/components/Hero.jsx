import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const handleConnectClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="image-wrapper">
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgQb2QUhUyTiV_kQ7GmLkSwY8GyJ0ebVl9TPgShGIGzSlst7Dt20sL3h-xew9DToXa1mqe2LMTEGXrojVtJMUzLjZqm41zVyc_MLLE2AoIW_mbJZtu9eE6dz87laLfuZzaxYMuix8S3izK8kK2rO00F_gzlD3IfaeSfgzhtOpxxhe2McrDl7FvqCG5cRSk" 
                alt="Sumit Kumar - Web Developer"
                className="profile-image animate-float"
              />
              <div className="image-glow"></div>
            </div>
          </motion.div>

          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Hi, I'm <span className="gradient-text">Sumit Kumar</span>
            </motion.h1>
            
            <motion.div 
              className="brand-info"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="brand-name">PixelBloomWeb</h2>
              <p className="tagline">'Crafting Digital Experiences that Bloom with Creativity'</p>
            </motion.div>

            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              I transform ideas into elegant, functional, and AI-powered digital solutions.
            </motion.p>

            <motion.div 
              className="hero-cta"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button 
                className="btn-primary cta-button"
                onClick={handleConnectClick}
              >
                <MessageCircle size={20} />
                Let's Connect
                <ArrowRight size={18} />
              </button>
            </motion.div>

            <motion.div 
              className="quick-contact"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <a 
                href="mailto:pixelbloomweb07@gmail.com" 
                className="quick-link"
                title="Send Email"
              >
                <Mail size={20} />
              </a>
              <a 
                href="https://wa.me/919258673680" 
                target="_blank" 
                rel="noopener noreferrer"
                className="quick-link whatsapp"
                title="WhatsApp Chat"
              >
                <MessageCircle size={20} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="scroll-line"></div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;