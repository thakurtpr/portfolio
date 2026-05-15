// Mock for @react-three/drei — stubs out all drei helpers used in source files.

import React from 'react';

export const OrbitControls = () => null;

export const Stars = () => null;

export const ContactShadows = () => null;

export const Float = ({ children }: { children?: React.ReactNode }) => <>{children}</>;

export const Text = ({ children }: { children?: React.ReactNode }) => (
  <span data-testid="drei-text">{children}</span>
);

export const Html = ({ children }: { children?: React.ReactNode }) => (
  <div data-testid="drei-html">{children}</div>
);
