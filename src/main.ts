import './styles.css';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Missing #app root element.');

const decisions = [
  {
    name: 'Observe',
    explanation: 'The robot inspects the tabletop and receives an instruction that will matter later.',
    records: ['Initial scene', 'Placement instruction', 'Current view'],
    states: ['All observations are retained.', 'The placement instruction is still recent.', 'The placement instruction is retained with the current view.'],
  },
  {
    name: 'Manipulate',
    explanation: 'As the robot moves objects, new images and action feedback accumulate.',
    records: ['Placement instruction', 'Repeated views', 'Action feedback', 'Current view'],
    states: ['Repeated observations accumulate alongside useful cues.', 'Recent views and feedback take up the available window.', 'The instruction and useful feedback survive selection.'],
  },
  {
    name: 'Decide',
    explanation: 'The robot needs the original placement instruction to choose where the next object goes.',
    records: ['Placement instruction', 'Earlier views', 'Action feedback', 'Current view'],
    states: ['The instruction is available within the complete history.', 'The early instruction can fall outside the window.', 'The retained instruction is available alongside the current view.'],
  },
];

const methods = ['Full History', 'Sliding Window', 'SKIM'];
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
    <section class="hero shell" id="top" aria-labelledby="title">
      <div>
        <p class="eyebrow">Selective Key Information Management</p>
        <h1 id="title">Selection,<br>Not Compression<span>.</span></h1>
        <p class="subtitle">Adaptive Context Management for Embodied Agents in Long-Horizon Manipulation</p>
        <p>Long-horizon manipulation does not need the whole history. It needs the right memory at the right decision.</p>
        <div class="actions"><a class="button primary" href="#glance">Explore the approach <span aria-hidden="true">↓</span></a><a class="button" href="#results">View results</a></div>
        <details><summary>Abstract overview</summary><p>SKIM selects useful records from mixed-modal history and builds a model context with a stable prefix, selected records in chronological order, and the current observation. SKIM-Adapt adjusts retention over the course of the task.</p></details>
      </div>
      <figure class="hero-figure">
        <figcaption>How SKIM builds the next context</figcaption>
        <div class="context-line"><span>01</span><div><small>Fixed</small><strong>Static prefix</strong></div></div>
        <div class="context-line selected"><span>02</span><div><small>Selected</small><strong>Key history</strong><div class="chips"><span>Vision</span><span>Plans</span><span>Actions</span><span>Experience</span></div></div></div>
        <div class="context-line"><span>03</span><div><small>Latest</small><strong>Current observation</strong></div></div>
        <p class="figure-note">Conceptual diagram</p>
      </figure>
    </section>
    <section class="band" id="glance"><div class="shell section">
      <p class="eyebrow">At a Glance</p><h2>What does the robot remember?</h2>
      <p class="intro">Step through an illustrative tabletop task to see how three strategies handle the same growing history.</p>
      <div class="controls" aria-label="Illustrative task stages">
        ${decisions.map((step, index) => `<button type="button" data-stage="${index}" aria-pressed="${index === 0}">${step.name}</button>`).join('')}
      </div>
      <div id="stage" aria-live="polite"></div>
    </div></section>
    <section class="shell section" id="method">
      <p class="eyebrow">Method</p><h2>From mixed history to usable context</h2>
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
      <p class="eyebrow">Context Consumption</p><h2>One tabletop task, two context costs</h2>
      <p class="intro">Organize Tabletop / 12-Object Arrangement. Approximate totals reported in the project README. Per-step traces, retained-record counts and episode identifiers are pending.</p>
      <div class="controls" aria-label="Comparison metric">
        <button type="button" data-metric="tokens" aria-pressed="true">Input tokens</button>
        <button type="button" data-metric="latency" aria-pressed="false">Latency</button>
      </div>
      <div id="comparison" class="panel bars" aria-live="polite"></div>
    </section>
    <section class="band" id="results"><div class="shell section">
      <p class="eyebrow">Results</p><h2>Simulation and real-world results</h2>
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
function renderStage(index: number) {
  const step = decisions[index];
  stagePanel.innerHTML = `
    <p class="description">${step.explanation}</p>
    <div class="chips records" aria-label="Example records">${step.records.map(record => `<span>${record}</span>`).join('')}</div>
    <div class="grid three">${methods.map((method, methodIndex) => `
      <article class="panel ${methodIndex === 2 ? 'accent-panel' : ''}"><h3>${method}</h3><p>${step.states[methodIndex]}</p></article>
    `).join('')}</div>`;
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
stageButtons.forEach((button, index) => button.addEventListener('click', () => {
  stageButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderStage(index);
}));

const metricButtons = root.querySelectorAll<HTMLButtonElement>('[data-metric]');
metricButtons.forEach(button => button.addEventListener('click', () => {
  metricButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderComparison(button.dataset.metric === 'latency' ? 'latency' : 'tokens');
}));

renderStage(0);
renderComparison('tokens');
