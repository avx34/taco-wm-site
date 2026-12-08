import type { MotionRuntime, SceneImage } from './site-motion';
import { keyframes, memoryState } from './tabletop-memory';

type MemoryState = ReturnType<typeof memoryState>;
const status = { pending: 'Upcoming', current: 'Current', kept: 'Retained', dropped: 'Dropped' };
const imageWidth = 208;
const imageHeight = 122;
const edgeX = 65;
const edgeY = 48;
const fragmentSize = 8;
const fragments = Array.from({ length: Math.ceil(imageHeight / fragmentSize) }, (_, row) =>
  Array.from({ length: imageWidth / fragmentSize }, (_, column) => {
    const x = column * fragmentSize;
    const y = row * fragmentSize;
    const variation = ((row * 37 + column * 17) % 43) / 42;
    return {
      x, y, height: Math.min(fragmentSize, imageHeight - y),
      delay: (1 - x / imageWidth) * .26 + variation * .18,
      driftX: 12 + variation * 51,
      driftY: -14 - ((row * 19 + column * 29) % 34),
      spark: (row * 3 + column * 7) % 13 === 0,
    };
  }),
).flat();

function paintFragments(canvas: HTMLCanvasElement, image: HTMLImageElement, elapsed: number) {
  const context = canvas.getContext('2d')!;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#ffb3a1';
  for (const tile of fragments) {
    const progress = Math.max(0, (elapsed - tile.delay) / (1 - tile.delay));
    const travel = progress * (.55 + progress * .45);
    const x = Math.round(edgeX + tile.x + tile.driftX * travel);
    const y = Math.round(edgeY + tile.y + tile.driftY * travel);
    const size = 1 - .7 * progress;
    context.globalAlpha = 1 - progress;
    context.drawImage(image, tile.x, tile.y, fragmentSize, tile.height, x, y, Math.ceil(fragmentSize * size), Math.ceil(tile.height * size));
    if (tile.spark && progress > .06) {
      context.globalAlpha = (1 - progress) * .55;
      context.fillRect(x, y, Math.ceil(4 * size), Math.ceil(4 * size));
    }
  }
  context.globalAlpha = 1;
}

export function createMemoryFlow(root: HTMLElement, images: SceneImage[], motion: MotionRuntime) {
  const section = root.querySelector<HTMLElement>('#memory-flow')!;
  const board = section.querySelector<HTMLElement>('.memory-flow-board')!;
  const count = section.querySelector<HTMLElement>('.memory-flow-count')!;
  const stack = section.querySelector<HTMLElement>('.memory-flow-stack')!;
  const deck = section.querySelector<HTMLElement>('.memory-flow-deck')!;
  const summary = section.querySelector<HTMLElement>('.memory-flow-summary')!;
  const policies = [...section.querySelectorAll<HTMLButtonElement>('[data-flow-policy]')];
  const records = [...section.querySelectorAll<HTMLElement>('[data-flow-record]')].map((element, index) => {
    const image = element.querySelector('img')!;
    image.src = images[index].thumbnail;
    return { element, image, canvas: element.querySelector('canvas')!, label: element.querySelector('.memory-flow-state')! };
  });
  let states: MemoryState[] = [];
  let stage = -1;
  let windowSize = 3;
  let complete = false;
  let strategy = 2;
  let fragmentRequest = 0;

  function dissolve(departing: typeof records) {
    if (!departing.length) return;
    function clear() {
      departing.forEach(({ element, canvas }) => {
        canvas.hidden = true;
        element.classList.remove('is-dissolving');
      });
    }
    const start = performance.now();
    departing.forEach(({ element, image, canvas }) => {
      element.classList.add('is-dissolving');
      paintFragments(canvas, image, 0);
      canvas.hidden = false;
    });
    function frame(now: number) {
      const elapsed = (now - start) / 920;
      if (elapsed >= 1 || motion.paused) { clear(); return; }
      departing.forEach(({ image, canvas }) => paintFragments(canvas, image, elapsed));
      fragmentRequest = requestAnimationFrame(frame);
    }
    fragmentRequest = requestAnimationFrame(frame);
  }

  function assemble(retained: number[], animate: boolean) {
    stack.hidden = false;
    const destination = deck.getBoundingClientRect();
    deck.replaceChildren(...retained.map((record, rank) => {
      const image = document.createElement('img');
      image.className = 'memory-flow-layer';
      image.src = images[record].thumbnail;
      image.alt = '';
      image.dataset.stackRecord = String(record);
      const offset = rank - (retained.length - 1) / 2;
      const angle = rank === 0 ? 0 : (rank % 2 === 0 ? -1 : 1) * (2 + rank * .45);
      image.style.setProperty('--pile-rest', `translate(${offset * 8}px, ${offset * 4}px) rotate(${angle}deg)`);
      image.style.setProperty('--pile-layer', String(retained.length - rank));
      if (animate && destination.width > 0) {
        const source = records[record].image.getBoundingClientRect();
        image.style.setProperty('--pile-start', `translate(${source.left - destination.left}px, ${source.top - destination.top}px) scale(${source.width / destination.width})`);
        image.style.setProperty('--pile-delay', `${rank * 65}ms`);
        image.classList.add('memory-flow-layer-in');
      }
      return image;
    }));
    summary.textContent = retained.map(index => keyframes[index].title).join(' · ');
    summary.hidden = false;
  }

  function render(animateDrops: boolean, animateStack: boolean) {
    cancelAnimationFrame(fragmentRequest);
    const nextStates = records.map((_, index) => memoryState(strategy, stage, index, windowSize));
    const retained = nextStates.flatMap((state, index) => state === 'kept' || state === 'current' ? [index] : []);
    const departing = records.filter(({ image }, index) => animateDrops && nextStates[index] === 'dropped'
      && (states[index] === 'kept' || states[index] === 'current') && image.complete && image.naturalWidth > 0);
    records.forEach(({ element, label, canvas }, index) => {
      const state = nextStates[index];
      element.dataset.state = state;
      label.textContent = status[state];
      element.classList.remove('is-dissolving');
      canvas.hidden = true;
    });
    states = nextStates;
    count.textContent = complete
      ? `Final stack · ${retained.length} of ${records.length} keyframes`
      : `${retained.length} of ${stage + 1} keyframes in context`;
    if (complete) assemble(retained, animateStack);
    else {
      stack.hidden = true;
      deck.replaceChildren();
      summary.hidden = true;
      dissolve(departing);
    }
    board.dataset.phase = complete ? 'stack' : 'timeline';
  }

  policies.forEach(button => button.addEventListener('click', () => {
    const selected = Number(button.dataset.flowPolicy);
    if (strategy === selected) return;
    strategy = selected;
    policies.forEach(policy => policy.setAttribute('aria-pressed', String(policy === button)));
    render(false, false);
  }));

  return (nextStage: number, nextWindow: number, finished: boolean) => {
    if (stage === nextStage && windowSize === nextWindow && complete === finished) return;
    const inView = board.getBoundingClientRect();
    const animate = !motion.paused && inView.bottom > 0 && inView.top < innerHeight;
    const animateDrops = animate && !finished && nextStage === stage + 1 && nextWindow === windowSize;
    const animateStack = animate && finished && !complete;
    stage = nextStage;
    windowSize = nextWindow;
    complete = finished;
    render(animateDrops, animateStack);
  };
}
