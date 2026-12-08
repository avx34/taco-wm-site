(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const T=[{name:"Read task",action:"Reading the routing rule",memory:"Ring → A · Cube → B · Cylinder → C",explanation:"The robot sees two objects and an opaque divider. The routing rule gives all three destinations up front.",key:!0},{name:"Open A",action:"Lifting the lid on A",memory:"A has a hinged lid.",explanation:"The robot grips the handle and swings open container A before moving the ring.",key:!1},{name:"Place ring",action:"Placing the ring in A",memory:"Ring → A",explanation:"The robot lifts the ring over the rim and releases it inside A.",key:!1},{name:"Close A",action:"Closing the lid on A",memory:"Ring inside A · placement recorded",explanation:"The lid closes over the ring. Its placement is now part of task history.",key:!0},{name:"Place cube",action:"Placing the cube in B",memory:"Cube → B",explanation:"Container B is already open. The robot carries the cube to B and releases it.",key:!0},{name:"Clear view",action:"Moving the divider aside",memory:"The divider blocks the camera’s view.",explanation:"The arm lifts the divider out of the sightline. A cylinder comes into view behind it.",key:!1},{name:"Open C",action:"Lifting the lid on C",memory:"The cylinder is now visible.",explanation:"The robot opens C. The cylinder is visible now, but the image alone gives no destination.",key:!0},{name:"Place cylinder",action:"Placing the cylinder in C",memory:"Earlier routing rule recalled · Cylinder → C",explanation:"SKIM uses the instruction from the first step to route the newly visible cylinder to C.",key:!0},{name:"Close C",action:"Closing the lid on C",memory:"Ring in A · Cube in B · Cylinder in C",explanation:"The robot closes C. A and C are closed, B remains open, and all three objects are sorted.",key:!1}],J=.8,tt=5,ne=820,ae=420;function nt(e){return[2,4,7].filter(t=>e>=t+J).length}function he([e,t,n]){return[412+118*e+63*n,291+15*e+48*n-109*t,n]}function at(e,t,n,s){const o=Math.round(t*s),i=Math.round(n*s),d=e.createImageData(o,i),x=new Uint32Array(d.data.buffer),g=new Float32Array(x.length),w=[],I=[],B=new Map;function F(){g.fill(-1/0),x.fill(4278190080),w.length=0,I.length=0}function H(a,r,l,m){const c=Math.max(0,Math.floor(Math.min(a[0],r[0],l[0]))),b=Math.max(0,Math.floor(Math.min(a[1],r[1],l[1]))),y=Math.min(o-1,Math.ceil(Math.max(a[0],r[0],l[0]))),C=Math.min(i-1,Math.ceil(Math.max(a[1],r[1],l[1]))),S=r[0]-a[0],$=r[1]-a[1],E=l[0]-a[0],W=l[1]-a[1],O=S*W-$*E;if(!(Math.abs(O)<.001))for(let X=b;X<=C;X++){const L=X+.5-a[1];let q=X*o+c;for(let R=c;R<=y;R++,q++){const P=R+.5-a[0],z=(P*W-L*E)/O,D=(L*S-P*$)/O;if(z<0||D<0||z+D>1)continue;const v=a[2]+z*(r[2]-a[2])+D*(l[2]-a[2]);v>g[q]&&(g[q]=v,x[q]=m)}}}function M(a,r){let l=B.get(r);if(l===void 0){const c=Number.parseInt(r.slice(1),16);l=4278190080|(c&255)<<16|c&65280|c>>16,B.set(r,l)}const m=a.map(c=>{const[b,y,C]=he(c);return[b*s,y*s,C]});for(let c=1;c<m.length-1;c++)H(m[0],m[c],m[c+1],l)}function N(a,r,l){const m=Math.floor(a*s),c=Math.floor(r*s);return m>=0&&m<o&&c>=0&&c<i&&l+.028>=g[c*o+m]}function _(a,r,l=1,m=!1){w.push({points:a,tone:r,thickness:l,dashed:m})}function te(a,r,l){I.push({text:a,position:r,tone:l})}function p(){e.putImageData(d,0,0),e.lineCap="round",e.lineJoin="round";for(const{points:a,tone:r,thickness:l,dashed:m}of w){const c=a.map(he);e.beginPath();let b=!1,y=0;for(let C=1;C<c.length;C++){const[S,$,E]=c[C-1],[W,O,X]=c[C],L=Math.hypot(W-S,O-$),q=Math.max(1,Math.ceil(L*1.35));for(let R=0;R<=q;R++){const P=R/q,z=S+(W-S)*P,D=$+(O-$)*P;(!m||(y+P*L)%9<4)&&N(z,D,E+(X-E)*P)?(b?e.lineTo(z,D):e.moveTo(z,D),b=!0):b=!1}y+=L}e.strokeStyle=r,e.lineWidth=l,e.stroke()}e.font='600 13px "IBM Plex Mono", monospace';for(const{text:a,position:r,tone:l}of I){const[m,c,b]=he(r);N(m,c,b)&&(e.fillStyle=l,e.fillText(a,m,c))}}function h(a){return N(...he(a))}return{begin:F,surface:M,stroke:_,label:te,finish:p,pointVisible:h}}const j=[-1.84,.56,-.41],Re=[-1.14,.7,.39],K={A:[1.5,0,-.98],B:[1.74,0,.08],C:[1.45,0,1.18]},k={w:.34,d:.32,h:.32},xe=.028,pe=1.87,Ve=[.28,0,-.08],ot=[-.94,0,-1.41],Pe=.072,Ce=.212,Le=.249,oe={ring:[-.78,0,.92],cube:[.12,0,1.18],cylinder:[.5,0,-.55]},fe={ring:[K.A[0],xe,K.A[2]],cube:[K.B[0],xe,K.B[2]],cylinder:[K.C[0],xe,K.C[2]]},u={line:"#b8b8bd",dim:"#6d6d73",grid:"#222225",teal:"#3fd6c4",faintTeal:"#28685f",pale:"#f5f5f7",panel:"#111113"},Z=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ne=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],A=([e,t,n],s)=>[e,t+s,n];function We(e,t){const[n,,s]=e==="lidA"?K.A:K.C;return[n,k.h+.1+.59*Math.sin(t),s-k.d+.59*Math.cos(t)]}function Q(e,t,n,s){const o=Z((n-.18)/.64),i=Math.min(Z(n/.22),Z((1-n)/.22));return A(Ne(e,t,o),s*i)}const Me=[void 0,{part:"lidA",start:0,end:pe},{part:"ring",path:e=>Q(oe.ring,fe.ring,e,.57),handle:.16},{part:"lidA",start:pe,end:0},{part:"cube",path:e=>Q(oe.cube,fe.cube,e,.61),handle:.27},{part:"divider",path:e=>Q(Ve,ot,e,.4),handle:.7},{part:"lidC",start:0,end:pe},{part:"cylinder",path:e=>Q(oe.cylinder,fe.cylinder,e,1.04),handle:.3},{part:"lidC",start:pe,end:0}];function ue(e,t){return"path"in e?A(e.path(t),e.handle):We(e.part,e.start+(e.end-e.start)*Z(t))}function st(e){const t=Math.min(T.length-1,Math.floor(e)),n=e-t,s=.31,o=Math.min(1,Math.max(0,(n-s)/(J-s))),i={...oe};let d=Ve;const x={lidA:0,lidC:0};for(let H=1;H<=t;H++){const M=Me[H],N=H===t?o:1;if("path"in M){const _=M.path(N);M.part==="divider"?d=_:i[M.part]=_}else x[M.part]=M.start+(M.end-M.start)*Z(N)}const g=Me[t],w=Me[t-1],I=w?A(ue(w,1),.24):Re,B=[-.75,1.04,.26];let F=Ne(Re,B,Z(n));if(g){const H=t===1?B:I;if(n<s){const M=ue(g,0);F=Q(H,M,n/s,.19)}else if(n<J)F=ue(g,o);else{const M=ue(g,1);F=A(M,.24*Z((n-J)/(1-J)))}}return{index:t,tip:F,objects:i,divider:d,lids:x,active:g,closed:!!g&&n>=s&&n<J}}function Xe(e,t=window.devicePixelRatio){const n=Math.min(2,Math.max(1,t));e.width=Math.round(ne*n),e.height=Math.round(ae*n);const s=e.getContext("2d");if(!s)return p=>!1;const o=s;o.scale(n,n);const i=at(o,ne,ae,n),{stroke:d,label:x}=i;function g(p,h,a=u.panel){i.surface(p,a),d([...p,p[0]],h,1.15)}function w([p,h,a],r){return Array.from({length:24},(l,m)=>{const c=m*Math.PI/12;return[p+r*Math.cos(c),h,a+r*Math.sin(c)]})}function I(p,h,a){const r=w(p,h);d([...r,r[0]],a,1.25)}function B([p,h,a],r,l){return[[p-r,h,a-l],[p+r,h,a-l],[p+r,h,a+l],[p-r,h,a+l]]}function F(p,h,a,r,l,m=!1){const c=B(p,h,a),b=c.map(y=>A(y,r));m?g(c,l,"#070708"):g(b,l);for(let y=0;y<4;y++){const C=(y+1)%4;g([c[y],c[C],b[C],b[y]],l)}}function H(p,h){const a=w(p,.145),r=w(A(p,Pe),.145),l=w(A(p,Pe),.078),m=w(p,.078);for(let c=0;c<r.length;c++){const b=(c+1)%r.length;i.surface([r[c],r[b],l[b],l[c]],"#1a2422"),i.surface([a[c],a[b],r[b],r[c]],u.panel),i.surface([m[c],m[b],l[b],l[c]],u.panel)}for(const c of[a,r,l])d([...c,c[0]],h,1.3)}function M(p,h){const a=w(p,.106),r=w(A(p,Le),.106);g(r,h,"#1a2422");for(let l=0;l<r.length;l++){const m=(l+1)%r.length;i.surface([a[l],a[m],r[m],r[l]],u.panel)}d([...a,a[0]],h,1.25);for(const l of[0,12])d([a[l],r[l]],h)}function N(p,h,a,r){const[l,,m]=p,c=m-k.d,b=k.h+2*k.d*Math.sin(h),y=c+2*k.d*Math.cos(h),C=r?u.teal:u.dim;g([[l-k.w,k.h,c],[l+k.w,k.h,c],[l+k.w,b,y],[l-k.w,b,y]],C,u.panel);const S=We(a,h);d([[l-.09,S[1]-.05,S[2]],[l+.09,S[1]-.05,S[2]]],C,1.8)}function _(p,h,a){g([A(p,a),A(h,a),A(h,-a),A(p,-a)],u.line)}function te(p,h){const a=w(p,h);g(a,u.line,"#101012")}return p=>{const{index:h,tip:a,objects:r,divider:l,lids:m,active:c,closed:b}=st(p),y=c==null?void 0:c.part;i.begin();for(let v=-6;v<=5;v++)d([[v*.38,0,-1.68],[v*.38,0,1.56]],u.grid);for(let v=-4;v<=3;v++)d([[-2.28,0,v*.4],[2.08,0,v*.4]],u.grid);const C=B([-.1,0,-.06],2.18,1.62);d([...C,C[0]],u.dim);for(const[v,ce]of Object.entries(K)){const de=v==="A"&&h>=1&&h<=3||v==="B"&&h===4||v==="C"&&h>=6;F(ce,k.w,k.d,k.h,de?u.faintTeal:u.dim,!0),x(v,[ce[0]+.4,.16,ce[2]],de?u.teal:u.line)}if(h===7){const v=Array.from({length:17},(ce,de)=>Q(oe.cylinder,fe.cylinder,de/16,1.04));d(v,u.faintTeal,1.4,!0)}H(r.ring,y==="ring"?u.teal:u.pale),F(r.cube,Ce/2,Ce/2,Ce,y==="cube"?u.teal:u.pale),M(r.cylinder,y==="cylinder"?u.teal:u.pale),N(K.A,m.lidA,"lidA",y==="lidA"),N(K.C,m.lidC,"lidC",y==="lidC");const[S,$,E]=l;g([[S-.37,$,E],[S+.37,$,E],[S+.37,$+.63,E],[S-.37,$+.63,E]],y==="divider"?u.teal:u.line,u.panel),d([[S-.3,$+.14,E],[S+.3,$+.14,E]],u.dim),x("DIVIDER",[S-.29,$+.4,E+.004],u.line);const W=[j[0]+(a[0]-j[0])*.47,1.46-.09*a[0],-.47],O=A(a,.16);F([j[0],0,j[2]],.3,.22,.15,u.dim),I([j[0],.16,j[2]],.21,u.line),_([j[0],.16,j[2]],j,.08),_(j,W,.085),_(W,O,.057),te(j,.082),te(W,.069),te(O,.049),d([O,a],u.line,1.4);const X=y==="divider"||y==="lidA"||y==="lidC",L=b?X?.055:y==="ring"?.15:.112:.205,[q,R,P]=a,z=X?[[q,R,P-L],[q,R,P+L]]:[[q-L,R,P],[q+L,R,P]];d(z,u.pale,1.4);for(const v of z)d([v,A(v,-.12)],b?u.teal:u.line,1.65);i.finish();const D=A(r.cylinder,Le);return[D,...w(D,.085)].some(i.pointVisible)}}const ge=["Full History","Sliding Window","SKIM"],je=7,ie=[{title:"Routing rule",detail:"Ring → A · Cube → B · Cylinder → C",focus:[25,16],tokens:48},{title:"A lid closed",detail:"The lid and handle of A are visible before the arm opens it.",focus:[64,56],tokens:192},{title:"Ring in view",detail:"The ring is still on the table. The lid of A is open.",focus:[46,75],tokens:192},{title:"Ring in A",detail:"The ring has been placed in A. The lid is still open.",focus:[64,61],tokens:224},{title:"Cube on table",detail:"The cube is still on the table, beside open container B.",focus:[61,79],tokens:192},{title:"Blocked view",detail:"The opaque divider hides the cylinder.",focus:[53,60],tokens:224},{title:"Cylinder revealed",detail:"The divider has moved. The camera can see the cylinder.",focus:[53,61],tokens:224},{title:"C open",detail:"Container C is open. The early routing rule gives the cylinder its destination.",focus:[78,71],tokens:224},{title:"Cylinder in C",detail:"The cylinder is in C. The lid has yet to close.",focus:[79,81],tokens:224}],ye=[{name:"Sort the ring",first:0,end:4},{name:"Sort the cube and clear the view",first:4,end:7},{name:"Sort the cylinder",first:7,end:T.length}],it=3,Ye=320;function Te(e,t,n){return n>t?"pending":n===t?"current":e===0||e===1&&n>t-it||e===2&&T[n].key?"kept":"dropped"}function rt(e,t,n){let s=0,o=0;for(let i=t;i<n;i++){const d=ie.reduce((x,g,w)=>{const I=Te(e,i,w);return I==="current"||I==="kept"?x+g.tokens:x},Ye);s+=d,o+=d*(d+1)/2}return{tokens:s,pairs:o}}const f=document.querySelector("#app");if(!f)throw new Error("Missing #app root element.");const lt=T.length-1,V=100,U=T.length*V,be=3600,re=e=>(e*be/1e3).toFixed(1),Ue=(e,t)=>`${re(e)}–${re(t)} s`,_e={pending:"Pending",current:"Current",kept:"Available",dropped:"Dropped"},ct=[{title:"Simulation",numbers:[["−52.4%","Input tokens"],["−24.4%","Latency"],["+8.3 pp","Success rate"]]},{title:"Real world",numbers:[["−71.9%","Input tokens"],["−52.5%","Latency"],["69.7% → 85.0%","Success rate"]]}],dt={tokens:{label:"Input tokens",values:[20.1,4.3],unit:"M",reduction:"78.6%"},latency:{label:"Latency",values:[81.7,20.2],unit:" min",reduction:"75.3%"}};f.innerHTML=`
  <a class="skip" href="#main">Skip to content</a>
  <header class="top"><div class="shell header">
    <a class="wordmark" href="#top">SKIM<span>.</span></a>
    <nav aria-label="Page sections">
      <a href="#glance">At a Glance</a><a href="#method">Method</a><a href="#context">Context</a><a href="#results">Results</a>
    </nav>
  </div></header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="title">
      <div class="hero-wall" aria-hidden="true">
        ${[2,1,7,4,6,5,4,8,6,3,7,3,1,2,8].map((e,t)=>`
          <div class="hero-tile${t===7?" hero-tile-focus":""}"><img data-hero-frame="${e}" alt="" width="${ne}" height="${ae}"></div>
        `).join("")}
      </div>
      <div class="shell hero-inner">
        <p class="eyebrow">SKIM / Selective Key Information Management</p>
        <h1 id="title"><span>Selection,</span> <span>Not Compression</span></h1>
        <p class="subtitle">Adaptive Context Management for Embodied Agents<br class="hero-break"> in Long-Horizon Manipulation</p>
        <p class="insight">An early instruction can determine a late action. SKIM keeps that instruction available as the robot’s history grows.</p>
        <div class="actions"><a class="button primary" href="#glance">Play the timeline <span aria-hidden="true">↓</span></a><a class="button" href="#results">View results</a></div>
        <details class="abstract"><summary>Abstract</summary><p>SKIM selects useful records from mixed-modal history and builds a model context with a stable prefix, selected records in chronological order, and the current observation. SKIM-Adapt adjusts retention over the course of the task.</p></details>
      </div>
    </section>
    <section class="shell section" id="glance">
      <header class="section-head">
        <p class="eyebrow">At a Glance</p><h2>A late decision can depend on an early cue.</h2>
        <p class="intro">Sort three objects into three containers. Open the lids, clear the camera’s view, then use an instruction from the start to place the newly visible object.</p>
      </header>
      <div class="timeline panel">
        <div class="tabletop-player" aria-label="Illustrative tabletop replay">
          <div class="timeline-row">
            <button id="play-stage" class="button primary play" type="button" aria-label="Play timeline">▶ Play</button>
            <label class="timeline-scrubber" for="stage-range">
              <span>Replay position</span>
              <span class="counter" id="replay-time" aria-hidden="true"></span>
              <input id="stage-range" type="range" min="0" max="${U}" value="0" aria-label="Replay position">
            </label>
            <button id="full-replay" class="button replay-full" type="button" aria-label="Full screen" hidden>⛶</button>
          </div>
          <div class="tabletop-screen">
            <canvas id="tabletop-canvas" width="${ne}" height="${ae}" aria-hidden="true"></canvas>
            <p class="tabletop-overlay tabletop-task"><span>Task</span>Sort the ring, cube and cylinder into A, B and C.</p>
            <p class="tabletop-overlay tabletop-action"><span>Action</span><strong id="robot-action"></strong></p>
            <p class="tabletop-overlay tabletop-count" id="sort-count">0 / 3 sorted</p>
            <p class="tabletop-overlay tabletop-memory"><span>SKIM context</span><strong id="robot-memory"></strong></p>
          </div>
        </div>
        <div class="controls stage-controls" role="group" aria-label="Task stages">
          ${T.map((e,t)=>`<button type="button" data-stage="${t}" aria-pressed="${t===0}">${e.name}<span>${re(t)} s</span></button>`).join("")}
        </div>
        <div class="stage-current"><span class="counter" id="stage-count">1 / ${T.length}</span><p id="stage" aria-live="polite"></p></div>
        <section class="memory-inspector" aria-labelledby="memory-title">
          <h3 id="memory-title">Which records are in context?</h3>
          <p id="memory-stage" aria-live="polite"></p>
          <p>Select a keyframe to inspect it. The current observation is included in all three strategies.</p>
          <div class="memory-scroll" role="region" aria-label="Keyframe comparison, scroll horizontally on small screens" tabindex="0">
            <table class="memory-matrix">
              <thead><tr><th scope="col">Strategy</th>
                ${ie.map(({title:e},t)=>`
                  <th scope="col"><button type="button" class="frame-button" data-frame="${t}" aria-pressed="false">
                    <img data-thumb="${t}" alt="" width="104" height="61">
                    <span>${e}</span>
                  </button></th>
                `).join("")}
              </tr></thead>
              <tbody>${ge.map((e,t)=>`
                <tr data-lane="${t}">
                  <th scope="row">${e}</th>
                  ${ie.map(()=>'<td class="memory-cell"></td>').join("")}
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
          <div class="controls cost-controls" role="group" aria-label="Replay interval">
            ${ye.map((e,t)=>`<button type="button" data-interval="${t}" aria-pressed="false">
              ${e.name} <span>${Ue(e.first,e.end)}</span>
            </button>`).join("")}
          </div>
          <p id="cost-summary" aria-live="polite"></p>
          <div class="cost-scroll" role="region" aria-label="Interval compute comparison" tabindex="0">
            <table class="cost-table">
              <thead><tr><th scope="col">Strategy</th><th scope="col">Input tokens</th><th scope="col">Attention work (proxy)</th></tr></thead>
              <tbody id="cost-rows"></tbody>
            </table>
          </div>
          <details class="cost-method"><summary>How the estimate is calculated</summary>
            <p>Each stage makes one hypothetical model request. Each request includes a ${Ye}-token shared prompt plus its available records. The routing rule is budgeted at 48 tokens. Each illustrated visual record uses 192–224 tokens. Input tokens are summed over the selected interval.</p>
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
        <div class="context-parts">
          <div class="context-part"><small>Fixed</small><strong>Static prefix</strong></div>
          <div class="context-part selected"><small>Selected</small><strong>Key history</strong><p>Vision · Plans · Actions · Experience</p></div>
          <div class="context-part"><small>Latest</small><strong>Current observation</strong></div>
        </div>
      </figure>
      <div class="grid four">
        <article class="panel"><h3>Mixed History</h3><p>Collect visual history, plans, action feedback and experience as the task progresses.</p></article>
        <article class="panel"><h3>Select</h3><p>Score records within each modality and retain the smallest ranked subset that reaches the relevance coverage threshold.</p></article>
        <article class="panel"><h3>Render</h3><p>Keep the prefix stable for KV cache reuse, preserve the order of selected records and keep tool calls paired with their results.</p></article>
        <article class="panel"><h3>Retention Policy</h3><p>SKIM-Zero uses a preset coverage threshold. SKIM-Adapt adjusts the threshold to the task stage.</p></article>
      </div>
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
      <div class="grid two">${ct.map(e=>`
        <article class="panel results"><h3>${e.title}</h3>
          <dl>${e.numbers.map(([t,n])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>
        </article>`).join("")}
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
`;const ht=f.querySelector("#stage"),pt=Xe(f.querySelector("#tabletop-canvas")),Ke=f.querySelector("#robot-action"),Be=f.querySelector("#robot-memory"),Fe=f.querySelector("#sort-count"),ut=f.querySelector("#memory-stage"),He=f.querySelector("#memory-image"),ke=f.querySelector("#frame-focus"),mt=f.querySelector("#frame-time"),ft=f.querySelector("#frame-title"),gt=f.querySelector("#frame-detail"),yt=f.querySelector("#memory-status"),Ee=f.querySelectorAll("[data-frame]"),bt=f.querySelectorAll("[data-lane]"),Ze=f.querySelectorAll("[data-interval]"),vt=f.querySelector("#cost-summary"),wt=f.querySelector("#cost-rows"),Y=document.createElement("canvas"),St=Xe(Y,1),G=Y.getContext("2d"),Ie=ie.map((e,t)=>{var g;St(t),t===0&&G&&(G.fillStyle="#111113",G.fillRect(42,36,327,56),G.font="600 15px monospace",G.fillStyle="#3fd6c4",G.fillText("Ring → A · Cube → B · Cylinder → C",54,70));const n=Y.toDataURL(),s=document.createElement("canvas");s.width=208,s.height=122;const o=Math.round(Y.width*.46),i=Math.round(o*s.height/s.width),d=Math.max(0,Math.min(Y.width-o,Y.width*e.focus[0]/100-o/2)),x=Math.max(0,Math.min(Y.height-i,Y.height*e.focus[1]/100-i/2));return(g=s.getContext("2d"))==null||g.drawImage(Y,d,x,o,i,0,0,s.width,s.height),{full:n,thumbnail:s.toDataURL()}});f.querySelectorAll("[data-hero-frame]").forEach(e=>{e.src=Ie[Number(e.dataset.heroFrame)].full});function Ge(e,t){const n=ie[e];He.src=Ie[e].full,He.alt=n.detail,ke.style.left=`${n.focus[0]}%`,ke.style.top=`${n.focus[1]}%`,ke.classList.toggle("rule-focus",e===0),mt.textContent=`${re(e)} s · ${n.tokens} illustrative tokens`,ft.textContent=n.title,gt.textContent=n.detail,yt.innerHTML=ge.map((s,o)=>{const i=Te(o,t,e);return`<li data-state="${i}">${s} <strong>${_e[i]}</strong></li>`}).join(""),Ee.forEach((s,o)=>s.setAttribute("aria-pressed",String(o===e)))}function xt(e){ut.textContent=`At ${re(e)} s · ${T[e].name}`+(e>=je?" · The routing rule remains available to Full History and SKIM.":""),Ee.forEach((t,n)=>{const s=n>e,o=t.querySelector("img");t.disabled=s,o.hidden=s,!s&&!o.hasAttribute("src")&&(o.src=Ie[n].thumbnail)}),bt.forEach((t,n)=>{t.querySelectorAll("td").forEach((s,o)=>{const i=Te(n,e,o);s.dataset.state=i,s.textContent=_e[i]})}),Ge(e>=je?0:e,e)}let Oe=-1;function Ct(e){const t=ye.findIndex(({first:i,end:d})=>e>=i&&e<d);if(t===Oe)return;Oe=t;const{first:n,end:s}=ye[t];Ze.forEach((i,d)=>i.setAttribute("aria-pressed",String(t===d))),vt.textContent=`${Ue(n,s)} · ${s-n} hypothetical requests · illustrative estimate`;const o=ge.map((i,d)=>rt(d,n,s));wt.innerHTML=o.map(({tokens:i,pairs:d},x)=>`
    <tr><th scope="row">${ge[x]}</th>
      <td><span>${i.toLocaleString("en-US")}</span><span class="cost-meter" aria-hidden="true"><i style="width:${i/o[0].tokens*100}%"></i></span></td>
      <td>${(d/1e6).toFixed(2)}M <small>pairs</small></td>
    </tr>`).join("")}function Mt(e){ht.textContent=T[e].explanation,xt(e),Ct(e)}const kt=f.querySelector("#comparison");function Je(e){const{label:t,values:n,unit:s,reduction:o}=dt[e];kt.innerHTML=`
    <p class="chart-summary"><strong>${o} lower</strong> <span>${t.toLowerCase()} with SKIM</span></p>
    ${n.map((i,d)=>`
      <div class="bar-row">
        <span>${d===0?"Full History":"SKIM"}</span><strong>${i.toFixed(1)}${s}</strong>
        <div class="track" aria-hidden="true"><div class="bar ${d===1?"skim-bar":""}" style="width:${i/Math.max(...n)*100}%"></div></div>
      </div>`).join("")}`}const Qe=f.querySelectorAll("[data-stage]"),ve=f.querySelector("#stage-range"),At=f.querySelector("#stage-count"),se=f.querySelector("#play-stage"),ze=f.querySelector("#replay-time"),Ae=f.querySelector("#full-replay"),me=f.querySelector(".tabletop-player");document.fullscreenEnabled&&me.requestFullscreen&&(Ae.hidden=!1,Ae.addEventListener("click",()=>{(document.fullscreenElement===me?document.exitFullscreen():me.requestFullscreen()).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{Ae.setAttribute("aria-label",document.fullscreenElement===me?"Exit full screen":"Full screen")}));const et=window.matchMedia("(prefers-reduced-motion: reduce)");let $e=-1,le=0,ee;function we(e){le=e;const t=Math.min(lt,Math.floor(e/V));ve.value=String(Math.round(e));const n=Math.floor(e/V*be/1e3),s=Math.floor(T.length*be/1e3),o=`0:${String(n).padStart(2,"0")} / 0:${s}`,i=`${nt(e/V)} / 3 sorted`;Fe.textContent!==i&&(Fe.textContent=i),ze.textContent!==o&&(ze.textContent=o);const d=et.matches&&e<U?t:e/V,x=pt(d),g=t===tt&&x?"Camera view clear · cylinder revealed":T[t].memory;Be.textContent!==g&&(Be.textContent=g);const w=e===U?"Sorting complete · lids A and C closed":T[t].action;Ke.textContent!==w&&(Ke.textContent=w),t!==$e&&($e=t,ve.setAttribute("aria-valuetext",T[t].name),At.textContent=`${t+1} / ${T.length}`,Qe.forEach((I,B)=>I.setAttribute("aria-pressed",String(B===t))),Mt(t))}function Se(){ee!==void 0&&window.cancelAnimationFrame(ee),ee=void 0,se.textContent=le===U?"↻ Replay":"▶ Play",se.setAttribute("aria-label",le===U?"Replay timeline":"Play timeline")}function qe(e){we(e),Se()}se.addEventListener("click",()=>{if(ee!==void 0){Se();return}le===U&&we(0),se.textContent="Ⅱ Pause",se.setAttribute("aria-label","Pause timeline");const e=performance.now(),t=le;function n(s){const o=Math.min(U,t+(s-e)*V/be);we(et.matches&&o<U?Math.floor(o/V)*V:o),o===U?Se():ee=window.requestAnimationFrame(n)}ee=window.requestAnimationFrame(n)});ve.addEventListener("input",()=>qe(ve.valueAsNumber));Qe.forEach((e,t)=>e.addEventListener("click",()=>qe(t*V)));Ee.forEach((e,t)=>e.addEventListener("click",()=>{Se(),Ge(t,$e)}));Ze.forEach((e,t)=>e.addEventListener("click",()=>{qe(ye[t].first*V)}));const De=f.querySelectorAll("[data-metric]");De.forEach(e=>e.addEventListener("click",()=>{De.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),Je(e.dataset.metric==="latency"?"latency":"tokens")}));we(0);Je("tokens");
