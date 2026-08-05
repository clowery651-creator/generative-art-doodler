function rotatePoint(x, y, angle, cx, cy) {
  const dx = x - cx, dy = y - cy;
  const cosA = Math.cos(angle), sinA = Math.sin(angle);
  return { x: cx + dx * cosA - dy * sinA, y: cy + dx * sinA + dy * cosA };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { rotatePoint };
}
