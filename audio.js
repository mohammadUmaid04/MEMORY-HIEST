/* AUDIO: Web Audio only (no asset files, so nothing can fail to load). Created after the first click. */
const SND={c:null,m:null,nb:null,v:.8,tmr:8,
 init(){if(this.c)return;try{const C=this.c=new(window.AudioContext||window.webkitAudioContext)();this.m=C.createGain();this.m.gain.value=this.v;this.m.connect(C.destination);
  for(const f of[43,43.7]){const o=C.createOscillator(),g=C.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(this.m);o.start()}
  const nb=this.nb=C.createBuffer(1,C.sampleRate*2,C.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const w=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();w.buffer=nb;w.loop=true;f.type='lowpass';f.frequency.value=300;g.gain.value=.05;w.connect(f).connect(g).connect(this.m);w.start()}catch(e){this.c=null}},
 setVol(v){this.v=+v;if(this.m)this.m.gain.value=this.v},
 out(pan,vol){const C=this.c,g=C.createGain();g.gain.value=vol;if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);p.connect(this.m)}else g.connect(this.m);return g},
 burst(dur,ft,fq,vol,pan=0){if(!this.c)return;const C=this.c,s=C.createBufferSource(),f=C.createBiquadFilter(),g=this.out(pan,vol);s.buffer=this.nb;f.type=ft;f.frequency.value=fq;s.connect(f);f.connect(g);
  g.gain.setValueAtTime(vol,C.currentTime);g.gain.exponentialRampToValueAtTime(.001,C.currentTime+dur);s.start(0,Math.random());s.stop(C.currentTime+dur)},
 tone(fr,dur,type,vol,pan=0,to=fr){if(!this.c)return;const C=this.c,o=C.createOscillator(),g=this.out(pan,vol);o.type=type;o.frequency.setValueAtTime(fr,C.currentTime);o.frequency.exponentialRampToValueAtTime(to,C.currentTime+dur);
  g.gain.setValueAtTime(vol,C.currentTime);g.gain.exponentialRampToValueAtTime(.001,C.currentTime+dur);o.connect(g);o.start();o.stop(C.currentTime+dur)},
 thump(){this.tone(55,.25,'sine',.5)},
 sting(v=1){this.tone(90,1.2,'sawtooth',.35*v,0,40);this.burst(1,'highpass',3000,.25*v)},
 at(k,x,z){if(!this.c)return;const ax=x-P.x,az=z-P.z,d=Math.hypot(ax,az)||1,g=clamp(1-d/20,0,1);if(g<.03)return;const pan=(ax*Math.cos(P.yaw)-az*Math.sin(P.yaw))/d;   // positional sound: distance gain + stereo pan
  if(k=='step')this.burst(.12,'lowpass',260,.9*g,pan);else if(k=='breath')this.burst(.9,'bandpass',600,.3*g,pan);else if(k=='creak')this.tone(200,1,'sawtooth',.12*g,pan,70);else this.burst(.9,'bandpass',2200,.5*g,pan)},
 ambTick(dt){this.tmr-=dt;if(this.tmr>0)return;this.tmr=9+Math.random()*14;const a=Math.random()*6.28,x=P.x+Math.cos(a)*14,z=P.z+Math.sin(a)*14,r=Math.random();
  if(r<.4)this.at('creak',x,z);else if(r<.8)this.at('metal',x,z);else this.tone(60,.4,'sine',.2);
  if(Math.random()<.5&&slots.length){const q=slots[Math.random()*slots.length|0],o=q.f;q.f=1;setTimeout(()=>q.f=o,2500)}}};   // occasional light disturbance
let _al=0;anim.push(t=>{const dt=_al?Math.min(.1,t-_al):0;_al=t;if(P.lock&&!P.dead)SND.ambTick(dt)});
