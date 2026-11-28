import { cp, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const sourceDir = path.join(root, 'src', 'lib');
const destinationDir = path.join(root, 'dist', 'lib');

await mkdir(destinationDir, { recursive: true });
for (const filename of ['features.json', 'query-ids.json']) {
  await cp(path.join(sourceDir, filename), path.join(destinationDir, filename));
}
