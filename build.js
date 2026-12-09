'use strict';

const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const root = __dirname;
const outputDir = path.join(root, 'public');
const sourceFile = path.join(root, 'app.js');

if (!fs.existsSync(sourceFile)) {
  throw new Error('Build failed: app.js was not found in the project root.');
}

// Recreate the static output directory on every build.
fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

const source = fs.readFileSync(sourceFile, 'utf8');
const result = JavaScriptObfuscator.obfuscate(source, {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.65
});

fs.writeFileSync(path.join(outputDir, 'app.obf.js'), result.getObfuscatedCode(), 'utf8');
fs.copyFileSync(path.join(root, 'index.html'), path.join(outputDir, 'index.html'));
fs.copyFileSync(path.join(root, 'admin.html'), path.join(outputDir, 'admin.html'));

console.log('Build complete: public/ contains index.html, admin.html and app.obf.js.');
