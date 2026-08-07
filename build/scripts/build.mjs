import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'build');
const ignore = new Set(['.git', '.github', 'node_modules', '.venv', 'build']);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (ignore.has(entry.name)) continue;
  const src = path.join(root, entry.name);
  const dest = path.join(outDir, entry.name);
  if (entry.isDirectory()) {
    cpSync(src, dest, { recursive: true });
  } else {
    cpSync(src, dest);
  }
}

const distDir = path.join(root, 'dist');
if (existsSync(distDir)) {
  for (const entry of readdirSync(distDir, { withFileTypes: true })) {
    const src = path.join(distDir, entry.name);
    const dest = path.join(outDir, entry.name);
    if (entry.isDirectory()) {
      cpSync(src, dest, { recursive: true });
    } else {
      cpSync(src, dest);
    }
  }
}

console.log(`Build completed in ${outDir}`);
