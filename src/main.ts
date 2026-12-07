import './styles.css';
import { createTabletopScene } from './tabletop';
import { clearViewStep, placedCount, revealMoment, tabletopBeats, tabletopHeight, tabletopWidth } from './tabletop-beats';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Missing #app root element.');

const methods = ['Full History', 'Sliding Window', 'SKIM'];
const lastStage = tabletopBeats.length - 1;
const stageUnits = 100;
const endOfTimeline = tabletopBeats.length * stageUnits;
const stageDuration = 3600;
const recallStep = 7;
const windowSize = 3;

const groups = [
  { title: 'Simulation', numbers: [['−52.4%', 'Input tokens'], ['−24.4%', 'Latency'], ['+8.3 pp', 'Success rate']] },
  { title: 'Real world', numbers: [['−71.9%', 'Input tokens'], ['−52.5%', 'Latency'], ['69.7% → 85.0%', 'Success rate']] },
];
const comparisons = {
  tokens: { label: 'Input tokens', values: [20.1, 4.3], unit: 'M', reduction: '78.6%' },
  latency: { label: 'Latency', values: [81.7, 20.2], unit: ' min', reduction: '75.3%' },
};
type Metric = keyof typeof comparisons;

root.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="top"><div class="shell header">
    <a class="wordmark" href="#top">SKIM<span>.</span></a>
    <nav aria-label="Page sections">
      <a href="#glance">At a Glance</a><a href="#method">Method</a><a href="#context">Context</a><a href="#results">Results</a>
    </nav>
  </div></header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="title"><div class="shell hero-inner">
      <div>
        <p class="eyebrow">Selective Key Information Management</p>
        <h1 id="title">SKIM<span>.</span></h1>
        <p class="subtitle">Selection, Not Compression: Adaptive Context Management for Embodied Agents in Long-Horizon Manipulation</p>
        <p class="insight">An early instruction can determine a late action. SKIM keeps that instruction available as the robot’s history grows.</p>
        <div class="actions"><a class="button primary" href="#glance">Play the timeline <span aria-hidden="true">↓</span></a><a class="button" href="#results">View results</a></div>
        <details><summary>Abstract</summary><p>SKIM selects useful records from mixed-modal history and builds a model context with a stable prefix, selected records in chronological order, and the current observation. SKIM-Adapt adjusts retention over the course of the task.</p></details>
      </div>
      <figure class="hero-figure">
        <figcaption>How SKIM builds the next context</figcaption>
        <div class="context-line"><span>01</span><div><small>Fixed</small><strong>Static prefix</strong></div></div>
        <div class="context-line selected"><span>02</span><div><small>Selected</small><strong>Key history</strong><div class="chips"><span>Vision</span><span>Plans</span><span>Actions</span><span>Experience</span></div></div></div>
        <div class="context-line"><span>03</span><div><small>Latest</small><strong>Current observation</strong></div></div>
        <p class="figure-note">Conceptual diagram</p>
      </figure>
    </div></section>
    <section class="band" id="glance"><div class="shell section">
      <p class="eyebrow">At a Glance</p><h2>A late decision can depend on an early cue.</h2>
      <p class="intro">Sort three objects into three containers. Open the lids, clear the camera’s view, then use an instruction from the start to place the newly visible object.</p>
      <div class="timeline panel">
        <div class="tabletop-player" aria-label="Illustrative tabletop replay">
          <div class="tabletop-screen">
            <canvas id="tabletop-canvas" width="${tabletopWidth}" height="${tabletopHeight}" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Sort the ring, cube and cylinder into A, B and C.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-count" id="sort-count">0 / 3 sorted</p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
          <div class="timeline-row">
            <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶ Play</button>
            <input id="stage-range" type="range" min="0" max="${endOfTimeline}" value="0" aria-label="Replay position">
            <span class="counter" id="replay-time" aria-hidden="true"></span>
            <button id="full-replay" class="replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        <span class="counter" id="stage-count">1 / ${tabletopBeats.length}</span>
        ${tabletopBeats.map((step, index) => `<button type="button" data-stage="${index}" aria-pressed="${index === 0}">${step.name}</button>`).join('')}
      </div>
      <div id="stage" aria-live="polite"></div>
        <div class="memory-tracks" aria-label="Memory retained by each strategy">
          ${methods.map((name, index) => `
            <div class="memory-lane" data-lane="${index}">
              <h3>${name}</h3>
              <div class="memory-road" aria-hidden="true">
                <div class="memory-road-fill"></div><div class="memory-marker"></div>
              </div>
              <ul class="memory-records">${tabletopBeats.map(({record}, i) => `
                <li ${i === 0 ? 'class="cue"' : ''}>${record}<span class="record-state"></span></li>
              `).join('')}</ul>
              <p class="lane-outcome" aria-live="polite"></p>
            </div>`).join('')}
        </div>
        <p class="timeline-note">Illustrative tabletop replay. The scene follows SKIM; the lanes show how Full History and Sliding Window handle the same records.</p>
      </div>
    </div></section>
    <section class="shell section" id="method">
      <p class="eyebrow">Method</p><h2>Select the useful records. Keep the prefix stable.</h2>
      <p class="intro">SKIM scores a mixed history, preserves the order of the selected records, and adjusts how much to keep as the task changes.</p>
      <div class="grid four">
        <article class="panel"><h3>Mixed History</h3><p>Collect visual history, plans, action feedback and experience as the task progresses.</p></article>
        <article class="panel"><h3>Select</h3><p>Score records within each modality and retain the smallest ranked subset that reaches the relevance coverage threshold.</p></article>
        <article class="panel"><h3>Render</h3><p>Keep the prefix stable for KV cache reuse, preserve the order of selected records and keep tool calls paired with their results.</p></article>
        <article class="panel"><h3>Retention Policy</h3><p>SKIM-Zero uses a preset coverage threshold. SKIM-Adapt adjusts the threshold to the task stage.</p></article>
      </div>
    </section>
    <section class="band"><div class="shell section" id="experiments">
      <p class="eyebrow">Overview &amp; Experiments</p><h2>From tabletop to simulation</h2>
      <div class="grid two">
        <article class="panel"><h3>Real-world policy</h3><p>Organize Tabletop is a long-horizon task that requires the robot to arrange 12 objects. The README summarizes the task-level token and latency comparison below.</p><p class="status">Task recordings and synchronized camera views pending.</p><a href="#context">See the tabletop totals ↓</a></article>
        <article class="panel"><h3>Simulation baselines</h3><p>The planned comparison pairs Full History, Sliding Window, Agent Self-Summarization and SKIM on one task with the same starting state.</p><p class="status">Synchronized comparison recordings pending.</p><a href="#results">See the reported simulation results ↓</a></article>
      </div>
    </div></section>
    <section class="shell section" id="context">
      <p class="eyebrow">Context Consumption</p><h2>How much context does one tabletop task use?</h2>
      <p class="intro">Organize Tabletop / 12-Object Arrangement. Approximate totals reported in the project README. Per-step traces, retained-record counts and episode identifiers are pending.</p>
      <div class="controls" aria-label="Comparison metric">
        <button type="button" data-metric="tokens" aria-pressed="true">Input tokens</button>
        <button type="button" data-metric="latency" aria-pressed="false">Latency</button>
      </div>
      <div id="comparison" class="panel bars" aria-live="polite"></div>
    </section>
    <section class="band" id="results"><div class="shell section">
      <p class="eyebrow">Results</p><h2>Less context, higher task success.</h2>
      <p class="intro">Aggregate values reported in the project README. Original figures, full tables and ablations are pending.</p>
      <div class="grid two">${groups.map(group => `
        <article class="panel results"><h3>${group.title}</h3>
          <dl>${group.numbers.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        </article>`).join('')}
      </div>
    </div></section>
    <section class="shell section ending" id="conclusion">
      <h2>Conclusion</h2>
      <p>SKIM selects key context while retaining a stable prefix for cache reuse. Adaptive retention lets the amount of history change with the task stage. The reported evaluation covers fixed goals and tabletop settings. Future work includes goals that change during execution and a wider range of embodied platforms.</p>
      <div class="citation" id="citation"><h3>BibTeX</h3><p>Camera-ready citation pending.</p></div>
    </section>
  </main>
  <footer class="shell footer"><a class="wordmark" href="#top">SKIM<span>.</span></a><a href="#top">Back to top ↑</a></footer>
`;

const stagePanel = root.querySelector<HTMLDivElement>('#stage')!;
const drawTabletop = createTabletopScene(root.querySelector<HTMLCanvasElement>('#tabletop-canvas')!);
const robotAction = root.querySelector<HTMLElement>('#robot-action')!;
const robotMemory = root.querySelector<HTMLElement>('#robot-memory')!;
const sortCount = root.querySelector<HTMLElement>('#sort-count')!;
const lanes = root.querySelectorAll<HTMLDivElement>('[data-lane]');
const finalOutcomes = [
  'Finds the earlier routing rule in the full log.',
  'The cylinder is visible, but its destination has left the window.',
  'Recalls Cylinder → C from the retained routing rule.',
];

function renderStage(index: number) {
  const step = tabletopBeats[index];
  stagePanel.textContent = step.explanation;


  lanes.forEach((lane, laneIndex) => {
    let retainedCount = 0;
    lane.querySelectorAll<HTMLLIElement>('li').forEach((record, recordIndex) => {
      const recent = recordIndex > index - windowSize;
      const kept = laneIndex === 0 || (laneIndex === 1 && recent)
        || (laneIndex === 2 && (tabletopBeats[recordIndex].key || recordIndex === index));
      const state = recordIndex > index ? 'Pending' : kept ? 'Kept' : 'Dropped';
      if (state === 'Kept') retainedCount++;
      record.dataset.state = state;
      record.querySelector('span')!.textContent = state;
    });
    lane.querySelector('.lane-outcome')!.textContent = index >= recallStep
      ? finalOutcomes[laneIndex]
      : `${retainedCount} of ${index + 1} records retained`;
    lane.dataset.result = index >= recallStep ? (laneIndex === 1 ? 'missing' : 'found') : '';
  });
}

const comparison = root.querySelector<HTMLDivElement>('#comparison')!;
function renderComparison(metric: Metric) {
  const { label, values, unit, reduction } = comparisons[metric];
  comparison.innerHTML = `
    <p class="chart-summary"><strong>${reduction} lower</strong> <span>${label.toLowerCase()} with SKIM</span></p>
    ${values.map((value, index) => `
      <div class="bar-row">
        <span>${index === 0 ? 'Full History' : 'SKIM'}</span><strong>${value.toFixed(1)}${unit}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${index === 1 ? 'skim-bar' : ''}" style="width:${value / Math.max(...values) * 100}%"></div></div>
      </div>`).join('')}`;
}

const stageButtons = root.querySelectorAll<HTMLButtonElement>('[data-stage]');
const stageRange = root.querySelector<HTMLInputElement>('#stage-range')!;
const stageCount = root.querySelector<HTMLSpanElement>('#stage-count')!;
const playButton = root.querySelector<HTMLButtonElement>('#play-stage')!;
const timeline = root.querySelector<HTMLDivElement>('.timeline')!;
const replayTime = root.querySelector<HTMLSpanElement>('#replay-time')!;
const fullReplay = root.querySelector<HTMLButtonElement>('#full-replay')!;
const player = root.querySelector<HTMLDivElement>('.tabletop-player')!;
if (document.fullscreenEnabled && player.requestFullscreen) {
  fullReplay.hidden = false;
  fullReplay.addEventListener('click', () => {
    const change = document.fullscreenElement === player ? document.exitFullscreen() : player.requestFullscreen();
    void change.catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => {
    fullReplay.setAttribute('aria-label', document.fullscreenElement === player ? 'Exit full screen' : 'Full screen');
  });
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentStage = -1;
let position = 0;
let playback: number | undefined;

function showPosition(next: number) {
  position = next;
  const index = Math.min(lastStage, Math.floor(next / stageUnits));
  stageRange.value = String(Math.round(next));
  timeline.style.setProperty('--position', `${next / endOfTimeline * 100}%`);
  const seconds = Math.floor(next / stageUnits * stageDuration / 1000);
  const total = Math.floor(tabletopBeats.length * stageDuration / 1000);
  const clock = `0:${String(seconds).padStart(2, '0')} / 0:${total}`;
  const count = `${placedCount(next / stageUnits)} / 3 sorted`;
  if (sortCount.textContent !== count) sortCount.textContent = count;
  if (replayTime.textContent !== clock) replayTime.textContent = clock;
  const sceneTime = motionPreference.matches && next < endOfTimeline ? index : next / stageUnits;
  drawTabletop(sceneTime);
  const memory = index === clearViewStep && sceneTime >= revealMoment
    ? 'Camera view clear · cylinder revealed'
    : tabletopBeats[index].memory;
  if (robotMemory.textContent !== memory) robotMemory.textContent = memory;
  const action = next === endOfTimeline ? 'Sorting complete · lids A and C closed' : tabletopBeats[index].action;
  if (robotAction.textContent !== action) robotAction.textContent = action;
  if (index === currentStage) return;

  currentStage = index;
  stageRange.setAttribute('aria-valuetext', tabletopBeats[index].name);
  stageCount.textContent = `${index + 1} / ${tabletopBeats.length}`;
  stageButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  renderStage(index);
}

function stopPlayback() {
  if (playback !== undefined) window.cancelAnimationFrame(playback);
  playback = undefined;
  playButton.textContent = position === endOfTimeline ? '↻ Replay' : '▶ Play';
  playButton.setAttribute('aria-label', position === endOfTimeline ? 'Replay timeline' : 'Play timeline');
}

function seekPosition(next: number) {
  showPosition(next);
  stopPlayback();
}

playButton.addEventListener('click', () => {
  if (playback !== undefined) {
    stopPlayback();
    return;
  }
  if (position === endOfTimeline) showPosition(0);
  playButton.textContent = 'Ⅱ Pause';
  playButton.setAttribute('aria-label', 'Pause timeline');
  const start = performance.now();
  const initialPosition = position;
  function advance(now: number) {
    const next = Math.min(endOfTimeline, initialPosition + (now - start) * stageUnits / stageDuration);
    showPosition(motionPreference.matches && next < endOfTimeline ? Math.floor(next / stageUnits) * stageUnits : next);
    if (next === endOfTimeline) stopPlayback();
    else playback = window.requestAnimationFrame(advance);
  }
  playback = window.requestAnimationFrame(advance);
});

stageRange.addEventListener('input', () => seekPosition(stageRange.valueAsNumber));
stageButtons.forEach((button, index) => button.addEventListener('click', () => seekPosition(index * stageUnits)));

const metricButtons = root.querySelectorAll<HTMLButtonElement>('[data-metric]');
metricButtons.forEach(button => button.addEventListener('click', () => {
  metricButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderComparison(button.dataset.metric === 'latency' ? 'latency' : 'tokens');
}));

showPosition(0);
renderComparison('tokens');
