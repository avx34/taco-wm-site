import './styles.css';
import { createSiteMotion } from './site-motion';
import { createTabletopScene } from './tabletop';
import { intervalCost, intervals, keyframes, memoryState, prefixTokens, recallStep, strategies } from './tabletop-memory';
import { clearViewStep, placedCount, tabletopBeats, tabletopHeight, tabletopWidth } from './tabletop-beats';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Missing #app root element.');

const lastStage = tabletopBeats.length - 1;
const stageUnits = 100;
const endOfTimeline = tabletopBeats.length * stageUnits;
const stageDuration = 3600;
const phaseTime = (step: number) => (step * stageDuration / 1000).toFixed(1);
const intervalTime = (first: number, end: number) => `${phaseTime(first)}–${phaseTime(end)} s`;
const labels = { pending: 'Pending', current: 'Current', kept: 'Available', dropped: 'Dropped' };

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
    <button class="motion-toggle" id="motion-toggle" type="button" aria-pressed="false">Pause motion</button>
  </div></header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="title">
      <div class="hero-wall" aria-hidden="true">
        ${[2, 1, 7, 4, 6, 5, 4, 8, 6, 3, 7, 3, 1, 2, 8].map((frame, index) => `
          <div class="hero-tile${index === 7 ? ' hero-tile-focus' : ''}"><img data-hero-frame="${frame}" alt="" width="${tabletopWidth}" height="${tabletopHeight}"></div>
        `).join('')}
      </div>
      <div class="hero-film" aria-hidden="true"><canvas width="820" height="420"></canvas><p class="film-caption"></p><span class="film-time"></span></div>
      <div class="hero-tools"><button type="button" id="intro-skip">Skip intro ↓</button><button type="button" id="intro-replay">↻ Replay intro</button></div>
      <div class="shell hero-inner">
        <p class="eyebrow">SKIM / Selective Key Information Management</p>
        <div class="hero-title"><h1 id="title"><span>Selection,</span> <span>Not Compression</span></h1><div class="hero-mark" aria-hidden="true"><span>S</span><span>K</span><span>I</span><span>M</span><i>.</i></div></div>
        <p class="subtitle">Adaptive Context Management for Embodied Agents<br class="hero-break"> in Long-Horizon Manipulation</p>
        <p class="insight">An early instruction can determine a late action. SKIM keeps that instruction available as the robot’s history grows.</p>
        <div class="actions"><a class="button primary" href="#glance">Play the timeline <span aria-hidden="true">↓</span></a><a class="button" href="#results">View results</a></div>
        <details class="abstract"><summary>Abstract</summary><p>SKIM selects useful records from mixed-modal history and builds a model context with a stable prefix, selected records in chronological order, and the current observation. SKIM-Adapt adjusts retention over the course of the task.</p></details>
      </div>
    </section>
    <section class="observation-strip" aria-label="Live scene and remembered observation">
      <div class="shell strip-labels"><span>Live scene</span><p>The task moves on. An observation stays in the past.</p><span>Remembered frame</span></div>
      <div class="strip-track"><div class="observation-line"><span>Observe</span></div></div>
      <p class="shell motion-note">Illustrative scenes from the tabletop replay.</p>
    </section>
    <section class="shell section" id="glance">
      <header class="section-head">
        <p class="eyebrow">At a Glance</p><h2>A late decision can depend on an early cue.</h2>
        <p class="intro">Sort three objects into three containers. Open the lids, clear the camera’s view, then use an instruction from the start to place the newly visible object.</p>
      </header>
      <div class="timeline panel">
        <div class="tabletop-player" aria-label="Illustrative tabletop replay">
          <div class="timeline-row">
            <button id="play-stage" class="button primary play" type="button" data-play-timeline aria-label="Play timeline">▶ Play</button>
            <label class="timeline-scrubber" for="stage-range">
              <span>Replay position</span>
              <span class="counter" id="replay-time" aria-hidden="true"></span>
              <input id="stage-range" type="range" data-timeline-position min="0" max="${endOfTimeline}" value="0" aria-label="Replay position">
            </label>
            <button id="full-replay" class="button replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
          <div class="tabletop-screen">
            <canvas id="tabletop-canvas" width="${tabletopWidth}" height="${tabletopHeight}" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Sort the ring, cube and cylinder into A, B and C.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-count" id="sort-count">0 / 3 sorted</p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
        </div>
        <div class="controls stage-controls" role="group" aria-label="Task stages">
          ${tabletopBeats.map((step, index) => `<button type="button" data-stage="${index}" aria-pressed="${index === 0}">${step.name}<span>${phaseTime(index)} s</span></button>`).join('')}
        </div>
        <div class="stage-current"><span class="counter" id="stage-count">1 / ${tabletopBeats.length}</span><p id="stage" aria-live="polite"></p></div>
        <section class="memory-flow" id="memory-flow" aria-labelledby="memory-flow-title">
          <header class="memory-flow-header">
            <div><h3 id="memory-flow-title">Memory over time</h3><p>Play the task to see which keyframes stay in context and form the final stack.</p></div>
            <button class="button" type="button" data-play-timeline aria-label="Play timeline">▶ Play</button>
          </header>
          <div class="memory-flow-toolbar">
            <div class="controls" role="group" aria-label="Memory retention policy">
              ${[2, 1, 0].map(strategy => `<button type="button" data-flow-policy="${strategy}" aria-pressed="${strategy === 2}">${strategies[strategy]}</button>`).join('')}
            </div>
            <p class="counter memory-flow-count" role="status"></p>
          </div>
          <label class="timeline-scrubber memory-flow-scrubber" for="flow-position">
            <span>Replay position</span><span class="counter" data-replay-clock aria-hidden="true"></span>
            <input id="flow-position" type="range" data-timeline-position min="0" max="${endOfTimeline}" value="0" aria-label="Memory replay position">
          </label>
          <div class="memory-flow-board" data-phase="timeline">
            <ol class="memory-flow-grid" aria-label="Keyframes in chronological order">
              ${keyframes.map(({ title }, index) => `<li class="memory-flow-record" data-flow-record="${index}">
                <div class="memory-flow-slot"><img width="208" height="122" alt=""><canvas width="338" height="218" aria-hidden="true" hidden></canvas></div>
                <span class="memory-flow-time">${phaseTime(index)} s</span><span class="memory-flow-name">${title}</span><span class="memory-flow-state"></span>
              </li>`).join('')}
            </ol>
            <div class="memory-flow-stack" aria-hidden="true" hidden><div class="memory-flow-deck"></div></div>
          </div>
          <p class="memory-flow-summary" hidden></p>
        </section>
        <div class="retention-clocks" aria-label="One shared scene with three context policies">
          ${strategies.map((name, index) => `<article class="retention-clock" data-clock="${index}"><canvas width="246" height="126" aria-hidden="true"></canvas><div><strong>${name}</strong><span class="clock-budget"></span></div><p class="clock-cue"></p></article>`).join('')}
        </div>
        <p class="motion-note">The policies share one replay. *Token budgets are illustrative and include the shared prompt.</p>
        <section class="memory-inspector" aria-labelledby="memory-title">
          <h3 id="memory-title">Which records are in context?</h3>
          <p id="memory-stage" aria-live="polite"></p>
          <p>Select a keyframe to inspect it. The current observation is included in all three strategies.</p>
          <label class="window-control" for="window-size"><span>Sliding Window retention</span><output id="window-value">3 records</output><input id="window-size" type="range" min="1" max="6" value="3"></label>
          <div class="memory-scroll" role="region" aria-label="Keyframe comparison, scroll horizontally on small screens" tabindex="0">
            <table class="memory-matrix">
              <thead><tr><th scope="col">Strategy</th>
                ${keyframes.map(({ title }, index) => `
                  <th scope="col"><button type="button" class="frame-button" data-frame="${index}" aria-pressed="false">
                    <img data-thumb="${index}" alt="" width="104" height="61">
                    <span>${title}</span>
                  </button></th>
                `).join('')}
              </tr></thead>
              <tbody>${strategies.map((method, index) => `
                <tr data-lane="${index}">
                  <th scope="row">${method}</th>
                  ${keyframes.map(() => '<td class="memory-cell"></td>').join('')}
                </tr>`).join('')}</tbody>
            </table>
          </div>
          <figure class="frame-preview">
            <div class="frame-screen"><img id="memory-image" alt="" width="${tabletopWidth}" height="${tabletopHeight}">
              <canvas id="memory-glitch" width="820" height="420" aria-hidden="true"></canvas>
              <span id="frame-focus" aria-hidden="true"></span>
            </div>
            <figcaption>
              <span class="counter" id="frame-time"></span>
              <strong id="frame-title"></strong>
              <p id="frame-detail"></p>
              <ul id="memory-status"></ul>
            </figcaption>
          </figure>
        </section>
        <section class="interval-cost" aria-labelledby="cost-title">
          <h3 id="cost-title">Estimated compute by interval</h3>
          <div class="controls cost-controls" role="group" aria-label="Replay interval">
            ${intervals.map((interval, index) => `<button type="button" data-interval="${index}" aria-pressed="false">
              ${interval.name} <span>${intervalTime(interval.first, interval.end)}</span>
            </button>`).join('')}
          </div>
          <p id="cost-summary" aria-live="polite"></p>
          <div class="cost-scroll" role="region" aria-label="Interval compute comparison" tabindex="0">
            <table class="cost-table">
              <thead><tr><th scope="col">Strategy</th><th scope="col">Input tokens</th><th scope="col">Attention work (proxy)</th></tr></thead>
              <tbody id="cost-rows"></tbody>
            </table>
          </div>
          <details class="cost-method"><summary>How the estimate is calculated</summary>
            <p>Each stage makes one hypothetical model request. Each request includes a ${prefixTokens}-token shared prompt plus its available records. The routing rule is budgeted at 48 tokens. Each illustrated visual record uses 192–224 tokens. Input tokens are summed over the selected interval.</p>
            <p>Attention work sums <code>n × (n + 1) / 2</code> token pairs per request for dense causal attention at input length <code>n</code>. This estimate assumes no cache reuse and excludes generation and tool calls. The values illustrate how retained records affect the input budget.</p>
          </details>
        </section>
        <p class="timeline-note">Illustrative replay and compute estimates. The scene follows SKIM; the comparison applies three retention rules to the same records.</p>
      </div>
    </section>
    <section class="shell section" id="method">
      <header class="section-head">
        <p class="eyebrow">Method</p><h2>Select the useful records. Keep the prefix stable.</h2>
        <p class="intro">SKIM scores a mixed history, preserves the order of the selected records, and adjusts how much to keep as the task changes.</p>
      </header>
      <figure class="panel context-figure">
        <figcaption>How SKIM builds the next context</figcaption>
        <div class="context-compose">
          <div class="compose-input compose-prefix"><img data-motion-image="0" alt=""><small>Fixed</small><strong>Static prefix</strong></div>
          <div class="compose-input compose-history"><img data-motion-image="3" alt=""><small>Selected</small><strong>Key history</strong></div>
          <div class="compose-plus" aria-hidden="true">+</div>
          <div class="compose-output"><img data-motion-image="6" alt=""><div><small>Next model context</small><strong>Static prefix + key history + current observation</strong><p>Selected records retain their chronological order.</p></div></div>
          <div class="compose-flash" aria-hidden="true"></div>
          <div class="compose-ring" aria-hidden="true"></div>
        </div>
        <button class="text-control" id="compose-replay" type="button">↻ Replay composition</button>
      </figure>
      <div class="grid four">
        <article class="panel"><h3>Mixed History</h3><p>Collect visual history, plans, action feedback and experience as the task progresses.</p></article>
        <article class="panel"><h3>Select</h3><p>Score records within each modality and retain the smallest ranked subset that reaches the relevance coverage threshold.</p></article>
        <article class="panel"><h3>Render</h3><p>Keep the prefix stable for KV cache reuse, preserve the order of selected records and keep tool calls paired with their results.</p></article>
        <article class="panel"><h3>Retention Policy</h3><p>SKIM-Zero uses a preset coverage threshold. SKIM-Adapt adjusts the threshold to the task stage.</p></article>
      </div>
    </section>
    <section class="shell section" id="task-library">
      <header class="section-head"><p class="eyebrow">Task history</p><h2>One task. Every stage.</h2><p class="intro">Open a sequence or spin the stage library to inspect the nine-stage illustrative replay.</p></header>
      <div class="controls library-controls" role="group" aria-label="Browse task stages"><button type="button" data-library-view="stacks" aria-pressed="true">Sequences</button><button type="button" data-library-view="ring" aria-pressed="false">3D stage library</button></div>
      <div id="stage-stacks"></div>
      <div id="stage-ring" hidden><div class="stage-ring-camera"><div class="stage-ring"></div></div><div class="ring-tools"><button type="button" class="button" data-ring-turn="-1" aria-label="Turn stage library left">←</button><p>Drag to spin · select a stage to play</p><button type="button" class="button" data-ring-turn="1" aria-label="Turn stage library right">→</button></div></div>
    </section>
    <section class="shell section" id="experiments">
      <header class="section-head"><p class="eyebrow">Overview &amp; Experiments</p><h2>From tabletop to simulation</h2></header>
      <div class="grid two">
        <article class="panel"><h3>Real-world policy</h3><p>Organize Tabletop is a long-horizon task that requires the robot to arrange 12 objects. The README summarizes the task-level token and latency comparison below.</p><p class="status">Task recordings and synchronized camera views pending.</p><a href="#context">See the tabletop totals ↓</a></article>
        <article class="panel"><h3>Simulation baselines</h3><p>The planned comparison pairs Full History, Sliding Window, Agent Self-Summarization and SKIM on one task with the same starting state.</p><p class="status">Synchronized comparison recordings pending.</p><a href="#results">See the reported simulation results ↓</a></article>
      </div>
    </section>
    <section class="shell section" id="context">
      <header class="section-head">
        <p class="eyebrow">Context Consumption</p><h2>How much context does one tabletop task use?</h2>
        <p class="intro">Organize Tabletop / 12-Object Arrangement. Approximate totals reported in the project README. Per-step traces, retained-record counts and episode identifiers are pending.</p>
      </header>
      <div class="panel chart-panel">
        <div class="controls metric-controls" role="group" aria-label="Comparison metric">
          <button type="button" data-metric="tokens" aria-pressed="true">Input tokens</button>
          <button type="button" data-metric="latency" aria-pressed="false">Latency</button>
        </div>
        <div id="comparison" aria-live="polite"></div>
      </div>
    </section>
    <section class="shell section" id="results">
      <header class="section-head">
        <p class="eyebrow">Results</p><h2>Less context, higher task success.</h2>
        <p class="intro">Aggregate values reported in the project README. Original figures, full tables and ablations are pending.</p>
      </header>
      <div class="grid two">${groups.map(group => `
        <article class="panel results"><h3>${group.title}</h3>
          <dl>${group.numbers.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        </article>`).join('')}
      </div>
    </section>
    <section class="shell section" id="conclusion">
      <header class="section-head">
        <h2>Conclusion</h2>
        <p class="intro">SKIM selects key context while retaining a stable prefix for cache reuse. Adaptive retention lets the amount of history change with the task stage. The reported evaluation covers fixed goals and tabletop settings. Future work includes goals that change during execution and a wider range of embodied platforms.</p>
      </header>
      <div class="citation" id="citation"><h3>BibTeX</h3><p>Camera-ready citation pending.</p></div>
    </section>
  </main>
  <footer class="shell footer"><a class="wordmark" href="#top">SKIM<span>.</span></a><a href="#top">Back to top ↑</a></footer>
`;

const stagePanel = root.querySelector<HTMLParagraphElement>('#stage')!;
const tabletopCanvas = root.querySelector<HTMLCanvasElement>('#tabletop-canvas')!;
const drawTabletop = createTabletopScene(tabletopCanvas);
const robotAction = root.querySelector<HTMLElement>('#robot-action')!;
const robotMemory = root.querySelector<HTMLElement>('#robot-memory')!;
const sortCount = root.querySelector<HTMLElement>('#sort-count')!;
const memoryStage = root.querySelector<HTMLElement>('#memory-stage')!;
const memoryImage = root.querySelector<HTMLImageElement>('#memory-image')!;
const frameFocus = root.querySelector<HTMLElement>('#frame-focus')!;
const frameTime = root.querySelector<HTMLElement>('#frame-time')!;
const frameTitle = root.querySelector<HTMLElement>('#frame-title')!;
const frameDetail = root.querySelector<HTMLElement>('#frame-detail')!;
const memoryStatus = root.querySelector<HTMLUListElement>('#memory-status')!;
const frameButtons = root.querySelectorAll<HTMLButtonElement>('[data-frame]');
const lanes = root.querySelectorAll<HTMLTableRowElement>('[data-lane]');
const intervalButtons = root.querySelectorAll<HTMLButtonElement>('[data-interval]');
const costSummary = root.querySelector<HTMLElement>('#cost-summary')!;
const costRows = root.querySelector<HTMLTableSectionElement>('#cost-rows')!;

const snapshot = document.createElement('canvas');
const renderSnapshot = createTabletopScene(snapshot, 1);
const snapshotContext = snapshot.getContext('2d');
const images = keyframes.map((frame, index) => {
  renderSnapshot(index);
  if (index === 0 && snapshotContext) {
    snapshotContext.fillStyle = '#111113';
    snapshotContext.fillRect(42, 36, 327, 56);
    snapshotContext.font = '600 15px monospace';
    snapshotContext.fillStyle = '#3fd6c4';
    snapshotContext.fillText('Ring → A · Cube → B · Cylinder → C', 54, 70);
  }
  const full = snapshot.toDataURL();
  const thumbnail = document.createElement('canvas');
  thumbnail.width = 208;
  thumbnail.height = 122;
  const cropWidth = Math.round(snapshot.width * .46);
  const cropHeight = Math.round(cropWidth * thumbnail.height / thumbnail.width);
  const x = Math.max(0, Math.min(snapshot.width - cropWidth, snapshot.width * frame.focus[0] / 100 - cropWidth / 2));
  const y = Math.max(0, Math.min(snapshot.height - cropHeight, snapshot.height * frame.focus[1] / 100 - cropHeight / 2));
  thumbnail.getContext('2d')?.drawImage(snapshot, x, y, cropWidth, cropHeight, 0, 0, thumbnail.width, thumbnail.height);
  return { full, thumbnail: thumbnail.toDataURL() };
});

const siteMotion = createSiteMotion(root, images);

root.querySelectorAll<HTMLImageElement>('[data-hero-frame]').forEach(image => {
  image.src = images[Number(image.dataset.heroFrame)].full;
});

let retentionWindow = 3;
function selectFrame(record: number, step: number) {
  const frame = keyframes[record];
  if (memoryImage.src !== images[record].full) memoryImage.src = images[record].full;
  memoryImage.alt = frame.detail;
  frameFocus.style.left = `${frame.focus[0]}%`;
  frameFocus.style.top = `${frame.focus[1]}%`;
  frameFocus.classList.toggle('rule-focus', record === 0);
  frameTime.textContent = `${phaseTime(record)} s · ${frame.tokens} illustrative tokens`;
  frameTitle.textContent = frame.title;
  frameDetail.textContent = frame.detail;
  memoryStatus.innerHTML = strategies.map((method, index) => {
    const state = memoryState(index, step, record, retentionWindow);
    return `<li data-state="${state}">${method} <strong>${labels[state]}</strong></li>`;
  }).join('');
  frameButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === record)));
  siteMotion.memoryChanged(record);
}

function renderMemory(step: number) {
  memoryStage.textContent = `At ${phaseTime(step)} s · ${tabletopBeats[step].name}`
    + (step >= recallStep ? ' · The routing rule remains available to Full History and SKIM.' : '');
  frameButtons.forEach((button, index) => {
    const pending = index > step;
    const thumbnail = button.querySelector('img')!;
    button.disabled = pending;
    thumbnail.hidden = pending;
    if (!pending && !thumbnail.hasAttribute('src')) thumbnail.src = images[index].thumbnail;
  });
  lanes.forEach((lane, method) => {
    lane.querySelectorAll<HTMLTableCellElement>('td').forEach((cell, record) => {
      const state = memoryState(method, step, record, retentionWindow);
      cell.dataset.state = state;
      cell.textContent = labels[state];
    });
  });
  selectFrame(step >= recallStep ? 0 : step, step);
}

let shownInterval = -1;
function renderCosts(step: number) {
  const index = intervals.findIndex(({ first, end }) => step >= first && step < end);
  if (index === shownInterval) return;
  shownInterval = index;
  const { first, end } = intervals[index];
  intervalButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  costSummary.textContent = `${intervalTime(first, end)} · ${end - first} hypothetical requests · illustrative estimate`;
  const totals = strategies.map((_, method) => intervalCost(method, first, end, retentionWindow));
  costRows.innerHTML = totals.map(({ tokens, pairs }, method) => `
    <tr><th scope="row">${strategies[method]}</th>
      <td><span>${tokens.toLocaleString('en-US')}</span><span class="cost-meter" aria-hidden="true"><i style="width:${tokens / totals[0].tokens * 100}%"></i></span></td>
      <td>${(pairs / 1_000_000).toFixed(2)}M <small>pairs</small></td>
    </tr>`).join('');
}

function renderStage(index: number) {
  stagePanel.textContent = tabletopBeats[index].explanation;
  renderMemory(index);
  renderCosts(index);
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
const timelineRanges = root.querySelectorAll<HTMLInputElement>('[data-timeline-position]');
const stageCount = root.querySelector<HTMLSpanElement>('#stage-count')!;
const playButtons = root.querySelectorAll<HTMLButtonElement>('[data-play-timeline]');
const replayClocks = root.querySelectorAll<HTMLSpanElement>('#replay-time, [data-replay-clock]');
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
  const sliderPosition = String(Math.round(next));
  timelineRanges.forEach(range => { if (range.value !== sliderPosition) range.value = sliderPosition; });
  const seconds = Math.floor(next / stageUnits * stageDuration / 1000);
  const total = Math.floor(tabletopBeats.length * stageDuration / 1000);
  const clock = `0:${String(seconds).padStart(2, '0')} / 0:${total}`;
  const count = `${placedCount(next / stageUnits)} / 3 sorted`;
  if (sortCount.textContent !== count) sortCount.textContent = count;
  replayClocks.forEach(display => { if (display.textContent !== clock) display.textContent = clock; });
  const sceneTime = motionPreference.matches && next < endOfTimeline ? index : next / stageUnits;
  const cylinderVisible = drawTabletop(sceneTime);
  siteMotion.syncReplay(tabletopCanvas, index, retentionWindow, next === endOfTimeline);
  const memory = index === clearViewStep && cylinderVisible
    ? 'Camera view clear · cylinder revealed'
    : tabletopBeats[index].memory;
  if (robotMemory.textContent !== memory) robotMemory.textContent = memory;
  const action = next === endOfTimeline ? 'Sorting complete · lids A and C closed' : tabletopBeats[index].action;
  if (robotAction.textContent !== action) robotAction.textContent = action;
  if (index === currentStage) return;

  currentStage = index;
  timelineRanges.forEach(range => range.setAttribute('aria-valuetext', tabletopBeats[index].name));
  stageCount.textContent = `${index + 1} / ${tabletopBeats.length}`;
  stageButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  renderStage(index);
}

function stopPlayback() {
  if (playback !== undefined) window.cancelAnimationFrame(playback);
  playback = undefined;
  const finished = position === endOfTimeline;
  playButtons.forEach(button => {
    button.textContent = finished ? '↻ Replay' : '▶ Play';
    button.setAttribute('aria-label', finished ? 'Replay timeline' : 'Play timeline');
  });
}

function seekPosition(next: number) {
  showPosition(next);
  stopPlayback();
}

function togglePlayback() {
  if (playback !== undefined) {
    stopPlayback();
    return;
  }
  if (position === endOfTimeline) showPosition(0);
  playButtons.forEach(button => {
    button.textContent = 'Ⅱ Pause';
    button.setAttribute('aria-label', 'Pause timeline');
  });
  const start = performance.now();
  const initialPosition = position;
  function advance(now: number) {
    const next = Math.min(endOfTimeline, initialPosition + (now - start) * stageUnits / stageDuration);
    showPosition(motionPreference.matches && next < endOfTimeline ? Math.floor(next / stageUnits) * stageUnits : next);
    if (next === endOfTimeline) stopPlayback();
    else playback = window.requestAnimationFrame(advance);
  }
  playback = window.requestAnimationFrame(advance);
}

playButtons.forEach(button => button.addEventListener('click', togglePlayback));

timelineRanges.forEach(range => range.addEventListener('input', () => seekPosition(range.valueAsNumber)));
stageButtons.forEach((button, index) => button.addEventListener('click', () => seekPosition(index * stageUnits)));

frameButtons.forEach((button, index) => button.addEventListener('click', () => {
  stopPlayback();
  selectFrame(index, currentStage);
}));
intervalButtons.forEach((button, index) => button.addEventListener('click', () => {
  seekPosition(intervals[index].first * stageUnits);
}));

const metricButtons = root.querySelectorAll<HTMLButtonElement>('[data-metric]');
metricButtons.forEach(button => button.addEventListener('click', () => {
  metricButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderComparison(button.dataset.metric === 'latency' ? 'latency' : 'tokens');
}));

root.querySelector<HTMLInputElement>('#window-size')!.addEventListener('input', event => {
  retentionWindow = (event.target as HTMLInputElement).valueAsNumber;
  root.querySelector<HTMLOutputElement>('#window-value')!.textContent = `${retentionWindow} records`;
  renderMemory(currentStage);
  shownInterval = -1;
  renderCosts(currentStage);
  siteMotion.syncReplay(tabletopCanvas, currentStage, retentionWindow, position === endOfTimeline);
});

showPosition(0);
renderComparison('tokens');
