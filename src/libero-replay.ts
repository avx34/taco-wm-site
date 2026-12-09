import './libero-replay.css';
import { createReplayMemory, memoryLaneMarkup, type ReplayMemory } from './replay-memory';
import { blockUnit, createPixelStack, vesselCapacity } from './pixel-stack';

type Request = { step: number | null; input: number | null; cached: number | null; output: number | null; latency: number };
type Run = { mode: string; success: boolean; steps: number; duration: number; elapsed?: number; requests: Request[] };
type FrameMap = { fps: number; endFrames: number[] };
type Episode = { task: string; runs: Run[] };
const metrics = { input: ['Input tokens', 'tokens'], cached: ['Cached input tokens', 'tokens'], latency: ['Request latency', 's'] } as const;
type Metric = keyof typeof metrics;
const names = ['Full History', 'Context selection (nc_new)'];
const number = new Intl.NumberFormat('en-US');
const format = (v: number, m: Metric) => m === 'latency' ? `${v.toFixed(2)} s` : number.format(v);
const tokenValue = (v: number | null) => v === null ? 'Not reported' : number.format(v);
const sum = (run: Run, key: Metric) => run.requests.reduce((total, row) => total + (row[key] ?? 0), 0);
export const replayCases = {
  libero: { title: 'Two mugs. Two plates.', eyebrow: 'LIBERO-10-Pro · Task 04 · Seed 1', folder: '', chapters: [0, 12, 24, 36, 48, 60, 66] },
  robocasa: { title: 'Set up the cutting station.', eyebrow: 'RoboCasa · Composite-Seen · Agent+VLA · Seed 3', folder: 'robocasa/', chapters: [0, 12, 24, 36, 48, 60, 68] },
} as const;
const preciseClock = (t: number) => {
  const tenths = Math.floor(t * 10 + .001);
  return `${Math.floor(tenths / 600)}:${((tenths % 600) / 10).toFixed(1).padStart(4, '0')}`;
};
const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
export async function mountRecordedReplay(host: HTMLElement, id: keyof typeof replayCases) {
  const { title, eyebrow, folder, chapters: chapterTimes } = replayCases[id];
  const initialMetric: Metric = id === 'robocasa' ? 'latency' : 'input';
  const base = `${import.meta.env.BASE_URL}private-replay/${folder}`;
  const [response, frameResponse, memoryResponse] = await Promise.all([fetch(`${base}episode.json`), fetch(`${base}frame-map.json`), fetch(`${base}memory.json`)]);
  if (!response.ok || !frameResponse.ok || !memoryResponse.ok) throw new Error('Could not load the local replay data.');
  const data: Episode = await response.json();
  const frameMaps: Record<string, FrameMap> = await frameResponse.json();
  const memory: Record<string, ReplayMemory> = await memoryResponse.json();
  const maps = data.runs.map(run => frameMaps[run.mode]);
  const durations = maps.map(({ fps, endFrames }) => endFrames[endFrames.length - 1] / fps);
  const duration = Math.max(...durations);
  const [full, selected] = data.runs;
  const reduction = (100 * (1 - sum(selected, 'input') / sum(full, 'input'))).toFixed(1);
  const latencyReduction = (100 * (1 - sum(selected, 'latency') / sum(full, 'latency'))).toFixed(1);
  const shortTokens = (n: number) => n < 1e6 ? `${(n / 1e3).toFixed(1)}k` : `${(n / 1e6).toFixed(2)}M`;
  const requestCount = data.runs.reduce((total, run) => total + run.requests.length, 0);
  const usageCoverage = data.runs.map(run => run.requests.filter(row => row.input !== null).length);
  const hasMissingUsage = data.runs.some((run, i) => usageCoverage[i] < run.requests.length);
  const sampleCount = memory[full.mode].steps.length;
  host.innerHTML = `
    <header class="section-head replay-intro"><p class="eyebrow">${initialMetric === 'input' ? 'Input tokens' : 'Request latency'} · ${eyebrow}</p>
    <h2 id="${id}-title">${title}</h2><p class="intro" data-instruction></p></header>
    <dl class="glance-metrics" aria-label="Measured totals for this paired case: Full History to Context Selection">
      <div><dt>${hasMissingUsage ? 'Logged input tokens' : 'Input tokens'}</dt><dd>−${reduction}%</dd><small>${shortTokens(sum(full, 'input'))} → ${shortTokens(sum(selected, 'input'))}</small></div>
      <div><dt>Summed model latency</dt><dd>−${latencyReduction}%</dd><small>${sum(full, 'latency').toFixed(1)} s → ${sum(selected, 'latency').toFixed(1)} s</small></div>
      <div><dt>Model requests</dt><dd>${full.requests.length} → ${selected.requests.length}</dd><small>Both runs succeeded</small></div>
    </dl>
    <div class="panel replay-panel">
      <div class="replay-head"><div><p class="eyebrow">Recorded simulation · Paired case</p><h3>Watch the actions and the context build up</h3></div><span class="replay-badge">✓ Both runs succeeded</span></div>
      <div class="controls" role="group" aria-label="Request metric">${Object.entries(metrics).map(([key, [label]]) => `<button type="button" data-replay-metric="${key}" aria-pressed="${key === initialMetric}">${label}</button>`).join('')}</div>
      ${hasMissingUsage ? `<p class="replay-note">Token usage reported: Full History ${usageCoverage[0]}/${full.requests.length}, NC ${usageCoverage[1]}/${selected.requests.length}. Token totals omit unreported usage; latency includes every request.</p>` : ''}
      <div class="pixel-scale"><span>RUNNING TOTAL</span><span data-pixel-unit></span></div>
      <div class="pixel-vessels">${data.runs.map((run, i) => `<figure class="pixel-vessel pixel-vessel-${i}">
        <figcaption><span class="pixel-key" aria-hidden="true"></span><strong>${names[i]}</strong></figcaption>
        <video muted playsinline preload="metadata" aria-label="${names[i]} simulation recording" ${i === 0 ? `poster="${base}frame-0.jpg"` : ''}><source src="${base}${run.mode}.mp4" type="video/mp4"></video>
        <p class="pixel-state" data-video-state></p>
        <div class="pixel-total" data-pixel-total></div>
        <div class="pixel-tank" aria-hidden="true"><div class="pixel-grid"></div></div>
        <p class="pixel-state" data-pixel-state></p>
      </figure>`).join('')}</div>
      <div class="replay-scrub"><button class="button" id="${id}-stats-play" type="button" disabled>Play both runs</button><label for="${id}-time">Video time <output id="${id}-clock">0:00.0 / ${preciseClock(duration)}</output></label><input id="${id}-time" type="range" min="0" max="${duration}" step="0.05" value="0" disabled></div>
      <p class="replay-note" data-sync-error role="status" hidden></p>
      <div class="replay-inspect grid two" aria-live="polite"></div>
      <p class="replay-note">Both runs share a video-seconds axis and the same block scale. Request usage is added at the recorded end of its latest robot action. Requests without an action index are included at 0:00 as setup. Requests referencing the same action appear together because the video does not include model waiting time. The shorter run freezes at its final frame; equal video times do not imply equivalent actions.</p>
      <details class="replay-more"><summary>Explore memory over time and replay checkpoints</summary>
      <section class="memory-flow replay-memory" aria-labelledby="${id}-memory-title">
        <header class="memory-flow-header"><h3 id="${id}-memory-title">Memory over time</h3><span class="replay-tag">Synced to the video above</span></header>
        <p class="replay-note">Each run shows ${sampleCount} observation steps. A card stays visible when at least one image from that observation is present in the current request. Omitted cards dissolve; the end of each run shows the cards present in its final request. Thumbnails are video stills, not the exact model inputs.</p>
        <ul class="replay-memory-key"><li>◇ Not yet observed</li><li>▣ Included</li><li>▧ Not included</li></ul>
        <div class="memory-flow-methods">${data.runs.map((run, i) => memoryLaneMarkup(memory[run.mode], names[i], `${id}-${i}`, step => `${base}${run.mode}-obs-${step}.jpg`)).join('')}</div>
        <p class="replay-note">The token badge is for the current request; the pixel containers above show cumulative usage. Only the two recorded runs are shown.</p>
      </section>
      <div class="replay-head replay-history"><div><p class="eyebrow">Task History</p><h3>Jump to a recorded moment</h3></div><span class="replay-tag">Full History thumbnails · shared video clock</span></div>
      <div class="replay-frames">${chapterTimes.map((t, i) => `<button type="button" data-chapter="${t}" aria-pressed="${i === 0}" disabled><img width="256" height="256" src="${base}frame-${t}.jpg" alt="" loading="lazy"><span>${t === 0 ? 'Initial scene' : i === chapterTimes.length - 1 ? 'Final scene' : `Checkpoint ${String(i).padStart(2, '0')}`} <b>${clock(t)}</b></span></button>`).join('')}</div>
      </details>
      <details><summary>View request data (${requestCount} rows)</summary><div class="cost-scroll" role="region" aria-label="Request data" tabindex="0">
      <table class="cost-table"><thead><tr>${['Run', 'Request', 'Latest action', 'Video time', 'Input tokens', 'Cached input', 'Output tokens', 'Latency'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${data.runs.map((run, r) => run.requests.map((row, i) => `<tr><th scope="row">${names[r]}</th><td>${i + 1}</td><td>${row.step ?? '—'}</td><td>${row.step === null ? 'Setup' : `${(maps[r].endFrames[row.step] / maps[r].fps).toFixed(2)} s`}</td><td>${tokenValue(row.input)}</td><td>${tokenValue(row.cached)}</td><td>${tokenValue(row.output)}</td><td>${format(row.latency, 'latency')}</td></tr>`).join('')).join('')}</tbody></table></div></details>
    </div>
    <div class="panel replay-panel">
      <div class="replay-head"><div><p class="eyebrow">Results · One paired case</p><h3>${initialMetric === 'input' ? `${reduction}% fewer logged input tokens` : `${latencyReduction}% lower summed request latency`}</h3></div></div>
      <div class="cost-scroll" role="region" aria-label="Episode totals" tabindex="0"><table class="cost-table"><thead><tr><th scope="col">Metric</th>${names.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead><tbody>${[
        ['Task outcome', ...data.runs.map(r => r.success ? 'Success' : 'Failure')],
        ['Robot actions', ...data.runs.map(r => r.steps)], ['Model requests', ...data.runs.map(r => r.requests.length)],
        ['Total input tokens (incl. cached)', ...data.runs.map(r => number.format(sum(r, 'input')))],
        ['Total cached input tokens', ...data.runs.map(r => number.format(sum(r, 'cached')))],
        ['Summed model request latency', ...data.runs.map(r => format(sum(r, 'latency'), 'latency'))],
        ...(data.runs.every(r => r.elapsed !== undefined) ? [['Total run elapsed', ...data.runs.map(r => `${r.elapsed!.toFixed(1)} s`)]] : []),
        ['Task wall-clock duration', ...data.runs.map(r => `${r.duration.toFixed(2)} s`)],
      ].map(([label, a, b]) => `<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
      <p class="replay-note">Same task and seed, two independently executed trajectories. The token gap reflects both context per request and the different number of requests. This is not a benchmark-wide estimate. The logs do not contain a third, Sliding Window run for this pair.</p>
    </div>`;
  host.querySelector('[data-instruction]')!.textContent = data.task;
  const videos = [...host.querySelectorAll<HTMLVideoElement>('video')];
  const leader = videos[durations.indexOf(duration)];
  const chapterButtons = [...host.querySelectorAll<HTMLButtonElement>('[data-chapter]')];
  const range = host.querySelector<HTMLInputElement>(`#${id}-time`)!;
  const clockOutput = host.querySelector<HTMLOutputElement>(`#${id}-clock`)!;
  const detail = host.querySelector<HTMLElement>('.replay-inspect')!;
  const play = host.querySelector<HTMLButtonElement>(`#${id}-stats-play`)!;
  const error = host.querySelector<HTMLElement>('[data-sync-error]')!;
  const vessels = [...host.querySelectorAll<HTMLElement>('.pixel-vessel')];
  const paints = vessels.map(createPixelStack);
  const memoryPainters = [...host.querySelectorAll<HTMLElement>('.replay-memory .memory-flow-method')].map((lane, i) => createReplayMemory(lane, memory[data.runs[i].mode]));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pageMotion = document.querySelector<HTMLButtonElement>('#motion-toggle');
  const metricButtons = [...host.querySelectorAll<HTMLButtonElement>('[data-replay-metric]')];
  const actionTimes = maps.map(map => map.endFrames.map(frame => frame / map.fps));
  const requestTimes = data.runs.map((run, i) => run.requests.map(row => row.step === null ? 0 : actionTimes[i][row.step]));
  let metric: Metric = initialMetric;
  let unit = 1;
  let runningTotals: number[][];
  let previous = [-1, -1];
  let previousAction = [-1, -1];
  let time = 0;
  let playing = false;
  let playGeneration = 0;

  function render(animate = false, force = false) {
    range.value = String(time);
    clockOutput.value = `${preciseClock(time)} / ${preciseClock(duration)}`;
    play.textContent = playing ? 'Pause both runs' : time >= duration ? 'Replay both runs' : 'Play both runs';
    detail.setAttribute('aria-live', playing ? 'off' : 'polite');
    const chapter = chapterTimes.filter(t => t <= time + .001).length - 1;
    chapterButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === chapter)));
    const descriptions = data.runs.map((run, i) => {
      // The frame maps represent completed steps, not the currently executing step.
      const done = requestTimes[i].filter(t => t <= time + .001).length;
      const actions = actionTimes[i].filter(t => t <= time + .001).length - 1;
      const finished = time >= durations[i];
      const row = run.requests[done - 1];
      memoryPainters[i](done, row?.step ?? null, row?.input ?? undefined, finished, animate && !motion.matches && pageMotion?.getAttribute('aria-pressed') !== 'true', force || !animate);
      if (force || done !== previous[i] || !animate) {
        const total = runningTotals[i][done];
        paints[i](total, unit, animate && pageMotion?.getAttribute('aria-pressed') !== 'true');
        vessels[i].querySelector('[data-pixel-total]')!.textContent = format(total, metric);
        vessels[i].querySelector('[data-pixel-state]')!.textContent = finished ? `✓ Complete · ${done} requests` : `${done} / ${run.requests.length} requests`;
      }
      if (force || actions !== previousAction[i] || finished) {
        vessels[i].querySelector('[data-video-state]')!.textContent = finished ? `Final frame · ${preciseClock(durations[i])}` : `${actions} / ${run.steps} actions completed`;
      }
      const requestValue = row?.[metric];
      return { done, actions, html: `<div><strong>${names[i]}</strong><span>${row ? `Request ${done} · ${requestValue == null ? 'Not reported' : format(requestValue, metric)}` : 'No requests processed yet'}</span>${row ? `<small>Latest action: ${row.step ?? 'setup'} · Output: ${row.output === null ? 'Not reported' : `${tokenValue(row.output)} tokens`}</small>` : ''}</div>` };
    });
    if (force || descriptions.some(({ done }, i) => done !== previous[i])) detail.innerHTML = descriptions.map(x => x.html).join('');
    previous = descriptions.map(x => x.done);
    previousAction = descriptions.map(x => x.actions);
  }

  function setMetric() {
    runningTotals = data.runs.map(run => {
      const totals = [0];
      for (const row of run.requests) totals.push(totals[totals.length - 1] + (row[metric] ?? 0));
      return totals;
    });
    unit = blockUnit(Math.max(...data.runs.map(run => sum(run, metric))));
    const perBlock = metric === 'latency' ? `${unit} s` : `${number.format(unit)} tokens`;
    const capacity = metric === 'latency' ? `${unit * vesselCapacity} s` : `${number.format(unit * vesselCapacity)} tokens`;
    host.querySelector('[data-pixel-unit]')!.textContent = `1 block = ${perBlock} · Capacity ${capacity} per container`;
    render(false, true);
  }

  function pause() {
    playGeneration++;
    playing = false;
    videos.forEach(video => video.pause());
  }
  function seek(position: number) {
    pause();
    time = Math.max(0, Math.min(position, duration));
    videos.forEach((video, i) => { video.currentTime = Math.min(time, durations[i]); });
    render(false, true);
  }
  function reportFailure(message: string) { error.hidden = false; error.textContent = message; }
  play.addEventListener('click', async () => {
    if (playing) { time = leader.currentTime; seek(time); return; }
    if (time >= duration) seek(0);
    else seek(time);
    error.hidden = true;
    const generation = playGeneration;
    playing = true;
    render();
    try {
      await Promise.all(videos.map((video, i) => time < durations[i] ? video.play() : Promise.resolve()));
    } catch {
      if (generation === playGeneration) { pause(); render(); reportFailure('Playback could not start. Try playing again.'); }
    }
  });
  leader.addEventListener('timeupdate', () => {
    if (!playing) return;
    time = leader.currentTime;
    videos.forEach((video, i) => {
      if (video === leader) return;
      if (time >= durations[i]) {
        if (!video.paused) video.pause();
        if (video.currentTime !== durations[i]) video.currentTime = durations[i];
      } else if (!video.seeking && Math.abs(video.currentTime - time) > .15) video.currentTime = time;
    });
    render(true);
  });
  leader.addEventListener('ended', () => {
    if (!playing) return;
    pause(); time = duration; render(true, true);
  });
  function ready() {
    if (videos.some(video => video.readyState < 1)) return;
    if (videos.some((video, i) => Math.abs(video.duration - durations[i]) >= .05)) {
      reportFailure('The recording lengths do not match the local action frame map.');
      return;
    }
    play.disabled = range.disabled = false;
    chapterButtons.forEach(button => { button.disabled = false; });
  }
  videos.forEach(video => {
    video.addEventListener('loadedmetadata', ready);
    video.addEventListener('error', () => { pause(); render(); reportFailure('One of the local replay recordings could not be loaded.'); });
  });
  range.addEventListener('input', () => seek(range.valueAsNumber));
  chapterButtons.forEach(button => button.addEventListener('click', () => seek(Number(button.dataset.chapter))));
  motion.addEventListener('change', () => render());
  pageMotion?.addEventListener('click', () => {
    if (pageMotion.getAttribute('aria-pressed') === 'true' && playing) seek(leader.currentTime);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) seek(leader.currentTime); });
  metricButtons.forEach(button => button.addEventListener('click', () => {
    metric = button.dataset.replayMetric as Metric;
    metricButtons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    setMetric();
  }));
  setMetric(); ready();
}
