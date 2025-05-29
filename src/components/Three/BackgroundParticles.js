import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import { Color } from 'three';

export default function BackgroundParticles({ count = 50 }) {
  const meshRefs = useRef([]);
  
  useFrame((state) => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.position.y = Math.sin(state.clock.elapsedTime + i) * 2;
        mesh.rotation.x = state.clock.elapsedTime * 0.5;
        mesh.rotation.y = state.clock.elapsedTime * 0.3;
      }
    });
  });

  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Sphere
          key={i}
          ref={(el) => (meshRefs.current[i] = el)}
          args={[0.05, 8, 8]}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}
        >
          <meshBasicMaterial 
            color={new Color().setHSL(Math.random(), 0.7, 0.5)}
            transparent
            opacity={0.6}
          />
        </Sphere>
      ))}
    </>
  );
}