/* VILLA: duplex mansion (cellar + ground floor + upper floor). Facade modelled on the reference photo; interior kept cramped and creepy.
   Hive entrance = steel door at the end of the cellar corridor. Parts tagged in CP are torn down by collapse.js after the T-Virus is taken. */
M.check=mat('check',0xbdb8ae,.15);M.brass=new THREE.MeshStandardMaterial({color:0xc99a3a,metalness:1,roughness:.3,emissive:0x3a2808});
M.stone=mat('plaster',0x8d96a6,.9);M.slate=new THREE.MeshStandardMaterial({color:0x1a1f27,roughness:.7,metalness:.2});
M.dkg=new THREE.MeshStandardMaterial({color:0x06090e,roughness:.15,metalness:.6,emissive:0x0a1522});M.warm=new THREE.MeshBasicMaterial({color:0xb98a3a});
const CP={roof:[],upper:[],walls:[]},part=(k,fn)=>{const n=scene.children.length;fn();CP[k]=CP[k].concat(scene.children.slice(n))};
const X0=-11,X1=11,Z0=-13.5,Z1=13.5,UY=3.6,BY=-3;
[[-200,-200,X0-.2,200],[X1+.2,-200,200,200],[X0-.2,Z1+.2,X1+.2,200],[X0-.2,-200,X1+.2,Z0-.2]].forEach(a=>F(...a,0,.4,M.grass));   // ground around the footprint
F(-3,-4,3,Z1,.02,.2,M.check);F(-3,Z0,3,-8.8,.02,.2,M.check);F(-3,-8.8,-1.4,-4,.02,.2,M.check);F(1.4,-8.8,3,-4,.02,.2,M.check);   // hall floor with cellar-stair hole
F(X0,Z0,-3,Z1,.02,.2,M.wood);F(3,Z0,X1,Z1,.02,.2,M.wood);F(-3,Z1,3,17.5,.02,.2,M.marble);
// helpers
const tbl=(x,y,z,w,d)=>{B(x,y+.78,z,w,.08,d,M.wood);for(const a of[-1,1])for(const b of[-1,1])B(x+a*(w/2-.08),y+.38,z+b*(d/2-.08),.07,.76,.07,M.wood,0)};
const chr=(x,y,z)=>{B(x,y+.25,z,.45,.5,.45,M.wood);B(x,y+.7,z-.2,.45,.5,.06,M.wood,0)};
const bed=(x,y,z)=>{B(x,y+.5,z,2.2,.14,3.2,M.fab);B(x,y+.62,z-1.3,1.8,.1,.5,M.lab,0);B(x,y+.9,z-1.6,2.2,.8,.1,M.wood);for(const a of[-1,1])for(const b of[-1,1])B(x+a,y+.22,z+b*1.5,.1,.44,.1,M.wood,0)};
const shelf=(x,y,z,w,d)=>{B(x,y+1.1,z,w,2.2,d,M.wood);for(let i=0;i<7;i++)B(x+(w<d?0:(i-3)*.4),y+.5+(i%3)*.6,z+(w<d?(i-3)*.5:0),.3,.3,.3,M.fab,0)};
const sofa=(x,y,z,w)=>{B(x,y+.3,z,w,.6,1.1,M.fab);B(x,y+.9,z+.5,w,.8,.25,M.fab);B(x-w/2+.1,y+.6,z,.2,.5,1.1,M.fab,0);B(x+w/2-.1,y+.6,z,.2,.5,1.1,M.fab,0)};
const lamp=(x,y,z,c=0xffb870)=>{cy(.03,1.2,M.brass,x,y+.6,z);LT(x,y+1.3,z,c,9,1)};
const frame=(x,y,z,w,h,ax)=>{B(x,y,z,ax?.06:w,h,ax?w:.06,M.wood,0);B(x+(ax?(x>0?-.02:.02):0),y,z+(ax?0:(z>0?-.02:.02)),ax?.02:w-.15,h-.15,ax?w-.15:.02,M.pipe,0)};
function win(x,y,z,w,h,lit){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);const a=(geo,m,px,py,pz)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o},gl=lit?M.warm:M.dkg;
 a(new THREE.BoxGeometry(w,h,.1),gl,0,0,0);a(new THREE.CircleGeometry(w/2,14,0,Math.PI),gl,0,h/2,.051);a(new THREE.BoxGeometry(w+.3,.14,.2),M.stone,0,-h/2-.07,.05);
 for(const s of[-1,1])a(new THREE.BoxGeometry(.12,h+.1,.16),M.stone,s*(w/2+.06),0,.04);a(new THREE.BoxGeometry(.05,h,.12),M.pipe,0,0,.03)}
// ---------- EXTERIOR SHELL + PARTITIONS (ground) ----------
part('walls',()=>{
 W(X0,Z1,X1,Z1,0,7.4,[[-1.5,1.5]],M.stone);W(X0,Z0,X1,Z0,0,7.4,[],M.stone);W(X0,Z0,X0,Z1,0,7.4,[],M.stone);W(X1,Z0,X1,Z1,0,7.4,[],M.stone);
 for(const s of[-1,1]){W(s*3,Z0,s*3,Z1,0,3.4,[[8,10],[-1,1],[-10,-8]],M.plaster);W(s*3,4.5,s*X1,4.5,0,3.4,[],M.plaster);W(s*3,-4.5,s*X1,-4.5,0,3.4,[],M.plaster)}
 // facade (visual): wings, central pavilion with pediment, portico columns, balconies, statue
 let wi=0;for(const y of[1.9,UY+1.9])for(const x of[-9,-5.8,5.8,9])win(x,y,Z1+.2,1,1.8,wi++%7==3);
 for(const s of[-1,1]){B(s*3,3.7,14.2,3,7.4,1.1,M.stone,0);win(s*3,1.9,14.78,.9,1.8);win(s*3,5.5,14.78,1,2,s>0)}B(0,5.9,14.2,3,3,1.1,M.stone,0);win(0,5.6,14.78,1.4,2.4);
 const sh=new THREE.Shape([new THREE.Vector2(-4.8,0),new THREE.Vector2(4.8,0),new THREE.Vector2(0,1.9)]),pm=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.2,bevelEnabled:false}),M.stone);pm.position.set(0,7.5,13.6);pm.castShadow=true;scene.add(pm);B(0,7.4,14.2,9.8,.3,1.4,M.stone,0);
 for(const x of[-3.8,-2.2,2.2,3.8])cy(.28,3.5,M.stone,x,1.8,16.8);B(0,3.6,15.8,9.6,.3,3.8,M.stone,0);for(let x=-4.6;x<=4.6;x+=.6)B(x,4.15,17.6,.1,.9,.1,M.stone,0);B(0,4.65,17.6,9.6,.1,.15,M.stone,0);
 for(const x of[-5.5,-8,-10.5])cy(.22,3.5,M.stone,x,1.8,15.8);B(-7.7,3.6,14.9,6.5,.3,2.5,M.stone,0);for(let x=-10.8;x<=-4.6;x+=.6)B(x,4.15,16.1,.1,.9,.1,M.stone,0);B(-7.7,4.65,16.1,6.4,.1,.15,M.stone,0);
 B(14.5,.7,18,1,1.4,1,M.stone,0);cy(.25,1.3,M.stone,14.5,2,18);{const h=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),M.stone);h.position.set(14.5,2.8,18);scene.add(h)}});
// ---------- ROOF (mansard + dormers + chimneys) ----------
part('roof',()=>{const sl=(x,y,z,w,d,rx,rz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,.35,d),M.slate);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=true;scene.add(o)};
 sl(0,8.5,12.2,24.6,3.4,.62,0);sl(0,8.5,-12.2,24.6,3.4,-.62,0);sl(-10,8.5,0,3.4,29,0,.62);sl(10,8.5,0,3.4,29,0,-.62);B(0,9.7,0,17.5,.3,22,M.slate,0);
 for(const x of[-8,-4.5,4.5,8]){B(x,8.9,11.4,1.3,1.3,1.2,M.stone,0);win(x,8.9,12.02,.7,.9);B(x,9.75,11.4,1.6,.2,1.5,M.slate,0)}B(-6,10.4,-4,1,2,1,M.stone,0);B(6,10.4,5,1,2,1,M.stone,0)});
// ---------- FRONT DOOR (click to open) ----------
const frontDoor={open:false,leaves:[-1,1].map(s=>{const m=B(s*.75,1.5,13.45,1.5,3,.12,M.wood),g=new THREE.Group();g.position.set(s*1.5,1.5,13.45);scene.add(g);g.add(m);m.position.set(-s*.75,0,0);g.userData={s,m};return g})};
function frontOpen(){frontDoor.open=true;noise(0,0,13.5,6);SND.at('creak',0,13.5);frontDoor.leaves.forEach(g=>{g.userData.m.userData.c.on=false;g.userData.tgt=-g.userData.s*1.6})}
// ---------- UPPER FLOOR + GRAND STAIRS ----------
part('upper',()=>{
 [[X0,Z0,-1.6,Z1],[1.6,Z0,X1,Z1],[-1.6,Z0,1.6,2],[-1.6,10,1.6,Z1]].forEach(a=>F(...a,UY,.3,M.wood));C(X0,Z0,X1,Z1,7.2,M.plaster);
 for(const s of[-1,1]){W(s*3,Z0,s*3,Z1,3.4,3.8,[[8,10],[-1,1],[-10,-8]],M.plaster);W(s*3,4.5,s*X1,4.5,UY,3.6,[],M.plaster);W(s*3,-4.5,s*X1,-4.5,UY,3.6,[],M.plaster)}
 for(let i=0;i<9;i++)B(0,.2*(i+1),9.55-.89*i,3.2,.4*(i+1),.89,M.wood);
 for(const s of[-1,1]){B(s*1.6,UY+.95,6,.08,.08,8,M.wood,0);for(let z=2.5;z<10;z+=1.2)B(s*1.6,UY+.45,z,.06,.9,.06,M.wood,0);AABB.push({x0:s*1.6-.06,x1:s*1.6+.06,z0:2.2,z1:10,y0:UY,y1:UY+1.1,on:true})}
 B(0,UY+.95,10,3.2,.08,.08,M.wood,0);AABB.push({x0:-1.6,x1:1.6,z0:9.94,z1:10.06,y0:UY,y1:UY+1.1,on:true});
 // master bedroom (right front)
 bed(9,UY,10);B(10.5,UY+1.1,5.5,.8,2.2,1.6,M.wood);B(10.07,UY+1.1,5.5,.02,2,1.5,M.pipe,0);B(7,UY+.45,6.2,1.2,.9,.5,M.wood);lamp(7,UY+.9,6.2);B(7,UY+.03,9,3,.02,2.6,M.rug,0);frame(10.8,UY+2.2,8,.9,1.2,1);
 // bedroom 2 (left mid) + hide bed
 bed(-9,UY,0);B(-6.2,UY+.4,3.6,1.2,.8,.5,M.wood);lamp(-6.2,UY+.8,3.6);frame(-10.8,UY+2.2,-3,.9,1.2,1);
 // nursery (left front): crib, rocking chair, toy chest
 B(-9.8,UY+.45,10.8,1.2,.9,2,M.wood);const rk=new THREE.Group();rk.position.set(-5,UY,12.2);scene.add(rk);{const a=new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.6),M.wood),b=new THREE.Mesh(new THREE.BoxGeometry(.6,.8,.08),M.wood);a.position.y=.4;b.position.set(0,.8,-.28);rk.add(a,b)}anim.push(t=>rk.rotation.z=Math.sin(t*1.2)*.12);
 B(-9.8,UY+.25,6.5,1.2,.5,.7,M.wood);for(let i=0;i<5;i++)B(-7.5+i*.35,UY+.12,8.2+(i%2)*.4,.25,.25,.25,M.fab,0);
 // storage (left back), bathroom (right mid), guest study (right back)
 shelf(-10.5,UY,-9,.5,7);B(-5,UY+.3,-12.2,1,.6,1,M.wood);B(-4,UY+.3,-12.4,.9,.6,.9,M.wood);B(-5,UY+.8,-12.2,.8,.5,.8,M.wood);
 B(9.5,UY+.4,0,1.6,.8,3.2,M.lab);B(7.5,UY+.5,-3.6,.6,1,.6,M.lab);B(7.5,UY+.4,3.6,.5,.8,.5,M.lab,0);
 tbl(8,UY,-11.5,2.2,1);chr(8,UY,-10.4);shelf(10.5,UY,-9,.5,7);
 LT(-7,UY+3,10,0xffb870,18,1);LT(7,UY+3,9,0xffb870,18);LT(0,UY+3,-6,0xffd9a0,16,1);LT(7,UY+3,-10,0xffb870,14,1)});
// ---------- GROUND FLOOR ROOMS ----------
// dining (left front)
tbl(-7,0,11,3,1.4);for(const x of[-8,-7,-6]){chr(x,0,9.8);chr(x,0,12.2)}B(-10.5,.5,11,.7,1,3,M.wood);lamp(-7,.8,11);frame(-10.8,2.2,7,.9,1.2,1);B(-7,.03,11,4,.02,3,M.rug,0);
// kitchen (left mid)
B(-10.5,.45,0,.8,.9,7,M.lab);B(-10.5,.92,0,.85,.05,7.1,M.steel,0);B(-7,.45,-3,1.2,.9,2.2,M.lab);B(-10.4,1,3.9,.8,2,.8,M.lab);cy(.2,.3,M.steel,-10.3,1.05,-1.5);for(let i=0;i<4;i++)cy(.1,.2,M.steel,-10.7,2.3,-2+i*1.2,0,1.57);
// pantry (left back)
shelf(-10.5,0,-9,.5,7);B(-5,.3,-12,1,.6,1,M.wood);B(-4,.3,-12.3,.9,.6,.9,M.wood);cy(.35,.8,M.wood,-6,.4,-12.2);cy(.35,.8,M.wood,-7,.4,-12.4);
// living (right front)
sofa(7,0,12.3,3);B(9.8,.3,9.8,1,.6,1,M.fab);B(7,.2,10.6,1.4,.4,.7,M.wood,0);B(10.6,1,9,.8,2,2.4,M.stone);lamp(10,0,12.6);B(7,.03,10.5,3,.02,2.4,M.rug,0);frame(10.8,2.4,6.5,.9,1.1,1);
// study (right mid) + wardrobe (hiding spot)
tbl(8,0,-3,2.4,1);chr(8,0,-1.9);shelf(7,0,4.1,3,.4);B(10.5,1.1,0,.8,2.2,1.6,M.wood);B(10.07,1.1,0,.02,2,1.5,M.pipe,0);lamp(5.5,.8,-3);
// library (right back)
shelf(10.5,0,-9,.5,7);shelf(7,0,-13.1,6,.4);tbl(7,0,-11.5,2,1);chr(7,0,-10.4);lamp(5,0,-12.5);
// hall: console, portraits, chandelier, rug, banister posts at the cellar hole
B(2.3,.4,13,1.4,.8,.5,M.wood);for(const z of[7,-2,-11]){frame(2.82,2.4,z,1,1.3,1);frame(-2.82,2.4,z+1,1,1.3,1)}B(0,.03,-1,2.4,.02,8,M.rug,0);
for(const z of[-4.1,-8.7])for(const s of[-1,1])B(s*1.45,.55,z,.08,1,.08,M.wood,0);AABB.push({x0:-1.46,x1:-1.34,z0:-8.8,z1:-4,y0:.02,y1:1.1,on:true},{x0:1.34,x1:1.46,z0:-8.8,z1:-4,y0:.02,y1:1.1,on:true},{x0:-1.4,x1:1.4,z0:-8.86,z1:-8.74,y0:.02,y1:1.1,on:true});
[[0,5.3,6],[0,2.7,-11]].forEach(([x,y,z])=>{cy(.02,2,M.steel,x,y+1.1,z);for(const[r,dy]of[[.8,0],[.5,-.3]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.05,8,24),M.brass);t.rotation.x=Math.PI/2;t.position.set(x,y+dy,z);scene.add(t)}LT(x,y-.2,z,0xffc27a,60,1)});
const fan=new THREE.Group();fan.position.set(0,6.9,-1);for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.2,.03,.2),M.wood);b.position.set(Math.cos(i*1.571)*.7,0,-Math.sin(i*1.571)*.7);b.rotation.y=i*1.571;fan.add(b)}scene.add(fan);anim.push(t=>fan.rotation.y=t*.6);
// moonlit window over the foyer + light shafts
{const w=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.4),new THREE.MeshBasicMaterial({color:0x6f8fb8}));w.position.set(0,5.6,13.34);w.rotation.y=Math.PI;scene.add(w);for(let i=-1;i<=1;i++)B(i*.65,5.6,13.3,.05,2.4,.05,M.pipe,0);LT(0,5.3,11.5,0x8fb0ff,35);
 const shM=new THREE.MeshBasicMaterial({color:0x9fb8d8,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:2});for(const dx of[-.8,0,.8]){const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,9),shM);p.position.set(dx,2.6,9.4);p.rotation.x=.6;scene.add(p)}}
for(const[x,z]of[[-5.7,6],[5.7,6]])LT(x,2.6,z,0xffb060,14,1);
for(const[x,z]of[[-7,9],[7,9],[-7,0],[7,0],[-7,-9],[7,-9]])LT(x,3,z,0xffb870,16,x>0&&z<0||x<0&&z==0);
// ---------- CELLAR (y=-3): corridor under the hall, wine cellar, boiler room, hive door ----------
F(-3,-20,3,8,BY,.4,M.floor);F(-9,-4.5,-3,4.5,BY,.4,M.floor);F(3,-4.5,9,4.5,BY,.4,M.floor);
[[-3,-20,3,-8.8],[-3,-4,3,8],[-3,-8.8,-1.4,-4],[1.4,-8.8,3,-4],[-9,-4.5,-3,4.5],[3,-4.5,9,4.5]].forEach(a=>C(...a,-.35,M.conc));
W(-3,-20,-3,8,BY,2.65,[[-1.2,1.2]],M.conc);W(3,-20,3,8,BY,2.65,[[-1.2,1.2]],M.conc);W(-3,8,3,8,BY,2.65,[],M.conc);W(-3,-20,3,-20,BY,2.65,[[-1.5,1.5]],M.conc);
for(const s of[-1,1]){W(s*9,-4.5,s*9,4.5,BY,2.65,[],M.conc);W(s*3,-4.5,s*9,-4.5,BY,2.65,[],M.conc);W(s*3,4.5,s*9,4.5,BY,2.65,[],M.conc)}
for(let i=0;i<6;i++)B(0,-.5*(i+1)-1.5,-4.4-.8*i,2.8,3,.8,M.conc);   // stairs down from the hall
B(-8.5,BY+1,0,.5,2,7,M.wood);for(let i=0;i<10;i++)cy(.05,.3,i%3?M.vialg:M.liq,-8.2,BY+.5+(i%3)*.6,-3+i*.65,0,1.57);cy(.4,.9,M.wood,-5.5,BY+.45,3.2);cy(.4,.9,M.wood,-6.5,BY+.45,3.6);cy(.4,.9,M.wood,-5.6,BY+.45,-3.4);
B(8.5,BY+.3,0,.8,.6,.8,M.wood);B(8.5,BY+.9,0,.7,.6,.7,M.wood);B(8.4,BY+.3,2,.8,.6,.8,M.wood);cy(.6,1.8,M.pipe,6.5,BY+.9,3.2);pipeZ(5,BY+2.3,-4,4,.1);
for(const z of[5,-2,-12,-17])LT(0,-.9,z,0xcfd8ff,14,z==-2||z==-17);LT(-6,-1,0,0xffb870,10,1);LT(6.5,-1,0,0x9fe8ff,10);
// hive entrance (ref. image 3): steel arch + sign + terminal at the end of the cellar corridor
const door1=B(0,BY+1.3,-20,3,2.6,.35,M.metal);for(const s of[-1,1])B(s*1.75,BY+1.4,-19.7,.3,2.8,.5,M.steel,0);
sign('STAIRWELL: LEVEL 1\nHIVE ACCESS',0,BY+2.2,-19.43,2.4);for(const x of[-2.5,2.5]){B(x,BY+2.2,-19.6,.3,.15,.3,M.lab,0);LT(x,BY+2,-19.1,0xbfe4ff,22)}term(2.5,BY,-19.4,1);
// creepy extras: unsettling silhouettes (standing mannequins), toppled chair
for(const[x,y,z,r]of[[0,UY,-12.6,0],[-9.5,BY,-2,1.2],[5.5,0,-6.5,3]]){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=r;scene.add(g);const m=new THREE.MeshStandardMaterial({color:0x0a0a0c,roughness:1});[[0,1.0,0,.25,.9],[0,1.65,0,.12,.0]].forEach((a,i)=>{const o=new THREE.Mesh(i?new THREE.SphereGeometry(.13,8,6):new THREE.CylinderGeometry(.18,.24,.9,8),m);o.position.set(a[0],a[1],a[2]);o.castShadow=true;g.add(o)})}
B(-4.4,.25,-6.3,.45,.5,.45,M.wood,0).rotation.set(1.4,0,.4);
