(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const r=document.querySelector("#app");if(!r)throw new Error("Missing #app root element.");const n=[{name:"Observe",explanation:"The robot inspects the tabletop and receives an instruction that will matter later.",records:["Initial scene","Placement instruction","Current view"],states:["All observations are retained.","The placement instruction is still recent.","The placement instruction is retained with the current view."]},{name:"Manipulate",explanation:"As the robot moves objects, new images and action feedback accumulate.",records:["Placement instruction","Repeated views","Action feedback","Current view"],states:["Repeated observations accumulate alongside useful cues.","Recent views and feedback take up the available window.","The instruction and useful feedback survive selection."]},{name:"Decide",explanation:"The robot needs the original placement instruction to choose where the next object goes.",records:["Placement instruction","Earlier views","Action feedback","Current view"],states:["The instruction is available within the complete history.","The early instruction can fall outside the window.","The retained instruction is available alongside the current view."]}],y=["Full History","Sliding Window","SKIM"],w=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],S={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};r.innerHTML=`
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
      <p class="intro">The robot receives a placement instruction, moves several objects, then needs that instruction again. Play or drag through this illustrative sequence to see what each strategy carries forward.</p>
      <div class="timeline panel">
        <div class="timeline-row">
          <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶</button>
          <input id="stage-range" type="range" min="0" max="${n.length-1}" value="0" aria-label="Task stage">
          <span class="counter" id="stage-count">1 / ${n.length}</span>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        ${n.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div></div>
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
      <div class="grid two">${w.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([t,i])=>`<div><dt>${i}</dt><dd>${t}</dd></div>`).join("")}</dl>
        </article>`).join("")}
      </div>
    </div></section>
    <section class="shell section ending" id="conclusion">
      <h2>Conclusion</h2>
      <p>SKIM selects key context while retaining a stable prefix for cache reuse. Adaptive retention lets the amount of history change with the task stage. The reported evaluation covers fixed goals and tabletop settings. Future work includes goals that change during execution and a wider range of embodied platforms.</p>
      <div class="citation" id="citation"><h3>BibTeX</h3><p>Camera-ready citation pending.</p></div>
    </section>
  </main>
  <footer class="shell footer"><a class="wordmark" href="#top">SKIM<span>.</span></a><a href="#top">Back to top ↑</a></footer>
`;const k=r.querySelector("#stage");function x(e){const t=n[e];k.innerHTML=`
    <p class="description">${t.explanation}</p>
    <div class="chips records" aria-label="Example records">${t.records.map(i=>`<span>${i}</span>`).join("")}</div>
    <div class="grid three">${y.map((i,o)=>`
      <article class="panel ${o===2?"accent-panel":""}"><h3>${i}</h3><p>${t.states[o]}</p></article>
    `).join("")}</div>`}const M=r.querySelector("#comparison");function g(e){const{label:t,values:i,unit:o,reduction:a}=S[e];M.innerHTML=`
    <p class="chart-summary"><strong>${a} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${i.map((s,l)=>`
      <div class="bar-row">
        <span>${l===0?"Full History":"SKIM"}</span><strong>${s.toFixed(1)}${o}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${l===1?"skim-bar":""}" style="width:${s/Math.max(...i)*100}%"></div></div>
      </div>`).join("")}`}const b=r.querySelectorAll("[data-stage]"),p=r.querySelector("#stage-range"),A=r.querySelector("#stage-count"),c=r.querySelector("#play-stage");let d=0,u;function h(e){d=e,p.value=String(e),p.setAttribute("aria-valuetext",n[e].name),A.textContent=`${e+1} / ${n.length}`,b.forEach((t,i)=>t.setAttribute("aria-pressed",String(i===e))),x(e)}function m(){window.clearInterval(u),u=void 0,c.textContent="▶",c.setAttribute("aria-label",d===n.length-1?"Replay timeline":"Play timeline")}function f(e){h(e),m()}c.addEventListener("click",()=>{if(u!==void 0){m();return}d===n.length-1&&h(0),c.textContent="❚❚",c.setAttribute("aria-label","Pause timeline"),u=window.setInterval(()=>{h(d+1),d===n.length-1&&m()},1600)});p.addEventListener("input",()=>f(p.valueAsNumber));b.forEach((e,t)=>e.addEventListener("click",()=>f(t)));const v=r.querySelectorAll("[data-metric]");v.forEach(e=>e.addEventListener("click",()=>{v.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),g(e.dataset.metric==="latency"?"latency":"tokens")}));h(0);g("tokens");
