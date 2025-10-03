import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Layers, 
  Server, 
  Brain, 
  Zap, 
  Database,
  Smartphone,
  Palette
} from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code size={24} />,
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 92 },
        { name: "JavaScript", level: 90 },
        { name: "React.js", level: 88 },
        { name: "Next.js", level: 85 }
      ]
    },
    {
      title: "Backend & APIs",
      icon: <Server size={24} />,
      skills: [
        { name: "Node.js", level: 82 },
        { name: "API Integration", level: 88 },
        { name: "Database Design", level: 78 },
        { name: "Authentication", level: 85 }
      ]
    },
    {
      title: "AI & Automation",
      icon: <Brain size={24} />,
      skills: [
        { name: "Python", level: 80 },
        { name: "OpenAI APIs", level: 85 },
        { name: "LangChain", level: 75 },
        { name: "TensorFlow Basics", level: 70 },
        { name: "Automation", level: 88 }
      ]
    }
  ];

  const tools = [
    { name: "Git & GitHub", icon: "🔧" },
    { name: "VS Code", icon: "💻" },
    { name: "Figma", icon: "🎨" },
    { name: "Postman", icon: "📡" },
    { name: "Docker", icon: "🐳" },
    { name: "Vercel", icon: "⚡" }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            AI-relevant programming & web development skills that power modern digital solutions
          </p>
        </motion.div>

        <div className="skills-content">
          <div className="skills-grid">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="skill-category glass"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3 className="category-title">{category.title}</h3>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="skill-item"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1 
                      }}
                      viewport={{ once: true }}
                    >
                      <div className="skill-info">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-progress"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1.5, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="tools-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="tools-title">Tools & Technologies</h3>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <motion.div
                  key={index}
                  className="tool-item glass"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <span className="tool-icon">{tool.icon}</span>
                  <span className="tool-name">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="specializations"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="specialization-grid">
              <div className="specialization-item">
                <Smartphone className="spec-icon" />
                <h4>Responsive Design</h4>
                <p>Mobile-first approach ensuring perfect experiences across all devices</p>
              </div>
              <div className="specialization-item">
                <Zap className="spec-icon" />
                <h4>Performance Optimization</h4>
                <p>Lightning-fast loading times and smooth user interactions</p>
              </div>
              <div className="specialization-item">
                <Palette className="spec-icon" />
                <h4>UI/UX Design</h4>
                <p>Human-centered design that feels natural and intuitive</p>
              </div>
              <div className="specialization-item">
                <Database className="spec-icon" />
                <h4>Full-Stack Solutions</h4>
                <p>End-to-end development from concept to deployment</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;