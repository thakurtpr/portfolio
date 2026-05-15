'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, ContactShadows, Line } from '@react-three/drei';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
const Loader = dynamic(() => import('./Loader'), { ssr: false });

import Core from './Core';
import Terminal from './Terminal';
import CameraController from './CameraController';

const SKILLS = [
  {
    id: 'systems',
    title: 'Systems Engineering',
    description: 'Go & Rust',
    details: 'Building distributed systems with gRPC, Kubernetes, and cloud-native architecture. Implemented high-performance trading infrastructure handling millions of events daily.',
    position: [4, 0, 0] as [number, number, number],
  },
  {
    id: 'devops',
    title: 'DevOps & Infra',
    description: 'Kubernetes & CI/CD',
    details: 'Designing GitOps workflows with ArgoCD, Terraform, and custom Kubernetes operators. Reduced deployment time by 80% through automated pipeline optimization.',
    position: [-4, 0, 0] as [number, number, number],
  },
  {
    id: 'observability',
    title: 'Observability',
    description: 'Prometheus & Grafana',
    details: 'Implementing comprehensive monitoring stacks with Prometheus, Loki, and Tempo. Building custom dashboards for real-time system health and alerting.',
    position: [0, 0, 4] as [number, number, number],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    description: 'React & TypeScript',
    details: 'Creating interactive 3D visualizations and responsive web applications. Building this portfolio with React Three Fiber, Next.js, and Framer Motion.',
    position: [0, 0, -4] as [number, number, number],
  },
];

interface SceneProps {
  onCoreClick: () => void;
  activeTerminal: string | null;
  onTerminalClick: (id: string | null) => void;
  reducedMotion?: boolean;
}

export default function Scene({ onCoreClick, activeTerminal, onTerminalClick, reducedMotion = false }: SceneProps) {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
        <color attach="background" args={['#050510']} />

        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />

        <Suspense fallback={<Loader />}>
          <CameraController activeTerminal={activeTerminal} terminals={SKILLS} reducedMotion={reducedMotion} />

          <Core onClick={onCoreClick} />

          {SKILLS.map((skill) => (
            <Terminal
              key={skill.id}
              {...skill}
              isActive={activeTerminal === skill.id}
              onClick={() => onTerminalClick(activeTerminal === skill.id ? null : skill.id)}
            />
          ))}

          {/* Connection lines from origin to terminals */}
          {SKILLS.map((skill) => (
            <Line
              key={`line-${skill.id}`}
              points={[[0, 0, 0], skill.position]}
              color={activeTerminal === skill.id ? '#00ffff' : '#0088ff'}
              lineWidth={1}
              opacity={activeTerminal === skill.id ? 0.8 : 0.3}
              transparent
            />
          ))}

          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={true}
          enabled={!activeTerminal}
          maxPolarAngle={Math.PI / 1.5}
          minDistance={3}
          maxDistance={20}
        />
      </Canvas>
    </div>
  );
}
