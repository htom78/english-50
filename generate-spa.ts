// generate-spa.ts — emit dist/data.js with course payload inlined
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { course } from './data/lessons.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST = path.join(__dirname, 'dist');
if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

const dataJs =
  '// Auto-generated. Do not edit by hand.\n' +
  'window.__META = ' + JSON.stringify(course.meta) + ';\n' +
  'window.__LESSONS = ' + JSON.stringify(course.lessons) + ';\n';

fs.writeFileSync(path.join(DIST, 'data.js'), dataJs);
const sizeKb = (Buffer.byteLength(dataJs) / 1024).toFixed(1);
console.log(`✓ data.js written (${sizeKb} KB · ${course.lessons.length} lessons)`);
