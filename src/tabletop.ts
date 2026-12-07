import { placementFraction, revealMoment, tabletopBeats, tabletopHeight, tabletopWidth } from './tabletop-beats';

type Point = readonly [number, number, number];
type ScreenPoint = readonly [number, number];
type ObjectName = 'ring' | 'cube' | 'cylinder';
type Part = ObjectName | 'divider' | 'lidA' | 'lidC';

const shoulder: Point = [-1.84, .56, -.41];
const home: Point = [-1.14, .7, .39];
const containers = {
  A: [1.50, 0, -.98],
  B: [1.74, 0, .08],
  C: [1.45, 0, 1.18],
} satisfies Record<string, Point>;
const foot = { w: .34, d: .32, h: .22 };
const openAngle = 1.87;
const dividerStart: Point = [.27, 0, -.13];
const dividerEnd: Point = [-.86, 0, -1.44];
const objectStart = {
  ring: [-.78, .085, .92],
  cube: [.12, .13, 1.18],
  cylinder: [.50, .13, -.55],
} satisfies Record<ObjectName, Point>;
const objectEnd = {
  ring: [containers.A[0], .085, containers.A[2]],
  cube: [containers.B[0], .13, containers.B[2]],
  cylinder: [containers.C[0], .13, containers.C[2]],
} satisfies Record<ObjectName, Point>;

const color = {
  line: '#b1bcc4', dim: '#626d76', grid: '#222a2f', black: '#000',
  teal: '#68d4d2', faintTeal: '#32696c', pale: '#e8edf0', panel: '#151d22',
};

const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};
const mix = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const lift = ([x, y, z]: Point, amount: number): Point => [x, y + amount, z];
const project = ([x, y, z]: Point): ScreenPoint => [
  412 + 118 * x + 63 * z,
  291 + 15 * x + 48 * z - 109 * y,
];

function lidTip(part: 'lidA' | 'lidC', angle: number): Point {
  const [x, , z] = part === 'lidA' ? containers.A : containers.C;
  return [x, foot.h + .10 + .59 * Math.sin(angle), z - foot.d + .59 * Math.cos(angle)];
}

function carry(a: Point, b: Point, t: number, height: number) {
  return lift(mix(a, b, ease(t)), height * Math.sin(Math.PI * t));
}

type Job =
  | { part: ObjectName | 'divider'; path: (progress: number) => Point; handle: number }
  | { part: 'lidA' | 'lidC'; start: number; end: number };

const jobs: readonly (Job | undefined)[] = [
  undefined,
  { part: 'lidA', start: 0, end: openAngle },
  { part: 'ring', path: t => carry(objectStart.ring, objectEnd.ring, t, .57), handle: .13 },
  { part: 'lidA', start: openAngle, end: 0 },
  { part: 'cube', path: t => carry(objectStart.cube, objectEnd.cube, t, .61), handle: .15 },
  { part: 'divider', path: t => carry(dividerStart, dividerEnd, t, .40), handle: .71 },
  { part: 'lidC', start: 0, end: openAngle },
  { part: 'cylinder', path: t => carry(objectStart.cylinder, objectEnd.cylinder, t, .63), handle: .14 },
  { part: 'lidC', start: openAngle, end: 0 },
];

function hand(job: Job, progress: number): Point {
  if ('path' in job) return lift(job.path(progress), job.handle);
  return lidTip(job.part, job.start + (job.end - job.start) * ease(progress));
}

function frameAt(time: number) {
  const index = Math.min(tabletopBeats.length - 1, Math.floor(time));
  const phase = time - index;
  const contact = .31;
  const progress = Math.min(1, Math.max(0, (phase - contact) / (placementFraction - contact)));
  const objects: Record<ObjectName, Point> = { ...objectStart };
  let divider = dividerStart;
  const lids = { lidA: 0, lidC: 0 };

  for (let i = 1; i <= index; i++) {
    const job = jobs[i]!;
    const t = i === index ? progress : 1;
    if ('path' in job) {
      const location = job.path(t);
      if (job.part === 'divider') divider = location;
      else objects[job.part] = location;
    } else {
      lids[job.part] = job.start + (job.end - job.start) * ease(t);
    }
  }

  const active = jobs[index];
  const previous = jobs[index - 1];
  const rest = previous ? lift(hand(previous, 1), .24) : home;
  const sweep: Point = [-.75, 1.04, .26];
  let tip = mix(home, sweep, ease(phase));
  if (active) {
    const start = index === 1 ? sweep : rest;
    if (phase < contact) {
      const target = hand(active, 0);
      tip = carry(start, target, phase / contact, .19);
    } else if (phase < placementFraction) {
      tip = hand(active, progress);
    } else {
      const placed = hand(active, 1);
      tip = lift(placed, .24 * ease((phase - placementFraction) / (1 - placementFraction)));
    }
  }

  return { index, phase, tip, objects, divider, lids, active, closed: !!active && phase >= contact && phase < placementFraction };
}

export function createTabletopScene(canvas: HTMLCanvasElement, pixelRatio = window.devicePixelRatio) {
  const scale = Math.min(2, Math.max(1, pixelRatio));
  canvas.width = tabletopWidth * scale;
  canvas.height = tabletopHeight * scale;
  const context = canvas.getContext('2d');
  if (!context) return (_time: number) => {};
  const ctx = context;
  ctx.scale(scale, scale);

  function outline(points: Point[]) {
    ctx.beginPath();
    ctx.moveTo(...project(points[0]));
    for (const point of points.slice(1)) ctx.lineTo(...project(point));
  }

  function stroke(points: Point[], tone: string, thickness = 1, dashed = false) {
    outline(points);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = thickness;
    ctx.strokeStyle = tone;
    ctx.setLineDash(dashed ? [4, 5] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function surface(points: Point[], tone: string, fill: string) {
    outline(points);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = tone;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  function ring(p: Point, radius: number, tone: string) {
    const points: Point[] = [];
    for (let i = 0; i <= 24; i++) {
      const angle = i * Math.PI / 12;
      points.push([p[0] + radius * Math.cos(angle), p[1], p[2] + radius * Math.sin(angle)]);
    }
    stroke(points, tone, 1.35);
  }

  function joint(p: Point, radius: number) {
    ctx.beginPath();
    ctx.arc(...project(p), radius, 0, 2 * Math.PI);
    ctx.fillStyle = color.black;
    ctx.fill();
    ctx.strokeStyle = color.line;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  function rect([x, y, z]: Point, w: number, d: number): Point[] {
    return [[x - w, y, z - d], [x + w, y, z - d], [x + w, y, z + d], [x - w, y, z + d]];
  }

  function box(p: Point, w: number, d: number, h: number, tone: string) {
    const bottom = rect(p, w, d);
    const top = bottom.map(vertex => lift(vertex, h));
    stroke([...bottom, bottom[0]], tone);
    stroke([...top, top[0]], tone, 1.35);
    top.forEach((vertex, i) => stroke([bottom[i], vertex], tone));
  }

  function label(text: string, p: Point, tone: string) {
    const [x, y] = project(p);
    ctx.font = '600 13px "IBM Plex Mono", monospace';
    ctx.fillStyle = tone;
    ctx.fillText(text, x, y);
  }

  function lid(p: Point, angle: number, name: 'lidA' | 'lidC', active: boolean) {
    const [x, , z] = p;
    const hinge = z - foot.d;
    const edgeY = foot.h + 2 * foot.d * Math.sin(angle);
    const edgeZ = hinge + 2 * foot.d * Math.cos(angle);
    const tone = active ? color.teal : color.dim;
    surface([
      [x - foot.w, foot.h, hinge], [x + foot.w, foot.h, hinge],
      [x + foot.w, edgeY, edgeZ], [x - foot.w, edgeY, edgeZ],
    ], tone, color.panel);
    const handle = lidTip(name, angle);
    stroke([[x - .09, handle[1] - .05, handle[2]], [x + .09, handle[1] - .05, handle[2]]], tone, 1.8);
  }

  function armLink(a: Point, b: Point, radius: number) {
    stroke([lift(a, radius), lift(b, radius)], color.line, 1.35);
    stroke([lift(a, -radius), lift(b, -radius)], color.line, 1.35);
    stroke([a, b], color.grid);
  }

  return (time: number) => {
    const { index, tip, objects, divider, lids, active, closed } = frameAt(time);
    const movedDivider = time >= revealMoment;
    const activePart = active?.part;
    ctx.fillStyle = color.black;
    ctx.fillRect(0, 0, tabletopWidth, tabletopHeight);

    for (let i = -6; i <= 5; i++) stroke([[i * .38, 0, -1.68], [i * .38, 0, 1.56]], color.grid);
    for (let i = -4; i <= 3; i++) stroke([[-2.28, 0, i * .4], [2.08, 0, i * .4]], color.grid);
    const edges = rect([-.10, 0, -.06], 2.18, 1.62);
    stroke([...edges, edges[0]], color.dim);

    for (const [name, center] of Object.entries(containers)) {
      const isTarget = (name === 'A' && (index >= 1 && index <= 3))
        || (name === 'B' && index === 4) || (name === 'C' && index >= 6);
      box(center, foot.w, foot.d, foot.h, isTarget ? color.faintTeal : color.dim);
      label(name, [center[0] + .40, .16, center[2]], isTarget ? color.teal : color.line);
    }

    if (index === 7) {
      const route = Array.from({ length: 17 }, (_, i) => carry(objectStart.cylinder, objectEnd.cylinder, i / 16, .63));
      stroke(route, color.faintTeal, 1.4, true);
    }

    if (index < 3 || lids.lidA > .5) {
      ring(objects.ring, .145, activePart === 'ring' ? color.teal : color.pale);
      ring(objects.ring, .078, activePart === 'ring' ? color.teal : color.pale);
    }
    box(lift(objects.cube, -.105), .115, .115, .21, activePart === 'cube' ? color.teal : color.pale);
    if (movedDivider && (index < 8 || lids.lidC > .5)) {
      const cylinder = objects.cylinder;
      const tone = activePart === 'cylinder' || index === 5 ? color.teal : color.pale;
      ring(lift(cylinder, -.105), .104, tone);
      ring(lift(cylinder, .105), .104, tone);
      for (const offset of [-.104, .104]) {
        stroke([[cylinder[0] + offset, cylinder[1] - .105, cylinder[2]],
          [cylinder[0] + offset, cylinder[1] + .105, cylinder[2]]], tone);
      }
    }

    lid(containers.A, lids.lidA, 'lidA', activePart === 'lidA');
    lid(containers.C, lids.lidC, 'lidC', activePart === 'lidC');
    const [dx, dy, dz] = divider;
    surface([
      [dx - .37, dy, dz], [dx + .37, dy, dz],
      [dx + .37, dy + .63, dz], [dx - .37, dy + .63, dz],
    ], activePart === 'divider' ? color.teal : color.line, color.panel);
    stroke([[dx - .30, dy + .14, dz], [dx + .30, dy + .14, dz]], color.dim);
    label('DIVIDER', [dx - .29, dy + .40, dz], color.line);

    const elbow: Point = [shoulder[0] + (tip[0] - shoulder[0]) * .47, 1.46 - .09 * tip[0], -.47];
    const wrist = lift(tip, .16);
    box([shoulder[0], 0, shoulder[2]], .30, .22, .15, color.dim);
    ring([shoulder[0], .16, shoulder[2]], .21, color.line);
    armLink([shoulder[0], .16, shoulder[2]], shoulder, .08);
    armLink(shoulder, elbow, .085);
    armLink(elbow, wrist, .057);
    joint(shoulder, 8);
    joint(elbow, 7);
    joint(wrist, 5);
    stroke([wrist, tip], color.line, 1.4);
    const grip = closed ? .144 : .208;
    const fingers = rect(tip, grip, .05);
    stroke([fingers[0], fingers[1]], color.pale, 1.4);
    for (const point of fingers.slice(0, 2)) {
      stroke([point, lift(point, -.14)], closed ? color.teal : color.line, 1.65);
    }
  };
}
