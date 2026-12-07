(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const $=[{name:"Read task",action:"Reading the routing rule",memory:"Ring → A · Cube → B · Cylinder → C",explanation:"The robot sees two objects and an opaque divider. The routing rule gives all three destinations up front.",key:!0},{name:"Open A",action:"Lifting the lid on A",memory:"A has a hinged lid.",explanation:"The robot grips the handle and swings open container A before moving the ring.",key:!1},{name:"Place ring",action:"Placing the ring in A",memory:"Ring → A",explanation:"The robot lifts the ring over the rim and releases it inside A.",key:!1},{name:"Close A",action:"Closing the lid on A",memory:"Ring inside A · placement recorded",explanation:"The lid closes over the ring. Its placement is now part of task history.",key:!0},{name:"Place cube",action:"Placing the cube in B",memory:"Cube → B",explanation:"Container B is already open. The robot carries the cube to B and releases it.",key:!0},{name:"Clear view",action:"Moving the divider aside",memory:"The divider blocks the camera’s view.",explanation:"The arm lifts the divider out of the sightline. A cylinder comes into view behind it.",key:!1},{name:"Open C",action:"Lifting the lid on C",memory:"The cylinder is now visible.",explanation:"The robot opens C. The cylinder is visible now, but the image alone gives no destination.",key:!0},{name:"Place cylinder",action:"Placing the cylinder in C",memory:"Earlier routing rule recalled · Cylinder → C",explanation:"SKIM uses the instruction from the first step to route the newly visible cylinder to C.",key:!0},{name:"Close C",action:"Closing the lid on C",memory:"Ring in A · Cube in B · Cylinder in C",explanation:"The robot closes C. A and C are closed, B remains open, and all three objects are sorted.",key:!1}],J=.8,tt=5,ue=820,me=420;function nt(e){return[2,4,7].filter(t=>e>=t+J).length}function le([e,t,n]){return[412+118*e+63*n,291+15*e+48*n-109*t,n]}function ot(e,t,n,a){const s=Math.round(t*a),i=Math.round(n*a),d=e.createImageData(s,i),C=new Uint32Array(d.data.buffer),f=new Float32Array(C.length),w=[],E=[],B=new Map;function F(){f.fill(-1/0),C.fill(4278190080),w.length=0,E.length=0}function H(o,r,l,m){const c=Math.max(0,Math.floor(Math.min(o[0],r[0],l[0]))),b=Math.max(0,Math.floor(Math.min(o[1],r[1],l[1]))),g=Math.min(s-1,Math.ceil(Math.max(o[0],r[0],l[0]))),x=Math.min(i-1,Math.ceil(Math.max(o[1],r[1],l[1]))),S=r[0]-o[0],T=r[1]-o[1],I=l[0]-o[0],N=l[1]-o[1],O=S*N-T*I;if(!(Math.abs(O)<.001))for(let X=b;X<=x;X++){const R=X+.5-o[1];let q=X*s+c;for(let P=c;P<=g;P++,q++){const L=P+.5-o[0],z=(L*N-R*I)/O,D=(R*S-L*T)/O;if(z<0||D<0||z+D>1)continue;const v=o[2]+z*(r[2]-o[2])+D*(l[2]-o[2]);v>f[q]&&(f[q]=v,C[q]=m)}}}function M(o,r){let l=B.get(r);if(l===void 0){const c=Number.parseInt(r.slice(1),16);l=4278190080|(c&255)<<16|c&65280|c>>16,B.set(r,l)}const m=o.map(c=>{const[b,g,x]=le(c);return[b*a,g*a,x]});for(let c=1;c<m.length-1;c++)H(m[0],m[c],m[c+1],l)}function W(o,r,l){const m=Math.floor(o*a),c=Math.floor(r*a);return m>=0&&m<s&&c>=0&&c<i&&l+.028>=f[c*s+m]}function _(o,r,l=1,m=!1){w.push({points:o,tone:r,thickness:l,dashed:m})}function te(o,r,l){E.push({text:o,position:r,tone:l})}function h(){e.putImageData(d,0,0),e.lineCap="round",e.lineJoin="round";for(const{points:o,tone:r,thickness:l,dashed:m}of w){const c=o.map(le);e.beginPath();let b=!1,g=0;for(let x=1;x<c.length;x++){const[S,T,I]=c[x-1],[N,O,X]=c[x],R=Math.hypot(N-S,O-T),q=Math.max(1,Math.ceil(R*1.35));for(let P=0;P<=q;P++){const L=P/q,z=S+(N-S)*L,D=T+(O-T)*L;(!m||(g+L*R)%9<4)&&W(z,D,I+(X-I)*L)?(b?e.lineTo(z,D):e.moveTo(z,D),b=!0):b=!1}g+=R}e.strokeStyle=r,e.lineWidth=l,e.stroke()}e.font='600 13px "IBM Plex Mono", monospace';for(const{text:o,position:r,tone:l}of E){const[m,c,b]=le(r);W(m,c,b)&&(e.fillStyle=l,e.fillText(o,m,c))}}function p(o){return W(...le(o))}return{begin:F,surface:M,stroke:_,label:te,finish:h,pointVisible:p}}const j=[-1.84,.56,-.41],qe=[-1.14,.7,.39],K={A:[1.5,0,-.98],B:[1.74,0,.08],C:[1.45,0,1.18]},k={w:.34,d:.32,h:.32},Ce=.028,ce=1.87,De=[.28,0,-.08],st=[-.94,0,-1.41],Pe=.072,xe=.212,Le=.249,ne={ring:[-.78,0,.92],cube:[.12,0,1.18],cylinder:[.5,0,-.55]},he={ring:[K.A[0],Ce,K.A[2]],cube:[K.B[0],Ce,K.B[2]],cylinder:[K.C[0],Ce,K.C[2]]},u={line:"#b1bcc4",dim:"#626d76",grid:"#222a2f",teal:"#68d4d2",faintTeal:"#32696c",pale:"#e8edf0",panel:"#151d22"},Z=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ve=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],A=([e,t,n],a)=>[e,t+a,n];function We(e,t){const[n,,a]=e==="lidA"?K.A:K.C;return[n,k.h+.1+.59*Math.sin(t),a-k.d+.59*Math.cos(t)]}function Q(e,t,n,a){const s=Z((n-.18)/.64),i=Math.min(Z(n/.22),Z((1-n)/.22));return A(Ve(e,t,s),a*i)}const Me=[void 0,{part:"lidA",start:0,end:ce},{part:"ring",path:e=>Q(ne.ring,he.ring,e,.57),handle:.16},{part:"lidA",start:ce,end:0},{part:"cube",path:e=>Q(ne.cube,he.cube,e,.61),handle:.27},{part:"divider",path:e=>Q(De,st,e,.4),handle:.7},{part:"lidC",start:0,end:ce},{part:"cylinder",path:e=>Q(ne.cylinder,he.cylinder,e,1.04),handle:.3},{part:"lidC",start:ce,end:0}];function de(e,t){return"path"in e?A(e.path(t),e.handle):We(e.part,e.start+(e.end-e.start)*Z(t))}function at(e){const t=Math.min($.length-1,Math.floor(e)),n=e-t,a=.31,s=Math.min(1,Math.max(0,(n-a)/(J-a))),i={...ne};let d=De;const C={lidA:0,lidC:0};for(let H=1;H<=t;H++){const M=Me[H],W=H===t?s:1;if("path"in M){const _=M.path(W);M.part==="divider"?d=_:i[M.part]=_}else C[M.part]=M.start+(M.end-M.start)*Z(W)}const f=Me[t],w=Me[t-1],E=w?A(de(w,1),.24):qe,B=[-.75,1.04,.26];let F=Ve(qe,B,Z(n));if(f){const H=t===1?B:E;if(n<a){const M=de(f,0);F=Q(H,M,n/a,.19)}else if(n<J)F=de(f,s);else{const M=de(f,1);F=A(M,.24*Z((n-J)/(1-J)))}}return{index:t,tip:F,objects:i,divider:d,lids:C,active:f,closed:!!f&&n>=a&&n<J}}function Ne(e,t=window.devicePixelRatio){const n=Math.min(2,Math.max(1,t));e.width=Math.round(ue*n),e.height=Math.round(me*n);const a=e.getContext("2d");if(!a)return h=>!1;const s=a;s.scale(n,n);const i=ot(s,ue,me,n),{stroke:d,label:C}=i;function f(h,p,o=u.panel){i.surface(h,o),d([...h,h[0]],p,1.15)}function w([h,p,o],r){return Array.from({length:24},(l,m)=>{const c=m*Math.PI/12;return[h+r*Math.cos(c),p,o+r*Math.sin(c)]})}function E(h,p,o){const r=w(h,p);d([...r,r[0]],o,1.25)}function B([h,p,o],r,l){return[[h-r,p,o-l],[h+r,p,o-l],[h+r,p,o+l],[h-r,p,o+l]]}function F(h,p,o,r,l,m=!1){const c=B(h,p,o),b=c.map(g=>A(g,r));m?f(c,l,"#0b1114"):f(b,l);for(let g=0;g<4;g++){const x=(g+1)%4;f([c[g],c[x],b[x],b[g]],l)}}function H(h,p){const o=w(h,.145),r=w(A(h,Pe),.145),l=w(A(h,Pe),.078),m=w(h,.078);for(let c=0;c<r.length;c++){const b=(c+1)%r.length;i.surface([r[c],r[b],l[b],l[c]],"#25363b"),i.surface([o[c],o[b],r[b],r[c]],u.panel),i.surface([m[c],m[b],l[b],l[c]],u.panel)}for(const c of[o,r,l])d([...c,c[0]],p,1.3)}function M(h,p){const o=w(h,.106),r=w(A(h,Le),.106);f(r,p,"#25363b");for(let l=0;l<r.length;l++){const m=(l+1)%r.length;i.surface([o[l],o[m],r[m],r[l]],u.panel)}d([...o,o[0]],p,1.25);for(const l of[0,12])d([o[l],r[l]],p)}function W(h,p,o,r){const[l,,m]=h,c=m-k.d,b=k.h+2*k.d*Math.sin(p),g=c+2*k.d*Math.cos(p),x=r?u.teal:u.dim;f([[l-k.w,k.h,c],[l+k.w,k.h,c],[l+k.w,b,g],[l-k.w,b,g]],x,u.panel);const S=We(o,p);d([[l-.09,S[1]-.05,S[2]],[l+.09,S[1]-.05,S[2]]],x,1.8)}function _(h,p,o){f([A(h,o),A(p,o),A(p,-o),A(h,-o)],u.line)}function te(h,p){const o=w(h,p);f(o,u.line,"#101619")}return h=>{const{index:p,tip:o,objects:r,divider:l,lids:m,active:c,closed:b}=at(h),g=c==null?void 0:c.part;i.begin();for(let v=-6;v<=5;v++)d([[v*.38,0,-1.68],[v*.38,0,1.56]],u.grid);for(let v=-4;v<=3;v++)d([[-2.28,0,v*.4],[2.08,0,v*.4]],u.grid);const x=B([-.1,0,-.06],2.18,1.62);d([...x,x[0]],u.dim);for(const[v,ie]of Object.entries(K)){const re=v==="A"&&p>=1&&p<=3||v==="B"&&p===4||v==="C"&&p>=6;F(ie,k.w,k.d,k.h,re?u.faintTeal:u.dim,!0),C(v,[ie[0]+.4,.16,ie[2]],re?u.teal:u.line)}if(p===7){const v=Array.from({length:17},(ie,re)=>Q(ne.cylinder,he.cylinder,re/16,1.04));d(v,u.faintTeal,1.4,!0)}H(r.ring,g==="ring"?u.teal:u.pale),F(r.cube,xe/2,xe/2,xe,g==="cube"?u.teal:u.pale),M(r.cylinder,g==="cylinder"?u.teal:u.pale),W(K.A,m.lidA,"lidA",g==="lidA"),W(K.C,m.lidC,"lidC",g==="lidC");const[S,T,I]=l;f([[S-.37,T,I],[S+.37,T,I],[S+.37,T+.63,I],[S-.37,T+.63,I]],g==="divider"?u.teal:u.line,u.panel),d([[S-.3,T+.14,I],[S+.3,T+.14,I]],u.dim),C("DIVIDER",[S-.29,T+.4,I+.004],u.line);const N=[j[0]+(o[0]-j[0])*.47,1.46-.09*o[0],-.47],O=A(o,.16);F([j[0],0,j[2]],.3,.22,.15,u.dim),E([j[0],.16,j[2]],.21,u.line),_([j[0],.16,j[2]],j,.08),_(j,N,.085),_(N,O,.057),te(j,.082),te(N,.069),te(O,.049),d([O,o],u.line,1.4);const X=g==="divider"||g==="lidA"||g==="lidC",R=b?X?.055:g==="ring"?.15:.112:.205,[q,P,L]=o,z=X?[[q,P,L-R],[q,P,L+R]]:[[q-R,P,L],[q+R,P,L]];d(z,u.pale,1.4);for(const v of z)d([v,A(v,-.12)],b?u.teal:u.line,1.65);i.finish();const D=A(r.cylinder,Le);return[D,...w(D,.085)].some(i.pointVisible)}}const fe=["Full History","Sliding Window","SKIM"],Re=7,se=[{title:"Routing rule",detail:"Ring → A · Cube → B · Cylinder → C",focus:[25,16],tokens:48},{title:"A lid closed",detail:"The lid and handle of A are visible before the arm opens it.",focus:[64,56],tokens:192},{title:"Ring in view",detail:"The ring is still on the table. The lid of A is open.",focus:[46,75],tokens:192},{title:"Ring in A",detail:"The ring has been placed in A. The lid is still open.",focus:[64,61],tokens:224},{title:"Cube on table",detail:"The cube is still on the table, beside open container B.",focus:[61,79],tokens:192},{title:"Blocked view",detail:"The opaque divider hides the cylinder.",focus:[53,60],tokens:224},{title:"Cylinder revealed",detail:"The divider has moved. The camera can see the cylinder.",focus:[53,61],tokens:224},{title:"C open",detail:"Container C is open. The early routing rule gives the cylinder its destination.",focus:[78,71],tokens:224},{title:"Cylinder in C",detail:"The cylinder is in C. The lid has yet to close.",focus:[79,81],tokens:224}],ge=[{name:"Sort the ring",first:0,end:4},{name:"Sort the cube and clear the view",first:4,end:7},{name:"Sort the cylinder",first:7,end:$.length}],it=3,Xe=320;function $e(e,t,n){return n>t?"pending":n===t?"current":e===0||e===1&&n>t-it||e===2&&$[n].key?"kept":"dropped"}function rt(e,t,n){let a=0,s=0;for(let i=t;i<n;i++){const d=se.reduce((C,f,w)=>{const E=$e(e,i,w);return E==="current"||E==="kept"?C+f.tokens:C},Xe);a+=d,s+=d*(d+1)/2}return{tokens:a,pairs:s}}const y=document.querySelector("#app");if(!y)throw new Error("Missing #app root element.");const lt=$.length-1,V=100,U=$.length*V,ye=3600,be=e=>(e*ye/1e3).toFixed(1),Ye=(e,t)=>`${be(e)}–${be(t)} s`,Ue={pending:"Pending",current:"Current",kept:"Available",dropped:"Dropped"},ct=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],dt={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};y.innerHTML=`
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
            <canvas id="tabletop-canvas" width="${ue}" height="${me}" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Sort the ring, cube and cylinder into A, B and C.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-count" id="sort-count">0 / 3 sorted</p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
          <div class="timeline-row">
            <button id="play-stage" class="play" type="button" aria-label="Play timeline">▶ Play</button>
            <input id="stage-range" type="range" min="0" max="${U}" value="0" aria-label="Replay position">
            <span class="counter" id="replay-time" aria-hidden="true"></span>
            <button id="full-replay" class="replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
        </div>
      <div class="controls stage-controls" aria-label="Illustrative task stages">
        <span class="counter" id="stage-count">1 / ${$.length}</span>
        ${$.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}</button>`).join("")}
      </div>
      <div id="stage" aria-live="polite"></div>
        <section class="memory-inspector" aria-labelledby="memory-title">
          <h3 id="memory-title">Which records are in context?</h3>
          <p id="memory-stage" aria-live="polite"></p>
          <p>Select a keyframe to inspect it. The current observation is included in all three strategies.</p>
          <div class="memory-scroll" role="region" aria-label="Keyframe comparison, scroll horizontally on small screens" tabindex="0">
            <table class="memory-matrix">
              <thead><tr><th scope="col">Strategy</th>
                ${se.map(({title:e},t)=>`
                  <th scope="col"><button type="button" class="frame-button" data-frame="${t}" aria-pressed="false">
                    <img data-thumb="${t}" alt="" width="104" height="61">
                    <span>${e}</span>
                  </button></th>
                `).join("")}
              </tr></thead>
              <tbody>${fe.map((e,t)=>`
                <tr data-lane="${t}">
                  <th scope="row">${e}</th>
                  ${se.map(()=>'<td class="memory-cell"></td>').join("")}
                </tr>`).join("")}</tbody>
            </table>
          </div>
          <figure class="frame-preview">
            <div class="frame-screen"><img id="memory-image" alt="" width="${ue}" height="${me}">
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
            ${ge.map((e,t)=>`<button type="button" data-interval="${t}" aria-pressed="false">
              ${e.name} <span>${Ye(e.first,e.end)}</span>
            </button>`).join("")}
          </div>
          <p id="cost-summary" aria-live="polite"></p>
          <table class="cost-table">
            <thead><tr><th scope="col">Strategy</th><th scope="col">Input tokens</th><th scope="col">Attention work (proxy)</th></tr></thead>
            <tbody id="cost-rows"></tbody>
          </table>
          <details class="cost-method"><summary>How the estimate is calculated</summary>
            <p>Each stage makes one hypothetical model request. Each request includes a ${Xe}-token shared prompt plus its available records. The routing rule is budgeted at 48 tokens; each illustrated visual record uses 192–224 tokens. Input tokens are summed over the selected interval.</p>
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
      <div class="grid two">${ct.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([t,n])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>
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
`;const pt=y.querySelector("#stage"),ht=Ne(y.querySelector("#tabletop-canvas")),je=y.querySelector("#robot-action"),Ke=y.querySelector("#robot-memory"),Be=y.querySelector("#sort-count"),ut=y.querySelector("#memory-stage"),Fe=y.querySelector("#memory-image"),ke=y.querySelector("#frame-focus"),mt=y.querySelector("#frame-time"),ft=y.querySelector("#frame-title"),gt=y.querySelector("#frame-detail"),yt=y.querySelector("#memory-status"),Ie=y.querySelectorAll("[data-frame]"),bt=y.querySelectorAll("[data-lane]"),_e=y.querySelectorAll("[data-interval]"),vt=y.querySelector("#cost-summary"),wt=y.querySelector("#cost-rows"),Y=document.createElement("canvas"),St=Ne(Y,1),G=Y.getContext("2d"),Ze=se.map((e,t)=>{var f;St(t),t===0&&G&&(G.fillStyle="#101617",G.fillRect(42,36,327,56),G.font="600 15px monospace",G.fillStyle="#68d4d2",G.fillText("Ring → A · Cube → B · Cylinder → C",54,70));const n=Y.toDataURL(),a=document.createElement("canvas");a.width=208,a.height=122;const s=Math.round(Y.width*.46),i=Math.round(s*a.height/a.width),d=Math.max(0,Math.min(Y.width-s,Y.width*e.focus[0]/100-s/2)),C=Math.max(0,Math.min(Y.height-i,Y.height*e.focus[1]/100-i/2));return(f=a.getContext("2d"))==null||f.drawImage(Y,d,C,s,i,0,0,a.width,a.height),{full:n,thumbnail:a.toDataURL()}});function Ge(e,t){const n=se[e];Fe.src=Ze[e].full,Fe.alt=n.detail,ke.style.left=`${n.focus[0]}%`,ke.style.top=`${n.focus[1]}%`,ke.classList.toggle("rule-focus",e===0),mt.textContent=`${be(e)} s · ${n.tokens} illustrative tokens`,ft.textContent=n.title,gt.textContent=n.detail,yt.innerHTML=fe.map((a,s)=>{const i=$e(s,t,e);return`<li data-state="${i}">${a} <strong>${Ue[i]}</strong></li>`}).join(""),Ie.forEach((a,s)=>a.setAttribute("aria-pressed",String(s===e)))}function Ct(e){ut.textContent=`At ${be(e)} s · ${$[e].name}`+(e>=Re?" · The routing rule remains available to Full History and SKIM.":""),Ie.forEach((t,n)=>{const a=n>e,s=t.querySelector("img");t.disabled=a,s.hidden=a,!a&&!s.hasAttribute("src")&&(s.src=Ze[n].thumbnail)}),bt.forEach((t,n)=>{t.querySelectorAll("td").forEach((a,s)=>{const i=$e(n,e,s);a.dataset.state=i,a.textContent=Ue[i]})}),Ge(e>=Re?0:e,e)}let He=-1;function xt(e){const t=ge.findIndex(({first:i,end:d})=>e>=i&&e<d);if(t===He)return;He=t;const{first:n,end:a}=ge[t];_e.forEach((i,d)=>i.setAttribute("aria-pressed",String(t===d))),vt.textContent=`${Ye(n,a)} · ${a-n} hypothetical requests · illustrative estimate`;const s=fe.map((i,d)=>rt(d,n,a));wt.innerHTML=s.map(({tokens:i,pairs:d},C)=>`
    <tr><th scope="row">${fe[C]}</th>
      <td><span>${i.toLocaleString("en-US")}</span><span class="cost-meter" aria-hidden="true"><i style="width:${i/s[0].tokens*100}%"></i></span></td>
      <td>${(d/1e6).toFixed(2)}M <small>pairs</small></td>
    </tr>`).join("")}function Mt(e){pt.textContent=$[e].explanation,Ct(e),xt(e)}const kt=y.querySelector("#comparison");function Je(e){const{label:t,values:n,unit:a,reduction:s}=dt[e];kt.innerHTML=`
    <p class="chart-summary"><strong>${s} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${n.map((i,d)=>`
      <div class="bar-row">
        <span>${d===0?"Full History":"SKIM"}</span><strong>${i.toFixed(1)}${a}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${d===1?"skim-bar":""}" style="width:${i/Math.max(...n)*100}%"></div></div>
      </div>`).join("")}`}const Qe=y.querySelectorAll("[data-stage]"),ve=y.querySelector("#stage-range"),At=y.querySelector("#stage-count"),oe=y.querySelector("#play-stage"),Oe=y.querySelector("#replay-time"),Ae=y.querySelector("#full-replay"),pe=y.querySelector(".tabletop-player");document.fullscreenEnabled&&pe.requestFullscreen&&(Ae.hidden=!1,Ae.addEventListener("click",()=>{(document.fullscreenElement===pe?document.exitFullscreen():pe.requestFullscreen()).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{Ae.setAttribute("aria-label",document.fullscreenElement===pe?"Exit full screen":"Full screen")}));const et=window.matchMedia("(prefers-reduced-motion: reduce)");let Te=-1,ae=0,ee;function we(e){ae=e;const t=Math.min(lt,Math.floor(e/V));ve.value=String(Math.round(e));const n=Math.floor(e/V*ye/1e3),a=Math.floor($.length*ye/1e3),s=`0:${String(n).padStart(2,"0")} / 0:${a}`,i=`${nt(e/V)} / 3 sorted`;Be.textContent!==i&&(Be.textContent=i),Oe.textContent!==s&&(Oe.textContent=s);const d=et.matches&&e<U?t:e/V,C=ht(d),f=t===tt&&C?"Camera view clear · cylinder revealed":$[t].memory;Ke.textContent!==f&&(Ke.textContent=f);const w=e===U?"Sorting complete · lids A and C closed":$[t].action;je.textContent!==w&&(je.textContent=w),t!==Te&&(Te=t,ve.setAttribute("aria-valuetext",$[t].name),At.textContent=`${t+1} / ${$.length}`,Qe.forEach((E,B)=>E.setAttribute("aria-pressed",String(B===t))),Mt(t))}function Se(){ee!==void 0&&window.cancelAnimationFrame(ee),ee=void 0,oe.textContent=ae===U?"↻ Replay":"▶ Play",oe.setAttribute("aria-label",ae===U?"Replay timeline":"Play timeline")}function Ee(e){we(e),Se()}oe.addEventListener("click",()=>{if(ee!==void 0){Se();return}ae===U&&we(0),oe.textContent="Ⅱ Pause",oe.setAttribute("aria-label","Pause timeline");const e=performance.now(),t=ae;function n(a){const s=Math.min(U,t+(a-e)*V/ye);we(et.matches&&s<U?Math.floor(s/V)*V:s),s===U?Se():ee=window.requestAnimationFrame(n)}ee=window.requestAnimationFrame(n)});ve.addEventListener("input",()=>Ee(ve.valueAsNumber));Qe.forEach((e,t)=>e.addEventListener("click",()=>Ee(t*V)));Ie.forEach((e,t)=>e.addEventListener("click",()=>{Se(),Ge(t,Te)}));_e.forEach((e,t)=>e.addEventListener("click",()=>{Ee(ge[t].first*V)}));const ze=y.querySelectorAll("[data-metric]");ze.forEach(e=>e.addEventListener("click",()=>{ze.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),Je(e.dataset.metric==="latency"?"latency":"tokens")}));we(0);Je("tokens");
