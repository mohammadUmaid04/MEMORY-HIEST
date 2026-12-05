/* HAND: first-person arm + torch. The torch is a real light parent: the beam lags behind your view on turns (spring physics),
   bobs while walking, drops when you sprint, pulls back from walls, kicks on jump/landing and flicks when toggled. */
const HAND=(()=>{const g=new THREE.Group(),t=new THREE.Group(),V=(x,y,z)=>new THREE.Vector3(x,y,z);g.add(t);
 const sk=new THREE.MeshStandardMaterial({color:0xc4977f,roughness:.55,emissive:0x2a120c}),cl=new THREE.MeshStandardMaterial({color:0x1c2226,roughness:.9,emissive:0x050708}),
  mt=new THREE.MeshStandardMaterial({color:0x202325,metalness:.85,roughness:.35,emissive:0x060606}),ln=new THREE.MeshBasicMaterial({color:0xfff2cc});
 const add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);t.add(o);return o},cyl=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,14);
 const limb=(a,b,r0,r1,m)=>{const A=V(...a),Bv=V(...b),d=Bv.clone().sub(A),o=new THREE.Mesh(cyl(r1,r0,d.length()),m);o.position.copy(A.clone().add(Bv).multiplyScalar(.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());t.add(o)};
 add(cyl(.03,.03,.26),mt,0,0,-.06,Math.PI/2);add(cyl(.047,.034,.09),mt,0,0,-.2,Math.PI/2);for(const z of[-.1,0,.05])add(cyl(.0325,.0325,.012),mt,0,0,z,Math.PI/2);
 add(new THREE.CircleGeometry(.041,20),ln,0,0,-.2455,0,Math.PI);add(new THREE.TorusGeometry(.044,.004,6,20),mt,0,0,-.246);
 for(let i=0;i<4;i++)add(new THREE.TorusGeometry(.036,.0105,6,12,Math.PI*1.3),sk,0,0,.03-i*.022,0,0,Math.PI*.8);          // fingers wrapped round the barrel
 add(new THREE.BoxGeometry(.045,.07,.1),sk,.047,-.01,-.003);add(cyl(.011,.0095,.08),sk,.012,.042,-.055,Math.PI/2,0,.15);   // palm, thumb
 limb([.05,-.01,.06],[.3,-.22,.55],.034,.042,sk);limb([.11,-.07,.17],[.34,-.25,.62],.05,.058,cl);                          // wrist/forearm + jacket sleeve
 t.rotation.set(.04,.033,0);fl.position.set(0,0,-.2);fl.target.position.set(0,0,-6);t.add(fl,fl.target);                    // light now lives in the hand
 const hl=new THREE.PointLight(0xfff0d0,0,1.1,2);hl.position.set(0,.06,-.05);t.add(hl);cam.add(g);
 const st={x:[0,0],y:[0,0],z:[0,0],rx:[0,0],ry:[0,0],rz:[0,0]},sp=(k,tg,dt)=>{const s=st[k];s[1]+=((tg-s[0])*110-s[1]*11)*dt;s[0]+=s[1]*dt};
 let lt=0,py=0,pp=0,pg=1;
 addEventListener('keydown',e=>{if(e.code=='KeyF'&&P.lock&&!P.dead){st.rx[1]+=2.5;SND.tone(1500,.04,'square',.06)}});
 anim.push(tm=>{const dt=lt?Math.min(.05,tm-lt):0;lt=tm;if(!dt)return;g.visible=!P.dead&&!P.hid;if(!g.visible)return;
  const dy=ad(P.yaw,py),dp=P.pitch-pp;py=P.yaw;pp=P.pitch;st.ry[1]-=dy*26;st.x[1]-=dy*1.6;st.rx[1]-=dp*22;st.y[1]-=dp*1.2;      // inertia from looking around
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),side=P.vx*Math.cos(P.yaw)-P.vz*Math.sin(P.yaw),spd=Math.hypot(P.vx,P.vz)/3.2,run=K.ShiftLeft&&spd>.7&&!S.tired&&!P.crouch,
   b1=P.gr?Math.sin(P.bob):0,b2=P.gr?Math.sin(P.bob*2):0;let c=0;for(const d of[.45,.8])if(hit(P.x+fx*d,P.y,P.z+fz*d))c=Math.max(c,d<.5?1:.55);   // wall ahead -> lower + pull back
  if(P.gr&&!pg)st.y[1]-=1.4;pg=P.gr;
  sp('x',-side*.006+Math.cos(P.bob)*.008*spd+c*.05,dt);sp('y',b2*.011*spd-(run?.05:0)-(P.crouch?.02:0)-c*.07+(P.gr?0:P.vy*.006),dt);sp('z',c*.16,dt);
  sp('rx',(run?.32:0)+c*.9+(P.gr?0:-P.vy*.02),dt);sp('ry',0,dt);sp('rz',-side*.03+b1*.02*spd,dt);
  g.position.set(.2+st.x[0],-.24+st.y[0],-.4+st.z[0]);g.rotation.set(st.rx[0],st.ry[0],st.rz[0]);
  ln.color.setHex(fl.visible?0xfff2cc:0x222426);hl.intensity=fl.visible?.25*clamp(S.bat/25,.2,1):0});
 return{g,t}})();
