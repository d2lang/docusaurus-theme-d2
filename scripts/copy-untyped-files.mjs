// Copies files that tsc does not emit (CSS modules) from src/ to lib/,
// like Docusaurus's own `copy-untyped-files` script does for its themes.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const libDir = path.join(root, 'lib');
const untyped = /\.(css|scss|json)$/;

function copyDir(from, to) {
  for (const entry of fs.readdirSync(from, {withFileTypes: true})) {
    if (entry.name === '__tests__') {
      continue;
    }
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyDir(source, target);
    } else if (untyped.test(entry.name)) {
      fs.mkdirSync(to, {recursive: true});
      fs.copyFileSync(source, target);
    }
  }
}

copyDir(srcDir, libDir);
