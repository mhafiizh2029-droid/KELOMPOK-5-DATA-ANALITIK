const fs = require('fs');
const path = require('path');

const source = __dirname;
const output = path.join(source, 'dist');
const excluded = new Set([
  '.git',
  '.gitignore',
  '.vercelignore',
  'analysis_scripts',
  'build.js',
  'dist',
  'node_modules',
  'package.json',
  'vercel.json'
]);

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

function copyDirectory(sourceDir, targetDir) {
  fs.mkdirSync(targetDir, { recursive: true });

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;

    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

copyDirectory(source, output);
console.log('Static dashboard built in dist/');
