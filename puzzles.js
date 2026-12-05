/* PUZZLES: 1=BST/AVL rotations, 2=Stack (LIFO), 3=Graph + Dijkstra locker code. Add/replace puzzles here. */
const PZ={d:{},cur:0,t:null,mv:0,k:{},lk:{}};
function genTree(){const k=[];while(k.length<6){const v=5+Math.random()*90|0;if(!k.includes(v))k.push(v)}k.sort((a,b)=>a-b);const o=[[0,1,2,3,4,5],[5,4,3,2,1,0],[0,5,1,4,2,3]][Math.random()*3|0];return o.map(i=>k[i]).reduce(ins,null)}
const Hh=n=>n?1+Math.max(Hh(n.l),Hh(n.r)):0,BF=n=>Hh(n.l)-Hh(n.r),ins=(n,k)=>!n?{k,l:null,r:null}:(k<n.k?(n.l=ins(n.l,k),n):(n.r=ins(n.r,k),n));
const rotL=n=>{const r=n.r;if(!r)return n;n.r=r.l;r.l=n;return r},rotR=n=>{const l=n.l;if(!l)return n;n.l=l.r;l.r=n;return l};
const rot=(n,k,f)=>!n?n:n.k==k?f(n):(k<n.k?(n.l=rot(n.l,k,f)):(n.r=rot(n.r,k,f)),n);
const bal=n=>!n||(Math.abs(BF(n))<=1&&bal(n.l)&&bal(n.r));
const names=['S','A','B','C','D','F','G','H','E'],PT=[[16,-127],[10,-131],[22,-131],[8.5,-137],[16,-136],[12,-143],[20,-143],[24,-137],[16,-148.5]],
 EDG=[[0,1,4],[0,2,2],[0,4,7],[1,3,3],[1,4,3],[2,4,5],[2,7,7],[3,5,5],[4,5,4],[4,6,5],[4,7,4],[7,6,2],[5,8,6],[6,8,3]],NG=PT.length,adj=Array.from({length:NG},()=>[]);
EDG.forEach(([a,b,w])=>{adj[a].push([b,w]);adj[b].push([a,w])});
function dijkstra(s,t){const d=Array(NG).fill(1e9),dn=Array(NG).fill(0);d[s]=0;for(let i=0;i<NG;i++){let u=-1;for(let j=0;j<NG;j++)if(!dn[j]&&(u<0||d[j]<d[u]))u=j;dn[u]=1;for(const[v,w]of adj[u])if(d[u]+w<d[v])d[v]=d[u]+w}return d[t]}
let BEST=dijkstra(0,NG-1);
function panel(t,desc,body){$('pz').innerHTML=`<div class="box"><h2>${t}</h2><p>${desc}</p>${body}<p id="pm"></p><button onclick="PZ.hint()">HINT</button><button onclick="PZ.close()">CLOSE (Esc)</button></div>`}
PZ.open=function(id){if(this.d[id])return;if((this.lk[id]||0)>Date.now())return toast('TERMINAL LOCKED OUT — wait '+Math.ceil((this.lk[id]-Date.now())/1000)+'s');this.cur=id;document.exitPointerLock();$('pz').style.display='flex';this['r'+id]()};
PZ.close=function(){if(P.dead)return;$('pz').style.display='none';this.cur=0;R.domElement.requestPointerLock()};
PZ.solve=function(id,msg){this.d[id]=1;$('pm').textContent=msg;setTimeout(()=>{this.close();onSolve(id)},1200)};
PZ.r1=function(){PZ.t=PZ.t||genTree();let i=0,o='';
 (function w(n,d){if(!n)return;w(n.l,d+1);n.X=40+i++*52;n.Y=34+d*50;w(n.r,d+1)})(PZ.t,0);
 (function e(n){if(!n)return;for(const c of[n.l,n.r])if(c){o+=`<line x1="${n.X}" y1="${n.Y}" x2="${c.X}" y2="${c.Y}" stroke="#4a8"/>`;e(c)}})(PZ.t);
 (function v(n){if(!n)return;const b=Math.abs(BF(n))>1;o+=`<g data-k="${n.k}" style="cursor:pointer"><circle cx="${n.X}" cy="${n.Y}" r="19" fill="#0a1a14" stroke="${b?'#f55':'#7dffb2'}" stroke-width="2"/><text x="${n.X}" y="${n.Y+4}" fill="#fff" text-anchor="middle" font-size="13">${n.k}</text><text x="${n.X}" y="${n.Y+32}" fill="${b?'#f77':'#8a9'}" text-anchor="middle" font-size="10">BF ${BF(n)}</text></g>`;v(n.l);v(n.r)})(PZ.t);
 panel('BLAST DOOR 1 — AVL BALANCE','The keys were inserted in ascending order, so the BST degenerated into a chain. Rebalance it: click a node = rotate LEFT, right-click / Shift+click = rotate RIGHT. Every node needs |BF| = |h(left) - h(right)| ≤ 1.',`<svg id="sv" width="360" height="330" style="background:#050d0a;border:1px solid #284">${o}</svg>`);
 document.querySelectorAll('#sv g').forEach(g=>{const f=e=>{e.preventDefault();PZ.t=rot(PZ.t,+g.dataset.k,e.shiftKey||e.button==2?rotR:rotL);PZ.mv++;PZ.r1();if(bal(PZ.t))return PZ.solve(1,'TREE IS AVL-BALANCED — DOOR UNLOCKED');$('pm').textContent='Moves: '+PZ.mv+' / '+DIFF.mv;if(PZ.mv>=DIFF.mv){PZ.t=null;PZ.mv=0;PZ.r1();PZ.bad(1)}};g.onclick=f;g.oncontextmenu=f})};
PZ.r2=function(){if(!PZ.ops){const st=[],o=[];while(o.length<9){if(st.length&&Math.random()<.4){st.pop();o.push('pop()')}else{const v=1+Math.random()*9|0;st.push(v);o.push('push('+v+')')}}PZ.ops=o;PZ.ans=st.join(' ')}
 panel('BLAST DOOR 2 — STACK (LIFO)','Overload log: '+PZ.ops.join(', ')+'.<br>Enter the final stack contents from BOTTOM to TOP, numbers separated by spaces (empty stack = "empty").','<input id="in" autocomplete="off"><button onclick="PZ.c2()">SUBMIT</button>')};
PZ.c2=function(){($('in').value.replace(/[^0-9a-z]+/gi,' ').trim()||'x')==(PZ.ans||'empty')?PZ.solve(2,'STACK CLEARED — DOOR UNLOCKED'):PZ.bad(2)};
PZ.r3=function(){if(!PZ.g){EDG.forEach(e=>e[2]=1+Math.random()*8|0);adj.forEach(a=>a.length=0);EDG.forEach(([a,b,w])=>{adj[a].push([b,w]);adj[b].push([a,w])});BEST=dijkstra(0,NG-1);PZ.g=1}const X=p=>(p[0]-6)*17+20,Y=p=>(-p[1]-122)*11+20;let o='';
 EDG.forEach(([a,b,w])=>{const A=PT[a],Bq=PT[b];o+=`<line x1="${X(A)}" y1="${Y(A)}" x2="${X(Bq)}" y2="${Y(Bq)}" stroke="#a33"/><text x="${(X(A)+X(Bq))/2}" y="${(Y(A)+Y(Bq))/2-3}" fill="#ffd34a" font-size="12">${w}</text>`});
 PT.forEach((p,i)=>o+=`<circle cx="${X(p)}" cy="${Y(p)}" r="12" fill="#0a1a14" stroke="#7dffb2"/><text x="${X(p)}" y="${Y(p)+4}" fill="#fff" text-anchor="middle" font-size="12">${names[i]}</text>`);
 panel('MAIN OFFICE LOCKER — DIJKSTRA','The locker code is the minimum total laser cost of a path from S to E in this weighted undirected graph. Greedy "cheapest next edge" can fail — relax edges like Dijkstra.',`<svg width="350" height="340" style="background:#050d0a;border:1px solid #284">${o}</svg><br><input id="in" autocomplete="off" placeholder="code"><button onclick="PZ.c3()">UNLOCK</button>`)};
PZ.c3=function(){+$('in').value===BEST?PZ.solve(3,'LOCKER OPEN — BRIEFCASE UNLATCHED'):PZ.bad(3)};
PZ.bad=function(id){pnoise(40);S.alert=20;toast('WRONG — SECURITY ALERTED! Subject 7 is hunting you.',4000);$('pm').textContent='ACCESS DENIED — alarm triggered ('+(this.k[id]=(this.k[id]||0)+1)+'/3)';if(this.k[id]>=3){this.lk[id]=Date.now()+30000;this.k[id]=0;setTimeout(()=>this.close(),900)}};
PZ.hint=function(){const i={1:0,2:2,3:5}[PZ.cur];$('pm').textContent=i!=null&&DIFF.hints?NOTES[i].h:'No hint available.'};
