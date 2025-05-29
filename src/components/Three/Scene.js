// src/components/Three/Scene.js
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import BackgroundParticles from './BackgroundParticles';

export default function Scene({ children, cameraPosition = [0, 0, 10] }) {
  return (
    <Canvas 
      camera={{ position: cameraPosition, fov: 75 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Custom lighting instead of Environment */}
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1}
        color="#ffffff"
        castShadow
      />
      <directionalLight 
        position={[-10, -10, -5]} 
        intensity={0.3}
        color="#4fc3f7"
      />
      <pointLight 
        position={[0, 10, 0]} 
        intensity={0.5}
        color="#ffb74d"
      />
      
      {/* Background gradient effect */}
      <mesh position={[0, 0, -20]} scale={[50, 50, 1]}>
        <planeGeometry />
        <meshBasicMaterial 
          color="#1a1a2e"
          transparent
          opacity={0.8}
        />
      </mesh>
      
      <BackgroundParticles />
      {children}
      <OrbitControls 
        enablePan={false} 
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}