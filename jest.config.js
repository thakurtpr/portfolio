const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    // Path alias matching tsconfig @/* → src/*
    '^@/(.*)$': '<rootDir>/src/$1',
    // Mock Three.js / R3F packages that require WebGL or browser canvas APIs
    '^three$': '<rootDir>/src/__mocks__/three.ts',
    '^@react-three/fiber$': '<rootDir>/src/__mocks__/@react-three/fiber.tsx',
    '^@react-three/drei$': '<rootDir>/src/__mocks__/@react-three/drei.tsx',
  },
};

module.exports = createJestConfig(config);
