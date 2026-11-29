import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Terminal, User, Code, FileText, Mail, Trophy, Map, GraduationCap, Code2 } from 'lucide-react';
import './CommandPalette.css';

const CommandPalette = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const commands = useMemo(() => {
    const scrollToSection = (id) => {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    return [
      { id: 'home', title: 'Home', icon: <User size={18} />, action: () => { navigate('/'); window.scrollTo(0, 0); } },
      { id: 'terminal', title: 'Developer Terminal', icon: <Terminal size={18} />, action: () => navigate('/terminal') },
      { id: 'about', title: 'About Me', icon: <User size={18} />, action: () => scrollToSection('about') },
      { id: 'academics', title: 'Academic Background', icon: <GraduationCap size={18} />, action: () => scrollToSection('academics') },
      { id: 'skills', title: 'Technical Skills', icon: <Code size={18} />, action: () => scrollToSection('skills') },
      { id: 'projects', title: 'Featured Projects', icon: <Code size={18} />, action: () => scrollToSection('projects') },
      { id: 'achievements', title: 'Achievements & Certifications', icon: <Trophy size={18} />, action: () => scrollToSection('achievements') },
      { id: 'profiles', title: 'Coding Profiles', icon: <Code2 size={18} />, action: () => scrollToSection('profiles') },
      { id: 'journey', title: 'My Journey', icon: <Map size={18} />, action: () => scrollToSection('journey') },
      { id: 'resume', title: 'Resume', icon: <FileText size={18} />, action: () => scrollToSection('resume') },
      { id: 'contact', title: 'Contact', icon: <Mail size={18} />, action: () => scrollToSection('contact') },
    ];
  }, [navigate]);

  const filteredCommands = useMemo(
    () => commands.filter(cmd => cmd.title.toLowerCase().includes(search.toLowerCase())),
    [commands, search]
  );

  const clampedActiveIndex = filteredCommands.length > 0
    ? Math.min(activeIndex, filteredCommands.length - 1)
    : 0;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => document.getElementById('command-input')?.focus(), 100);
    }
  }, [isOpen]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setActiveIndex(0);
  };

  const handleClose = () => {
    setSearch('');
    setActiveIndex(0);
    onClose();
  };

  const handleCommand = (action) => {
    action();
    handleClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
      return;
    }
    if (filteredCommands.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(filteredCommands[clampedActiveIndex].action);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="command-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div 
            className="command-palette glass-card"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            onKeyDown={handleKeyDown}
          >
            <div className="command-header">
              <input 
                id="command-input"
                type="text" 
                placeholder="Type a command or search..." 
                value={search}
                onChange={handleSearchChange}
              />
            </div>
            <div className="command-list">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, index) => (
                  <button 
                    key={cmd.id} 
                    type="button"
                    className={`command-item ${index === clampedActiveIndex ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleCommand(cmd.action)}
                  >
                    <span className="cmd-icon">{cmd.icon}</span>
                    <span>{cmd.title}</span>
                  </button>
                ))
              ) : (
                <div className="command-empty">No results found.</div>
              )}
            </div>
            <div className="command-footer">
              <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
              <span><kbd>Enter</kbd> to select</span>
              <span><kbd>Esc</kbd> to close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
