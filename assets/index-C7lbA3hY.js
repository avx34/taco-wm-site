(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=s(a);fetch(a.href,i)}})();const o=document.querySelector("#app");if(!o)throw new Error("Missing #app root element.");const p=[{name:"Observe",explanation:"The robot inspects the tabletop and receives an instruction that will matter later.",states:["All observations are retained.","The placement instruction is still recent.","The placement instruction is retained with the current view."]},{name:"Manipulate",explanation:"As the robot moves objects, new images and action feedback accumulate.",states:["Repeated observations accumulate alongside useful cues.","Recent views and feedback take up the available window.","The instruction and useful feedback survive selection."]},{name:"Decide",explanation:"The robot needs the original placement instruction to choose where the next object goes.",states:["The instruction is available within the complete history.","The early instruction can fall outside the window.","The retained instruction is available alongside the current view."]}],k=[{name:"Full History",retained:[0,1,2,3,4]},{name:"Sliding Window",retained:[]},{name:"SKIM",retained:[0,3,4]}],M=["Placement cue","Scene view","Repeated view","Action feedback","New observation"],h=p.length-1,l=100,c=h*l,P=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],T={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};o.innerHTML=`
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
      <p class="intro">The robot is told where to place an object. After several moves, it needs that instruction again. Play or drag the timeline to see which strategy still has the cue.</p>
      <div class="timeline panel">
        <div class="timeline-row">
          <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶</button>
          <input id="stage-range" type="range" min="0" max="${c}" value="0" aria-label="Task stage">
          <span class="counter" id="stage-count">1 / ${p.length}</span>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        ${p.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <div class="memory-tracks" aria-label="Memory retained by each strategy">
          ${k.map(({name:e},t)=>`
            <div class="memory-lane" data-lane="${t}">
              <h3>${e}</h3>
              <div class="memory-road" aria-hidden="true">
                <div class="memory-road-fill"></div><div class="memory-marker"></div>
              </div>
              <ul class="memory-records">${M.map((s,n)=>`
                <li ${n===0?'class="cue"':""}>${s}<span class="record-state"></span></li>
              `).join("")}</ul>
              <p class="lane-outcome" aria-live="polite"></p>
            </div>`).join("")}
        </div>
        <p class="timeline-note">Illustrative records and timing. This animation explains the selection mechanism.</p>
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
      <div class="grid two">${P.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([t,s])=>`<div><dt>${s}</dt><dd>${t}</dd></div>`).join("")}</dl>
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
`;const E=o.querySelector("#stage"),L=o.querySelectorAll("[data-lane]"),y=[2,4,M.length],q=["Cue found in full history","Cue outside window","Key cue retained"];function I(e){const t=p[e];E.textContent=t.explanation,L.forEach((s,n)=>{const a=k[n];s.querySelectorAll("li").forEach((i,r)=>{const K=r<y[e],C=e===0||a.retained.includes(r)||n===1&&r>=y[e]-2,b=K?C?"Kept":"Dropped":"Pending";i.dataset.state=b,i.querySelector("span").textContent=b}),s.querySelector(".lane-outcome").textContent=e===h?q[n]:t.states[n],s.dataset.result=e===h?n===1?"missing":"found":""})}const j=o.querySelector("#comparison");function A(e){const{label:t,values:s,unit:n,reduction:a}=T[e];j.innerHTML=`
    <p class="chart-summary"><strong>${a} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${s.map((i,r)=>`
      <div class="bar-row">
        <span>${r===0?"Full History":"SKIM"}</span><strong>${i.toFixed(1)}${n}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${r===1?"skim-bar":""}" style="width:${i/Math.max(...s)*100}%"></div></div>
      </div>`).join("")}`}const x=o.querySelectorAll("[data-stage]"),m=o.querySelector("#stage-range"),R=o.querySelector("#stage-count"),u=o.querySelector("#play-stage"),O=o.querySelector(".timeline"),F=window.matchMedia("(prefers-reduced-motion: reduce)");let w=-1,v=0,d;function g(e){v=e;const t=Math.min(h,Math.floor(e/l));m.value=String(Math.round(e)),O.style.setProperty("--position",`${e/c*100}%`),t!==w&&(w=t,m.setAttribute("aria-valuetext",p[t].name),R.textContent=`${t+1} / ${p.length}`,x.forEach((s,n)=>s.setAttribute("aria-pressed",String(n===t))),I(t))}function f(){d!==void 0&&window.cancelAnimationFrame(d),d=void 0,u.textContent="▶",u.setAttribute("aria-label",v===c?"Replay timeline":"Play timeline")}function $(e){g(e),f()}u.addEventListener("click",()=>{if(d!==void 0){f();return}v===c&&g(0),u.textContent="❚❚",u.setAttribute("aria-label","Pause timeline");const e=performance.now(),t=v;function s(n){const a=Math.min(c,t+(n-e)*l/1800);g(F.matches?Math.floor(a/l)*l:a),a===c?f():d=window.requestAnimationFrame(s)}d=window.requestAnimationFrame(s)});m.addEventListener("input",()=>$(m.valueAsNumber));x.forEach((e,t)=>e.addEventListener("click",()=>$(t*l)));const S=o.querySelectorAll("[data-metric]");S.forEach(e=>e.addEventListener("click",()=>{S.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),A(e.dataset.metric==="latency"?"latency":"tokens")}));g(0);A("tokens");
