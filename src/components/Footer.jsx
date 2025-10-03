import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  ArrowUp, 
  Instagram,
  Mail,
  MessageCircle,
  Send,
  CheckCircle
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xwprbbbk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus(null), 5000);
      }
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      icon: <Instagram size={20} />,
      href: "https://instagram.com/sumit.pixelbloom.web07",
      label: "Instagram"
    },
    {
      icon: <MessageCircle size={20} />,
      href: "https://wa.me/919258673680",
      label: "WhatsApp"
    },
    {
      icon: <Mail size={20} />,
      href: "mailto:pixelbloomweb07@gmail.com",
      label: "Email"
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="brand-name gradient-text">PixelBloomWeb</h3>
            <p className="brand-tagline">Crafting Digital Experiences that Bloom with Creativity</p>
          </motion.div>

          <motion.div 
            className="footer-links"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="link-group">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a 
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('#home');
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('#projects');
                    }}
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('#contact');
                    }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Quick Contact</h4>
              <form 
                onSubmit={handleSubmit}
                className="footer-contact-form"
                action="https://formspree.io/f/xwprbbbk"
                method="POST"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="3"
                  required
                ></textarea>
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send size={16} />
                      Send
                    </>
                  )}
                </button>
                {submitStatus === 'success' && (
                  <div className="form-status success">
                    <CheckCircle size={16} />
                    Message sent successfully!
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="form-status error">
                    Failed to send message. Please try again.
                  </div>
                )}
              </form>
            </div>

            <div className="link-group">
              <h4>Social Media</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    title={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="copyright">
            <p>
              © 2025 PixelBloomWeb | Built with{' '}
              <Heart size={16} className="heart-icon" />{' '}
              by Sumit Kumar
            </p>
          </div>

          <motion.button
            className="scroll-to-top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;