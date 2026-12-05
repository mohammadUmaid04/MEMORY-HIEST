/* COLLAPSE: after the T-Virus is taken the villa tears itself apart (roof -> upper floor -> walls) while telegraphed debris drops in your path.
   Debris is always passable (spacing + side-clearance checks) and never lands on the player; a direct hit only costs time and slows you. */
const COL={on:0,pieces:[],deb:[],nx:3,flash:0,ev:0,rb:0,lt:0};
const dbG=new THREE.BoxGeometry(1,1,1),dbM=new THREE.MeshStandardMaterial({color:0x6f6b63,roughness:1,flatShading:true}),mkM=new THREE.MeshBasicMaterial({color:0xff2200,transparent:true,opacity:.4}),mkG=new THREE.CircleGeometry(.9,18);
COL.start=function(){if(this.on)return;this.on=1;const add=(a,p0,p1)=>a.forEach(m=>{const g=m.geometry&&m.geometry.parameters||{},sz=Math.max(g.width||1,g.depth||1,1);
  this.pieces.push({m,p:p0+Math.random()*(p1-p0),on:0,done:0,vy:0,vx:(Math.random()-.5)*1.5,vz:(Math.random()-.5)*1.5,rx:(Math.random()-.5)*1.6/Math.sqrt(sz),rz:(Math.random()-.5)*1.6/Math.sqrt(sz),rest:Math.max(.2,(g.height||1)*.12)})});
 add(CP.roof,.1,.35);add(CP.upper,.3,.6);add(CP.walls,.5,.85)};
function dropDebris(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),d=5+Math.random()*3.5,j=(Math.random()-.5)*2.4,x=P.x+fx*d-fz*j,z=P.z+fz*d+fx*j,g=gnd(x,P.y,z);
 if(!P.gr||g<-50||Math.abs(g-P.y)>.12||hit(x,P.y,z))return;if(COL.deb.some(o=>Math.hypot(o.x-x,o.z-z)<4))return;
 const h=Math.random()<.5?.7:1.3,w=1.2+Math.random()*.5,px=-fz,pz=fx,q=w/2+.55;if(hit(x+px*q,P.y,z+pz*q)&&hit(x-px*q,P.y,z-pz*q))return;   // keep one side free
 const L=lvl(P.y),top=L==4?2.2:3.1,m=new THREE.Mesh(dbG,dbM);m.scale.set(w,h,w);m.position.set(x,g+top,z);m.rotation.y=Math.random()*3;m.castShadow=true;scene.add(m);
 const mk=new THREE.Mesh(mkG,mkM);mk.rotation.x=-Math.PI/2;mk.position.set(x,g+.05,z);scene.add(mk);COL.deb.push({m,mk,x,z,g,h,w,t:0,st:0,v:0,c:null})}
function rmDeb(i){const o=COL.deb[i];scene.remove(o.m);scene.remove(o.mk);if(o.c){const k=AABB.indexOf(o.c);if(k>=0)AABB.splice(k,1)}COL.deb.splice(i,1)}
function colTick(t){const dt=COL.lt?Math.min(.1,t-COL.lt):0;COL.lt=t;COL.flash=Math.max(0,COL.flash-dt);P.stun=Math.max(0,(P.stun||0)-dt);if(!COL.on||P.won||!P.lock||PZ.cur)return;
 const p=clamp(1-S.esc/DIFF.t,0,1);
 for(const[bit,at,msg]of[[1,.1,'The walls are groaning. The roof is coming down!'],[2,.3,'The upper floor is collapsing!'],[4,.5,'The walls are giving way. RUN!']])if(p>at&&!(COL.ev&bit)){COL.ev|=bit;say(msg,4500)}
 for(const f of COL.pieces){if(!f.on){if(p<f.p)continue;f.on=1;const c=f.m.userData&&f.m.userData.c;if(c)c.on=false}if(f.done)continue;
  f.vy-=9.8*dt;const m=f.m;m.position.y+=f.vy*dt;m.position.x+=f.vx*dt*.3;m.position.z+=f.vz*dt*.3;m.rotation.x+=f.rx*dt;m.rotation.z+=f.rz*dt;if(m.position.y<=f.rest){m.position.y=f.rest;f.done=1;if(Math.random()<.04)SND.at('metal',m.position.x,m.position.z)}}
 if(p>.08&&(COL.rb-=dt)<=0){COL.rb=3.5;SND.tone(48,1.1,'sine',.5,0,28);SND.burst(1.1,'lowpass',180,.5)}
 const k=CFG.fx?Math.min(1,p*4)*.014:0;cam.position.x+=(Math.random()-.5)*k;cam.position.y+=(Math.random()-.5)*k;
 if(P.virus&&!P.dead&&!P.hid&&(COL.nx-=dt)<=0){COL.nx=3.6-1.8*p+Math.random();dropDebris()}
 if(COL.deb.length>9)rmDeb(0);
 for(let i=COL.deb.length-1;i>=0;i--){const o=COL.deb[i];o.t+=dt;if(o.st==0&&o.t>.9)o.st=1;   // .9s red marker warns where it will land
  if(o.st==1){o.v+=22*dt;o.m.position.y-=o.v*dt;if(o.m.position.y-o.h/2<=o.g){o.m.position.y=o.g+o.h/2;o.st=2;scene.remove(o.mk);SND.at('metal',o.x,o.z);
   if(Math.hypot(P.x-o.x,P.z-o.z)<o.w/2+.5&&Math.abs(P.y-o.g)<1.2){P.stun=1.6;S.esc=Math.max(1,S.esc-8);COL.flash=.8;toast('HIT BY DEBRIS: -8s',2500)}   // too close: no solid block spawns on top of you
   else{o.c={x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.w/2,z1:o.z+o.w/2,y0:o.g,y1:o.g+o.h,on:true};AABB.push(o.c)}}}
  if(Math.hypot(P.x-o.x,P.z-o.z)>45)rmDeb(i)}}
anim.push(colTick);
