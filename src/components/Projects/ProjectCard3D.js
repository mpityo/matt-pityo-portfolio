import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Html, Float, MeshDistortMaterial } from '@react-three/drei';

export default function ProjectCard3D({ project, position, isSelected, onClick }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.scale.setScalar(
        hovered ? 1.1 : isSelected ? 1.05 : 1
      );
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
      <group position={position}>
        <Box
          ref={meshRef}
          args={[2, 2.5, 0.1]}
          onClick={onClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <MeshDistortMaterial
            color={project.featured ? '#19849F' : '#5FBFA2'}
            distort={hovered ? 0.3 : 0.1}
            speed={2}
            roughness={0.4}
          />
        </Box>
        
        <Html position={[0, 0, 0.1]} transform occlude>
          <div className="project-card-3d" onClick={onClick}>
            <h4>{project.name}</h4>
            <div className="tools-preview">
              {project.tools.slice(0, 3).map((tool, i) => (
                <span key={i} className="tool-tag">{tool}</span>
              ))}
            </div>
            {project.featured && (
              <span className="featured-badge">Featured</span>
            )}
          </div>
        </Html>
      </group>
    </Float>
  );
}