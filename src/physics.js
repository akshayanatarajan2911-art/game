/**
 * Physics and collision helpers for BOAT SPRINT.
 */

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function circleIntersectsRect(cx, cy, radius, rect) {
  const closestX = clamp(cx, rect.x, rect.x + rect.w);
  const closestY = clamp(cy, rect.y, rect.y + rect.h);
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < radius * radius;
}

export function circleIntersectsCircle(ax, ay, ar, bx, by, br) {
  const dx = ax - bx;
  const dy = ay - by;
  const minDist = ar + br;
  return dx * dx + dy * dy < minDist * minDist;
}

export function pointInRect(px, py, rect) {
  return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
}

export function resolveCircleRectPush(entity, rect) {
  const closestX = clamp(entity.x, rect.x, rect.x + rect.w);
  const closestY = clamp(entity.y, rect.y, rect.y + rect.h);
  const dx = entity.x - closestX;
  const dy = entity.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= entity.radius * entity.radius) {
    return false;
  }

  const dist = Math.sqrt(distSq);
  if (dist > 0.0001) {
    const overlap = entity.radius - dist;
    const nx = dx / dist;
    const ny = dy / dist;
    entity.x += nx * overlap;
    entity.y += ny * overlap;

    const vn = entity.vx * nx + entity.vy * ny;
    if (vn < 0) {
      entity.vx -= 1.45 * vn * nx;
      entity.vy -= 1.45 * vn * ny;
    }
  } else {
    entity.x -= 4;
    entity.vx *= -0.5;
  }

  return true;
}
