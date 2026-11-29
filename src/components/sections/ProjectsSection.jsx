import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Target, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import './ProjectsSection.css';

const ProjectsSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const projects = [
    {
      title: "Async RAG Pipeline",
      category: "RAG Architecture",
      desc: "An asynchronous document-based AI question-answering system that offloads retrieval and LLM inference to background workers for scalable, non-blocking query processing.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: ["Python", "FastAPI", "Redis/Valkey", "RQ", "Qdrant", "Sentence Transformers", "Groq", "Docker", "Docker Compose"],
      architecture: "Client → FastAPI → Redis/Valkey Queue → RQ Worker → Qdrant Retrieval + Groq LLM → Answer",
      features: [
        "Non-blocking job submission returning instant job_id & status polling",
        "Distributed Redis/Valkey queue with RQ background workers",
        "Vector similarity search via Qdrant & Sentence Transformers + Groq generation"
      ],
      challenges: "Decoupling heavy embedding retrieval and LLM inference from HTTP request lifecycles using reliable background queues.",
      learnings: "Mastered asynchronous task orchestration, containerized multi-service setup with Docker Compose, and production RAG patterns.",
      github: "https://github.com/Rohit18457/async-rag-pipeline",
      demo: null
    },
    {
      title: "AutoCodeX — Autonomous AI Coding Agent",
      category: "Agentic AI",
      desc: "A CLI-based autonomous AI coding agent powered by a ReAct loop that plans engineering tasks, calls filesystem and shell tools, observes outputs, and verifies results with built-in safety guardrails.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: ["Python", "Groq (Qwen)", "Pydantic v2", "ReAct Architecture", "Tool Calling", "Requests"],
      architecture: "CLI Task → ReAct Reasoning → Structured Tool Call → Execute & Observe → Verify Loop",
      features: [
        "Autonomous file/directory exploration, code creation, editing, and test execution",
        "Structured tool calling validated with Pydantic v2 schemas",
        "Human-in-the-loop approval for risky commands/overwrites, Git push prevention & max-step protection"
      ],
      challenges: "Designing reliable tool-call schemas and strict safety boundaries so autonomous execution stays predictable and safe.",
      learnings: "Deepened expertise in agentic ReAct loops, deterministic tool validation, and human-in-the-loop CLI safety mechanisms.",
      github: "https://github.com/Rohit18457/autocodex",
      demo: null
    },
    {
      title: "Smart Crop Advisory System",
      category: "Machine Learning",
      desc: "An intelligent system that recommends the most suitable crops to grow based on soil, weather, and other environmental factors.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: ["Machine Learning", "Python", "React"],
      features: ["Predictive Analysis", "Weather Integration", "User-friendly Dashboard"],
      challenges: "Integrating multiple datasets and achieving high accuracy with the ML model.",
      learnings: "Gained hands-on experience in building and deploying ML models within full-stack applications.",
      github: "https://github.com/Rohit18457/Smart-Crop-Advisory-System",
      demo: "https://smart-crop-advisory-system-snowy.vercel.app/"
    },
    {
      title: "AI Chatbot for Student Assistance",
      category: "Generative AI",
      desc: "An interactive AI chatbot designed to help students with their queries, study material, and academic guidance.",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: ["Generative AI", "React", "Prompt Engineering"],
      features: ["Natural Language Processing", "Contextual Responses", "Instant Support"],
      challenges: "Fine-tuning prompts to provide accurate, educational, and safe responses.",
      learnings: "Deepened knowledge in prompt engineering and conversational UI design.",
      github: "https://github.com/Rohit18457/studybuddy-ai-77",
      demo: "https://studybuddy-ai-77.vercel.app/auth"
    },
    {
      title: "PCB Defect Detection System",
      category: "Computer Vision",
      desc: "A computer vision based application to automatically detect and classify defects on Printed Circuit Boards.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: ["Computer Vision", "Python", "Deep Learning"],
      features: ["Real-time Detection", "Defect Classification", "High Accuracy Model"],
      challenges: "Handling variations in lighting and PCB orientations during image processing.",
      learnings: "Improved proficiency in OpenCV, CNNs, and image augmentation techniques.",
      github: "https://github.com/Rohit18457/PCB-Defect-Detection-and-Classification-System-Rohit-Suryawanshi",
      demo: null
    }
  ];

  const toggleDetails = (idx) => {
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
          <p className="section-subtitle">AI systems, agentic workflows, and full-stack applications I've built.</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <motion.div 
                key={project.title} 
                className="project-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                  <span className="project-category-badge glass">{project.category}</span>
                  <div className="project-links-overlay">
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`} className="glass">
                      <Github size={20} />
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} Live Demo`} className="glass">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>

                  {project.architecture && (
                    <div className="project-arch glass">
                      <span className="arch-label">Flow:</span> {project.architecture}
                    </div>
                  )}
                  
                  <div className="project-tech">
                    {project.tech.map((t, i) => (
                      <span key={i} className="tech-tag glass">{t}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer" className="project-action-btn glass">
                      <Github size={16} /> Source Code
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="project-action-btn project-demo-btn">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                    <button 
                      type="button" 
                      className="project-action-btn glass project-details-toggle"
                      onClick={() => toggleDetails(idx)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? (
                        <>Hide Details <ChevronUp size={16} /></>
                      ) : (
                        <>Highlights <ChevronDown size={16} /></>
                      )}
                    </button>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        className="project-details-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="detail-block">
                          <h5><Layers size={15} /> Key Features</h5>
                          <ul>
                            {project.features.map((feat, i) => (
                              <li key={i}>{feat}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="detail-block">
                          <h5><Target size={15} /> Challenge</h5>
                          <p>{project.challenges}</p>
                        </div>
                        <div className="detail-block">
                          <h5><BookOpen size={15} /> Key Learning</h5>
                          <p>{project.learnings}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
