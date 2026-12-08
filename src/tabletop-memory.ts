import { tabletopBeats } from './tabletop-beats';

export const strategies = ['Full History', 'Sliding Window', 'SKIM'] as const;
export const recallStep = 7;

export const keyframes = [
  { title: 'Routing rule', detail: 'Ring → A · Cube → B · Cylinder → C', focus: [25, 16], tokens: 48 },
  { title: 'A lid closed', detail: 'The lid and handle of A are visible before the arm opens it.', focus: [64, 56], tokens: 192 },
  { title: 'Ring in view', detail: 'The ring is still on the table. The lid of A is open.', focus: [46, 75], tokens: 192 },
  { title: 'Ring in A', detail: 'The ring has been placed in A. The lid is still open.', focus: [64, 61], tokens: 224 },
  { title: 'Cube on table', detail: 'The cube is still on the table, beside open container B.', focus: [61, 79], tokens: 192 },
  { title: 'Blocked view', detail: 'The opaque divider hides the cylinder.', focus: [53, 60], tokens: 224 },
  { title: 'Cylinder revealed', detail: 'The divider has moved. The camera can see the cylinder.', focus: [53, 61], tokens: 224 },
  { title: 'C open', detail: 'Container C is open. The early routing rule gives the cylinder its destination.', focus: [78, 71], tokens: 224 },
  { title: 'Cylinder in C', detail: 'The cylinder is in C. The lid has yet to close.', focus: [79, 81], tokens: 224 },
] as const;

export const intervals = [
  { name: 'Sort the ring', first: 0, end: 4 },
  { name: 'Sort the cube and clear the view', first: 4, end: 7 },
  { name: 'Sort the cylinder', first: 7, end: tabletopBeats.length },
] as const;

export const prefixTokens = 320;

export function memoryState(strategy: number, step: number, record: number, windowSize = 3) {
  if (record > step) return 'pending';
  if (record === step) return 'current';
  const keep = strategy === 0 || (strategy === 1 && record > step - windowSize)
    || (strategy === 2 && tabletopBeats[record].key);
  return keep ? 'kept' : 'dropped';
}

export function intervalCost(strategy: number, first: number, end: number, windowSize = 3) {
  let tokens = 0;
  let pairs = 0;
  for (let step = first; step < end; step++) {
    const input = keyframes.reduce((total, frame, record) => {
      const state = memoryState(strategy, step, record, windowSize);
      return state === 'current' || state === 'kept' ? total + frame.tokens : total;
    }, prefixTokens);
    tokens += input;
    pairs += input * (input + 1) / 2;
  }
  return { tokens, pairs };
}
