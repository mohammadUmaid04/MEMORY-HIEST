/* DECOR + HIDING: cobwebs, dust, blood, broken equipment, covered furniture, hiding spots (wardrobes, beds, lockers), access card. */
const HIDE=[],wc=document.createElement('canvas');wc.width=wc.height=128;
{const g=wc.getContext('2d');g.strokeStyle='rgba(220,220,220,.55)';for(let i=0;i<7;i++){g.beginPath();g.moveTo(0,0);g.lineTo(128*Math.cos(i*.22),128*Math.sin(i*.22));g.stroke()}for(let r=20;r<128;r+=22){g.beginPath();g.arc(0,0,r,0,1.57);g.stroke()}}
const wm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(wc),transparent:true,depthWrite:false,side:2});
const web=(x,y,z,ry,s=1.3)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),wm);m.position.set(x,y,z);m.rotation.y=ry;scene.add(m)};
[[-2.8,7,-13.3,0],[2.8,7,-13.3,0],[-10.7,3.2,-13.3,0],[10.7,3.2,13.3,0],[-10.7,7,4.6,Math.PI/2],[2.8,-.7,-12,0],[-2.8,-.7,6,0],[-2.1,-1.3,-30,0],[2.1,-6.3,-72,0],[-7.5,-6.3,-100.3,0]].forEach(a=>web(...a));
const bc=document.createElement('canvas');bc.width=bc.height=128;{const g=bc.getContext('2d');const r=g.createRadialGradient(64,64,4,64,64,60);r.addColorStop(0,'rgba(90,5,5,.95)');r.addColorStop(.6,'rgba(60,4,4,.7)');r.addColorStop(1,'rgba(40,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);for(let i=0;i<14;i++){g.beginPath();g.arc(20+Math.random()*88,20+Math.random()*88,2+Math.random()*7,0,7);g.fill()}}
const bm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(bc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const splat=(x,y,z,s=1.4)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),bm);m.rotation.x=-Math.PI/2;m.rotation.z=Math.random()*6;m.position.set(x,y+.03,z);scene.add(m)};
[[1,0,6,1.8],[-2.3,0,2,.8],[-6,0,-9,1.4],[8,0,-2,1.2],[0,3.6,-6,1.3],[2.5,-3,3,1.4],[-1,-3,-12,1.2],[.4,-5,-47,1.6],[.8,-5,-44,.6],[1.2,-5,-41,.5],[-1,-10,-95,1.6],[-.5,-10,-91,.6],[2,-10,-111,1.8],[-6,-10,-80,1.2]].forEach(a=>splat(...a));
{const n=160,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([(Math.random()-.5)*6,.4+Math.random()*5,(Math.random()-.5)*24],i*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:.03,color:0xbbbbaa,transparent:true,opacity:.5})));anim.push(t=>{for(let i=0;i<n;i++){a[i*3+1]+=Math.sin(t*.5+i)*.0015;a[i*3]+=Math.cos(t*.3+i)*.001}g.attributes.position.needsUpdate=true})}
const sheet=new THREE.MeshStandardMaterial({color:0x8a8a84,roughness:1});for(const[x,y,z,w]of[[-4.5,0,-6.6,1.2],[4.5,0,-6.6,1.2],[-5,3.6,-6,1.2],[5,3.6,-6.5,1.3]])B(x,y+.5,z,w,1,w,sheet,0);   // sheet-covered furniture
B(-5,-9.4,-104,2,.3,1,M.pipe,0).rotation.z=.4;B(-3.4,-4.55,-43.5,.9,.05,.9,M.lab,0).rotation.set(.3,.5,.2);B(-4.8,-4.95,-37.5,1.4,.9,.8,M.lab,0).rotation.z=1.4;    // overturned bench / tipped cabinet
for(let i=0;i<14;i++)B(-5.5+Math.sin(i*5.3)*2,-4.97,-42+Math.cos(i*3.1)*2,.12,.01,.07,M.vialg,0).rotation.y=i;LT(0,-1.6,-60.5,0xff2200,30,1);   // glass shards, warning light
// hiding spots: wardrobes + beds (villa, furniture built in villa.js), lockers (hive)
function spot(x,y,z,ex,ez,eye,kind){HIDE.push({x,y,z,ex,ez,eye,kind})}
spot(10.5,0,0,8.9,0,1.5,'wardrobe');spot(10.5,3.6,5.5,8.9,5.5,1.5,'wardrobe');spot(9,3.6,10,6.6,10,.5,'bed');spot(-9,3.6,0,-6.6,0,.5,'bed');
B(8.3,-3.9,-55.6,.8,2.2,.8,M.pipe);spot(8.3,-5,-55.6,6.6,-55.6,1.5,'locker');B(-8.3,-8.9,-76.5,.8,2.2,.8,M.pipe);spot(-8.3,-10,-76.5,-6.6,-76.5,1.5,'locker');
const nearHide=()=>HIDE.find(h=>!P.hid&&Math.hypot(P.x-h.ex,P.z-h.ez)<1.6&&Math.abs(P.y-h.y)<2);
function toggleHide(){if(P.hid){P.x=P.hid.ex;P.z=P.hid.ez;P.hid=null;$('hide').style.display='none';pnoise(3);return}const h=nearHide();if(!h)return;
 G.seenHide=G.on&&G.st=='CHASE'&&G.d<9?1:0;P.hid=h;P.x=h.x;P.z=h.z;P.y=h.y;P.vx=P.vz=0;$('hide').className=h.kind;$('hide').style.display='block';pnoise(3)}
// access card (needed for Terminal 2)
{const m=B(-8.45,-4.03,-38,.2,.02,.12,new THREE.MeshStandardMaterial({color:0x2a66ff,emissive:0x1a44aa}),0);grab.push({x:-8.45,y:-5,z:-38,on:true,hint:'Take access card',fn:g=>{g.on=false;scene.remove(m);INV.card=1;toast('ACCESS CARD acquired — Terminal 2 will accept it')}})}
