import test from 'node:test';
import assert from 'node:assert/strict';
import { inspect, probe, report } from '../scripts/doctor.mjs';

test('missing and timed-out commands fail without throwing', () => {
  assert.equal(probe('missing', [], () => ({ status: null, error: new Error('ENOENT') })), false);
  assert.equal(probe('slow', [], () => ({ status: null, error: new Error('ETIMEDOUT') })), false);
  assert.equal(probe('broken', [], () => ({ status: 1 })), false);
});

test('Windows Python launcher fallback uses its interpreter for Pillow', () => {
  const calls = [];
  const results = inspect((command, args, options) => {
    calls.push([command, args]);
    assert.equal(options.shell, false);
    assert.equal(options.timeout, 10000);
    return { status: ['python3', 'python'].includes(command) ? 1 : 0 };
  });
  assert.ok(results.every(item => item.ok));
  assert.ok(calls.some(([cmd, args]) => cmd === 'py' && args[0] === '-3' && args.at(-1).includes('from PIL')));
});

test('missing optional renderer does not count as a required failure', () => {
  const results = inspect(command => ({ status: ['ffmpeg', 'ffprobe'].includes(command) ? 0 : 1 }));
  assert.equal(results.some(item => item.required && !item.ok), false);
  assert.match(report(results), /OPTIONAL MISSING: Pillow/);
});

test('missing video tools count as required failures', () => {
  const results = inspect(() => ({ status: null, error: new Error('ENOENT') }));
  assert.equal(results.filter(item => item.required && !item.ok).length, 2);
  assert.match(report(results), /MISSING: FFmpeg/);
});
