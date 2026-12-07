(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const w=[{name:"Read task",action:"Reading the routing rule",memory:"Ring → A · Cube → B · Cylinder → C",explanation:"The robot sees two objects and an opaque divider. The routing rule gives all three destinations up front.",key:!0},{name:"Open A",action:"Lifting the lid on A",memory:"A has a hinged lid.",explanation:"The robot grips the handle and swings open container A before moving the ring.",key:!1},{name:"Place ring",action:"Placing the ring in A",memory:"Ring → A",explanation:"The robot lifts the ring over the rim and releases it inside A.",key:!1},{name:"Close A",action:"Closing the lid on A",memory:"Ring inside A · placement recorded",explanation:"The lid closes over the ring. Its placement is now part of task history.",key:!0},{name:"Place cube",action:"Placing the cube in B",memory:"Cube → B",explanation:"Container B is already open. The robot carries the cube to B and releases it.",key:!0},{name:"Clear view",action:"Moving the divider aside",memory:"The divider blocks the camera’s view.",explanation:"The arm lifts the divider out of the sightline. A cylinder comes into view behind it.",key:!1},{name:"Open C",action:"Lifting the lid on C",memory:"The cylinder is now visible.",explanation:"The robot opens C. The cylinder is visible now, but the image alone gives no destination.",key:!0},{name:"Place cylinder",action:"Placing the cylinder in C",memory:"Earlier routing rule recalled · Cylinder → C",explanation:"SKIM uses the instruction from the first step to route the newly visible cylinder to C.",key:!0},{name:"Close C",action:"Closing the lid on C",memory:"Ring in A · Cube in B · Cylinder in C",explanation:"The robot closes C. A and C are closed, B remains open, and all three objects are sorted.",key:!1}],W=.8,Ie=5,qe=Ie+.49,ne=820,ae=420;function Ve(e){return[2,4,7].filter(t=>e>=t+W).length}const C=[-1.84,.56,-.41],we=[-1.14,.7,.39],x={A:[1.5,0,-.98],B:[1.74,0,.08],C:[1.45,0,1.18]},b={w:.34,d:.32,h:.22},X=1.87,Pe=[.27,0,-.13],Ue=[-.86,0,-1.44],U={ring:[-.78,.085,.92],cube:[.12,.13,1.18],cylinder:[.5,.13,-.55]},te={ring:[x.A[0],.085,x.A[2]],cube:[x.B[0],.13,x.B[2]],cylinder:[x.C[0],.13,x.C[2]]},l={line:"#b1bcc4",dim:"#626d76",grid:"#222a2f",black:"#000",teal:"#68d4d2",faintTeal:"#32696c",pale:"#e8edf0",panel:"#151d22"},_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Le=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],S=([e,t,a],s)=>[e,t+s,a],Y=([e,t,a])=>[412+118*e+63*a,291+15*e+48*a-109*t];function Re(e,t){const[a,,s]=e==="lidA"?x.A:x.C;return[a,b.h+.1+.59*Math.sin(t),s-b.d+.59*Math.cos(t)]}function N(e,t,a,s){return S(Le(e,t,_(a)),s*Math.sin(Math.PI*a))}const me=[void 0,{part:"lidA",start:0,end:X},{part:"ring",path:e=>N(U.ring,te.ring,e,.57),handle:.13},{part:"lidA",start:X,end:0},{part:"cube",path:e=>N(U.cube,te.cube,e,.61),handle:.15},{part:"divider",path:e=>N(Pe,Ue,e,.4),handle:.71},{part:"lidC",start:0,end:X},{part:"cylinder",path:e=>N(U.cylinder,te.cylinder,e,.63),handle:.14},{part:"lidC",start:X,end:0}];function Q(e,t){return"path"in e?S(e.path(t),e.handle):Re(e.part,e.start+(e.end-e.start)*_(t))}function _e(e){const t=Math.min(w.length-1,Math.floor(e)),a=e-t,s=.31,n=Math.min(1,Math.max(0,(a-s)/(W-s))),o={...U};let i=Pe;const y={lidA:0,lidC:0};for(let E=1;E<=t;E++){const g=me[E],c=E===t?n:1;if("path"in g){const r=g.path(c);g.part==="divider"?i=r:o[g.part]=r}else y[g.part]=g.start+(g.end-g.start)*_(c)}const m=me[t],A=me[t-1],M=A?S(Q(A,1),.24):we,H=[-.75,1.04,.26];let R=Le(we,H,_(a));if(m){const E=t===1?H:M;if(a<s){const g=Q(m,0);R=N(E,g,a/s,.19)}else if(a<W)R=Q(m,n);else{const g=Q(m,1);R=S(g,.24*_((a-W)/(1-W)))}}return{index:t,phase:a,tip:R,objects:o,divider:i,lids:y,active:m,closed:!!m&&a>=s&&a<W}}function Ke(e,t=window.devicePixelRatio){const a=Math.min(2,Math.max(1,t));e.width=ne*a,e.height=ae*a;const s=e.getContext("2d");if(!s)return c=>{};const n=s;n.scale(a,a);function o(c){n.beginPath(),n.moveTo(...Y(c[0]));for(const r of c.slice(1))n.lineTo(...Y(r))}function i(c,r,h=1,f=!1){o(c),n.lineCap="round",n.lineJoin="round",n.lineWidth=h,n.strokeStyle=r,n.setLineDash(f?[4,5]:[]),n.stroke(),n.setLineDash([])}function y(c,r,h){o(c),n.closePath(),n.fillStyle=h,n.fill(),n.strokeStyle=r,n.lineWidth=1.2,n.stroke()}function m(c,r,h){const f=[];for(let u=0;u<=24;u++){const v=u*Math.PI/12;f.push([c[0]+r*Math.cos(v),c[1],c[2]+r*Math.sin(v)])}i(f,h,1.35)}function A(c,r){n.beginPath(),n.arc(...Y(c),r,0,2*Math.PI),n.fillStyle=l.black,n.fill(),n.strokeStyle=l.line,n.lineWidth=1.3,n.stroke()}function M([c,r,h],f,u){return[[c-f,r,h-u],[c+f,r,h-u],[c+f,r,h+u],[c-f,r,h+u]]}function H(c,r,h,f,u){const v=M(c,r,h),k=v.map(I=>S(I,f));i([...v,v[0]],u),i([...k,k[0]],u,1.35),k.forEach((I,D)=>i([v[D],I],u))}function R(c,r,h){const[f,u]=Y(r);n.font='600 13px "IBM Plex Mono", monospace',n.fillStyle=h,n.fillText(c,f,u)}function E(c,r,h,f){const[u,,v]=c,k=v-b.d,I=b.h+2*b.d*Math.sin(r),D=k+2*b.d*Math.cos(r),T=f?l.teal:l.dim;y([[u-b.w,b.h,k],[u+b.w,b.h,k],[u+b.w,I,D],[u-b.w,I,D]],T,l.panel);const K=Re(h,r);i([[u-.09,K[1]-.05,K[2]],[u+.09,K[1]-.05,K[2]]],T,1.8)}function g(c,r,h){i([S(c,h),S(r,h)],l.line,1.35),i([S(c,-h),S(r,-h)],l.line,1.35),i([c,r],l.grid)}return c=>{const{index:r,tip:h,objects:f,divider:u,lids:v,active:k,closed:I}=_e(c),D=c>=qe,T=k==null?void 0:k.part;n.fillStyle=l.black,n.fillRect(0,0,ne,ae);for(let d=-6;d<=5;d++)i([[d*.38,0,-1.68],[d*.38,0,1.56]],l.grid);for(let d=-4;d<=3;d++)i([[-2.28,0,d*.4],[2.08,0,d*.4]],l.grid);const K=M([-.1,0,-.06],2.18,1.62);i([...K,K[0]],l.dim);for(const[d,L]of Object.entries(x)){const O=d==="A"&&r>=1&&r<=3||d==="B"&&r===4||d==="C"&&r>=6;H(L,b.w,b.d,b.h,O?l.faintTeal:l.dim),R(d,[L[0]+.4,.16,L[2]],O?l.teal:l.line)}if(r===7){const d=Array.from({length:17},(L,O)=>N(U.cylinder,te.cylinder,O/16,.63));i(d,l.faintTeal,1.4,!0)}if((r<3||v.lidA>.5)&&(m(f.ring,.145,T==="ring"?l.teal:l.pale),m(f.ring,.078,T==="ring"?l.teal:l.pale)),H(S(f.cube,-.105),.115,.115,.21,T==="cube"?l.teal:l.pale),D&&(r<8||v.lidC>.5)){const d=f.cylinder,L=T==="cylinder"||r===5?l.teal:l.pale;m(S(d,-.105),.104,L),m(S(d,.105),.104,L);for(const O of[-.104,.104])i([[d[0]+O,d[1]-.105,d[2]],[d[0]+O,d[1]+.105,d[2]]],L)}E(x.A,v.lidA,"lidA",T==="lidA"),E(x.C,v.lidC,"lidC",T==="lidC");const[B,j,F]=u;y([[B-.37,j,F],[B+.37,j,F],[B+.37,j+.63,F],[B-.37,j+.63,F]],T==="divider"?l.teal:l.line,l.panel),i([[B-.3,j+.14,F],[B+.3,j+.14,F]],l.dim),R("DIVIDER",[B-.29,j+.4,F],l.line);const pe=[C[0]+(h[0]-C[0])*.47,1.46-.09*h[0],-.47],he=S(h,.16);H([C[0],0,C[2]],.3,.22,.15,l.dim),m([C[0],.16,C[2]],.21,l.line),g([C[0],.16,C[2]],C,.08),g(C,pe,.085),g(pe,he,.057),A(C,8),A(pe,7),A(he,5),i([he,h],l.line,1.4);const ue=M(h,I?.144:.208,.05);i([ue[0],ue[1]],l.pale,1.4);for(const d of ue.slice(0,2))i([d,S(d,-.14)],I?l.teal:l.line,1.65)}}const se=["Full History","Sliding Window","SKIM"],ke=7,Z=[{title:"Routing rule",detail:"Ring → A · Cube → B · Cylinder → C",focus:[25,16],tokens:48},{title:"A lid closed",detail:"The lid and handle of A are visible before the arm opens it.",focus:[71,59],tokens:192},{title:"Ring in view",detail:"The ring is still on the table. The lid of A is open.",focus:[46,75],tokens:192},{title:"Ring in A",detail:"The ring has been placed in A. The lid is still open.",focus:[72,63],tokens:224},{title:"Cube on table",detail:"The cube is still on the table, beside open container B.",focus:[61,79],tokens:192},{title:"Blocked view",detail:"The opaque divider hides the cylinder.",focus:[53,60],tokens:224},{title:"Cylinder revealed",detail:"The divider has moved. The camera can see the cylinder.",focus:[53,61],tokens:224},{title:"C open",detail:"Container C is open. The early routing rule gives the cylinder its destination.",focus:[78,71],tokens:224},{title:"Cylinder in C",detail:"The cylinder is in C. The lid has yet to close.",focus:[79,81],tokens:224}],oe=[{name:"Sort the ring",first:0,end:4},{name:"Sort the cube and clear the view",first:4,end:7},{name:"Sort the cylinder",first:7,end:w.length}],Ge=3,Be=320;function be(e,t,a){return a>t?"pending":a===t?"current":e===0||e===1&&a>t-Ge||e===2&&w[a].key?"kept":"dropped"}function Ze(e,t,a){let s=0,n=0;for(let o=t;o<a;o++){const i=Z.reduce((y,m,A)=>{const M=be(e,o,A);return M==="current"||M==="kept"?y+m.tokens:y},Be);s+=i,n+=i*(i+1)/2}return{tokens:s,pairs:n}}const p=document.querySelector("#app");if(!p)throw new Error("Missing #app root element.");const Je=w.length-1,$=100,P=w.length*$,ie=3600,re=e=>(e*ie/1e3).toFixed(1),je=(e,t)=>`${re(e)}–${re(t)} s`,Fe={pending:"Pending",current:"Current",kept:"Available",dropped:"Dropped"},Xe=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],Ye={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};p.innerHTML=`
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
            <canvas id="tabletop-canvas" width="${ne}" height="${ae}" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Sort the ring, cube and cylinder into A, B and C.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-count" id="sort-count">0 / 3 sorted</p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
          <div class="timeline-row">
            <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶ Play</button>
            <input id="stage-range" type="range" min="0" max="${P}" value="0" aria-label="Replay position">
            <span class="counter" id="replay-time" aria-hidden="true"></span>
            <button id="full-replay" class="replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        <span class="counter" id="stage-count">1 / ${w.length}</span>
        ${w.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <section class="memory-inspector" aria-labelledby="memory-title">
          <h3 id="memory-title">Which records are in context?</h3>
          <p id="memory-stage" aria-live="polite"></p>
          <p>Select a keyframe to inspect it. The current observation is included in all three strategies.</p>
          <div class="memory-scroll" role="region" aria-label="Keyframe comparison, scroll horizontally on small screens" tabindex="0">
            <table class="memory-matrix">
              <thead><tr><th scope="col">Strategy</th>
                ${Z.map(({title:e},t)=>`
                  <th scope="col"><button type="button" class="frame-button" data-frame="${t}" aria-pressed="false">
                    <img data-thumb="${t}" alt="" width="104" height="61">
                    <span>${e}</span>
                  </button></th>
                `).join("")}
              </tr></thead>
              <tbody>${se.map((e,t)=>`
                <tr data-lane="${t}">
                  <th scope="row">${e}</th>
                  ${Z.map(()=>'<td class="memory-cell"></td>').join("")}
                </tr>`).join("")}</tbody>
            </table>
          </div>
          <figure class="frame-preview">
            <div class="frame-screen"><img id="memory-image" alt="" width="${ne}" height="${ae}">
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
          <div class="controls cost-controls" aria-label="Replay interval">
            ${oe.map((e,t)=>`<button type="button" data-interval="${t}" aria-pressed="false">
              ${e.name} <span>${je(e.first,e.end)}</span>
            </button>`).join("")}
          </div>
          <p id="cost-summary" aria-live="polite"></p>
          <table class="cost-table">
            <thead><tr><th scope="col">Strategy</th><th scope="col">Input tokens</th><th scope="col">Attention work (proxy)</th></tr></thead>
            <tbody id="cost-rows"></tbody>
          </table>
          <details class="cost-method"><summary>How the estimate is calculated</summary>
            <p>Each stage makes one hypothetical model request. Each request includes a ${Be}-token shared prompt plus its available records. The routing rule is budgeted at 48 tokens; each illustrated visual record uses 192–224 tokens. Input tokens are summed over the selected interval.</p>
            <p>Attention work sums <code>n × (n + 1) / 2</code> token pairs per request for dense causal attention at input length <code>n</code>. This estimate assumes no cache reuse and excludes generation and tool calls. It does not report measured FLOPs, latency, or experiment results.</p>
          </details>
        </section>
        <p class="timeline-note">Illustrative replay and compute estimates. The scene follows SKIM; the comparison applies three retention rules to the same records.</p>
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
      <div class="grid two">${Xe.map(e=>`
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
`;const Qe=p.querySelector("#stage"),et=Ke(p.querySelector("#tabletop-canvas")),Ce=p.querySelector("#robot-action"),xe=p.querySelector("#robot-memory"),Ae=p.querySelector("#sort-count"),tt=p.querySelector("#memory-stage"),Me=p.querySelector("#memory-image"),fe=p.querySelector("#frame-focus"),nt=p.querySelector("#frame-time"),at=p.querySelector("#frame-title"),st=p.querySelector("#frame-detail"),ot=p.querySelector("#memory-status"),ve=p.querySelectorAll("[data-frame]"),it=p.querySelectorAll("[data-lane]"),Oe=p.querySelectorAll("[data-interval]"),rt=p.querySelector("#cost-summary"),lt=p.querySelector("#cost-rows"),q=document.createElement("canvas"),ct=Ke(q,1),z=q.getContext("2d"),He=Z.map((e,t)=>{var m;ct(t),t===0&&z&&(z.fillStyle="#101617",z.fillRect(42,36,327,56),z.font="600 15px monospace",z.fillStyle="#68d4d2",z.fillText("Ring → A · Cube → B · Cylinder → C",54,70));const a=q.toDataURL(),s=document.createElement("canvas");s.width=208,s.height=122;const n=Math.round(q.width*.46),o=Math.round(n*s.height/s.width),i=Math.max(0,Math.min(q.width-n,q.width*e.focus[0]/100-n/2)),y=Math.max(0,Math.min(q.height-o,q.height*e.focus[1]/100-o/2));return(m=s.getContext("2d"))==null||m.drawImage(q,i,y,n,o,0,0,s.width,s.height),{full:a,thumbnail:s.toDataURL()}});function De(e,t){const a=Z[e];Me.src=He[e].full,Me.alt=a.detail,fe.style.left=`${a.focus[0]}%`,fe.style.top=`${a.focus[1]}%`,fe.classList.toggle("rule-focus",e===0),nt.textContent=`${re(e)} s · ${a.tokens} illustrative tokens`,at.textContent=a.title,st.textContent=a.detail,ot.innerHTML=se.map((s,n)=>{const o=be(n,t,e);return`<li data-state="${o}">${s} <strong>${Fe[o]}</strong></li>`}).join(""),ve.forEach((s,n)=>s.setAttribute("aria-pressed",String(n===e)))}function dt(e){tt.textContent=`At ${re(e)} s · ${w[e].name}`+(e>=ke?" · The routing rule remains available to Full History and SKIM.":""),ve.forEach((t,a)=>{const s=a>e,n=t.querySelector("img");t.disabled=s,n.hidden=s,!s&&!n.hasAttribute("src")&&(n.src=He[a].thumbnail)}),it.forEach((t,a)=>{t.querySelectorAll("td").forEach((s,n)=>{const o=be(a,e,n);s.dataset.state=o,s.textContent=Fe[o]})}),De(e>=ke?0:e,e)}let Te=-1;function pt(e){const t=oe.findIndex(({first:o,end:i})=>e>=o&&e<i);if(t===Te)return;Te=t;const{first:a,end:s}=oe[t];Oe.forEach((o,i)=>o.setAttribute("aria-pressed",String(t===i))),rt.textContent=`${je(a,s)} · ${s-a} hypothetical requests · illustrative estimate`;const n=se.map((o,i)=>Ze(i,a,s));lt.innerHTML=n.map(({tokens:o,pairs:i},y)=>`
    <tr><th scope="row">${se[y]}</th>
      <td><span>${o.toLocaleString("en-US")}</span><span class="cost-meter" aria-hidden="true"><i style="width:${o/n[0].tokens*100}%"></i></span></td>
      <td>${(i/1e6).toFixed(2)}M <small>pairs</small></td>
    </tr>`).join("")}function ht(e){Qe.textContent=w[e].explanation,dt(e),pt(e)}const ut=p.querySelector("#comparison");function ze(e){const{label:t,values:a,unit:s,reduction:n}=Ye[e];ut.innerHTML=`
    <p class="chart-summary"><strong>${n} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${a.map((o,i)=>`
      <div class="bar-row">
        <span>${i===0?"Full History":"SKIM"}</span><strong>${o.toFixed(1)}${s}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${i===1?"skim-bar":""}" style="width:${o/Math.max(...a)*100}%"></div></div>
      </div>`).join("")}`}const We=p.querySelectorAll("[data-stage]"),le=p.querySelector("#stage-range"),mt=p.querySelector("#stage-count"),G=p.querySelector("#play-stage"),$e=p.querySelector("#replay-time"),ge=p.querySelector("#full-replay"),ee=p.querySelector(".tabletop-player");document.fullscreenEnabled&&ee.requestFullscreen&&(ge.hidden=!1,ge.addEventListener("click",()=>{(document.fullscreenElement===ee?document.exitFullscreen():ee.requestFullscreen()).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{ge.setAttribute("aria-label",document.fullscreenElement===ee?"Exit full screen":"Full screen")}));const Ne=window.matchMedia("(prefers-reduced-motion: reduce)");let ye=-1,J=0,V;function ce(e){J=e;const t=Math.min(Je,Math.floor(e/$));le.value=String(Math.round(e));const a=Math.floor(e/$*ie/1e3),s=Math.floor(w.length*ie/1e3),n=`0:${String(a).padStart(2,"0")} / 0:${s}`,o=`${Ve(e/$)} / 3 sorted`;Ae.textContent!==o&&(Ae.textContent=o),$e.textContent!==n&&($e.textContent=n);const i=Ne.matches&&e<P?t:e/$;et(i);const y=t===Ie&&i>=qe?"Camera view clear · cylinder revealed":w[t].memory;xe.textContent!==y&&(xe.textContent=y);const m=e===P?"Sorting complete · lids A and C closed":w[t].action;Ce.textContent!==m&&(Ce.textContent=m),t!==ye&&(ye=t,le.setAttribute("aria-valuetext",w[t].name),mt.textContent=`${t+1} / ${w.length}`,We.forEach((A,M)=>A.setAttribute("aria-pressed",String(M===t))),ht(t))}function de(){V!==void 0&&window.cancelAnimationFrame(V),V=void 0,G.textContent=J===P?"↻ Replay":"▶ Play",G.setAttribute("aria-label",J===P?"Replay timeline":"Play timeline")}function Se(e){ce(e),de()}G.addEventListener("click",()=>{if(V!==void 0){de();return}J===P&&ce(0),G.textContent="Ⅱ Pause",G.setAttribute("aria-label","Pause timeline");const e=performance.now(),t=J;function a(s){const n=Math.min(P,t+(s-e)*$/ie);ce(Ne.matches&&n<P?Math.floor(n/$)*$:n),n===P?de():V=window.requestAnimationFrame(a)}V=window.requestAnimationFrame(a)});le.addEventListener("input",()=>Se(le.valueAsNumber));We.forEach((e,t)=>e.addEventListener("click",()=>Se(t*$)));ve.forEach((e,t)=>e.addEventListener("click",()=>{de(),De(t,ye)}));Oe.forEach((e,t)=>e.addEventListener("click",()=>{Se(oe[t].first*$)}));const Ee=p.querySelectorAll("[data-metric]");Ee.forEach(e=>e.addEventListener("click",()=>{Ee.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),ze(e.dataset.metric==="latency"?"latency":"tokens")}));ce(0);ze("tokens");
