import { CircuitLayout } from './circuits';

export interface TrackPoint {
  x: number;
  y: number;
}

/**
 * Given a circuit's SVG path string and a progress value (0-1),
 * compute the approximate (x, y) position along the track.
 * We parse the path into segments and interpolate.
 */
export function getPointOnCircuit(circuit: CircuitLayout, progress: number): TrackPoint {
  const points = parseSVGPathToPoints(circuit.svgPath, 300);
  const clampedProgress = ((progress % 1) + 1) % 1;
  const idx = clampedProgress * (points.length - 1);
  const i = Math.floor(idx);
  const t = idx - i;
  const p1 = points[i];
  const p2 = points[Math.min(i + 1, points.length - 1)];
  return {
    x: p1.x + (p2.x - p1.x) * t,
    y: p1.y + (p2.y - p1.y) * t,
  };
}

/**
 * Parse an SVG path string into an array of evenly-spaced points.
 * Supports M, L, Q, C, Z commands.
 */
function parseSVGPathToPoints(pathStr: string, numPoints: number): TrackPoint[] {
  const rawPoints = extractRawPoints(pathStr);
  if (rawPoints.length < 2) return rawPoints;

  // Compute total length
  let totalLen = 0;
  const segLengths: number[] = [];
  for (let i = 1; i < rawPoints.length; i++) {
    const dx = rawPoints[i].x - rawPoints[i - 1].x;
    const dy = rawPoints[i].y - rawPoints[i - 1].y;
    const len = Math.sqrt(dx * dx + dy * dy);
    segLengths.push(len);
    totalLen += len;
  }

  // Re-sample evenly
  const result: TrackPoint[] = [rawPoints[0]];
  const step = totalLen / numPoints;
  let accumulated = 0;
  let segIdx = 0;
  let segProgress = 0;

  for (let i = 1; i < numPoints; i++) {
    const target = step * i;
    while (segIdx < segLengths.length && accumulated + segLengths[segIdx] < target) {
      accumulated += segLengths[segIdx];
      segIdx++;
      segProgress = 0;
    }
    if (segIdx >= segLengths.length) {
      result.push(rawPoints[rawPoints.length - 1]);
      continue;
    }
    const remaining = target - accumulated;
    const t = segLengths[segIdx] > 0 ? remaining / segLengths[segIdx] : 0;
    const p1 = rawPoints[segIdx];
    const p2 = rawPoints[segIdx + 1];
    result.push({
      x: p1.x + (p2.x - p1.x) * t,
      y: p1.y + (p2.y - p1.y) * t,
    });
    void segProgress;
  }

  return result;
}

function extractRawPoints(pathStr: string): TrackPoint[] {
  const points: TrackPoint[] = [];
  // Normalize the path string
  const normalized = pathStr
    .replace(/,/g, ' ')
    .replace(/([A-Za-z])/g, ' $1 ')
    .trim()
    .split(/\s+/);

  let i = 0;
  let cx = 0, cy = 0;

  while (i < normalized.length) {
    const cmd = normalized[i];
    i++;

    switch (cmd) {
      case 'M': {
        cx = parseFloat(normalized[i++]);
        cy = parseFloat(normalized[i++]);
        points.push({ x: cx, y: cy });
        break;
      }
      case 'L': {
        cx = parseFloat(normalized[i++]);
        cy = parseFloat(normalized[i++]);
        points.push({ x: cx, y: cy });
        break;
      }
      case 'Q': {
        const qx = parseFloat(normalized[i++]);
        const qy = parseFloat(normalized[i++]);
        const ex = parseFloat(normalized[i++]);
        const ey = parseFloat(normalized[i++]);
        // Subdivide quadratic bezier
        for (let t = 0.1; t <= 1.0; t += 0.1) {
          const x = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * qx + t * t * ex;
          const y = (1 - t) * (1 - t) * cy + 2 * (1 - t) * t * qy + t * t * ey;
          points.push({ x, y });
        }
        cx = ex;
        cy = ey;
        break;
      }
      case 'C': {
        const c1x = parseFloat(normalized[i++]);
        const c1y = parseFloat(normalized[i++]);
        const c2x = parseFloat(normalized[i++]);
        const c2y = parseFloat(normalized[i++]);
        const ex2 = parseFloat(normalized[i++]);
        const ey2 = parseFloat(normalized[i++]);
        for (let t = 0.1; t <= 1.0; t += 0.1) {
          const u = 1 - t;
          const x = u * u * u * cx + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * ex2;
          const y = u * u * u * cy + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * ey2;
          points.push({ x, y });
        }
        cx = ex2;
        cy = ey2;
        break;
      }
      case 'Z':
      case 'z': {
        if (points.length > 0) {
          points.push({ ...points[0] });
        }
        break;
      }
      default: {
        // Try to parse as number (implicit L command)
        const val = parseFloat(cmd);
        if (!isNaN(val)) {
          cx = val;
          cy = parseFloat(normalized[i++]);
          points.push({ x: cx, y: cy });
        }
        break;
      }
    }
  }

  return points;
}
