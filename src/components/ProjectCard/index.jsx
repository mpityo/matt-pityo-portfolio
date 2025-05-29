import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Box, Sphere, Torus, OrbitControls, Html, Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import { Color, Vector3 } from 'three';

// 3D Project Card Component
function ProjectCard({ project, position, isSelected, onClick }) {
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
          position={[0, 0, 0]}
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
          <div 
            style={{
              width: '180px',
              padding: '10px',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '10px',
              textAlign: 'center',
              fontSize: '12px',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)'
            }}
            onClick={onClick}
          >
            <h4 style={{ margin: '0 0 5px 0', fontSize: '14px' }}>{project.name}</h4>
            <div style={{ marginBottom: '5px' }}>
              {project.tools.slice(0, 3).map((tool, i) => (
                <span key={i} style={{
                  background: '#e0e0e0',
                  padding: '2px 6px',
                  borderRadius: '10px',
                  fontSize: '10px',
                  margin: '2px'
                }}>
                  {tool}
                </span>
              ))}
            </div>
            {project.featured && (
              <span style={{
                background: '#19849F',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '10px',
                fontSize: '10px'
              }}>
                Featured
              </span>
            )}
          </div>
        </Html>
      </group>
    </Float>
  );
}