import path from 'node:path';
import { Module } from 'node:module';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

const nextConfig = (phase) => {
  let distDir = '.next';

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    // OneDrive exposes generated files as reparse points; Next dev cannot read those manifests.
    const modulesDirectory = path.join(process.cwd(), 'node_modules');
    process.env.NODE_PATH = [modulesDirectory, process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
    Module._initPaths();
    const tempDir = process.env.TEMP || process.env.TMP || process.cwd();
    distDir = path.relative(process.cwd(), path.join(tempDir, 'merwel-next-dist'));
  }

  return { distDir };
};

export default nextConfig;
