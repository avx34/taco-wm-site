(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))l(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const u of o.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&l(u)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const S=[{name:"Read task",action:"Reading the routing rule",memory:"Ring → A · Cube → B · Cylinder → C",explanation:"The robot sees two objects and an opaque divider. The routing rule gives all three destinations up front.",record:"Routing rule",key:!0},{name:"Open A",action:"Lifting the lid on A",memory:"A has a hinged lid.",explanation:"The robot grips the handle and swings open container A before moving the ring.",record:"A latch",key:!1},{name:"Place ring",action:"Placing the ring in A",memory:"Ring → A",explanation:"The robot lifts the ring over the rim and releases it inside A.",record:"Ring grasp",key:!1},{name:"Close A",action:"Closing the lid on A",memory:"Ring inside A · placement recorded",explanation:"The lid closes over the ring. Its placement is now part of task history.",record:"A placement",key:!0},{name:"Place cube",action:"Placing the cube in B",memory:"Cube → B",explanation:"Container B is already open. The robot carries the cube to B and releases it.",record:"Cube placement",key:!0},{name:"Clear view",action:"Moving the divider aside",memory:"The divider blocks the camera’s view.",explanation:"The arm lifts the divider out of the sightline. A cylinder comes into view behind it.",record:"Occlusion",key:!1},{name:"Open C",action:"Lifting the lid on C",memory:"The cylinder is now visible.",explanation:"The robot opens C. The cylinder is visible now, but the image alone gives no destination.",record:"Cylinder view",key:!0},{name:"Place cylinder",action:"Placing the cylinder in C",memory:"Earlier routing rule recalled · Cylinder → C",explanation:"SKIM uses the instruction from the first step to route the newly visible cylinder to C.",record:"C placement",key:!0},{name:"Close C",action:"Closing the lid on C",memory:"Ring in A · Cube in B · Cylinder in C",explanation:"The robot closes C. A and C are closed, B remains open, and all three objects are sorted.",record:"C closure",key:!1}],O=.8,ye=5,be=ye+.49,se=820,ie=420;function xe(e){return[2,4,7].filter(n=>e>=n+O).length}const A=[-1.84,.56,-.41],ce=[-1.14,.7,.39],k={A:[1.5,0,-.98],B:[1.74,0,.08],C:[1.45,0,1.18]},g={w:.34,d:.32,h:.22},Z=1.87,ve=[.27,0,-.13],Pe=[-.86,0,-1.44],W={ring:[-.78,.085,.92],cube:[.12,.13,1.18],cylinder:[.5,.13,-.55]},X={ring:[k.A[0],.085,k.A[2]],cube:[k.B[0],.13,k.B[2]],cylinder:[k.C[0],.13,k.C[2]]},i={line:"#b1bcc4",dim:"#626d76",grid:"#222a2f",black:"#000",teal:"#68d4d2",faintTeal:"#32696c",pale:"#e8edf0",panel:"#151d22"},N=e=>{const n=Math.max(0,Math.min(1,e));return n*n*(3-2*n)},Se=(e,n,t)=>[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t],b=([e,n,t],l)=>[e,n+l,t],_=([e,n,t])=>[412+118*e+63*t,291+15*e+48*t-109*n];function we(e,n){const[t,,l]=e==="lidA"?k.A:k.C;return[t,g.h+.1+.59*Math.sin(n),l-g.d+.59*Math.cos(n)]}function H(e,n,t,l){return b(Se(e,n,N(t)),l*Math.sin(Math.PI*t))}const ae=[void 0,{part:"lidA",start:0,end:Z},{part:"ring",path:e=>H(W.ring,X.ring,e,.57),handle:.13},{part:"lidA",start:Z,end:0},{part:"cube",path:e=>H(W.cube,X.cube,e,.61),handle:.15},{part:"divider",path:e=>H(ve,Pe,e,.4),handle:.71},{part:"lidC",start:0,end:Z},{part:"cylinder",path:e=>H(W.cylinder,X.cylinder,e,.63),handle:.14},{part:"lidC",start:Z,end:0}];function J(e,n){return"path"in e?b(e.path(n),e.handle):we(e.part,e.start+(e.end-e.start)*N(n))}function Te(e){const n=Math.min(S.length-1,Math.floor(e)),t=e-n,l=.31,r=Math.min(1,Math.max(0,(t-l)/(O-l))),o={...W};let u=ve;const v={lidA:0,lidC:0};for(let M=1;M<=n;M++){const a=ae[M],s=M===n?r:1;if("path"in a){const c=a.path(s);a.part==="divider"?u=c:o[a.part]=c}else v[a.part]=a.start+(a.end-a.start)*N(s)}const f=ae[n],w=ae[n-1],q=w?b(J(w,1),.24):ce,z=[-.75,1.04,.26];let I=Se(ce,z,N(t));if(f){const M=n===1?z:q;if(t<l){const a=J(f,0);I=H(M,a,t/l,.19)}else if(t<O)I=J(f,r);else{const a=J(f,1);I=b(a,.24*N((t-O)/(1-O)))}}return{index:n,phase:t,tip:I,objects:o,divider:u,lids:v,active:f,closed:!!f&&t>=l&&t<O}}function $e(e){const n=e.getContext("2d");if(!n)return a=>{};const t=n,l=Math.min(2,Math.max(1,window.devicePixelRatio));e.width=se*l,e.height=ie*l,t.scale(l,l);function r(a){t.beginPath(),t.moveTo(..._(a[0]));for(const s of a.slice(1))t.lineTo(..._(s))}function o(a,s,c=1,h=!1){r(a),t.lineCap="round",t.lineJoin="round",t.lineWidth=c,t.strokeStyle=s,t.setLineDash(h?[4,5]:[]),t.stroke(),t.setLineDash([])}function u(a,s,c){r(a),t.closePath(),t.fillStyle=c,t.fill(),t.strokeStyle=s,t.lineWidth=1.2,t.stroke()}function v(a,s,c){const h=[];for(let p=0;p<=24;p++){const y=p*Math.PI/12;h.push([a[0]+s*Math.cos(y),a[1],a[2]+s*Math.sin(y)])}o(h,c,1.35)}function f(a,s){t.beginPath(),t.arc(..._(a),s,0,2*Math.PI),t.fillStyle=i.black,t.fill(),t.strokeStyle=i.line,t.lineWidth=1.3,t.stroke()}function w([a,s,c],h,p){return[[a-h,s,c-p],[a+h,s,c-p],[a+h,s,c+p],[a-h,s,c+p]]}function q(a,s,c,h,p){const y=w(a,s,c),C=y.map(T=>b(T,h));o([...y,y[0]],p),o([...C,C[0]],p,1.35),C.forEach((T,F)=>o([y[F],T],p))}function z(a,s,c){const[h,p]=_(s);t.font='600 13px "IBM Plex Mono", monospace',t.fillStyle=c,t.fillText(a,h,p)}function I(a,s,c,h){const[p,,y]=a,C=y-g.d,T=g.h+2*g.d*Math.sin(s),F=C+2*g.d*Math.cos(s),x=h?i.teal:i.dim;u([[p-g.w,g.h,C],[p+g.w,g.h,C],[p+g.w,T,F],[p-g.w,T,F]],x,i.panel);const K=we(c,s);o([[p-.09,K[1]-.05,K[2]],[p+.09,K[1]-.05,K[2]]],x,1.8)}function M(a,s,c){o([b(a,c),b(s,c)],i.line,1.35),o([b(a,-c),b(s,-c)],i.line,1.35),o([a,s],i.grid)}return a=>{const{index:s,tip:c,objects:h,divider:p,lids:y,active:C,closed:T}=Te(a),F=a>=be,x=C==null?void 0:C.part;t.fillStyle=i.black,t.fillRect(0,0,se,ie);for(let d=-6;d<=5;d++)o([[d*.38,0,-1.68],[d*.38,0,1.56]],i.grid);for(let d=-4;d<=3;d++)o([[-2.28,0,d*.4],[2.08,0,d*.4]],i.grid);const K=w([-.1,0,-.06],2.18,1.62);o([...K,K[0]],i.dim);for(const[d,E]of Object.entries(k)){const B=d==="A"&&s>=1&&s<=3||d==="B"&&s===4||d==="C"&&s>=6;q(E,g.w,g.d,g.h,B?i.faintTeal:i.dim),z(d,[E[0]+.4,.16,E[2]],B?i.teal:i.line)}if(s===7){const d=Array.from({length:17},(E,B)=>H(W.cylinder,X.cylinder,B/16,.63));o(d,i.faintTeal,1.4,!0)}if((s<3||y.lidA>.5)&&(v(h.ring,.145,x==="ring"?i.teal:i.pale),v(h.ring,.078,x==="ring"?i.teal:i.pale)),q(b(h.cube,-.105),.115,.115,.21,x==="cube"?i.teal:i.pale),F&&(s<8||y.lidC>.5)){const d=h.cylinder,E=x==="cylinder"||s===5?i.teal:i.pale;v(b(d,-.105),.104,E),v(b(d,.105),.104,E);for(const B of[-.104,.104])o([[d[0]+B,d[1]-.105,d[2]],[d[0]+B,d[1]+.105,d[2]]],E)}I(k.A,y.lidA,"lidA",x==="lidA"),I(k.C,y.lidC,"lidC",x==="lidC");const[L,R,j]=p;u([[L-.37,R,j],[L+.37,R,j],[L+.37,R+.63,j],[L-.37,R+.63,j]],x==="divider"?i.teal:i.line,i.panel),o([[L-.3,R+.14,j],[L+.3,R+.14,j]],i.dim),z("DIVIDER",[L-.29,R+.4,j],i.line);const ee=[A[0]+(c[0]-A[0])*.47,1.46-.09*c[0],-.47],te=b(c,.16);q([A[0],0,A[2]],.3,.22,.15,i.dim),v([A[0],.16,A[2]],.21,i.line),M([A[0],.16,A[2]],A,.08),M(A,ee,.085),M(ee,te,.057),f(A,8),f(ee,7),f(te,5),o([te,c],i.line,1.4);const ne=w(c,T?.144:.208,.05);o([ne[0],ne[1]],i.pale,1.4);for(const d of ne.slice(0,2))o([d,b(d,-.14)],T?i.teal:i.line,1.65)}}const m=document.querySelector("#app");if(!m)throw new Error("Missing #app root element.");const Ee=["Full History","Sliding Window","SKIM"],qe=S.length-1,$=100,P=S.length*$,re=3600,de=7,Ie=3,Ke=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],Le={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};m.innerHTML=`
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
            <canvas id="tabletop-canvas" width="${se}" height="${ie}" aria-hidden="true"></canvas>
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
        <span class="counter" id="stage-count">1 / ${S.length}</span>
        ${S.map((e,n)=>`<button type="button" data-stage="${n}" aria-pressed="${n===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <div class="memory-tracks" aria-label="Memory retained by each strategy">
          ${Ee.map((e,n)=>`
            <div class="memory-lane" data-lane="${n}">
              <h3>${e}</h3>
              <div class="memory-road" aria-hidden="true">
                <div class="memory-road-fill"></div><div class="memory-marker"></div>
              </div>
              <ul class="memory-records">${S.map(({record:t},l)=>`
                <li ${l===0?'class="cue"':""}>${t}<span class="record-state"></span></li>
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
      <div class="grid two">${Ke.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([n,t])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join("")}</dl>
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
`;const Re=m.querySelector("#stage"),je=$e(m.querySelector("#tabletop-canvas")),pe=m.querySelector("#robot-action"),ue=m.querySelector("#robot-memory"),he=m.querySelector("#sort-count"),Be=m.querySelectorAll("[data-lane]"),Fe=["Finds the earlier routing rule in the full log.","The cylinder is visible, but its destination has left the window.","Recalls Cylinder → C from the retained routing rule."];function Oe(e){const n=S[e];Re.textContent=n.explanation,Be.forEach((t,l)=>{let r=0;t.querySelectorAll("li").forEach((o,u)=>{const v=u>e-Ie,f=l===0||l===1&&v||l===2&&(S[u].key||u===e),w=u>e?"Pending":f?"Kept":"Dropped";w==="Kept"&&r++,o.dataset.state=w,o.querySelector("span").textContent=w}),t.querySelector(".lane-outcome").textContent=e>=de?Fe[l]:`${r} of ${e+1} records retained`,t.dataset.result=e>=de?l===1?"missing":"found":""})}const He=m.querySelector("#comparison");function Ce(e){const{label:n,values:t,unit:l,reduction:r}=Le[e];He.innerHTML=`
    <p class="chart-summary"><strong>${r} lower</strong> <span>${n.toLowerCase()} with SKIM</span></p>
    ${t.map((o,u)=>`
      <div class="bar-row">
        <span>${u===0?"Full History":"SKIM"}</span><strong>${o.toFixed(1)}${l}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${u===1?"skim-bar":""}" style="width:${o/Math.max(...t)*100}%"></div></div>
      </div>`).join("")}`}const Ae=m.querySelectorAll("[data-stage]"),Y=m.querySelector("#stage-range"),De=m.querySelector("#stage-count"),V=m.querySelector("#play-stage"),ze=m.querySelector(".timeline"),me=m.querySelector("#replay-time"),oe=m.querySelector("#full-replay"),U=m.querySelector(".tabletop-player");document.fullscreenEnabled&&U.requestFullscreen&&(oe.hidden=!1,oe.addEventListener("click",()=>{(document.fullscreenElement===U?document.exitFullscreen():U.requestFullscreen()).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{oe.setAttribute("aria-label",document.fullscreenElement===U?"Exit full screen":"Full screen")}));const ke=window.matchMedia("(prefers-reduced-motion: reduce)");let fe=-1,G=0,D;function Q(e){G=e;const n=Math.min(qe,Math.floor(e/$));Y.value=String(Math.round(e)),ze.style.setProperty("--position",`${e/P*100}%`);const t=Math.floor(e/$*re/1e3),l=Math.floor(S.length*re/1e3),r=`0:${String(t).padStart(2,"0")} / 0:${l}`,o=`${xe(e/$)} / 3 sorted`;he.textContent!==o&&(he.textContent=o),me.textContent!==r&&(me.textContent=r);const u=ke.matches&&e<P?n:e/$;je(u);const v=n===ye&&u>=be?"Camera view clear · cylinder revealed":S[n].memory;ue.textContent!==v&&(ue.textContent=v);const f=e===P?"Sorting complete · lids A and C closed":S[n].action;pe.textContent!==f&&(pe.textContent=f),n!==fe&&(fe=n,Y.setAttribute("aria-valuetext",S[n].name),De.textContent=`${n+1} / ${S.length}`,Ae.forEach((w,q)=>w.setAttribute("aria-pressed",String(q===n))),Oe(n))}function le(){D!==void 0&&window.cancelAnimationFrame(D),D=void 0,V.textContent=G===P?"↻ Replay":"▶ Play",V.setAttribute("aria-label",G===P?"Replay timeline":"Play timeline")}function Me(e){Q(e),le()}V.addEventListener("click",()=>{if(D!==void 0){le();return}G===P&&Q(0),V.textContent="Ⅱ Pause",V.setAttribute("aria-label","Pause timeline");const e=performance.now(),n=G;function t(l){const r=Math.min(P,n+(l-e)*$/re);Q(ke.matches&&r<P?Math.floor(r/$)*$:r),r===P?le():D=window.requestAnimationFrame(t)}D=window.requestAnimationFrame(t)});Y.addEventListener("input",()=>Me(Y.valueAsNumber));Ae.forEach((e,n)=>e.addEventListener("click",()=>Me(n*$)));const ge=m.querySelectorAll("[data-metric]");ge.forEach(e=>e.addEventListener("click",()=>{ge.forEach(n=>n.setAttribute("aria-pressed",String(n===e))),Ce(e.dataset.metric==="latency"?"latency":"tokens")}));Q(0);Ce("tokens");
