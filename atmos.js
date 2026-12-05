/* ATMOS: reflection environment, rainy wet courtyard + fountain + lamps (ref. image 1), infested flesh tunnels (ref. image 3), volumetric flashlight beam. */
// ---- dark reflection environment (wet floors / metal pick up faint window + moon glints) ----
{const es=new THREE.Scene(),cv=document.createElement('canvas');cv.width=8;cv.height=256;const g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#1c2740');gr.addColorStop(.5,'#0a0e16');gr.addColorStop(1,'#020304');g.fillStyle=gr;g.fillRect(0,0,8,256);
 const sk=new THREE.Mesh(new THREE.SphereGeometry(50,16,12),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.BackSide}));es.add(sk);
 for(const[x,y,z,c]of[[30,30,20,0xbcd0ff],[-20,10,40,0xffb060],[0,6,-40,0xff6040],[25,8,-20,0x80a0ff]]){const m=new THREE.Mesh(new THREE.SphereGeometry(3,8,6),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);es.add(m)}
 const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(es,.04).texture;pm.dispose()}
// ---- wet courtyard (stone, glossy, puddle-like) ----
const wet=mat('tile',0x1b2025,.1);wet.metalness=.15;wet.envMapIntensity=1.5;
B(0,.06,47,44,.02,52,wet,0);B(0,.07,70,300,.02,40,wet,0,false);
// ---- fountain (left of the path, as in the reference) ----
{const fx=-11,fz=36,st=M.conc,add=(geo,m,y,x=fx,z=fz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;scene.add(o);return o};
 add(new THREE.CylinderGeometry(3,3.2,.9,32),st,.45);const wt=add(new THREE.CylinderGeometry(2.8,2.8,.05,32),new THREE.MeshStandardMaterial({color:0x0a1218,roughness:.02,metalness:.3,envMapIntensity:2}),.82);
 add(new THREE.CylinderGeometry(.35,.5,2.4,14),st,1.8);add(new THREE.CylinderGeometry(1.5,.5,.5,24),st,2.7);add(new THREE.CylinderGeometry(1.4,1.4,.05,24),wt.material,2.96);
 add(new THREE.CylinderGeometry(.15,.25,1.2,10),st,3.5);add(new THREE.SphereGeometry(.25,12,10),st,4.25);
 AABB.push({x0:fx-3.1,x1:fx+3.1,z0:fz-3.1,z1:fz+3.1,y0:0,y1:.9,on:true});
 const n=140,a=new Float32Array(n*3),ph=Float32Array.from({length:n},()=>Math.random()*6.28),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:.05,color:0xaac8e0,transparent:true,opacity:.6,depthWrite:false})));
 anim.push(t=>{for(let i=0;i<n;i++){const u=(t*.8+ph[i])%1,r=.2+u*1.3,an=ph[i]*9;a[i*3]=fx+Math.cos(an)*r;a[i*3+1]=3.0+Math.sin(u*3.14)*.7-u*u*2.1;a[i*3+2]=fz+Math.sin(an)*r}g.attributes.position.needsUpdate=true})}
// ---- courtyard lamp posts (warm, flickering) ----
for(const z of[24,31,40,50,58])for(const s of[-1,1]){const x=s*4.2;cy(.06,3.4,M.pipe,x,1.7,z);cy(.2,.5,M.brass,x,3.55,z);LT(x,3.7,z,0xffb060,z<30?30:22,1)}
// ---- infested hive: rib cages + glistening flesh growths ----
const fleshM=new THREE.MeshPhysicalMaterial({color:0x4d1515,roughness:.5,clearcoat:1,clearcoatRoughness:.12,emissive:0x1c0404,bumpMap:wet.map,bumpScale:3});
const lump=(geo,amp,f)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+amp*(Math.sin(x*f)+Math.sin(y*f*1.3+1)+Math.sin(z*f*.7+2))/3;p.setXYZ(i,x*k,y*k,z*k)}geo.computeVertexNormals();return geo};
function infest(y,zs,dens){const clearD=z=>zs[1].some(c=>Math.abs(z-c)<2.4);
 for(let z=zs[0][0];z>zs[0][1];z-=3.1){if(clearD(z))continue;const r=new THREE.Mesh(lump(new THREE.TorusGeometry(2.05,.15+Math.random()*.08,10,30),.35,5+Math.random()*4),fleshM);r.position.set(0,y+2,z);r.castShadow=true;scene.add(r)}
 for(let i=0;i<dens;i++){const z=zs[0][0]-Math.random()*(zs[0][0]-zs[0][1]);if(clearD(z))continue;const s=Math.random()<.5?-1:1,m=new THREE.Mesh(lump(new THREE.IcosahedronGeometry(.45,2),.45,3+Math.random()*3),fleshM),h=Math.random();
  m.position.set(s*2.15,y+.3+h*3.4,z);m.scale.set(.5,.5+Math.random()*.9,.5+Math.random()*1.3);scene.add(m)}}
infest(-5,[[-30,-61],[-40,-52]],70);infest(-10,[[-72,-99],[-80,-90]],130);
for(let z=-36;z>-60;z-=12)LT(0,-1.6,z,0xff2a1a,9,1);
// ---- rain + hive fog tint ----
{const n=1800,a=new Float32Array(n*6),X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 for(let i=0;i<n;i++){X[i]=(Math.random()-.5)*50;Z[i]=(Math.random()-.5)*50;Y[i]=Math.random()*20}
 const rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x9fb4d0,transparent:true,opacity:.3,depthWrite:false}));rain.frustumCulled=false;scene.add(rain);
 let lt=0;const col=new THREE.Color();
 anim.push(t=>{const dt=lt?Math.min(.1,t-lt):0;lt=t;const out=P.y>-1&&!(Math.abs(P.x)<11.5&&Math.abs(P.z)<14);rain.visible=out;
  if(out)for(let i=0;i<n;i++){Y[i]-=dt*22;if(Y[i]<0)Y[i]+=20;const x=P.x+X[i],z=P.z+Z[i],y=P.y+Y[i];a.set([x,y,z,x-.03,y+.5,z-.02],i*6)}g.attributes.position.needsUpdate=true;
  if(S.esc<=0){col.set(P.y<-8?0x120405:P.y<-3.5?0x070a0e:0x04060a);scene.fog.color.lerp(col,.03)}})}
// ---- volumetric flashlight beam (additive cone, depth-tested against walls) ----
{const cg=new THREE.ConeGeometry(4,9,28,1,true);cg.translate(0,-4.5,0);const b=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:0xfff0d0,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:2}));
 b.rotation.x=Math.PI/2;b.position.set(0,-.05,-.1);cam.add(b);anim.push(()=>{b.visible=fl.visible&&CFG.fx;b.material.opacity=.05*clamp(S.bat/25,.2,1)})}
