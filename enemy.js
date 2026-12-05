/* GRANNY: procedural elderly stalker + AI state machine (IDLE/PATROL/INVESTIGATE/CHASE/SEARCH/ATTACK/STUN),
   waypoint navigation (BFS on a tiny graph), line-of-sight vision, noise hearing, survival stats and HUD. */
const S={bat:100,st:100,tired:0,t:0,esc:0,alert:0,deaths:0,cp:{x:0,y:0,z:48},nz:0,f:0,lt:0,low:0,hb:0};
const NAV=[{y:0,n:[[0,12.3],[-2.3,9],[-2.3,0],[-2.3,-9],[-2.3,-12.3],[2.3,-12.3],[2.3,9],[2.3,0],[2.3,-9],[-3,9],[-7,9],[-3,0],[-7,0],[-3,-9],[-7,-9],[3,9],[7,9],[3,0],[7,0],[3,-9],[7,-9],[-2.3,11.5],[2.3,11.5]],
  e:[[0,21],[21,1],[0,22],[22,6],[1,2],[2,3],[3,4],[4,5],[5,8],[8,7],[7,6],[1,9],[9,10],[2,11],[11,12],[3,13],[13,14],[6,15],[15,16],[7,17],[17,18],[8,19],[19,20]]},
 {y:-5,n:[[0,-34],[0,-40],[0,-46],[0,-52],[0,-58],[-3.8,-40],[3.8,-52]],e:[[0,1],[1,2],[2,3],[3,4],[1,5],[3,6]]},
 {y:-10,n:[[0,-74],[0,-80],[0,-90],[0,-98],[0,-103],[-3.8,-80],[3.8,-90],[-4,-107],[4.6,-106]],e:[[0,1],[1,2],[2,3],[3,4],[1,5],[2,6],[4,7],[4,8]]},
 {y:3.6,n:[[0,0],[0,-6],[0,-9],[0,-12],[-2.2,1.5],[-2.2,5],[-2.2,9],[-2.2,11.8],[2.2,1.5],[2.2,5],[2.2,9],[2.2,11.8],[-3,9],[-7,9],[3,9],[7,9],[-3,0],[-7,0],[3,0],[7,0],[-3,-9],[-7,-9],[3,-9],[7,-9]],
  e:[[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[6,7],[0,8],[8,9],[9,10],[10,11],[6,12],[12,13],[10,14],[14,15],[0,16],[16,17],[0,18],[18,19],[2,20],[20,21],[2,22],[22,23]]},
 {y:-3,n:[[0,6],[0,1],[-2.2,-2],[-2.2,-10],[2.2,-2],[2.2,-10],[0,-10],[0,-18],[-3,0],[-6.5,0],[3,0],[6.5,0]],e:[[0,1],[1,2],[1,4],[2,3],[4,5],[3,6],[5,6],[6,7],[1,8],[8,9],[1,10],[10,11]]}];
// ONE world graph: all floors joined by their real stairs. NAV index: 0 ground, 1 hive B1, 2 hive B2, 3 upper floor, 4 cellar.
const ND=[],ADJ=[],OFF=NAV.map((L,i)=>{const o=ND.length;L.n.forEach(n=>{ND.push({x:n[0],z:n[1],y:L.y,lv:i,st:0});ADJ.push([])});return o});
const link=(a,b)=>{ADJ[a].push(b);ADJ[b].push(a)},addN=(x,y,z,lv)=>{ND.push({x,z,y,lv,st:1});ADJ.push([]);return ND.length-1};
NAV.forEach((L,i)=>L.e.forEach(([a,b])=>link(OFF[i]+a,OFF[i]+b)));
{const SB=addN(0,0,10.6,0),SM=addN(0,2,6,0);link(OFF[0],SB);link(SB,SM);link(SM,OFF[3]);                         // grand stairs: foyer <-> upper floor
 const CT=addN(0,0,-2.5,0),CM=addN(0,-2,-6.4,4);link(CT,OFF[0]+2);link(CT,OFF[0]+7);link(CT,CM);link(CM,OFF[4]+6);   // cellar stairs: hall <-> cellar
 const HD=addN(0,-4,-21.8,1),HL=addN(0,-5,-26,1);link(OFF[4]+7,HD);link(HD,HL);link(HL,OFF[1]);                    // hive door 1: cellar <-> B1 (opens when door 1 is open)
 const S2=addN(0,-7.5,-66,2);link(OFF[1]+4,S2);link(S2,OFF[2])}                                                    // hive door 2: B1 <-> B2 (opens when door 2 is open)
const avail=i=>ND[i].lv==1?!door1.userData.c.on:ND[i].lv==2?!door1.userData.c.on&&!door2.userData.c.on:true;
const ad=(a,b)=>{let d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d};
const G={st:'IDLE',t:2,x:0,y:0,z:0,yaw:0,lv:-1,on:0,path:[],pi:0,gx:0,gz:0,lkx:0,lky:0,lkz:0,hx:0,hy:0,hz:0,gy:0,heard:0,stuck:0,lit:0,cd:0,chk:0,seenHide:0,over:0,ph:0,ps:0,br:3,look:0,hl:0,rp:0,d:99};
function buildGranny(){const g=new THREE.Group(),mt=(c,r=.8,e=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,emissive:e}),skin=mt(0xbdb5a6,.55),dress=mt(0x2e2a27,.95),card=mt(0x555b5e,.95),apron=mt(0x8b8776,.95),hair=mt(0xa4a39f,1),dk=mt(0x0b0706,.4),eye=mt(0xe6efe6,.3,0x6a7a6a),wood=mt(0x4a3220,.7);
 const add=(p,geo,m,x,y,z,rx=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=true;p.add(o);return o},cyl=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,10),sph=r=>new THREE.SphereGeometry(r,12,9);
 add(g,cyl(.24,.44,.8),dress,0,.5,0);const body=new THREE.Group();body.position.y=.88;body.rotation.x=.3;g.add(body);
 add(body,cyl(.2,.26,.58),card,0,.29,0);add(body,new THREE.BoxGeometry(.3,.42,.03),apron,0,.2,.2);
 const head=new THREE.Group();head.position.set(0,.68,.1);body.add(head);add(head,sph(.14),skin,0,0,0).scale.set(.9,1.12,.95);add(head,cyl(.05,.07,.12),skin,0,-.14,-.02);add(head,new THREE.ConeGeometry(.03,.09,6),skin,0,-.02,.14,1.5);
 for(const k of[-1,1]){add(head,sph(.03),dk,k*.05,.03,.12);add(head,sph(.012),eye,k*.05,.03,.145)}add(head,new THREE.BoxGeometry(.07,.01,.01),dk,0,-.07,.13);
 for(let i=0;i<9;i++){const a=i*.7;add(head,sph(.075),hair,Math.cos(a)*.09,.09+Math.sin(i*2.3)*.04,Math.sin(a)*.08-.04)}for(let i=0;i<6;i++)add(head,cyl(.008,.004,.3),hair,(i-2.5)*.045,-.1,-.12,.2);
 const arm=s=>{const a=new THREE.Group();a.position.set(s*.26,.5,0);body.add(a);add(a,cyl(.045,.04,.34),card,0,-.17,0);add(a,sph(.045),skin,0,-.36,.02);return a},armL=arm(-1),armR=arm(1);add(armR,cyl(.012,.012,.95),wood,.02,-.6,.08);
 const leg=s=>{const l=new THREE.Group();l.position.set(s*.1,.42,0);g.add(l);add(l,cyl(.05,.04,.42),card,0,-.21,0);add(l,new THREE.BoxGeometry(.1,.05,.18),dk,0,-.43,.05);return l};
 g.scale.setScalar(1.05);g.visible=false;scene.add(g);return{g,head,armL,armR,legL:leg(-1),legR:leg(1),body}}
const GM=buildGranny(),lvl=y=>y>2?3:y>-1.5?0:y>-4?4:y>-7.5?1:2;
const los=(ax,ay,az,bx,by,bz)=>{for(let i=1;i<14;i++){const f=i/14,x=ax+(bx-ax)*f,z=az+(bz-az)*f,y=ay+(by-ay)*f+1.2;if(AABB.some(b=>b.on&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y>b.y0&&y<b.y1))return 0}return 1};
const clear=(ax,ay,az,bx,bz)=>{for(let i=1;i<=8;i++){const f=i/8;if(hit(ax+(bx-ax)*f,ay,az+(bz-az)*f))return 0}return 1};
function route(a,b){if(a==b)return[a];const pv=ND.map(()=>-1),q=[a];pv[a]=a;for(let i=0;i<q.length;i++){const u=q[i];if(u==b)break;for(const v of ADJ[u])if(pv[v]<0&&avail(v)){pv[v]=u;q.push(v)}}if(pv[b]<0)return[a];const p=[];for(let v=b;v!=a;v=pv[v])p.unshift(v);p.unshift(a);return p}
function nearNode(x,y,z){let b=-1,bd=1e9,c=-1,cd=1e9;ND.forEach((n,i)=>{if(Math.abs(n.y-y)>2.6||!avail(i))return;const d=Math.hypot(n.x-x,n.z-z);if(d<bd){bd=d;b=i}if(d<cd&&clear(x,y,z,n.x,n.z)){cd=d;c=i}});return c>=0?c:b>=0?b:0}
function goal(x,y,z){G.gx=x;G.gy=y;G.gz=z;G.pi=0;if(Math.abs(y-G.y)<1.2&&clear(G.x,G.y,G.z,x,z)){G.path=[[x,z]];return}
 const r=route(nearNode(G.x,G.y,G.z),nearNode(x,y,z)),p=r.map(i=>[ND[i].x,ND[i].z]);p.push([x,z]);
 while(p.length>2&&Math.abs(ND[r[1]].y-G.y)<1.2&&clear(G.x,G.y,G.z,p[1][0],p[1][1])){p.shift();r.shift()}G.path=p}   // skip nodes behind her so re-pathing never makes her backtrack
function pickPatrol(){const c=[];ND.forEach((n,i)=>{if(!n.st&&avail(i)&&(Math.hypot(n.x-G.x,n.z-G.z)>5||Math.abs(n.y-G.y)>2.6))c.push(i)});const n=ND[c[Math.random()*c.length|0]];if(n)goal(n.x,n.y,n.z)}   // any floor she can reach
function pickNear(){const c=[];ND.forEach((n,i)=>{if(!n.st&&avail(i)&&Math.abs(n.y-G.lky)<2.6&&Math.hypot(n.x-G.lkx,n.z-G.lkz)<9)c.push(i)});const n=ND[c[Math.random()*c.length|0]];if(n)goal(n.x,n.y,n.z);else pickPatrol()}
function walk(dt,sp){const p=G.path[G.pi];if(!p)return 1;const dx=p[0]-G.x,dz=p[1]-G.z,d=Math.hypot(dx,dz);if(d<.35){G.pi++;return G.pi>=G.path.length}
 const a=Math.atan2(dx,dz),s=Math.min(d,sp*dt),vx=Math.sin(a)*s,vz=Math.cos(a)*s;let m=0;if(!hit(G.x+vx,G.y,G.z)){G.x+=vx;m=1}if(!hit(G.x,G.y,G.z+vz)){G.z+=vz;m=1}
 G.yaw+=ad(a,G.yaw)*Math.min(1,dt*5);G.stuck=m?0:G.stuck+dt;G.ph+=sp*dt*2.2;const g=gnd(G.x,G.y,G.z);if(g>-99)G.y=g;return 0}
function gSet(s,t){G.st=s;G.t=t;G.stuck=0;G.chk=0}
function spawn(){const c=[];ND.forEach((n,i)=>{if(!n.st&&avail(i)&&(Math.hypot(n.x-P.x,n.z-P.z)>20||Math.abs(n.y-P.y)>2.6))c.push(i)});const n=ND[c.length?c[Math.random()*c.length|0]:OFF[0]];
 G.x=n.x;G.z=n.z;G.y=n.y;G.on=1;G.path=[];G.pi=0;G.heard=0;G.over=0;gSet('IDLE',2);GM.g.visible=true}
function noise(x,y,z,r){if(!G.on||G.st=='ATTACK'||G.st=='STUN')return;if(Math.hypot(x-G.x,z-G.z)+Math.abs(y-G.y)*3<r*(S.alert>0?1.5:1)&&G.st!='CHASE'){G.hx=x;G.hy=y;G.hz=z;G.heard=1}}   // sound source -> she investigates the SOUND, not the player
function pnoise(r){S.nz=Math.max(S.nz,r);noise(P.x,P.y,P.z,r)}
function gInv(){G.heard=0;goal(G.hx,G.hy,G.hz);gSet('INVESTIGATE',0)}
function gChase(){gSet('CHASE',3.5);G.rp=0;SND.sting(.15)}
function capture(){if(P.dead)return;P.dead=1;P.hid=null;$('hide').style.display='none';if(PZ.cur){$('pz').style.display='none';PZ.cur=0}gSet('ATTACK',2.4);G.over=0;SND.sting(1)}
function granny(dt,t){const dx=P.x-G.x,dz=P.z-G.z,d=Math.hypot(dx,dz)||.01,dy=Math.abs(P.y-G.y),cone=(dx*Math.sin(G.yaw)+dz*Math.cos(G.yaw))/d;G.d=d;G.look=0;G.cd-=dt;
 const range=11*(fl.visible?1.15:.85)*(P.crouch?.65:1)*(S.alert>0?1.4:1),see=!P.hid&&!P.dead&&dy<2.5&&((d<range&&cone>.35)||d<2)&&los(G.x,G.y,G.z,P.x,P.y,P.z);if(see){G.lkx=P.x;G.lky=P.y;G.lkz=P.z}
 const lit=fl.visible&&see&&d<5&&G.cd<=0&&G.st=='CHASE'&&(dx*-Math.sin(P.yaw)+dz*-Math.cos(P.yaw))/d>.9;G.lit=lit?G.lit+dt:Math.max(0,G.lit-dt);   // flashlight in her face = brief stun
 if(G.lit>1.2){G.lit=0;G.cd=14;gSet('STUN',3.5);S.bat=Math.max(0,S.bat-10);SND.sting(.4)}
 else switch(G.st){
 case 'IDLE':G.look=Math.sin(t*.9)*.8;if(see)gChase();else if(G.heard)gInv();else if((G.t-=dt)<=0){gSet('PATROL',0);G.path=[]}break;
 case 'PATROL':if(see)gChase();else if(G.heard)gInv();else{if(G.pi>=G.path.length){pickPatrol()}if(walk(dt,1.1)){G.path=[];G.pi=0;if(Math.random()<.5)gSet('IDLE',2+Math.random()*3)}}break;
 case 'INVESTIGATE':if(see)gChase();else if(G.heard)gInv();else if(walk(dt,1.9)){gSet('SEARCH',6);G.lkx=G.hx;G.lky=G.hy;G.lkz=G.hz;G.rp=0;G.path=[];G.pi=0}break;
 case 'CHASE':{if(see){G.t=3.5;if((G.rp-=dt)<=0){G.rp=.25;goal(P.x,P.y,P.z)}}else{G.t-=dt;if(G.pi>=G.path.length)goal(G.lkx,G.lky,G.lkz)}
  const done=walk(dt,DIFF.es*(S.esc>0?1.12:1));if(see&&d<1.05&&dy<1.5)capture();else if(!see&&(done||G.t<=0)){gSet('SEARCH',8);G.rp=0;G.path=[];G.pi=0}break}
 case 'SEARCH':{if(see){gChase();break}if(G.heard){gInv();break}G.t-=dt;
  if(P.hid&&G.seenHide){const h=P.hid;if(Math.hypot(G.x-h.x,G.z-h.z)<2.6){G.look=Math.sin(t*3)*.9;if((G.chk+=dt)>3)capture()}else{if(G.pi>=G.path.length)goal(h.ex,h.y,h.ez);walk(dt,1.5)}}
  else{if(G.pi>=G.path.length||G.rp<=0){pickNear();G.rp=4}G.rp-=dt;walk(dt,1.5)}
  if(G.t<=0){G.seenHide=0;gSet('PATROL',0);G.path=[];G.pi=0}break}
 case 'STUN':G.look=Math.sin(t*9)*.6;if((G.t-=dt)<=0){gSet('SEARCH',6);G.rp=0}break;
 case 'ATTACK':G.yaw+=ad(Math.atan2(dx,dz),G.yaw)*Math.min(1,dt*8);if(d>.9){G.path=[[P.x,P.z]];G.pi=0;walk(dt,2)}
  P.yaw+=ad(Math.atan2(dx,dz),P.yaw)*Math.min(1,dt*6);P.pitch+=(.15-P.pitch)*Math.min(1,dt*5);if((G.t-=dt)<=0&&!G.over){G.over=1;UI.over()}break}
 if(G.stuck>1.2&&G.st!='STUN'&&G.st!='ATTACK'){G.stuck=0;G.rp=0;if(G.st=='CHASE'||G.st=='INVESTIGATE')goal(G.gx,G.gy,G.gz);else{G.path=[];G.pi=0}}
 // presentation: walk cycle, hunch, head turn, positional footsteps + breathing
 const mv=G.st=='PATROL'||G.st=='INVESTIGATE'||G.st=='CHASE'||G.st=='SEARCH'||G.st=='ATTACK',w=mv&&G.stuck<.4?Math.sin(G.ph):0;
 if(G.ps<=0&&w>0)SND.at('step',G.x,G.z);G.ps=w;if((G.br-=dt)<=0){G.br=G.st=='CHASE'?1.5:3.2;if(d<16)SND.at('breath',G.x,G.z)}
 GM.legL.rotation.x=w*.5;GM.legR.rotation.x=-w*.5;GM.armL.rotation.x=-w*.3;GM.armR.rotation.x=w*.3-.1;GM.body.rotation.z=w*.05;GM.body.rotation.x=.3+Math.sin(t*1.3)*.02+(G.st=='CHASE'?.12:0);
 G.hl+=(clamp(G.look,-.9,.9)-G.hl)*Math.min(1,dt*4);GM.head.rotation.y=G.hl;GM.head.rotation.x=G.st=='STUN'?.5:0;GM.g.position.set(G.x,G.y,G.z);GM.g.rotation.y=G.yaw}
function hud(){const e=S.esc,b=S.bat|0,n=Math.min(5,S.nz/3|0);$('stat').innerHTML=`BAT <span style="color:${b<20?'#f55':'#cfe'}">${b}%</span> · SPARE ${INV.bat} · STAMINA ${'▮'.repeat(S.st/12.5|0)}${S.tired?' (winded)':''} · NOTES ${STORY.found.size}/${NOTES.length}<br>NOISE ${'●'.repeat(n)}${'○'.repeat(5-n)}${P.hid?' · <b style="color:#7dffb2">HIDDEN</b>':P.crouch?' · crouching':''}`+
 (e>0?`<br><b style="color:#f55">SELF-DESTRUCT ${e/60|0}:${String(e%60|0).padStart(2,'0')}</b>`:'')+(G.on&&G.st=='CHASE'?'<br><b style="color:#f55">⚠ GRANNY IS HUNTING YOU</b>':'')}
function over(msg){P.won=true;document.exitPointerLock();$('ov').innerHTML='<h1>'+msg+'</h1><p style="color:#7dffb2">[ click to retry ]</p>';$('ov').style.display='flex';$('ov').onclick=()=>location.reload()}
function threat(t){const dt=S.lt?Math.min(.1,t-S.lt):0;S.lt=t;if(PZ.cur){$('warn').textContent='';return}if(!P.lock||P.won)return;   // everything (Granny, timers, noise) is frozen while a puzzle or panel is open
 if(!P.dead)S.t+=dt;
 const run=K.ShiftLeft&&(K.KeyW||K.KeyA||K.KeyS||K.KeyD)&&!S.tired&&!P.crouch&&!P.hid;S.st=clamp(S.st+(run?-24:14)*dt,0,100);if(S.st<=0)S.tired=1;if(S.st>35)S.tired=0;S.nz*=Math.pow(.5,dt);
 if(fl.visible){S.bat=Math.max(0,S.bat-DIFF.bd*dt);if(S.bat<=0)fl.visible=false}fl.intensity=150*clamp(S.bat/25,.2,1)*(S.bat<20&&Math.random()<.1?.2:1);
 if(S.bat<20&&!S.low){S.low=1;toast('FLASHLIGHT BATTERY LOW'+(INV.bat?' — press R for a spare':''))}if(S.bat>40)S.low=0;
 if(S.esc>0){S.esc-=dt;if(S.esc<=0)return over('SELF-DESTRUCT — the facility is gone, and so are you.');const p=.5+.5*Math.sin(t*5);hemi.color.setRGB(.3+.6*p,.1,.1);scene.fog.color.setRGB(.2*p,0,0)}
 S.alert=Math.max(0,S.alert-dt);const L=lvl(P.y);
 if(!G.on)spawn();granny(dt,t)
 $('hurt').style.opacity=P.dead?.55+.3*Math.sin(t*12):Math.max(0,COL.flash||0)*.6;$('warn').textContent=PZ.cur&&G.on&&(G.st=='CHASE'||G.st=='INVESTIGATE')&&G.d<20?'⚠ FOOTSTEPS APPROACHING':'';
 const tf=70+(G.on&&G.st=='CHASE'&&CFG.fx?6:0);if(Math.abs(cam.fov-tf)>.05){cam.fov+=(tf-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}
 if(G.on&&G.st=='CHASE'&&G.d<14&&(S.hb-=dt)<=0){S.hb=.4+G.d/30;SND.thump()}
 if(++S.f%6==0)hud()}
anim.push(threat);
