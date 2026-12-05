/* WORLD: villa (y=0), hive B1 (y=-5), hive B2 (y=-10). Edit coordinates here. */
const M={plaster:mat('plaster',0xb9a88f,.9),brick:mat('brick',0x7a4034,.95),wood:mat('wood',0x5a3a20,.5),marble:mat('tile',0xc9c6bf,.2),
 conc:mat('conc',0x8a9096,.95),floor:mat('conc',0x5b6068,.3),grass:mat('conc',0x23321f,1),
 metal:new THREE.MeshStandardMaterial({color:0x4a5258,metalness:.9,roughness:.4}),fab:new THREE.MeshStandardMaterial({color:0x5a1a1a,roughness:1}),
 case:new THREE.MeshStandardMaterial({color:0xc66a1a,metalness:.6,roughness:.4}),
 glass:new THREE.MeshPhysicalMaterial({color:0x66ffe0,transparent:true,opacity:.22,roughness:.05,side:2,depthWrite:false}),
 flesh:new THREE.MeshStandardMaterial({color:0x9a7b6a,roughness:.7,flatShading:true}),scr:new THREE.MeshBasicMaterial({color:0x33ff99}),
 bark:new THREE.MeshStandardMaterial({color:0x2a1d12,roughness:1}),leaf:new THREE.MeshStandardMaterial({color:0x0b1d10,roughness:1,flatShading:true})};
function B(x,y,z,w,h,d,m,s=1,cast=true){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let i=0;i<24;i++){const f=i>>2;uv.setXY(i,uv.getX(i)*D[f][0]*.5,uv.getY(i)*D[f][1]*.5)}
 const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);
 if(s){o.userData.c={x0:x-w/2,x1:x+w/2,y0:y-h/2,y1:y+h/2,z0:z-d/2,z1:z+d/2,on:true};AABB.push(o.userData.c)}return o}
const F=(x0,z0,x1,z1,yt,th,m)=>B((x0+x1)/2,yt-th/2,(z0+z1)/2,x1-x0,th,z1-z0,m);          // floor slab (top at yt)
const C=(x0,z0,x1,z1,yb,m)=>B((x0+x1)/2,yb+.2,(z0+z1)/2,x1-x0,.4,z1-z0,m,0);              // ceiling (bottom at yb)
function W(a,b,c,d,y,h,gaps,m){const az=a==c,lo=az?Math.min(b,d):Math.min(a,c),hi=az?Math.max(b,d):Math.max(a,c);let cur=lo;
 const seg=(p,q)=>{if(q-p<.05)return;const mid=(p+q)/2,len=q-p;az?B(a,y+h/2,mid,.3,h,len,m):B(mid,y+h/2,b,len,h,.3,m)};
 gaps.sort((p,q)=>p[0]-q[0]).forEach(g=>{seg(cur,g[0]);cur=g[1];const lh=h-2.7,mid=(g[0]+g[1])/2,len=g[1]-g[0];
  if(lh>0.05)az?B(a,y+2.7+lh/2,mid,.3,lh,len,m,0):B(mid,y+2.7+lh/2,b,len,lh,.3,m,0)});seg(cur,hi)}
function slope(y0,z0,y1,z1,w,m){const L=Math.hypot(y1-y0,z1-z0),o=new THREE.Mesh(new THREE.BoxGeometry(w,.3,L),m);o.position.set(0,(y0+y1)/2,(z0+z1)/2);o.rotation.x=Math.atan2(-(y1-y0),z1-z0);o.receiveShadow=true;scene.add(o)}
const stairs=(yTop,zStart)=>{for(let i=0;i<10;i++)B(0,yTop-.5*(i+1)-1.5,zStart-.4-.8*i,4.5,3,.8,M.conc)};  // 10 steps x .5m drop (walkable: step-up <= .55)
const TM=[],creat=[],doors=[],anim=[],grab=[];
function term(x,y,z,id){B(x,y+.5,z,.8,1,.6,M.metal);B(x,y+1.15,z+.32,.6,.35,.05,M.scr,0);TM.push({x,y,z,id});LT(x,y+1.4,z+.6,0x33ff99,6)}
function openDoor(d){d.userData.c.on=false;doors.push(d);noise(d.position.x,d.position.y,d.position.z,6);SND.at('creak',d.position.x,d.position.z)}

/* ---- OUTSIDE ---- */
/* ground slabs are built in villa.js around the footprint */
for(let i=0;i<70;i++){const x=Math.sin(i*91.7)*90,z=Math.cos(i*37.3)*90+20;if(Math.abs(x)<22&&z>-30&&z<60||Math.abs(x)<5)continue;
 const t=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,5,6),M.bark),k=new THREE.Mesh(new THREE.ConeGeometry(2.6,9,7),M.leaf);t.position.set(x,2.5,z);k.position.set(x,8,z);t.castShadow=k.castShadow=true;scene.add(t,k)}
B(0,.04,34,3,.08,34,M.conc,0);LT(3.2,3.6,17.2,0xffc070,45,1);LT(-3.2,3.6,17.2,0xffc070,45,1);

