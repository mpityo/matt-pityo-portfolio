import React, { useState } from 'react';
import Scene from '../Three/Scene';
import ProjectCard3D from './ProjectCard3D';
import ProjectDetails from './ProjectDetails';
import { projectsData } from '../../utils/projectData';

export default function Projects3D() {
  const [selectedProject, setSelectedProject] = useState(null);

  const getProjectPosition = (index, total) => {
    const angle = (index / total) * Math.PI * 2;
    const radius = 5;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle) * 0.5,
      Math.sin(angle) * radius
    ];
  };

  return (
    <div className="projects-3d-container">
      <Scene>
        {projectsData.map((project, i) => (
          <ProjectCard3D
            key={project.name}
            project={project}
            position={getProjectPosition(i, projectsData.length)}
            isSelected={selectedProject?.name === project.name}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </Scene>
      
      {selectedProject && (
        <ProjectDetails 
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}