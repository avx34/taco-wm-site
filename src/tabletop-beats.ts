export const tabletopBeats = [
  { name: 'Read task', action: 'Reading the routing rule', memory: 'Ring → A · Cube → B · Cylinder → C', explanation: 'The robot sees two objects and an opaque divider. The routing rule gives all three destinations up front.', record: 'Routing rule', key: true },
  { name: 'Open A', action: 'Lifting the lid on A', memory: 'A has a hinged lid.', explanation: 'The robot grips the handle and swings open container A before moving the ring.', record: 'A latch', key: false },
  { name: 'Place ring', action: 'Placing the ring in A', memory: 'Ring → A', explanation: 'The robot lifts the ring over the rim and releases it inside A.', record: 'Ring grasp', key: false },
  { name: 'Close A', action: 'Closing the lid on A', memory: 'Ring inside A · placement recorded', explanation: 'The lid closes over the ring. Its placement is now part of task history.', record: 'A placement', key: true },
  { name: 'Place cube', action: 'Placing the cube in B', memory: 'Cube → B', explanation: 'Container B is already open. The robot carries the cube to B and releases it.', record: 'Cube placement', key: true },
  { name: 'Clear view', action: 'Moving the divider aside', memory: 'The divider blocks the camera’s view.', explanation: 'The arm lifts the divider out of the sightline. A cylinder comes into view behind it.', record: 'Occlusion', key: false },
  { name: 'Open C', action: 'Lifting the lid on C', memory: 'The cylinder is now visible.', explanation: 'The robot opens C. The cylinder is visible now, but the image alone gives no destination.', record: 'Cylinder view', key: true },
  { name: 'Place cylinder', action: 'Placing the cylinder in C', memory: 'Earlier routing rule recalled · Cylinder → C', explanation: 'SKIM uses the instruction from the first step to route the newly visible cylinder to C.', record: 'C placement', key: true },
  { name: 'Close C', action: 'Closing the lid on C', memory: 'Ring in A · Cube in B · Cylinder in C', explanation: 'The robot closes C. A and C are closed, B remains open, and all three objects are sorted.', record: 'C closure', key: false },
] as const;

export const placementFraction = .80;
export const clearViewStep = 5;
export const revealMoment = clearViewStep + .49;
export const tabletopWidth = 820;
export const tabletopHeight = 420;

export function placedCount(time: number) {
  return [2, 4, 7].filter(step => time >= step + placementFraction).length;
}
