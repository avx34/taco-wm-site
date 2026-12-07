(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))c(n);new MutationObserver(n=>{for(const d of n)if(d.type==="childList")for(const h of d.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&c(h)}).observe(document,{childList:!0,subtree:!0});function a(n){const d={};return n.integrity&&(d.integrity=n.integrity),n.referrerPolicy&&(d.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?d.credentials="include":n.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function c(n){if(n.ep)return;n.ep=!0;const d=a(n);fetch(n.href,d)}})();const U=760,X=354,w=.14,C=[-.64,w,.71],x=[.44,w,.74],v=[1.43,w,-.53],pe=[1.63,w,.72],ue=[-1.18,.56,.6],Z=[-.78,.7,.18],g=[-1.82,.51,-.31],s={line:"#aab4bc",dim:"#555f68",grid:"#22292e",black:"#000",signal:"#63d3d3",faintSignal:"#285a60",pale:"#e8edf0"},K=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},O=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],y=([e,t,a],c)=>[e,t+c,a],$=e=>y(e,.19),F=([e,t,a])=>[383+108*e+62*a,240+14*e+47*a-100*t];function V(e,t,a){return y(O(e,t,K(a)),.43*Math.sin(Math.PI*a))}function he(e){if(e<1)return{tip:O(ue,Z,K(e*1.3)),block:C,closed:!1};if(e<1.35)return{tip:O(Z,$(C),K((e-1)/.35)),block:C,closed:!1};if(e<1.82){const t=V(C,x,(e-1.35)/.47);return{tip:$(t),block:t,closed:!0}}if(e<2.2)return{tip:$(x),block:x,closed:!0};if(e<2.85){const t=V(x,v,(e-2.2)/.65);return{tip:$(t),block:t,closed:!0}}return{tip:O($(v),[.82,.76,-.31],K((e-2.85)/.15)),block:v,closed:!1}}function me(e){const t=e.getContext("2d");if(!t)return o=>{};const a=t,c=Math.min(2,Math.max(1,window.devicePixelRatio));e.width=U*c,e.height=X*c,a.scale(c,c);function n(o,i,r=1,p=!1){a.beginPath(),a.moveTo(...F(o[0]));for(const l of o.slice(1))a.lineTo(...F(l));a.lineCap="round",a.lineJoin="round",a.lineWidth=r,a.strokeStyle=i,a.setLineDash(p?[4,6]:[]),a.stroke(),a.setLineDash([])}function d(o,i,r){const p=[];for(let l=0;l<=24;l++){const u=l*Math.PI/12;p.push([o[0]+i*Math.cos(u),o[1],o[2]+i*Math.sin(u)])}n(p,r,1.35)}function h(o,i,r){const[p,l]=F(o);a.beginPath(),a.arc(p,l,i,0,2*Math.PI),a.fillStyle=s.black,a.fill(),a.strokeStyle=r,a.lineWidth=1.3,a.stroke()}function k(o,i,r){const[p,l,u]=o;return[[p-i,l,u-r],[p+i,l,u-r],[p+i,l,u+r],[p-i,l,u+r]]}function A(o,i,r,p,l){const u=k(o,i,r),T=u.map(P=>y(P,p));n([...u,u[0]],l),n([...T,T[0]],l,1.4),T.forEach((P,I)=>n([u[I],P],l))}function q(o,i,r){const[p,l]=F(i);a.font='600 12px "IBM Plex Mono", monospace',a.fillStyle=r,a.fillText(o,p,l)}function B(o,i,r){n([y(o,r),y(i,r)],s.line,1.3),n([y(o,-r),y(i,-r)],s.line,1.3),n([o,i],s.grid)}function J(o,i,r){const[p,,l]=o,u=r?s.signal:s.dim;A([p,0,l],.36,.31,.055,u),q(i,[p-.33,.2,l-.37],r?s.signal:s.line)}return o=>{const{tip:i,block:r,closed:p}=he(o),l=o>=2,u=o>=2.85;a.fillStyle=s.black,a.fillRect(0,0,U,X);for(let f=-6;f<=5;f++)n([[f*.38,0,-1.25],[f*.38,0,1.38]],s.grid);for(let f=-3;f<=3;f++)n([[-2.28,0,f*.4],[1.9,0,f*.4]],s.grid);const T=k([-.19,0,.065],2.09,1.315);n([...T,T[0]],s.dim),J(v,"TRAY A",l),J(pe,"TRAY B",!1);const P=k([x[0],0,x[2]],.22,.21);if(n([...P,P[0]],s.dim,1,!0),o<1&&d([C[0],0,C[2]],.25+.04*K(o),s.signal),l){const f=Array.from({length:17},(Pe,de)=>$(V(x,v,de/16)));n(f,u?s.faintSignal:s.signal,1.35,!0),d([v[0],.08,v[2]],.23,s.signal)}const I=[g[0]+(i[0]-g[0])*.45,1.24-.22*i[0],-.38],D=y(i,.15);A([g[0],0,g[2]],.31,.25,.14,s.dim),d([g[0],.15,g[2]],.24,s.line),B([g[0],.16,g[2]],g,.085),B(g,I,.086),B(I,D,.061),h(g,9,s.line),h(I,7,s.line),h(D,5,s.line),n([D,i],s.line,1.4);const N=k(i,p?.17:.27,.09);n([N[0],N[1]],s.pale,1.4);for(const f of N.slice(0,2))n([f,y(f,-.23)],p?s.signal:s.line,1.6);A(y(r,-w),w,w,w*2,p||u?s.signal:s.pale),u&&q("✓",y([v[0]+.26,.14,v[2]-.08],.17),s.signal)}}const m=document.querySelector("#app");if(!m)throw new Error("Missing #app root element.");const S=[{name:"Observe",explanation:"The robot receives a placement instruction before it moves.",action:"Surveying the tabletop",memory:"“Place the marked block in Tray A.”",states:["All observations are retained.","The placement instruction is still recent.","The placement instruction is retained with the current view."]},{name:"Manipulate",explanation:"The robot moves the block to staging. New views and action feedback enter its history.",action:"Moving the block to staging",memory:"New views and action feedback arrive.",states:["Repeated observations accumulate alongside useful cues.","Recent views and feedback take up the available window.","The instruction and useful feedback survive selection."]},{name:"Decide",explanation:"Both trays are empty. With SKIM, the robot can recover the placement instruction and choose Tray A.",action:"Choosing a destination",memory:"Placement cue recalled · Tray A",states:["The instruction is available within the complete history.","The early instruction can fall outside the window.","The retained instruction is available alongside the current view."]}],se=[{name:"Full History",retained:[0,1,2,3,4]},{name:"Sliding Window",retained:[]},{name:"SKIM",retained:[0,3,4]}],oe=["Placement cue","Scene view","Repeated view","Action feedback","New observation"],G=S.length-1,M=100,b=S.length*M,Y=2350,fe=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],ge={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};m.innerHTML=`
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
      <p class="intro">A marked block needs to go in Tray A. Can the robot still recover that instruction after moving the block to staging? Play or drag the timeline to follow the action and memory together.</p>
      <div class="timeline panel">
        <div class="tabletop-player" aria-label="Illustrative tabletop replay">
          <div class="tabletop-screen">
            <canvas id="tabletop-canvas" width="760" height="354" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Place the marked block in Tray A.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
          <div class="timeline-row">
            <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶ Play</button>
            <input id="stage-range" type="range" min="0" max="${b}" value="0" aria-label="Replay position">
            <span class="counter" id="replay-time" aria-hidden="true">0:00 / 0:07</span>
            <button id="full-replay" class="replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        <span class="counter" id="stage-count">1 / ${S.length}</span>
        ${S.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <div class="memory-tracks" aria-label="Memory retained by each strategy">
          ${se.map(({name:e},t)=>`
            <div class="memory-lane" data-lane="${t}">
              <h3>${e}</h3>
              <div class="memory-road" aria-hidden="true">
                <div class="memory-road-fill"></div><div class="memory-marker"></div>
              </div>
              <ul class="memory-records">${oe.map((a,c)=>`
                <li ${c===0?'class="cue"':""}>${a}<span class="record-state"></span></li>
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
      <div class="grid two">${fe.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([t,a])=>`<div><dt>${a}</dt><dd>${t}</dd></div>`).join("")}</dl>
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
`;const ye=m.querySelector("#stage"),be=me(m.querySelector("#tabletop-canvas")),Q=m.querySelector("#robot-action"),ve=m.querySelector("#robot-memory"),Se=m.querySelectorAll("[data-lane]"),ee=[2,4,oe.length],ke=["Tray A found in full history","Tray unclear · placement cue lost","Tray A identified from retained cue"];function we(e){const t=S[e];ye.textContent=t.explanation,ve.textContent=t.memory,Se.forEach((a,c)=>{const n=se[c];a.querySelectorAll("li").forEach((d,h)=>{const k=h<ee[e],A=e===0||n.retained.includes(h)||c===1&&h>=ee[e]-2,q=k?A?"Kept":"Dropped":"Pending";d.dataset.state=q,d.querySelector("span").textContent=q}),a.querySelector(".lane-outcome").textContent=e===G?ke[c]:t.states[c],a.dataset.result=e===G?c===1?"missing":"found":""})}const Me=m.querySelector("#comparison");function ie(e){const{label:t,values:a,unit:c,reduction:n}=ge[e];Me.innerHTML=`
    <p class="chart-summary"><strong>${n} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${a.map((d,h)=>`
      <div class="bar-row">
        <span>${h===0?"Full History":"SKIM"}</span><strong>${d.toFixed(1)}${c}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${h===1?"skim-bar":""}" style="width:${d/Math.max(...a)*100}%"></div></div>
      </div>`).join("")}`}const re=m.querySelectorAll("[data-stage]"),H=m.querySelector("#stage-range"),Ae=m.querySelector("#stage-count"),L=m.querySelector("#play-stage"),xe=m.querySelector(".timeline"),te=m.querySelector("#replay-time"),W=m.querySelector("#full-replay"),j=m.querySelector(".tabletop-player");document.fullscreenEnabled&&j.requestFullscreen&&(W.hidden=!1,W.addEventListener("click",()=>{(document.fullscreenElement===j?document.exitFullscreen():j.requestFullscreen()).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{W.setAttribute("aria-label",document.fullscreenElement===j?"Exit full screen":"Full screen")}));const le=window.matchMedia("(prefers-reduced-motion: reduce)");let ae=-1,R=0,E;function z(e){R=e;const t=Math.min(G,Math.floor(e/M));H.value=String(Math.round(e)),xe.style.setProperty("--position",`${e/b*100}%`);const a=Math.floor(e/M*Y/1e3),c=Math.floor(S.length*Y/1e3),n=`0:${String(a).padStart(2,"0")} / 0:${String(c).padStart(2,"0")}`;te.textContent!==n&&(te.textContent=n);const d=le.matches&&e<b?t:e/M;be(d);const h=e===b?"Placed the block in Tray A":S[t].action;Q.textContent!==h&&(Q.textContent=h),t!==ae&&(ae=t,H.setAttribute("aria-valuetext",S[t].name),Ae.textContent=`${t+1} / ${S.length}`,re.forEach((k,A)=>k.setAttribute("aria-pressed",String(A===t))),we(t))}function _(){E!==void 0&&window.cancelAnimationFrame(E),E=void 0,L.textContent=R===b?"↻ Replay":"▶ Play",L.setAttribute("aria-label",R===b?"Replay timeline":"Play timeline")}function ce(e){z(e),_()}L.addEventListener("click",()=>{if(E!==void 0){_();return}R===b&&z(0),L.textContent="Ⅱ Pause",L.setAttribute("aria-label","Pause timeline");const e=performance.now(),t=R;function a(c){const n=Math.min(b,t+(c-e)*M/Y);z(le.matches&&n<b?Math.floor(n/M)*M:n),n===b?_():E=window.requestAnimationFrame(a)}E=window.requestAnimationFrame(a)});H.addEventListener("input",()=>ce(H.valueAsNumber));re.forEach((e,t)=>e.addEventListener("click",()=>ce(t*M)));const ne=m.querySelectorAll("[data-metric]");ne.forEach(e=>e.addEventListener("click",()=>{ne.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),ie(e.dataset.metric==="latency"?"latency":"tokens")}));z(0);ie("tokens");
