import { useState } from 'react';
import '../styles/ProjectCard.css';

function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="project-card">
      <div className="project-image-container">
        {!imageError ? (
          <img 
            src={project.image || '/projects/placeholder.jpg'} 
            alt={project.title}
            onError={() => setImageError(true)}
            className="project-image"
          />
        ) : (
          <div className="project-image project-placeholder">
            <span className="placeholder-text">{project.title[0]}</span>
          </div>
        )}
      </div>
      
      <div className="project-info">
        {project.meta && (
          <div className="project-meta meta-text">{project.meta}</div>
        )}
        <h3 className="project-title calligraphic">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        
        <div className="project-tech">
          {project.tech.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        
        <a 
          href={project.githubLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="project-link"
        >
          <span>View Repository</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;