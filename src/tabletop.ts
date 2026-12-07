type Point = readonly [number, number, number];
type Pose = { tip: Point; block: Point; closed: boolean };
type ScreenPoint = readonly [number, number];

const width = 760;
const height = 354;
const cubeHalf = .14;
const pickup: Point = [-.64, cubeHalf, .71];
const staging: Point = [.44, cubeHalf, .74];
const target: Point = [1.43, cubeHalf, -.53];
const alternate: Point = [1.63, cubeHalf, .72];
const home: Point = [-1.18, .56, .60];
const survey: Point = [-.78, .70, .18];
const shoulder: Point = [-1.82, .51, -.31];

const palette = {
  line: '#aab4bc', dim: '#555f68', grid: '#22292e', black: '#000',
  signal: '#63d3d3', faintSignal: '#285a60', pale: '#e8edf0',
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
const over = (p: Point): Point => lift(p, .19);
const project = ([x, y, z]: Point): ScreenPoint => [
  383 + 108 * x + 62 * z,
  240 + 14 * x + 47 * z - 100 * y,
];

function carry(a: Point, b: Point, t: number): Point {
  return lift(mix(a, b, ease(t)), .43 * Math.sin(Math.PI * t));
}

function poseAt(time: number): Pose {
  if (time < 1) return { tip: mix(home, survey, ease(time * 1.3)), block: pickup, closed: false };
  if (time < 1.35) return { tip: mix(survey, over(pickup), ease((time - 1) / .35)), block: pickup, closed: false };
  if (time < 1.82) {
    const block = carry(pickup, staging, (time - 1.35) / .47);
    return { tip: over(block), block, closed: true };
  }
  if (time < 2.2) return { tip: over(staging), block: staging, closed: true };
  if (time < 2.85) {
    const block = carry(staging, target, (time - 2.2) / .65);
    return { tip: over(block), block, closed: true };
  }
  return { tip: mix(over(target), [.82, .76, -.31], ease((time - 2.85) / .15)), block: target, closed: false };
}

export function createTabletopScene(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return (_time: number) => {};
  const ctx = context;
  const scale = Math.min(2, Math.max(1, window.devicePixelRatio));
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);

  function stroke(points: Point[], color: string, thickness = 1, dashed = false) {
    ctx.beginPath();
    ctx.moveTo(...project(points[0]));
    for (const point of points.slice(1)) ctx.lineTo(...project(point));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = thickness;
    ctx.strokeStyle = color;
    ctx.setLineDash(dashed ? [4, 6] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function ring(p: Point, radius: number, color: string) {
    const points: Point[] = [];
    for (let i = 0; i <= 24; i++) {
      const angle = i * Math.PI / 12;
      points.push([p[0] + radius * Math.cos(angle), p[1], p[2] + radius * Math.sin(angle)]);
    }
    stroke(points, color, 1.35);
  }

  function joint(p: Point, radius: number, rim: string) {
    const [x, y] = project(p);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = palette.black;
    ctx.fill();
    ctx.strokeStyle = rim;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  function rect(p: Point, w: number, d: number): Point[] {
    const [x, y, z] = p;
    return [
      [x - w, y, z - d], [x + w, y, z - d],
      [x + w, y, z + d], [x - w, y, z + d],
    ];
  }

  function box(p: Point, w: number, d: number, h: number, color: string) {
    const low = rect(p, w, d);
    const high = low.map(vertex => lift(vertex, h));
    stroke([...low, low[0]], color);
    stroke([...high, high[0]], color, 1.4);
    high.forEach((vertex, i) => stroke([low[i], vertex], color));
  }

  function label(text: string, p: Point, color: string) {
    const [x, y] = project(p);
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function armLink(a: Point, b: Point, radius: number) {
    stroke([lift(a, radius), lift(b, radius)], palette.line, 1.3);
    stroke([lift(a, -radius), lift(b, -radius)], palette.line, 1.3);
    stroke([a, b], palette.grid);
  }

  function tray(p: Point, name: string, active: boolean) {
    const [x, , z] = p;
    const color = active ? palette.signal : palette.dim;
    box([x, 0, z], .36, .31, .055, color);
    label(name, [x - .33, .20, z - .37], active ? palette.signal : palette.line);
  }

  return (time: number) => {
    const { tip, block, closed } = poseAt(time);
    const recalling = time >= 2;
    const done = time >= 2.85;
    ctx.fillStyle = palette.black;
    ctx.fillRect(0, 0, width, height);

    for (let i = -6; i <= 5; i++) stroke([[i * .38, 0, -1.25], [i * .38, 0, 1.38]], palette.grid);
    for (let i = -3; i <= 3; i++) stroke([[-2.28, 0, i * .4], [1.90, 0, i * .4]], palette.grid);
    const edges = rect([-.19, 0, .065], 2.09, 1.315);
    stroke([...edges, edges[0]], palette.dim);
    tray(target, 'TRAY A', recalling);
    tray(alternate, 'TRAY B', false);
    const stagingOutline = rect([staging[0], 0, staging[2]], .22, .21);
    stroke([...stagingOutline, stagingOutline[0]], palette.dim, 1, true);

    if (time < 1) ring([pickup[0], 0, pickup[2]], .25 + .04 * ease(time), palette.signal);
    if (recalling) {
      const route = Array.from({ length: 17 }, (_, i) => over(carry(staging, target, i / 16)));
      stroke(route, done ? palette.faintSignal : palette.signal, 1.35, true);
      ring([target[0], .08, target[2]], .23, palette.signal);
    }

    const elbow: Point = [shoulder[0] + (tip[0] - shoulder[0]) * .45, 1.24 - .22 * tip[0], -.38];
    const wrist = lift(tip, .15);
    box([shoulder[0], 0, shoulder[2]], .31, .25, .14, palette.dim);
    ring([shoulder[0], .15, shoulder[2]], .24, palette.line);
    armLink([shoulder[0], .16, shoulder[2]], shoulder, .085);
    armLink(shoulder, elbow, .086);
    armLink(elbow, wrist, .061);
    joint(shoulder, 9, palette.line);
    joint(elbow, 7, palette.line);
    joint(wrist, 5, palette.line);
    stroke([wrist, tip], palette.line, 1.4);

    const grip = closed ? .17 : .27;
    const gripper = rect(tip, grip, .09);
    stroke([gripper[0], gripper[1]], palette.pale, 1.4);
    for (const point of gripper.slice(0, 2)) stroke([point, lift(point, -.23)], closed ? palette.signal : palette.line, 1.6);
    box(lift(block, -cubeHalf), cubeHalf, cubeHalf, cubeHalf * 2, closed || done ? palette.signal : palette.pale);
    if (done) label('✓', lift([target[0] + .26, .14, target[2] - .08], .17), palette.signal);
  };
}
