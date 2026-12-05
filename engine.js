/* ENGINE: renderer, physically-based lighting, shadows, light pool. Tune LOOK values here. */
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,400),R=new THREE.WebGLRenderer({antialias:true});
R.setSize(innerWidth,innerHeight);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.3;R.physicallyCorrectLights=true;   // LOOK: exposure
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;document.body.prepend(R.domElement);
scene.background=new THREE.Color(0x04060a);scene.fog=new THREE.FogExp2(0x04060a,.018);cam.rotation.order='YXZ';scene.add(cam);
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});
const AABB=[];                                                                 // collision boxes
const hemi=new THREE.HemisphereLight(0x4a6088,0x0a0c10,.5),moon=new THREE.DirectionalLight(0x8fa8e0,1.3);
moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);{const s=moon.shadow.camera;s.left=s.bottom=-30;s.right=s.top=30;s.near=1;s.far=120}moon.shadow.bias=-.0004;
scene.add(hemi,moon,moon.target);
const fl=new THREE.SpotLight(0xfff2d8,150,30,.55,.6,2);fl.castShadow=true;fl.shadow.mapSize.set(512,512);fl.shadow.bias=-.0005;  // LOOK: flashlight
cam.add(fl,fl.target);fl.target.position.set(0,0,-5);
const slots=[],pool=[];for(let i=0;i<7;i++){const l=new THREE.PointLight(0xffffff,0,18,2);scene.add(l);pool.push(l)}   // 7 real lights follow the player
const LT=(x,y,z,c,i=30,f=0)=>{slots.push({p:new THREE.Vector3(x,y,z),c:new THREE.Color(c),i,f});const b=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:c}));b.position.set(x,y,z);scene.add(b)};
