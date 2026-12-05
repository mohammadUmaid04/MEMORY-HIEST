/* POST: cinematic pipeline = HDR render -> SSAO -> bloom -> grade (ACES, chromatic aberration, vignette, film grain). Press G to toggle SSAO if FPS drops. */
const GRADE={uniforms:{tDiffuse:{value:null},t:{value:0},ex:{value:1.35},fx:{value:1}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float t,ex,fx;varying vec2 vUv;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 d=vUv-.5;float r=dot(d,d);vec2 o=d*r*.02*fx;
  vec3 c=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
  c=aces(c*ex);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,.86);
  c=mix(c*vec3(.9,1.,1.1),c,smoothstep(0.,.45,l));          // cold shadows, neutral highlights
  c*=1.-r*1.5*fx;c+=(h(vUv*1100.)-.5)*.05*fx*(1.-l*.6);       // vignette + film grain
  gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`};
const POST={ok:0,
 init(){try{R.outputEncoding=THREE.LinearEncoding;R.toneMapping=THREE.NoToneMapping;cam.far=160;cam.updateProjectionMatrix();
   moon.shadow.mapSize.set(2048,2048);fl.shadow.mapSize.set(1024,1024);
   const w=innerWidth,h=innerHeight,rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat});
   const c=this.c=new THREE.EffectComposer(R,rt);c.addPass(new THREE.RenderPass(scene,cam));
   const s=this.ssao=new THREE.SSAOPass(scene,cam,w,h);s.kernelRadius=.5;s.minDistance=.0003;s.maxDistance=.002;c.addPass(s);   // tune these two if the occlusion looks blotchy
   this.bloom=new THREE.UnrealBloomPass(new THREE.Vector2(w,h),.6,.75,.8);c.addPass(this.bloom);
   this.gr=new THREE.ShaderPass(GRADE);c.addPass(this.gr);this.ok=1;
   addEventListener('resize',()=>c.setSize(innerWidth,innerHeight));
   addEventListener('keydown',e=>{if(e.code=='KeyG'&&P.lock){s.enabled=!s.enabled;toast('SSAO '+(s.enabled?'ON':'OFF'),1500)}})}
  catch(e){console.warn('POST disabled',e);R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;this.ok=0}},
 render(t){if(!this.ok)return R.render(scene,cam);this.gr.uniforms.t.value=t%10;this.gr.uniforms.fx.value=CFG.fx?1:0;this.c.render()}};
POST.init();
