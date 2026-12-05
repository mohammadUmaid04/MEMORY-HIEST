/* HIVE: B1 real laboratory level (y=-5), B2 experiment level (y=-10). Corridor style = ref. image 3. */
const blu=new THREE.MeshBasicMaterial({color:0x2ac8ff}),grn=new THREE.MeshBasicMaterial({color:0x33ff88});
function dress(y,z0,z1){pipeZ(-1.5,y+3.65,z0,z1,.13);pipeZ(-1.1,y+3.7,z0,z1,.07);pipeZ(1.4,y+3.7,z0,z1,.15);pipeZ(-2.05,y+2.9,z0,z1,.05);pipeZ(2.05,y+2.6,z0,z1,.05);
 B(0,y+3.85,(z0+z1)/2,.9,.08,z0-z1,M.pipe,0);for(let z=z0;z>z1;z-=.8)B(0,y+3.8,z,.9,.04,.05,M.pipe,0);
 for(let z=z0-3,i=0;z>z1;z-=7,i++){const s=i%2?-1:1,c=i%2?0x2ac8ff:0x33ff88;B(s*2.15,y+2.6,z,.08,.12,.9,i%2?blu:grn,0);LT(s*1.8,y+2.5,z,c,14);B(-s*2.2,y+1.7,z-2,.12,.7,.5,M.pipe,0);B(s*2.2,y+2.2,z-3,.05,.5,.3,blu,0)}}
function labGear(y,cx,zc,s,xo){B(xo-s*.55,y+.45,zc,.8,.9,6.4,M.lab);B(xo-s*.55,y+.93,zc,.85,.05,6.5,M.steel,0);B(cx,y+.45,zc-.5,1.2,.9,3,M.lab);B(cx,y+.93,zc-.5,1.3,.05,3.1,M.steel,0);
 for(const z of[-1.6,-.2])B(cx,y+1.25,zc+z,.6,.4,.05,M.scr,0);cy(.05,.3,M.pipe,cx,y+1.1,zc+.8);cy(.25,.25,M.steel,cx,y+1.07,zc-1.8);
 for(let i=0;i<7;i++){cy(.06,.18,M.vialg,xo-s*.5,y+1.05,zc-2.8+i*.8);cy(.045,.08,i%2?M.green:M.blue,xo-s*.5,y+1.0,zc-2.8+i*.8)}
 B(xo-s*.2,y+2,zc,.3,.04,6,M.lab,0);B(xo-s*.2,y+2.6,zc,.3,.04,6,M.lab,0);for(let i=0;i<10;i++)cy(.05,.22,i%3?M.vialg:M.liq,xo-s*.2,y+2.13,zc-2.7+i*.6);
 B(xo-s*.5,y+1,zc+3.4,.8,2,.7,M.lab);B(cx,y+.4,zc+1.7,.5,.8,.5,M.pipe);LT(cx,y+3.7,zc,0xdff4ff,34)}
function room(y,xi,xo,zc,lab){const s=Math.sign(xo),cx=(xi+xo)/2,a=Math.min(xi,xo),b=Math.max(xi,xo);
 W(xo,zc-4,xo,zc+4,y,4,[],M.conc);W(xi,zc-4,xo,zc-4,y,4,[],M.conc);W(xi,zc+4,xo,zc+4,y,4,[],M.conc);F(a,zc-4,b,zc+4,y,.4,M.floor);C(a,zc-4,b,zc+4,y+4,M.conc);
 for(const d of[-1.7,1.7])B(xi,y+1.4,zc+d,.4,2.8,.18,M.pipe,0);B(xi,y+2.85,zc,.4,.18,3.6,M.pipe,0);B(xi-s*.3,y+3.2,zc-2.1,.1,.2,.5,grn,0);LT(xi-s*.5,y+3.1,zc-2.1,0x33ff88,12);
 if(lab)labGear(y,cx,zc,s,xo);else{tube(cx,y,zc-2);tube(cx,y,zc+2);B(xo-s*.5,y+.45,zc,.8,.9,6,M.pipe);LT(cx,y+3.7,zc,0x9fe8ff,14,1)}}
// stairwell from villa
for(let i=0;i<4;i++)B(0,-3-.5*(i+1)-1.5,-20.4-.8*i,4.5,3,.8,M.conc);F(-2.25,-28,2.25,-23.2,-5,.4,M.floor);W(-2.25,-28,-2.25,-20,-5,4.65,[],M.conc);W(2.25,-28,2.25,-20,-5,4.65,[],M.conc);C(-2.25,-28,2.25,-20,-.35,M.conc);LT(0,-1.2,-24,0xbfe4ff,24);pipeZ(-2,-.8,-20,-28,.05);
// B1: lab level
F(-2.25,-62.2,2.25,-28,-5,.4,M.floor);C(-2.25,-62,2.25,-28,-1,M.conc);W(-2.25,-28,-2.25,-62,-5,4,[[-41.6,-38.4]],M.conc);W(2.25,-28,2.25,-62,-5,4,[[-53.6,-50.4]],M.conc);
room(-5,-2.25,-9,-40,1);room(-5,2.25,9,-52,1);dress(-5,-29,-62);B(0,-4.97,-30,4.5,.04,3,M.grate,0);
for(let i=0;i<4;i++)B(0,-4.6+i*.35,-58,4.3,.03,.03,M.laser,0);const lk=new THREE.Mesh(new THREE.TorusGeometry(.35,.05,8,20),M.steel);lk.position.set(-2.15,-2.9,-59);lk.rotation.y=Math.PI/2;scene.add(lk);
for(let i=0;i<10;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.03,6,5),i%2?blu:grn);l.position.set(-2.12,-2.9+Math.sin(i*.63)*.3,-59+Math.cos(i*.63)*.3);scene.add(l)}
const door2=B(0,-3,-62,4.5,4,.35,M.metal);sign('STAIRWELL: LEVEL 3\nDEEP CORE',0,-1.6,-61.8,3);term(1.6,-5,-60.6,2);
// B2: experiment level
stairs(-5,-62.2);W(-2.25,-62,-2.25,-70.2,-10,9,[],M.conc);W(2.25,-62,2.25,-70.2,-10,9,[],M.conc);slope(-1,-62,-6,-70.2,4.8,M.conc);
F(-2.25,-100,2.25,-70.2,-10,.4,M.floor);C(-2.25,-100,2.25,-70.2,-6,M.conc);W(-2.25,-70.2,-2.25,-100,-10,4,[[-81.6,-78.4]],M.conc);W(2.25,-70.2,2.25,-100,-10,4,[[-91.6,-88.4]],M.conc);
room(-10,-2.25,-9,-80,0);room(-10,2.25,9,-90,0);dress(-10,-71,-100);for(let z=-74,i=0;z>-100;z-=7,i++)LT(0,-6.6,z,0xff3a2a,18,1);
// main office
W(-8,-100,8,-100,-10,4,[[-1.5,1.5]],M.conc);W(-8,-100,-8,-112,-10,4,[],M.conc);W(8,-100,8,-112,-10,4,[],M.conc);W(-8,-112,8,-112,-10,4,[],M.conc);
F(-8,-112,8,-100,-10,.4,M.wood);C(-8,-112,8,-100,-6,M.plaster);LT(0,-6.6,-106,0xffe0b0,40);LT(-5,-6.6,-108,0xffe0b0,22);
B(0,-9.55,-109,3,.9,1.2,M.wood);B(-6,-9,-109,1.2,2,.6,M.wood);B(6,-9,-109,1.2,2,.6,M.wood);B(-5,-9.6,-104,2,.8,1,M.pipe);B(0,-9.6,-107.2,.7,.8,.7,M.pipe);term(3.2,-10,-107.5,3);
// T-Virus briefcase (opens after question 3; grab it with E)
B(0,-9,-109,.9,.2,.6,M.case,0);B(0,-8.89,-109,.82,.02,.52,M.foam,0);
const lid=new THREE.Group();lid.position.set(0,-8.86,-109.3);scene.add(lid);{const lm=B(0,0,0,.9,.06,.6,M.case,0);lid.add(lm);lm.position.set(0,0,.3)}
const vials=new THREE.Group();[[M.green,-.2],[M.blue,.2]].forEach(([m,x])=>{const v=vial(m);v.rotation.z=Math.PI/2;v.position.set(x,-8.8,-109);vials.add(v)});vials.visible=false;scene.add(vials);LT(0,-8.3,-108.6,0x6aa8ff,6);
grab.push({x:0,y:-10,z:-109,on:false,hint:'Grab the T-Virus',fn:()=>takeVirus()});let caseOpen=0;
function openCase(){caseOpen=1;grab[0].on=true;vials.visible=true;toast('LOCKER OPEN — the briefcase unlatches. The T-Virus is inside.',5000)}
anim.push(()=>{if(caseOpen)lid.rotation.x+=(-1.85-lid.rotation.x)*.05});
function takeVirus(){scene.remove(vials);grab[0].on=false;const h=new THREE.Group();[M.green,M.blue].forEach((m,i)=>{const v=vial(m);v.position.x=i*.1;v.rotation.z=.35;h.add(v)});
 h.position.set(.28,-.26,-.55);h.scale.setScalar(1.3);cam.add(h);P.virus=true;INV.virus=1;toast('T-VIRUS COLLECTED — EVACUATE THE VILLA!',6000);STORY.escape()}
