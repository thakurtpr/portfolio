// Mock for @react-three/fiber — replaces Canvas and hooks with no-op stubs.
// Tests that import components depending on R3F will render without WebGL.

import React from 'react';

export const Canvas = ({ children }: { children?: React.ReactNode }) => (
  <div data-testid="r3f-canvas">{children}</div>
);

export const useFrame = () => {};

export const useThree = () => ({
  camera: { position: { lerp: () => {} }, lookAt: () => {} },
  controls: null,
});
