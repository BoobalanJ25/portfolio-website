import PageTransition from '../components/PageTransition';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Pages.css';

const Projects = () => {
  const projects = [
    {
      title: 'InspiraNet – Alumni Connection Platform',
      description: 'A full-stack web platform that connects students and alumni for networking, mentorship, and career opportunities.',
      github: 'https://github.com/BoobalanJ25/InspiraNet-1',
      live: 'https://inspiranet.onrender.com/'
    },
    {
      title: 'Safety Measures in Construction Site',
      description: 'An AI-based safety monitoring system designed to improve worker safety at construction sites. Detects safety violations and helps reduce accidents using intelligent monitoring techniques.',
      github: 'https://github.com/BoobalanJ25/saftey-vest-alert',
      live: null
    },
    {
      title: 'ERP Website',
      description: 'A business management web application developed to handle daily operations and organizational workflows. Features modules for data management, administration, and efficient process tracking.',
      github: 'https://github.com/BoobalanJ25/Charan_Traders',
      live: 'https://charantraders.onrender.com/'
    }
  ];

  return (
    <PageTransition>
      <section id="projects" className="section-container" data-section="projects">
        <h2 className="section-title">
          My <span className="text-gradient">Projects</span>
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-links">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-outline project-btn"
                  >
                    <FaGithub size={18} /> View Code
                  </a>
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary project-btn"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
