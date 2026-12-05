/* STORY: briefing, radio lines, collectible notes (lore + puzzle hints), batteries, checkpoints, ending. Edit text + DIFFS here. */
const DIFFS={n:{name:'STORY MODE',hp:3,es:3.3,t:300,mv:12,bd:.35,hints:1},h:{name:'HARD MODE',hp:2,es:3.9,t:210,mv:9,bd:.6,hints:0}};let DIFF=DIFFS.n;
const NOTES=[
 {p:[2.3,.82,13,0],t:'Memo — Helix Dynamics, Oct 3',s:"The villa is a front. Three floors beneath it, Project HIVE has been 'curing' the T-Virus on living subjects. The board's order: no leaks. Ever.",h:"HINT: Terminal 1 wants a balanced tree. Every node's balance factor (left height − right height) must be −1, 0 or 1."},
 {p:[-7,.83,11,0],t:"Dr. Voss — personal log",s:"I can't sleep. The night shift hears knocking from inside the tubes. I sent my sample key to a journalist. If you are reading this, finish what I started.",h:"HINT: Right-heavy node → left rotation. Left-heavy → right rotation. Zig-zag chains need two rotations."},
 {p:[-5.2,-4.04,-39.4,-5],t:'Lab log 14',s:"Containment doors run on a stack of overload frames. Don't wait for the alarm. Pop the newest frame first.",h:"HINT: LIFO = Last In, First Out. Replay every push and pop in order, then read the stack bottom to top."},
 {p:[5.4,-4.04,-51.5,-5],t:'Security bulletin',s:"Granny slipped its restraints. It hunts by sound and light. Sprinting echoes down the halls. Switch your lamp off, walk, and let it pass.",h:"TIP: Granny breaks off the hunt if it loses sight of you. Spare batteries are hidden in the labs."},
 {p:[-8.5,-9.08,-78.5,-10],t:'Subject log #7',s:"Day 41: Granny stopped screaming and started listening. Day 42: it learned the corridor routes. Do not run from it. Hide, wait, move.",h:"TIP: Stamina drains while sprinting. Break line of sight at a lab doorway."},
 {p:[1.1,-9.08,-109,-10],t:"Chief Voss — locker memo",s:"The sample is in the case. The code is the cheapest route through the laser grid. I never trusted anyone with more than that. When the case opens, the self-destruct arms.",h:"HINT: Dijkstra: keep the best known cost per node, expand the cheapest unvisited node, relax its edges."}];
const paper=new THREE.MeshStandardMaterial({color:0xe8dcc0,emissive:0x4a3c20,roughness:.9});
NOTES.forEach((n,i)=>{B(n.p[0],n.p[1]+.01,n.p[2],.32,.02,.22,paper,0);grab.push({x:n.p[0],y:n.p[3],z:n.p[2],on:true,hint:'Read note',fn:()=>STORY.read(i)})});
[[7,0,6],[-7,3.6,-11],[6.5,-3,2.5],[1.4,-5,-46],[-1.4,-10,-84],[5,-10,-104]].forEach(([x,y,z])=>{const m=cy(.05,.16,M.green,x,y+.1,z);const g={x,y,z,on:true,hint:'Pick up battery',fn:()=>{g.on=false;scene.remove(m);INV.bat++;toast('Spare battery collected — press R to use it')}};grab.push(g)});
const say=(t,ms=5500)=>STORY.q.push([t,ms]);
const STORY={q:[],sT:0,ev:{},found:new Set(),started:0,lt:0,
 intro(){say('OCTOBER 17, 2026 — NIGHT. Helix Dynamics\' mountain villa.');say('You are Dr. Mara Quinn, former HIVE researcher. Your mentor, Dr. Voss, vanished here three weeks ago.');
  say('Mission: reach the T-Virus sample in the main office, three floors under the villa, and get out alive.');say('Radio, faint — Voss: "The front doors are old. Click them to open. Don\'t be seen."');say('Find notes. They hold the keys to the security terminals.');say('Something walks these halls. Noise draws her: crouch, hide, keep your light low.')},
 read(i){const n=NOTES[i];this.found.add(i);PZ.cur='note';document.exitPointerLock();$('pz').style.display='flex';
  panel(n.t,n.s,'<p style="color:#ffd34a">'+(DIFF.hints?n.h:'[HINTS REDACTED — HARD MODE]')+'</p><p>Notes found: '+this.found.size+'/'+NOTES.length+'</p>')},
 beat(id){if(id==1){S.cp={x:0,y:-5,z:-30};say('Door one is open. Voss: "Stay low. Granny is loose below. It hunts by sound and light."')}
  if(id==2){S.cp={x:0,y:-10,z:-72};say('Door two is open. The experiment floor. One of the tubes is cracked, and empty.')}},
 escape(){S.esc=DIFF.t;S.cp={x:0,y:-10,z:-102};S.alert=10;say('ALARM. The villa is tearing itself apart. Get out NOW and dodge the falling debris!',6000);COL.start()},
 tick(t){const dt=this.lt?Math.min(.1,t-this.lt):0;this.lt=t;if(!P.lock)return;this.sT-=dt;if(this.sT<=0){const n=this.q.shift();$('sub').textContent=n?n[0]:'';this.sT=n?n[1]/1000:0}
  const e=this.ev;if(frontDoor.open&&!e.d){e.d=1;say('The doors groan open. Voss: "The hive entrance is the steel door at the end of the main hall."')}
  if(P.y<-4&&!e.b1){e.b1=1;say('Hive level one: the labs. Something scrapes in the dark. Keep your lamp low.')}
  if(P.virus&&P.y>-1&&!e.out){e.out=1;say('The villa. The front doors are close. Run!')}},
 ending(){const n=this.found.size,r=S.deaths==0&&n==NOTES.length?'S':S.deaths<2&&n>=4?'A':'B',m=S.t/60|0,s=S.t%60|0;
  return `<h1>HEIST COMPLETE</h1><p>You burst into the night as the hillside collapses behind you. Voss's journalist now has the sample key, and Helix Dynamics' secrets are about to make headlines. On the radio, one last time: "...Mara. You made it."</p><p>${DIFF.name} · Time ${m}:${String(s).padStart(2,'0')} · Deaths ${S.deaths} · Notes ${n}/${NOTES.length} · Rank ${r}</p><p style="color:#7dffb2">[ click to replay ]</p>`}};
anim.push(t=>STORY.tick(t));
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement===R.domElement&&!STORY.started){STORY.started=1;S.hp=DIFF.hp;$('ov').innerHTML='<h1>PAUSED</h1><p>Click to resume</p>';STORY.intro()}});
