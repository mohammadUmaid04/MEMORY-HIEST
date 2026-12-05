/* PLAYER: first-person physics (acceleration, crouch, stamina sprint, gravity/jump, step-up <= .55m, wall sliding) + input + noise events. */
const P={x:0,y:0,z:48,vy:0,vx:0,vz:0,yaw:0,pitch:0,gr:true,bob:0,eye:1.65,lock:false,virus:false,won:false,dead:0,hid:null,crouch:0},K={};
const near=(b,x,z)=>x+.3>b.x0&&x-.3<b.x1&&z+.3>b.z0&&z-.3<b.z1;
const hit=(x,y,z)=>AABB.some(b=>b.on&&near(b,x,z)&&b.y1>y+.55&&b.y0<y+1.7);
const gnd=(x,y,z)=>{let g=-99;for(const b of AABB)if(b.on&&near(b,x,z)&&b.y1<=y+.56&&b.y1>g)g=b.y1;return g};
function stepPlayer(dt){P.crouch=K.KeyC&&!P.hid?1:0;const te=P.hid?P.hid.eye:P.crouch?1.05:1.65;P.eye+=(te-P.eye)*Math.min(1,dt*9);if(P.dead||P.hid)return;
 const dx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),dz=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0),run=K.ShiftLeft&&!S.tired&&!P.crouch,sp=(P.crouch?1.6:run?5.5:3.2)*(P.stun>0?.4:1);let tx=0,tz=0;
 if(dx||dz){const l=Math.hypot(dx,dz),c=Math.cos(P.yaw),s=Math.sin(P.yaw);tx=(dx*c+dz*s)/l*sp;tz=(-dx*s+dz*c)/l*sp;if(P.gr)P.bob+=dt*(run?11:P.crouch?5:7.5)}
 const a=Math.min(1,dt*10);P.vx+=(tx-P.vx)*a;P.vz+=(tz-P.vz)*a;const mx=P.vx*dt,mz=P.vz*dt;
 if(!hit(P.x+mx,P.y,P.z))P.x+=mx;else P.vx=0;if(!hit(P.x,P.y,P.z+mz))P.z+=mz;else P.vz=0;
 if(K.Space&&P.gr&&!P.crouch){P.vy=4.2;P.gr=false;pnoise(7)}
 const g=gnd(P.x,P.y,P.z);
 if(P.gr&&g>-99&&P.y-g<=.6)P.y=g;else{P.vy-=9.81*dt;P.y+=P.vy*dt;if(P.vy<=0&&P.y<=g){if(P.vy<-3)pnoise(7);P.y=g;P.vy=0;P.gr=true}else P.gr=false}
 if(P.y<-40){P.x=S.cp.x;P.y=S.cp.y;P.z=S.cp.z;P.vy=0}}
addEventListener('keydown',e=>{K[e.code]=true;if(e.code=='Escape'&&PZ.cur)PZ.close();if(!P.lock)return;if(e.code=='KeyF')fl.visible=S.bat>0&&!fl.visible;if(e.code=='KeyE')useTerminal();
 if(e.code=='KeyR'&&INV.bat>0&&S.bat<95){INV.bat--;S.bat=Math.min(100,S.bat+60);toast('Battery replaced')}if(e.code=='KeyI'&&!P.dead)UI.inv()});
addEventListener('keyup',e=>K[e.code]=false);addEventListener('blur',()=>{for(const k in K)K[k]=0});
addEventListener('mousemove',e=>{if(!P.lock)return;P.yaw-=e.movementX*CFG.sens;P.pitch=clamp(P.pitch-e.movementY*CFG.sens,-1.5,1.5)});
const RC=new THREE.Raycaster();RC.far=3.5;
function lookDoor(){if(frontDoor.open)return 0;RC.setFromCamera({x:0,y:0},cam);return RC.intersectObjects(frontDoor.leaves.map(g=>g.userData.m))[0]}
addEventListener('mousedown',()=>{if(P.lock&&!P.dead&&lookDoor())frontOpen()});
