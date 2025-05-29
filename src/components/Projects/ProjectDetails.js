// src/components/Projects/ProjectDetails.js
import React from 'react';
import { FaGithubAlt, FaTimes } from 'react-icons/fa';
import { ImRocket } from 'react-icons/im';
import './ProjectDetails.css';

export default function ProjectDetails({ project, onClose }) {
  if (!project) return null;

  const { name, github, deployment, tools, imgPath, description, featured } = project;

  return (
    <div className="project-details-overlay">
      <div className="project-details-panel">
        {/* Close Button */}
        <button 
          className="close-button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <FaTimes />
        </button>

        {/* Project Image */}
        {imgPath && (
          <div className="project-image-container">
            <img
              className="project-image"
              src={`./assets/projects/${imgPath}`}
              alt={`${name} screenshot`}
            />
          </div>
        )}

        {/* Project Header */}
        <div className="project-header">
          <h3 className="project-title">{name}</h3>
          {featured && (
            <span className="featured-badge-detail">Featured Project</span>
          )}
        </div>

        {/* Project Description */}
        <div className="project-description">
          <p>{description}</p>
        </div>

        {/* Technologies Used */}
        <div className="project-technologies">
          <h4>Technologies Used:</h4>
          <div className="tech-tags">
            {tools.map((tool, index) => (
              <span key={index} className="tech-tag">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Project Links */}
        <div className="project-links">
          <a
            href={`https://github.com/mpityo/${github}`}
            className="project-link github-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source code on GitHub"
          >
            <FaGithubAlt />
            <span>View Code</span>
          </a>
          
          {deployment && (
            <a
              href={deployment}
              className="project-link deploy-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View live deployment"
            >
              <ImRocket />
              <span>Live Demo</span>
            </a>
          )}
        </div>

        {/* Additional Project Info (Optional) */}
        <div className="project-meta">
          <div className="meta-item">
            <strong>Repository:</strong> 
            <span>{github}</span>
          </div>
          {deployment && (
            <div className="meta-item">
              <strong>Status:</strong> 
              <span className="status-live">Live</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}