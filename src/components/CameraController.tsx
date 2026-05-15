'use client';

import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useRef } from 'react';

interface TerminalData {
  id: string;
  position: [number, number, number];
}

interface CameraControllerProps {
  activeTerminal: string | null;
  terminals: TerminalData[];
  reducedMotion?: boolean;
}

export default function CameraController({ activeTerminal, terminals, reducedMotion = false }: CameraControllerProps) {
  const targetPosition = useRef(new Vector3(0, 5, 10)); // Default overview position
  const targetLookAt = useRef(new Vector3(0, 0, 0)); // Default look at origin

  useFrame((state) => {
    if (activeTerminal) {
      const terminal = terminals.find((t) => t.id === activeTerminal);
      if (terminal) {
        const termPos = new Vector3(...terminal.position);
        const directionFromOrigin = termPos.clone().normalize();
        targetPosition.current
          .copy(termPos)
          .add(directionFromOrigin.multiplyScalar(3))
          .setY(termPos.y + 1);
        targetLookAt.current.copy(termPos);
      }
    } else {
      targetPosition.current.set(0, 5, 10);
      targetLookAt.current.set(0, 0, 0);
    }

    const lerpFactor = reducedMotion ? 1 : 0.05;
    state.camera.position.lerp(targetPosition.current, lerpFactor);

    // Lerp the OrbitControls target instead of calling camera.lookAt() directly.
    // camera.lookAt() conflicts with OrbitControls rotation and causes jitter.
    // OrbitControls is registered as the default controls via makeDefault on <OrbitControls>.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const controls = state.controls as any;
    if (controls?.target) {
      controls.target.lerp(targetLookAt.current, lerpFactor);
      controls.update();
    }
  });

  return null;
}
