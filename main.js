/* MAIN: game state, audio, HUD, render loop. */
let AC,lastS=0,tt,hintT;const toast=(t,ms=3500)=>{$('msg').textContent=t;clearTimeout(tt);tt=setTimeout(()=>$('msg').textContent='',ms)};
function audio(){SND.init()}
function step(){SND.burst(.09,'lowpass',P.y<-1?900:500,P.crouch?.1:.3);pnoise(P.crouch?1.5:(K.ShiftLeft&&!S.tired)?11:4)}
function onSolve(id){STORY.beat(id);if(id==1){openDoor(door1);toast('BLAST DOOR 1 OPEN — descend into the hive')}if(id==2){openDoor(door2);toast('BLAST DOOR 2 OPEN — go deeper')}
 if(id==3){openCase()}}
function useTerminal(){if(P.dead)return;if(P.hid)return toggleHide();const g=nearGrab();if(g)return g.fn(g);const t=nearTerm();if(t){if(t.id==2&&!INV.card)return toast('ACCESS CARD REQUIRED — search the labs');pnoise(5);return PZ.open(t.id)}toggleHide()}
const nearGrab=()=>grab.find(q=>q.on&&Math.hypot(P.x-q.x,P.z-q.z)<2.4&&Math.abs(P.y-q.y)<2);
const nearTerm=()=>TM.find(t=>!PZ.d[t.id]&&Math.hypot(P.x-t.x,P.z-t.z)<2.6&&Math.abs(P.y-t.y)<2);
$('ov').onclick=()=>{if(P.dead||P.won)return;audio();R.domElement.requestPointerLock()};
document.addEventListener('pointerlockchange',()=>{P.lock=document.pointerLockElement===R.domElement;$('ov').style.display=((P.lock||PZ.cur)&&!P.dead)?'none':'flex'});
function objective(){$('obj').textContent=P.virus?'T-Virus collected. EVACUATE the villa: climb back up and leave through the front door.':!PZ.d[1]?(frontDoor.open?'Explore the villa. Find the cellar stairs in the main hall: the hive entrance is the steel door below.':'Click the villa front door to open it.'):!PZ.d[2]?'Descend into the hive. Find the access card in the labs, then the second sealed door.':!PZ.d[3]?'Go deeper. Find the main office and crack the locker.':'Take the T-Virus from the open briefcase.';
 const t=nearTerm(),g=nearGrab();$('hint').textContent=P.dead?'':P.hid?'[E] Leave hiding spot':g?'[E] '+g.hint:t?'[E] Access terminal':nearHide()?'[E] Hide':lookDoor()?'[Click] Open door':''}
const clock=new THREE.Clock();let fr=0;
(function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;fr++;
 if(P.lock&&!P.won)stepPlayer(dt);
 cam.position.set(P.x,P.y+P.eye+(CFG.bob&&!P.hid?Math.abs(Math.sin(P.bob))*(K.ShiftLeft?.06:.035):0),P.z);cam.rotation.set(P.pitch,P.yaw,0);
 const s=Math.sin(P.bob);if(lastS>0&&s<=0&&P.gr)step();lastS=s;
 const inV=Math.abs(P.x)<11.5&&Math.abs(P.z)<14||P.y<-1,amb=inV?.1:1;hemi.intensity=.04+.5*amb;moon.intensity=1.3*amb;scene.fog.density=inV?.03:.015;
 moon.position.set(P.x-20,P.y+40,P.z+25);moon.target.position.set(P.x,P.y,P.z);
 if(fr%6==0){slots.sort((a,b)=>a.p.distanceToSquared(cam.position)-b.p.distanceToSquared(cam.position));pool.forEach((l,i)=>{const q=slots[i];l.position.copy(q.p);l.color.copy(q.c);l.userData.q=q})}
 pool.forEach(l=>{const q=l.userData.q;if(q)l.intensity=q.i*(q.f?(Math.random()>.12?.8+.2*Math.random():.15):1)});
 creat.forEach((c,i)=>{c.position.y+=Math.sin(t+i)*.0015;c.rotation.y=t*.3+i});
 anim.forEach(f=>f(t));frontDoor.leaves.forEach(g=>g.rotation.y+=((g.userData.tgt||0)-g.rotation.y)*Math.min(1,dt*2.5));
 for(let i=doors.length-1;i>=0;i--){const d=doors[i];d.position.y+=dt*1.5;if(d.position.y>d.userData.c.y1+3)doors.splice(i,1)}
 if(fr%10==0)objective();
 if(P.virus&&P.z>26&&P.y>-1&&!P.won){P.won=true;document.exitPointerLock();$('ov').innerHTML=STORY.ending();$('ov').style.display='flex';$('ov').onclick=()=>location.reload()}
 POST.render(t)})();
