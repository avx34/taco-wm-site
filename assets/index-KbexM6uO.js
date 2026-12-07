(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function o(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=o(a);fetch(a.href,s)}})();const j=760,F=320,h=[143,165],U=[305,228],P=[402,216],M=[478,230],u=[614,101],X=[614,224],H=[360,108],S=t=>{const e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)},k=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o];function Z(t){if(t<1)return{tip:k(U,H,S(t*1.3)),block:P,closed:!1};if(t<1.35)return{tip:k(H,P,S((t-1)/.35)),block:P,closed:!1};if(t<1.8){const e=k(P,M,S((t-1.35)/.45));return{tip:e,block:e,closed:!0}}if(t<2.2)return{tip:M,block:M,closed:!0};if(t<2.84){const e=k(M,u,S((t-2.2)/.64));return{tip:e,block:e,closed:!0}}return{tip:k(u,[544,159],S((t-2.84)/.16)),block:u,closed:!1}}function _(t){const e=t.getContext("2d");if(!e)return r=>{};const o=Math.min(2,Math.max(1,window.devicePixelRatio));t.width=j*o,t.height=F*o,e.scale(o,o);function i(r,n,l,p,m,T,b){e.beginPath(),e.roundRect(r,n,l,p,m),e.fillStyle=T,e.fill(),b&&(e.lineWidth=1,e.strokeStyle=b,e.stroke())}function a(r,n,l,p=!1){e.beginPath(),e.moveTo(...r[0]);for(const m of r.slice(1))e.lineTo(...m);e.lineCap="round",e.lineJoin="round",e.lineWidth=n,e.strokeStyle=l,e.setLineDash(p?[4,7]:[]),e.stroke(),e.setLineDash([])}function s([r,n],l,p){e.beginPath(),e.arc(r,n,l,0,2*Math.PI),e.fillStyle=p,e.fill()}function d(r,n,l,p){e.font="600 13px monospace",e.fillStyle=p,e.fillText(r,n,l)}function x([r,n],l,p){const m=p?"#ffbd73":"#65717b";i(r-51,n-38,102,76,12,"#12191d","#47545d"),i(r-46,n-34,92,66,9,p?"#3e2c1b":"#202b31",m),d(l,r-24,n-45,p?"#ffbd73":"#c1ccd2")}return r=>{const{tip:n,block:l,closed:p}=Z(r),m=e.createLinearGradient(0,0,760,320);m.addColorStop(0,"#252e34"),m.addColorStop(1,"#172025"),e.fillStyle=m,e.fillRect(0,0,j,F),i(21,21,718,278,15,"#242e34","#4f5a62");for(let L=42;L<726;L+=18)for(let R=42;R<287;R+=18)s([L,R],1,"#3e4a52");const T=r>=2;x(u,"TRAY A",r<1||T),x(X,"TRAY B",!1),T&&a([M,[548,190],u],2,"#da9b5d",!0),d("STAGING",440,272,"#bdc8ce"),i(455,208,46,44,6,"#2a373e","#677782");const b=[h[0]+(n[0]-h[0])*.48,Math.min(h[1],n[1])-40],y=[n[0]-27,n[1]];a([h,b,y],28,"#10181e"),a([h,b,y],19,"#899da9"),a([h,b,y],5,"#d0dce2"),s(h,37,"#242d33"),s(h,29,"#748995"),s(h,20,"#31434e"),s(h,7,"#9facb3"),s(b,16,"#26343c"),s(b,11,"#aebec7"),s(y,11,"#344955");const C=p?13:22;a([y,[n[0]-16,n[1]-C],[n[0]+10,n[1]-C]],5,"#c9d7dd"),a([y,[n[0]-16,n[1]+C],[n[0]+10,n[1]+C]],5,"#c9d7dd"),i(l[0]-12,l[1]-9,25,25,5,"#8d4c1b"),i(l[0]-12,l[1]-13,25,23,5,"#efad59","#ffe2ad"),r>=2.84&&(s([u[0]+35,u[1]-23],11,"#466f51"),a([[u[0]+30,u[1]-23],[u[0]+34,u[1]-19],[u[0]+40,u[1]-26]],2,"#ecfff0"))}}const c=document.querySelector("#app");if(!c)throw new Error("Missing #app root element.");const g=[{name:"Observe",explanation:"The robot receives a placement instruction before it moves.",action:"Surveying the tabletop",memory:"“Place the amber block in Tray A.”",states:["All observations are retained.","The placement instruction is still recent.","The placement instruction is retained with the current view."]},{name:"Manipulate",explanation:"The robot moves the block to staging. New views and action feedback enter its history.",action:"Moving the block to staging",memory:"New views and action feedback arrive.",states:["Repeated observations accumulate alongside useful cues.","Recent views and feedback take up the available window.","The instruction and useful feedback survive selection."]},{name:"Decide",explanation:"Both trays are empty. With SKIM, the robot can recover the placement instruction and choose Tray A.",action:"Choosing a destination",memory:"Placement cue recalled · Tray A",states:["The instruction is available within the complete history.","The early instruction can fall outside the window.","The retained instruction is available alongside the current view."]}],D=[{name:"Full History",retained:[0,1,2,3,4]},{name:"Sliding Window",retained:[]},{name:"SKIM",retained:[0,3,4]}],W=["Placement cue","Scene view","Repeated view","Action feedback","New observation"],E=g.length-1,v=100,f=g.length*v,Q=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],ee={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};c.innerHTML=`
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
      <p class="intro">An amber block needs to go in Tray A. Can the robot still recover that instruction after moving the block to staging? Play or drag the timeline to follow the action and memory together.</p>
      <div class="timeline panel">
        <div class="tabletop-player">
          <div class="tabletop-screen">
            <canvas id="tabletop-canvas" width="760" height="320" aria-hidden="true"></canvas>
          </div>
          <div class="tabletop-readout">
            <p><span>Robot action</span><strong id="robot-action"></strong></p>
            <p><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
        </div>
        <div class="timeline-row">
          <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶</button>
          <input id="stage-range" type="range" min="0" max="${f}" value="0" aria-label="Task stage">
          <span class="counter" id="stage-count">1 / ${g.length}</span>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        ${g.map((t,e)=>`<button type="button" data-stage="${e}" aria-pressed="${e===0}">${t.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <div class="memory-tracks" aria-label="Memory retained by each strategy">
          ${D.map(({name:t},e)=>`
            <div class="memory-lane" data-lane="${e}">
              <h3>${t}</h3>
              <div class="memory-road" aria-hidden="true">
                <div class="memory-road-fill"></div><div class="memory-marker"></div>
              </div>
              <ul class="memory-records">${W.map((o,i)=>`
                <li ${i===0?'class="cue"':""}>${o}<span class="record-state"></span></li>
              `).join("")}</ul>
              <p class="lane-outcome" aria-live="polite"></p>
            </div>`).join("")}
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
      <div class="grid two">${Q.map(t=>`
        <article class="panel results"><h3>${t.title}</h3>
          <dl>${t.numbers.map(([e,o])=>`<div><dt>${o}</dt><dd>${e}</dd></div>`).join("")}</dl>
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
`;const te=c.querySelector("#stage"),ae=_(c.querySelector("#tabletop-canvas")),q=c.querySelector("#robot-action"),se=c.querySelector("#robot-memory"),ne=c.querySelectorAll("[data-lane]"),N=[2,4,W.length],oe=["Tray A found in full history","Tray unclear · placement cue lost","Tray A identified from retained cue"];function ie(t){const e=g[t];te.textContent=e.explanation,q.textContent=e.action,se.textContent=e.memory,ne.forEach((o,i)=>{const a=D[i];o.querySelectorAll("li").forEach((s,d)=>{const x=d<N[t],r=t===0||a.retained.includes(d)||i===1&&d>=N[t]-2,n=x?r?"Kept":"Dropped":"Pending";s.dataset.state=n,s.querySelector("span").textContent=n}),o.querySelector(".lane-outcome").textContent=t===E?oe[i]:e.states[i],o.dataset.result=t===E?i===1?"missing":"found":""})}const re=c.querySelector("#comparison");function G(t){const{label:e,values:o,unit:i,reduction:a}=ee[t];re.innerHTML=`
    <p class="chart-summary"><strong>${a} lower</strong> <span>${e.toLowerCase()} with SKIM</span></p>
    ${o.map((s,d)=>`
      <div class="bar-row">
        <span>${d===0?"Full History":"SKIM"}</span><strong>${s.toFixed(1)}${i}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${d===1?"skim-bar":""}" style="width:${s/Math.max(...o)*100}%"></div></div>
      </div>`).join("")}`}const V=c.querySelectorAll("[data-stage]"),$=c.querySelector("#stage-range"),le=c.querySelector("#stage-count"),A=c.querySelector("#play-stage"),ce=c.querySelector(".timeline"),Y=window.matchMedia("(prefers-reduced-motion: reduce)");let z=-1,K=0,w;function I(t){K=t;const e=Math.min(E,Math.floor(t/v));$.value=String(Math.round(t)),ce.style.setProperty("--position",`${t/f*100}%`);const o=Y.matches&&t<f?e:t/v;ae(o);const i=t===f?"Placed the block in Tray A":g[e].action;q.textContent!==i&&(q.textContent=i),e!==z&&(z=e,$.setAttribute("aria-valuetext",g[e].name),le.textContent=`${e+1} / ${g.length}`,V.forEach((a,s)=>a.setAttribute("aria-pressed",String(s===e))),ie(e))}function O(){w!==void 0&&window.cancelAnimationFrame(w),w=void 0,A.textContent="▶",A.setAttribute("aria-label",K===f?"Replay timeline":"Play timeline")}function J(t){I(t),O()}A.addEventListener("click",()=>{if(w!==void 0){O();return}K===f&&I(0),A.textContent="❚❚",A.setAttribute("aria-label","Pause timeline");const t=performance.now(),e=K;function o(i){const a=Math.min(f,e+(i-t)*v/2350);I(Y.matches&&a<f?Math.floor(a/v)*v:a),a===f?O():w=window.requestAnimationFrame(o)}w=window.requestAnimationFrame(o)});$.addEventListener("input",()=>J($.valueAsNumber));V.forEach((t,e)=>t.addEventListener("click",()=>J(e*v)));const B=c.querySelectorAll("[data-metric]");B.forEach(t=>t.addEventListener("click",()=>{B.forEach(e=>e.setAttribute("aria-pressed",String(e===t))),G(t.dataset.metric==="latency"?"latency":"tokens")}));I(0);G("tokens");
