import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MessageCircle, 
  Instagram, 
  Send, 
  Copy, 
  CheckCircle,
  MapPin,
  Clock
} from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');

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
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus(type);
      setTimeout(() => setCopyStatus(''), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "pixelbloomweb07@gmail.com",
      action: () => copyToClipboard("pixelbloomweb07@gmail.com", "email"),
      actionText: copyStatus === "email" ? "Copied!" : "Click to copy",
      color: "#ea4335"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "WhatsApp",
      value: "+91 9258673680",
      action: () => window.open("https://wa.me/919258673680", "_blank"),
      actionText: "Click to chat",
      color: "#25d366"
    },
    {
      icon: <Instagram size={24} />,
      title: "Instagram", 
      value: "@sumit.pixelbloom.web07",
      action: () => window.open("https://instagram.com/sumit.pixelbloom.web07", "_blank"),
      actionText: "Follow me",
      color: "#e4405f"
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Let's Connect</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Ready to bring your ideas to life? Let's discuss your next project and create something amazing together.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div 
            className="contact-methods"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="methods-title">Get in Touch</h3>
            
            <div className="methods-list">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  className="contact-method glass"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="method-icon" style={{ color: method.color }}>
                    {method.icon}
                  </div>
                  
                  <div className="method-content">
                    <h4 className="method-title">{method.title}</h4>
                    <p className="method-value">{method.value}</p>
                    <button 
                      className="method-action"
                      onClick={method.action}
                      style={{ color: method.color }}
                    >
                      {method.actionText}
                      {copyStatus === method.title.toLowerCase() ? 
                        <CheckCircle size={16} /> : 
                        <Copy size={16} />
                      }
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="location-info glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="location-icon">
                <MapPin size={24} />
              </div>
              <div className="location-content">
                <h4>Based in</h4>
                <p>India</p>
                <span className="availability">Available for remote work worldwide</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="form-wrapper glass">
              <h3 className="form-title">Send a Message</h3>
              
              <form 
                onSubmit={handleSubmit} 
                className="contact-form"
                method="POST"
                action="https://formspree.io/f/xwprbbbk"
              >
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    placeholder="Tell me about your project, goals, timeline, or any questions you have..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="submit-btn btn-primary"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div 
                    className="form-status success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CheckCircle size={20} />
                    Message sent successfully!
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div 
                    className="form-status error"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Failed to send message, please try again.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="contact-footer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-content glass">
            <h3>Ready to start something great?</h3>
            <p>
              I'm always excited to work on new projects and collaborate with amazing people. 
              Whether you have a clear vision or just an idea, let's discuss how we can bring it to life.
            </p>
            <div className="response-time">
              <Clock size={16} />
              <span>Usually responds within 24 hours</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;