import path from 'node:path';
import { Module } from 'node:module';

const development = process.env.NODE_ENV === 'development';
let distDir = '.next-local';

if (development) {
  // OneDrive exposes generated files as reparse points; Next dev cannot read those manifests.
  const modulesDirectory = path.join(process.cwd(), 'node_modules');
  process.env.NODE_PATH = [modulesDirectory, process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
  Module._initPaths();
  const tempDir = process.env.TEMP || process.env.TMP || process.cwd();
  distDir = path.relative(process.cwd(), path.join(tempDir, 'merwel-next-dist'));
}

const nextConfig = { distDir };
export default nextConfig;
