const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const files = new Set(['index.html', 'style.css', 'script.js']);
for (const [, path] of html.matchAll(/(?:src|srcset|href)=["']([^"']+)["']/g)) {
  if (!/^(?:#|[a-z]+:|\/\/)/i.test(path)) files.add(path);
}
for (const [, path] of css.matchAll(/url\(\s*["']?(assets\/[^"')\s]+)/g)) {
  files.add(path);
}
for (const file of files) {
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  if (!stat?.isFile() || !stat.size) {
    console.error('Missing or empty file:', file);
    process.exitCode = 1;
  }
}
console.log('Checked files:', files.size);
