import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/api/tests/**/*.spec.ts'],
  testTimeout: 20000,
  verbose: true,
};

export default config;
