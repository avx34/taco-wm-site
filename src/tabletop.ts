type Point = readonly [number, number];
type Pose = { tip: Point; block: Point; closed: boolean };

const width = 760;
const height = 320;
const base: Point = [143, 165];
const resting: Point = [305, 228];
const pickup: Point = [402, 216];
const staging: Point = [478, 230];
const target: Point = [614, 101];
const alternate: Point = [614, 224];
const survey: Point = [360, 108];

const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};
const mix = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

function poseAt(time: number): Pose {
  if (time < 1) return { tip: mix(resting, survey, ease(time * 1.3)), block: pickup, closed: false };
  if (time < 1.35) return { tip: mix(survey, pickup, ease((time - 1) / .35)), block: pickup, closed: false };
  if (time < 1.8) {
    const block = mix(pickup, staging, ease((time - 1.35) / .45));
    return { tip: block, block, closed: true };
  }
  if (time < 2.2) return { tip: staging, block: staging, closed: true };
  if (time < 2.84) {
    const block = mix(staging, target, ease((time - 2.2) / .64));
    return { tip: block, block, closed: true };
  }
  return { tip: mix(target, [544, 159], ease((time - 2.84) / .16)), block: target, closed: false };
}

export function createTabletopScene(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return (_time: number) => {};
  const scale = Math.min(2, Math.max(1, window.devicePixelRatio));
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);

  function plate(x: number, y: number, w: number, h: number, radius: number, fill: string, outline?: string) {
    ctx!.beginPath();
    ctx!.roundRect(x, y, w, h, radius);
    ctx!.fillStyle = fill;
    ctx!.fill();
    if (outline) {
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = outline;
      ctx!.stroke();
    }
  }

  function stroke(points: Point[], thickness: number, color: string, dashed = false) {
    ctx!.beginPath();
    ctx!.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx!.lineTo(...point);
    ctx!.lineCap = 'round';
    ctx!.lineJoin = 'round';
    ctx!.lineWidth = thickness;
    ctx!.strokeStyle = color;
    ctx!.setLineDash(dashed ? [4, 7] : []);
    ctx!.stroke();
    ctx!.setLineDash([]);
  }

  function dot([x, y]: Point, radius: number, color: string) {
    ctx!.beginPath();
    ctx!.arc(x, y, radius, 0, 2 * Math.PI);
    ctx!.fillStyle = color;
    ctx!.fill();
  }

  function label(text: string, x: number, y: number, color: string) {
    ctx!.font = '600 13px monospace';
    ctx!.fillStyle = color;
    ctx!.fillText(text, x, y);
  }

  function tray([x, y]: Point, name: string, active: boolean) {
    const border = active ? '#ffbd73' : '#65717b';
    plate(x - 51, y - 38, 102, 76, 12, '#12191d', '#47545d');
    plate(x - 46, y - 34, 92, 66, 9, active ? '#3e2c1b' : '#202b31', border);
    label(name, x - 24, y - 45, active ? '#ffbd73' : '#c1ccd2');
  }

  return (time: number) => {
    const { tip, block, closed } = poseAt(time);
    const bg = ctx.createLinearGradient(0, 0, 760, 320);
    bg.addColorStop(0, '#252e34');
    bg.addColorStop(1, '#172025');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    plate(21, 21, 718, 278, 15, '#242e34', '#4f5a62');

    for (let x = 42; x < 726; x += 18) {
      for (let y = 42; y < 287; y += 18) dot([x, y], 1, '#3e4a52');
    }

    const recalling = time >= 2;
    tray(target, 'TRAY A', time < 1 || recalling);
    tray(alternate, 'TRAY B', false);
    if (recalling) stroke([staging, [548, 190], target], 2, '#da9b5d', true);
    label('STAGING', 440, 272, '#bdc8ce');
    plate(455, 208, 46, 44, 6, '#2a373e', '#677782');

    const elbow: Point = [base[0] + (tip[0] - base[0]) * .48, Math.min(base[1], tip[1]) - 40];
    const wrist: Point = [tip[0] - 27, tip[1]];
    stroke([base, elbow, wrist], 28, '#10181e');
    stroke([base, elbow, wrist], 19, '#899da9');
    stroke([base, elbow, wrist], 5, '#d0dce2');
    dot(base, 37, '#242d33');
    dot(base, 29, '#748995');
    dot(base, 20, '#31434e');
    dot(base, 7, '#9facb3');
    dot(elbow, 16, '#26343c');
    dot(elbow, 11, '#aebec7');
    dot(wrist, 11, '#344955');

    const grip = closed ? 13 : 22;
    stroke([wrist, [tip[0] - 16, tip[1] - grip], [tip[0] + 10, tip[1] - grip]], 5, '#c9d7dd');
    stroke([wrist, [tip[0] - 16, tip[1] + grip], [tip[0] + 10, tip[1] + grip]], 5, '#c9d7dd');
    plate(block[0] - 12, block[1] - 9, 25, 25, 5, '#8d4c1b');
    plate(block[0] - 12, block[1] - 13, 25, 23, 5, '#efad59', '#ffe2ad');

    if (time >= 2.84) {
      dot([target[0] + 35, target[1] - 23], 11, '#466f51');
      stroke([[target[0] + 30, target[1] - 23], [target[0] + 34, target[1] - 19], [target[0] + 40, target[1] - 26]], 2, '#ecfff0');
    }
  };
}
