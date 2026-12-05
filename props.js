/* PROPS: shared materials + reusable objects (pipes, signs, experimental bodies, tubes, T-Virus vials). */
Object.assign(M,{skin:new THREE.MeshStandardMaterial({color:0x8f8c7e,roughness:.5}),wound:new THREE.MeshStandardMaterial({color:0x4a0f0d,roughness:.35}),
 lab:new THREE.MeshStandardMaterial({color:0xd5dbdc,roughness:.3,metalness:.2}),steel:new THREE.MeshStandardMaterial({color:0x9aa4a9,metalness:1,roughness:.25}),
 pipe:new THREE.MeshStandardMaterial({color:0x2a3034,metalness:.7,roughness:.5}),liq:new THREE.MeshStandardMaterial({color:0x66ffcc,emissive:0x1a8a66,transparent:true,opacity:.35,depthWrite:false}),
 green:new THREE.MeshStandardMaterial({color:0x66ff22,emissive:0x2f9a0c,roughness:.25}),blue:new THREE.MeshStandardMaterial({color:0x2a5cff,emissive:0x0c2f9a,roughness:.25}),
 vialg:new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.15,roughness:0,side:2,depthWrite:false}),laser:new THREE.MeshBasicMaterial({color:0xff2222}),
 foam:new THREE.MeshStandardMaterial({color:0x1c1f22,roughness:1}),grate:mat('tile',0x30363a,.5),rug:new THREE.MeshStandardMaterial({color:0x3a0d10,roughness:1})});
const cy=(r,h,m,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=true;scene.add(o);return o};
const pipeZ=(x,y,z0,z1,r=.12)=>cy(r,Math.abs(z1-z0),M.pipe,x,y,(z0+z1)/2,Math.PI/2);
function sign(t,x,y,z,w=2.6){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#1b2226';g.fillRect(0,0,512,128);g.strokeStyle='#6a7a80';g.lineWidth=6;g.strokeRect(3,3,506,122);
 g.fillStyle='#cfe0e6';g.font='bold 38px sans-serif';g.textAlign='center';t.split('\n').forEach((l,i,A)=>g.fillText(l,256,72+(i-(A.length-1)/2)*46));
 const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshStandardMaterial({map:tx,emissive:0x1a2226,roughness:.6}));m.position.set(x,y,z);scene.add(m)}
/* EXPERIMENTAL SUBJECT: anatomical body (lathe-capsule limbs, veined/mottled skin, wet clearcoat, slack jaw, sunken eyes, wounds, IV lines).
   For true photoreal, drop a CC0 human model at models/subject.glb (needs a local web server): it replaces this procedural body automatically. */
const skinTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#b99b8d';g.fillRect(0,0,256,256);
 for(let i=0;i<260;i++){g.fillStyle=`rgba(${120+Math.random()*70|0},${60+Math.random()*40|0},${60+Math.random()*40|0},.07)`;g.beginPath();g.arc(Math.random()*256,Math.random()*256,4+Math.random()*22,0,7);g.fill()}
 for(let i=0;i<6;i++){g.fillStyle='rgba(60,70,40,.12)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,10+Math.random()*25,0,7);g.fill()}
 g.strokeStyle='rgba(70,90,150,.4)';g.lineWidth=1.3;for(let i=0;i<30;i++){let x=Math.random()*256,y=Math.random()*256;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){x+=(Math.random()-.4)*14;y+=(Math.random()-.5)*14;g.lineTo(x,y)}g.stroke()}
 for(let i=0;i<6000;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.09})`;g.fillRect(Math.random()*256,Math.random()*256,1,1)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t})();
M.skin2=new THREE.MeshPhysicalMaterial({map:skinTex,bumpMap:skinTex,bumpScale:.8,roughness:.42,clearcoat:.55,clearcoatRoughness:.22,emissive:0x140808});
const cap=(r0,r1,L)=>{const p=[];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;p.push(new THREE.Vector2(Math.sin(a)*r0,-L/2-Math.cos(a)*r0))}for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;p.push(new THREE.Vector2(Math.cos(a)*r1,L/2+Math.sin(a)*r1))}return new THREE.LatheGeometry(p,16)};
function body(x,y,z){const g=new THREE.Group(),pr=new THREE.Group();g.add(pr);   // pr = procedural parts
 const add=(p,geo,m,px,py,pz,rx=0,ry=0,rz=0,sc)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);o.rotation.set(rx,ry,rz);if(sc)o.scale.set(...sc);o.castShadow=true;p.add(o);return o},S=M.skin2;
 add(pr,cap(.17,.21,.45),S,0,.1,0,0,0,0,[1,1,.72]);add(pr,cap(.2,.17,.2),S,0,-.3,0,0,0,0,[1,1,.75]);add(pr,cap(.05,.06,.1),S,0,.72,.02);   // chest+abdomen, pelvis, neck
 const head=new THREE.Group();head.position.set(0,.9,.05);head.rotation.x=.38;pr.add(head);add(head,new THREE.SphereGeometry(.105,20,16),S,0,0,0,0,0,0,[.9,1.18,1]);
 add(head,new THREE.SphereGeometry(.07,12,10),S,0,-.08,.035,0,0,0,[.85,.7,.9]);add(head,new THREE.ConeGeometry(.02,.07,8),S,0,-.01,.105,1.6);   // jaw, nose
 for(const k of[-1,1]){add(head,new THREE.SphereGeometry(.03,10,8),M.wound,k*.04,.025,.095,0,0,0,[1.1,.7,.5]);add(head,new THREE.SphereGeometry(.014,8,6),M.lab,k*.04,.022,.108);add(head,new THREE.SphereGeometry(.02,8,6),S,k*.108,0,0,0,0,0,[.4,1,.7])}
 add(head,new THREE.BoxGeometry(.05,.008,.01),M.wound,0,-.085,.1);add(head,cy2(.012,.2),M.pipe,0,-.09,.13,1.2);
 const arm=s=>{const a=new THREE.Group();a.position.set(s*.27,.55,0);a.rotation.z=s*.28;pr.add(a);add(a,cap(.05,.04,.3),S,0,-.2,0);const f=new THREE.Group();f.position.set(0,-.4,0);f.rotation.set(-.3,0,s*.1);a.add(f);add(f,cap(.04,.03,.26),S,0,-.17,0);
  const h=add(f,new THREE.BoxGeometry(.07,.1,.03),S,0,-.38,0);for(let i=0;i<4;i++)add(f,cap(.01,.009,.06),S,(i-1.5)*.017,-.47,0,.2);return a};
 const aL=arm(-1),aR=arm(1);
 const leg=s=>{const l=new THREE.Group();l.position.set(s*.1,-.38,0);l.rotation.z=s*.05;pr.add(l);add(l,cap(.085,.065,.42),S,0,-.25,0);const k=new THREE.Group();k.position.set(0,-.5,0);k.rotation.x=.18;l.add(k);add(k,cap(.06,.042,.4),S,0,-.25,0);add(k,new THREE.BoxGeometry(.08,.04,.2),S,0,-.52,.05,.5);return l};leg(-1);leg(1);
 for(const[px,py,pz,sx,sy]of[[.09,.2,.13,.07,.05],[-.1,.02,.13,.05,.09],[.12,.4,.1,.04,.04],[-.06,-.28,.12,.06,.04]])add(pr,new THREE.SphereGeometry(1,10,8),M.wound,px,py,pz,0,0,0,[sx,sy,.02]);   // wounds
 for(const[px,py,pz,rz]of[[0,.25,.18,.4],[.07,-.05,.16,-.3]]){add(pr,cy2(.01,1.4),M.pipe,px,py+.7,pz,0,0,rz*.2)}add(pr,cy2(.012,1.3),M.pipe,0,1.55,.1);   // IV lines up to the cap
 pr.scale.setScalar(.82);g.position.set(x,y+1.55,z);g.rotation.z=.06;scene.add(g);creat.push(g);anim.push(t=>{const w=Math.sin(t*.7+x*3+z)*.08;aL.rotation.x=w;aR.rotation.x=-w;head.rotation.x=.38+w*.4});
 if(THREE.GLTFLoader)try{new THREE.GLTFLoader().load('models/subject.glb',gl=>{const m=gl.scene,bx=new THREE.Box3().setFromObject(m),s=1.8/(bx.max.y-bx.min.y);m.scale.setScalar(s);m.position.y=-.9-bx.min.y*s;m.traverse(o=>{if(o.isMesh)o.castShadow=true});pr.visible=false;g.add(m)},undefined,()=>{})}catch(e){}}
function cy2(r,h){return new THREE.CylinderGeometry(r,r,h,8)}
function bubbles(x,y,z){const n=24,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([x+(Math.random()-.5)*.9,y+.3+Math.random()*2.6,z+(Math.random()-.5)*.9],i*3);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:.04,color:0xcffff0,transparent:true,opacity:.7})));
 anim.push(()=>{for(let i=0;i<n;i++){a[i*3+1]+=.01+(i%5)*.002;if(a[i*3+1]>y+2.9)a[i*3+1]=y+.3}g.attributes.position.needsUpdate=true})}
function tube(x,y,z){const gl=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,2.8,24,1,true),M.glass);gl.position.set(x,y+1.6,z);scene.add(gl);
 const lq=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,2.6,20),M.liq);lq.position.set(x,y+1.6,z);scene.add(lq);
 B(x,y+.1,z,1.6,.2,1.6,M.steel);B(x,y+3.1,z,1.6,.3,1.6,M.steel,0);cy(.06,.9,M.pipe,x,y+3.55,z);body(x,y,z);bubbles(x,y,z);LT(x,y+2.2,z,0x40ffd0,10)}
function vial(m){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.34,16,1,true),M.vialg));   // T-Virus vial: glass tube, silver caps, helix, white rods (ref. image 2)
 for(const d of[.19,-.19]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.07,16),M.steel);c.position.y=d;g.add(c)}
 for(let k=0;k<2;k++)for(let i=0;i<40;i++){const a=i*.35+k*Math.PI,s=new THREE.Mesh(new THREE.SphereGeometry(.014,6,5),m);s.position.set(Math.cos(a)*.032,-.15+i*.0075,Math.sin(a)*.032);g.add(s)}
 for(const k of[-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.32),M.lab);r.position.set(k*.045,0,0);g.add(r)}return g}
