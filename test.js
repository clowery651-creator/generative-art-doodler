const test = require('node:test');
const assert = require('node:assert/strict');
const { rotatePoint } = require('./logic.js');

function assertClose(actual, expected, tolerance = 1e-9) {
  assert.ok(
    Math.abs(actual.x - expected.x) < tolerance && Math.abs(actual.y - expected.y) < tolerance,
    `expected ${JSON.stringify(actual)} to be close to ${JSON.stringify(expected)}`
  );
}

test('rotatePoint leaves the point unchanged at angle 0', () => {
  assertClose(rotatePoint(150, 100, 0, 100, 100), { x: 150, y: 100 });
});

test('rotatePoint rotates 90 degrees around the center', () => {
  assertClose(rotatePoint(150, 100, Math.PI / 2, 100, 100), { x: 100, y: 150 });
});

test('rotatePoint rotates 180 degrees around the center', () => {
  assertClose(rotatePoint(150, 100, Math.PI, 100, 100), { x: 50, y: 100 });
});

test('rotatePoint returns to the start after a full turn', () => {
  assertClose(rotatePoint(180, 120, Math.PI * 2, 100, 100), { x: 180, y: 120 });
});

test('rotatePoint leaves the center point fixed', () => {
  assertClose(rotatePoint(100, 100, Math.PI / 3, 100, 100), { x: 100, y: 100 });
});
