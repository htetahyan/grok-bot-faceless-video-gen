import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export function probe(command, args, run = spawnSync) {
  const result = run(command, args, { encoding: 'utf8', timeout: 10000, windowsHide: true, shell: false });
  return result.status === 0 && !result.error;
}

export function inspect(run = spawnSync) {
  const check = (command, args) => probe(command, args, run);
  const python = [
    ['python3', []], ['python', []], ['py', ['-3']],
  ].find(([command, prefix]) => check(command, [...prefix, '-c', 'import sys; assert sys.version_info >= (3, 9)']));
  return [
    { name: 'Node.js 18+', required: true, ok: Number(process.versions.node.split('.')[0]) >= 18 },
    { name: 'FFmpeg', required: true, ok: check('ffmpeg', ['-version']) },
    { name: 'ffprobe', required: true, ok: check('ffprobe', ['-version']) },
    { name: 'Python 3.9+ (Pillow renderer only)', required: false, ok: Boolean(python) },
    { name: 'Pillow (Pillow renderer only)', required: false, ok: Boolean(python && check(python[0], [...python[1], '-c', 'from PIL import Image; Image.new("RGB", (1, 1))'])) },
  ];
}

export function report(results) {
  return results.map(({ name, ok, required }) => 
    (ok ? 'OK' : required ? 'MISSING' : 'OPTIONAL MISSING') + ': ' + name
  ).join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const results = inspect();
  console.log(report(results));
  console.log('Availability check only. No packages installed or online services contacted.');
  process.exitCode = results.some(item => item.required && !item.ok) ? 1 : 0;
}
