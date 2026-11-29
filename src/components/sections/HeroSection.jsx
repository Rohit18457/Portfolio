import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Mail, Download, ArrowRight, Rocket } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import './HeroSection.css';

const TypeWriter = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const isWordComplete = subIndex === words[index].length && !reverse;
    const isWordCleared = subIndex === 0 && reverse;

    const delay = isWordComplete ? 1200 : isWordCleared ? 250 : reverse ? 50 : 120;

    const timeout = setTimeout(() => {
      if (isWordComplete) {
        setReverse(true);
      } else if (isWordCleared) {
        setReverse(false);
        setIndex((prev) => (prev + 1) % words.length);
      } else {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  useEffect(() => {
    const timeout = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  return (
    <span className="typewriter text-gradient">
      {words[index].substring(0, subIndex)}
      <span className={blink ? 'cursor-blink' : 'cursor-hide'}>|</span>
    </span>
  );
};

const HeroSection = () => {
  const [isRocketLaunching, setIsRocketLaunching] = useState(false);

  const words = [
    "Generative AI Solutions",
    "Autonomous AI Agents",
    "Async RAG Pipelines",
    "High-Performance Interfaces"
  ];

  const handleHireMe = () => {
    setIsRocketLaunching(true);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => setIsRocketLaunching(false), 2000);
  };

  return (
    <section id="home" className="hero-section flex-center">
      <div className="container hero-container">
        
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="greeting">Hi, I'm</p>
          <h1 className="hero-title">
            ROHIT<br/>SURYAWANSHI
          </h1>
          
          <div className="hero-subtitle">
            <span className="text-gradient" style={{fontSize: '1.5rem', fontWeight: 'bold'}}>Software Engineer</span>
            <br />
            <span style={{fontSize: '1rem', marginTop: '8px', display: 'block', color: 'var(--text-secondary)'}}>
              Specializing in <TypeWriter words={words} />
            </span>
          </div>
          
          <p className="hero-desc">
            Passionate about architecting asynchronous RAG pipelines, autonomous AI coding agents, scalable Python backends, and intuitive high-performance interfaces to solve complex real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#resume" className="btn btn-glass">
              Download Resume <Download size={18} />
            </a>
            <button type="button" className="btn btn-icon hire-btn" onClick={handleHireMe}>
              {isRocketLaunching ? <Rocket size={20} className="rocket-launch" /> : <Mail size={20} />}
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-card glass-card">
              <h3 className="text-gradient">350+</h3>
              <p>DSA Problems</p>
            </div>
            <div className="stat-card glass-card">
              <h3 className="text-gradient">5</h3>
              <p>Major Projects</p>
            </div>
            <div className="stat-card glass-card">
              <h3 className="text-gradient">6</h3>
              <p>Certifications</p>
            </div>
            <div className="stat-card glass-card">
              <h3 className="text-gradient">1</h3>
              <p>Internships</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="profile-wrapper large glass-card">
            <img 
              src="/profile.jpeg" 
              alt="Rohit Suryawanshi" 
              className="profile-img" 
            />
            <div className="status-badge glass">
              <span className="pulse-dot"></span> Available for Hire
            </div>
          </div>
          <div className="social-links hero-socials">
            <a href="https://github.com/Rohit18457" target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="social-icon glass"><Github size={20}/></a>
            <a href="https://www.linkedin.com/in/rohit-suryawanshi-dev" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="social-icon glass"><Linkedin size={20}/></a>
            <a href="https://leetcode.com/u/Rohit_Suryawanshi18457/" target="_blank" rel="noreferrer" aria-label="LeetCode Profile" className="social-icon glass"><Code2 size={20}/></a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
