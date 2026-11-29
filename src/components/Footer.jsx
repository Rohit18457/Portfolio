import { Link } from 'react-router-dom';
import { Code2, Mail, Terminal } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="logo text-gradient">Rohit.dev</span>
          <p className="footer-tagline">
            Building Generative AI, Agentic Systems & Full-Stack Applications.
          </p>
        </div>

        <div className="footer-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#achievements">Certificates</a>
          <a href="#contact">Contact</a>
          <Link to="/terminal" className="footer-term-link">
            <Terminal size={14} /> Terminal
          </Link>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/Rohit18457" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-icon glass">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/rohit-suryawanshi-dev" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-icon glass">
            <Linkedin size={18} />
          </a>
          <a href="https://leetcode.com/u/Rohit_Suryawanshi18457/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="social-icon glass">
            <Code2 size={18} />
          </a>
          <a href="mailto:rohitsuryawanshi775682@gmail.com" aria-label="Email" className="social-icon glass">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Rohit Suryawanshi. All rights reserved.</span>
        <span className="footer-shortcut">
          Press <kbd>Ctrl</kbd> + <kbd>K</kbd> for quick navigation
        </span>
      </div>
    </footer>
  );
};

export default Footer;
