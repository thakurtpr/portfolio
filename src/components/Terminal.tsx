'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { Float, Text, Html } from '@react-three/drei';

interface TerminalProps {
  id: string;
  title: string;
  description: string;
  details: string;
  position: [number, number, number];
  isActive: boolean;
  onClick: () => void;
}

export default function Terminal({ title, description, details, position, isActive, onClick }: TerminalProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const [displayedDetails, setDisplayedDetails] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  // Typewriter effect when active
  useEffect(() => {
    if (isActive) {
      setDisplayedDetails('');
      setCharIndex(0);
    } else {
      setDisplayedDetails('');
      setCharIndex(0);
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    if (charIndex < details.length) {
      const timeout = setTimeout(() => {
        setDisplayedDetails(details.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 20);
      return () => clearTimeout(timeout);
    }
  }, [isActive, charIndex, details]);

  // Rotate the terminal to face the origin
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5} position={position}>
      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
        scale={hovered || isActive ? 1.2 : 1}
      >
        {/* Holographic Panel */}
        <mesh>
          <boxGeometry args={[2.5, 1.5, 0.1]} />
          <meshPhysicalMaterial
            color={isActive ? "#00ffff" : "#0088ff"}
            transparent
            opacity={hovered || isActive ? 0.6 : 0.3}
            roughness={0.2}
            metalness={0.8}
            emissive={isActive ? "#00ffff" : "#0044ff"}
            emissiveIntensity={hovered || isActive ? 0.4 : 0.1}
            wireframe={!hovered && !isActive}
          />
        </mesh>

        {/* Title Text */}
        <Text
          position={[0, 0.4, 0.06]}
          fontSize={0.2}
          color={hovered || isActive ? "#ffffff" : "#cccccc"}
          anchorX="center"
          anchorY="middle"
        >
          {title}
        </Text>

        {/* Subtitle Text */}
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.15}
          color={isActive ? "#00ffff" : "#88ccff"}
          anchorX="center"
          anchorY="middle"
        >
          {description}
        </Text>

        {/* Detailed HTML Overlay when active */}
        {isActive && (
          <Html position={[0, -1.2, 0.1]} center transform>
            <div className="w-64 p-4 rounded-lg bg-black/80 border border-cyan-500/50 backdrop-blur-md">
              <p className="text-sm text-cyan-50 font-mono">{displayedDetails}<span className="animate-pulse">|</span></p>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}
