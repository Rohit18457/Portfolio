import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Home } from 'lucide-react';
import './TerminalPage.css';

const TerminalPage = () => {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to Rohit.dev Terminal v1.0.0' },
    { type: 'system', text: 'Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const navigate = useNavigate();

  const commands = {
    help: () => [
      'Available commands:',
      '  help      - Show this help message',
      '  projects  - List my featured projects',
      '  skills    - List my technical skills',
      '  resume    - Download my resume',
      '  contact   - Show contact information',
      '  clear     - Clear the terminal',
      '  home      - Go back to the main portfolio',
      '  whoami    - About me'
    ],
    whoami: () => [
      'Rohit Suryawanshi',
      'Computer Science Student & Software Engineer.',
      'Building Generative AI, Agentic Systems, Async RAG Pipelines, and Full-Stack Apps.'
    ],
    projects: () => [
      '1. Async RAG Pipeline (Python, FastAPI, Redis/Valkey, RQ, Qdrant, Groq, Docker)',
      '2. AutoCodeX — Autonomous AI Coding Agent (Python, Groq/Qwen, Pydantic v2, ReAct)',
      '3. Smart Crop Advisory System (Machine Learning, Python, React)',
      '4. AI Chatbot for Student Assistance (Generative AI, React, Prompt Engineering)',
      '5. PCB Defect Detection System (Computer Vision, Python, Deep Learning)'
    ],
    skills: () => [
      'Languages: Python, JavaScript, C++',
      'Web & APIs: React, FastAPI, HTML, CSS',
      'AI & Agents: LangChain, RAG Pipelines, Generative AI, AI Agents, Prompt Engineering, Groq, Sentence Transformers',
      'Databases & Queues: Qdrant, Redis / Valkey, MongoDB, MySQL',
      'Tools & DevOps: Docker, Docker Compose, RQ, Pydantic v2, Git & GitHub',
      'Core CS: DSA, OOP, DBMS, OS, Computer Networks'
    ],
    contact: () => [
      'Email: rohitsuryawanshi775682@gmail.com',
      'Phone: +91 7756822035',
      'LinkedIn: linkedin.com/in/rohit-suryawanshi-dev',
      'GitHub: github.com/Rohit18457'
    ],
    resume: () => [
      'Downloading resume...',
      <a href="/resume.pdf" download className="terminal-link">Click here if download does not start automatically</a>
    ],
    clear: () => [],
    home: () => {
      navigate('/');
      return ['Redirecting to home...'];
    }
  };

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (trimmedCmd === '') return;

    if (trimmedCmd === 'clear') {
      setHistory([]);
      return;
    }

    let output = [];
    if (commands[trimmedCmd]) {
      output = commands[trimmedCmd]();
    } else {
      output = [`Command not found: ${trimmedCmd}. Type "help" for available commands.`];
    }

    setHistory(prev => [
      ...prev,
      { type: 'user', text: `guest@rohit.dev:~$ ${cmd}` },
      ...output.map(text => ({ type: 'output', text }))
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="terminal-page">
      <div className="terminal-header glass">
        <div className="term-buttons">
          <span className="term-btn close" onClick={() => navigate('/')}></span>
          <span className="term-btn min"></span>
          <span className="term-btn max"></span>
        </div>
        <div className="term-title">
          <Terminal size={14} /> bash - rohit.dev
        </div>
        <button className="term-home-btn" onClick={() => navigate('/')}>
          <Home size={14} /> Home
        </button>
      </div>
      
      <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
        {history.map((entry, i) => (
          <div key={i} className={`term-entry ${entry.type}`}>
            {entry.text}
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="term-input-line">
          <span className="term-prompt">guest@rohit.dev:~$ </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="term-input"
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
        </form>
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default TerminalPage;
