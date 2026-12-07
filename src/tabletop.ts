import { placementFraction, tabletopBeats, tabletopHeight, tabletopWidth } from './tabletop-beats';

import { createDepthView, type Point } from './tabletop-depth';
type ObjectName = 'ring' | 'cube' | 'cylinder';
type Part = ObjectName | 'divider' | 'lidA' | 'lidC';

const shoulder: Point = [-1.84, .56, -.41];
const home: Point = [-1.14, .7, .39];
const containers = {
  A: [1.50, 0, -.98],
  B: [1.74, 0, .08],
  C: [1.45, 0, 1.18],
} satisfies Record<string, Point>;
const foot = { w: .34, d: .32, h: .32 };
const floor = .028;
const openAngle = 1.87;
const dividerStart: Point = [.28, 0, -.08];
const dividerEnd: Point = [-.94, 0, -1.41];
const ringHeight = .072;
const cubeSize = .212;
const cylinderHeight = .249;
const objectStart = {
  ring: [-.78, 0, .92],
  cube: [.12, 0, 1.18],
  cylinder: [.50, 0, -.55],
} satisfies Record<ObjectName, Point>;
const objectEnd = {
  ring: [containers.A[0], floor, containers.A[2]],
  cube: [containers.B[0], floor, containers.B[2]],
  cylinder: [containers.C[0], floor, containers.C[2]],
} satisfies Record<ObjectName, Point>;

const color = {
  line: '#b1bcc4', dim: '#626d76', grid: '#222a2f',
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
function lidTip(part: 'lidA' | 'lidC', angle: number): Point {
  const [x, , z] = part === 'lidA' ? containers.A : containers.C;
  return [x, foot.h + .10 + .59 * Math.sin(angle), z - foot.d + .59 * Math.cos(angle)];
}

function carry(a: Point, b: Point, t: number, height: number) {
  const horizontal = ease((t - .18) / .64);
  const vertical = Math.min(ease(t / .22), ease((1 - t) / .22));
  return lift(mix(a, b, horizontal), height * vertical);
}

type Job =
  | { part: ObjectName | 'divider'; path: (progress: number) => Point; handle: number }
  | { part: 'lidA' | 'lidC'; start: number; end: number };

const jobs: readonly (Job | undefined)[] = [
  undefined,
  { part: 'lidA', start: 0, end: openAngle },
  { part: 'ring', path: t => carry(objectStart.ring, objectEnd.ring, t, .57), handle: .16 },
  { part: 'lidA', start: openAngle, end: 0 },
  { part: 'cube', path: t => carry(objectStart.cube, objectEnd.cube, t, .61), handle: .27 },
  { part: 'divider', path: t => carry(dividerStart, dividerEnd, t, .40), handle: .70 },
  { part: 'lidC', start: 0, end: openAngle },
  { part: 'cylinder', path: t => carry(objectStart.cylinder, objectEnd.cylinder, t, 1.04), handle: .30 },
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

  return { index, tip, objects, divider, lids, active, closed: !!active && phase >= contact && phase < placementFraction };
}

export function createTabletopScene(canvas: HTMLCanvasElement, pixelRatio = window.devicePixelRatio) {
  const scale = Math.min(2, Math.max(1, pixelRatio));
  canvas.width = Math.round(tabletopWidth * scale);
  canvas.height = Math.round(tabletopHeight * scale);
  const context = canvas.getContext('2d');
  if (!context) return (_time: number) => false;
  const ctx = context;
  ctx.scale(scale, scale);

  const view = createDepthView(ctx, tabletopWidth, tabletopHeight, scale);
  const { stroke, label } = view;

  function surface(points: Point[], tone: string, fill = color.panel) {
    view.surface(points, fill);
    stroke([...points, points[0]], tone, 1.15);
  }

  function circle([x, y, z]: Point, radius: number) {
    return Array.from({ length: 24 }, (_, i): Point => {
      const angle = i * Math.PI / 12;
      return [x + radius * Math.cos(angle), y, z + radius * Math.sin(angle)];
    });
  }

  function ring(p: Point, radius: number, tone: string) {
    const points = circle(p, radius);
    stroke([...points, points[0]], tone, 1.25);
  }

  function rect([x, y, z]: Point, w: number, d: number): Point[] {
    return [[x - w, y, z - d], [x + w, y, z - d], [x + w, y, z + d], [x - w, y, z + d]];
  }

  function box(p: Point, w: number, d: number, h: number, tone: string, open = false) {
    const bottom = rect(p, w, d);
    const top = bottom.map(vertex => lift(vertex, h));
    if (open) surface(bottom, tone, '#0b1114');
    else surface(top, tone);
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      surface([bottom[i], bottom[next], top[next], top[i]], tone);
    }
  }

  function drawRing(p: Point, tone: string) {
    const bottom = circle(p, .145);
    const outer = circle(lift(p, ringHeight), .145);
    const inner = circle(lift(p, ringHeight), .078);
    const hole = circle(p, .078);
    for (let i = 0; i < outer.length; i++) {
      const next = (i + 1) % outer.length;
      view.surface([outer[i], outer[next], inner[next], inner[i]], '#25363b');
      view.surface([bottom[i], bottom[next], outer[next], outer[i]], color.panel);
      view.surface([hole[i], hole[next], inner[next], inner[i]], color.panel);
    }
    for (const curve of [bottom, outer, inner]) stroke([...curve, curve[0]], tone, 1.3);
  }

  function drawCylinder(p: Point, tone: string) {
    const bottom = circle(p, .106);
    const top = circle(lift(p, cylinderHeight), .106);
    surface(top, tone, '#25363b');
    for (let i = 0; i < top.length; i++) {
      const next = (i + 1) % top.length;
      view.surface([bottom[i], bottom[next], top[next], top[i]], color.panel);
    }
    stroke([...bottom, bottom[0]], tone, 1.25);
    for (const i of [0, 12]) stroke([bottom[i], top[i]], tone);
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
    surface([
      lift(a, radius), lift(b, radius), lift(b, -radius), lift(a, -radius),
    ], color.line);
  }

  function joint(p: Point, radius: number) {
    const points = circle(p, radius);
    surface(points, color.line, '#101619');
  }

  return (time: number) => {
    const { index, tip, objects, divider, lids, active, closed } = frameAt(time);
    const activePart = active?.part;
    view.begin();

    for (let i = -6; i <= 5; i++) stroke([[i * .38, 0, -1.68], [i * .38, 0, 1.56]], color.grid);
    for (let i = -4; i <= 3; i++) stroke([[-2.28, 0, i * .4], [2.08, 0, i * .4]], color.grid);
    const edges = rect([-.10, 0, -.06], 2.18, 1.62);
    stroke([...edges, edges[0]], color.dim);

    for (const [name, center] of Object.entries(containers)) {
      const isTarget = (name === 'A' && (index >= 1 && index <= 3))
        || (name === 'B' && index === 4) || (name === 'C' && index >= 6);
      box(center, foot.w, foot.d, foot.h, isTarget ? color.faintTeal : color.dim, true);
      label(name, [center[0] + .40, .16, center[2]], isTarget ? color.teal : color.line);
    }

    if (index === 7) {
      const route = Array.from({ length: 17 }, (_, i) => carry(objectStart.cylinder, objectEnd.cylinder, i / 16, 1.04));
      stroke(route, color.faintTeal, 1.4, true);
    }

    drawRing(objects.ring, activePart === 'ring' ? color.teal : color.pale);
    box(objects.cube, cubeSize / 2, cubeSize / 2, cubeSize, activePart === 'cube' ? color.teal : color.pale);
    drawCylinder(objects.cylinder, activePart === 'cylinder' ? color.teal : color.pale);

    lid(containers.A, lids.lidA, 'lidA', activePart === 'lidA');
    lid(containers.C, lids.lidC, 'lidC', activePart === 'lidC');
    const [dx, dy, dz] = divider;
    surface([
      [dx - .37, dy, dz], [dx + .37, dy, dz],
      [dx + .37, dy + .63, dz], [dx - .37, dy + .63, dz],
    ], activePart === 'divider' ? color.teal : color.line, color.panel);
    stroke([[dx - .30, dy + .14, dz], [dx + .30, dy + .14, dz]], color.dim);
    label('DIVIDER', [dx - .29, dy + .40, dz + .004], color.line);

    const elbow: Point = [shoulder[0] + (tip[0] - shoulder[0]) * .47, 1.46 - .09 * tip[0], -.47];
    const wrist = lift(tip, .16);
    box([shoulder[0], 0, shoulder[2]], .30, .22, .15, color.dim);
    ring([shoulder[0], .16, shoulder[2]], .21, color.line);
    armLink([shoulder[0], .16, shoulder[2]], shoulder, .08);
    armLink(shoulder, elbow, .085);
    armLink(elbow, wrist, .057);
    joint(shoulder, .082);
    joint(elbow, .069);
    joint(wrist, .049);
    stroke([wrist, tip], color.line, 1.4);
    const acrossDepth = activePart === 'divider' || activePart === 'lidA' || activePart === 'lidC';
    const grip = closed ? (acrossDepth ? .055 : activePart === 'ring' ? .15 : .112) : .205;
    const [tx, ty, tz] = tip;
    const fingers: Point[] = acrossDepth
      ? [[tx, ty, tz - grip], [tx, ty, tz + grip]]
      : [[tx - grip, ty, tz], [tx + grip, ty, tz]];
    stroke(fingers, color.pale, 1.4);
    for (const point of fingers) {
      stroke([point, lift(point, -.12)], closed ? color.teal : color.line, 1.65);
    }
    view.finish();

    const cylinderTop = lift(objects.cylinder, cylinderHeight);
    return [cylinderTop, ...circle(cylinderTop, .085)].some(view.pointVisible);
  };
}
