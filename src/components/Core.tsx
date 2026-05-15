'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Float } from '@react-three/drei';

interface CoreProps {
  onClick: () => void;
}

export default function Core({ onClick }: CoreProps) {
  const meshRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const ring3Ref = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.5;
    if (ring2Ref.current) ring2Ref.current.rotation.y += delta * 0.3;
    if (ring3Ref.current) ring3Ref.current.rotation.x += delta * 0.4;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      {/* Orbital rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.5, 0.03, 16, 100]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[2.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#ff00ff" transparent opacity={0.2} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <torusGeometry args={[3.1, 0.025, 16, 100]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.15} />
      </mesh>

      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <icosahedronGeometry args={[1.5, 0]} />
        <meshPhysicalMaterial
          color={hovered ? "#00ffff" : "#0088ff"}
          wireframe
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.8}
          emissive={hovered ? "#00ffff" : "#0044ff"}
          emissiveIntensity={hovered ? 0.5 : 0.2}
        />
      </mesh>

      {/* Inner solid core */}
      <mesh>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#050510" />
      </mesh>
    </Float>
  );
}
