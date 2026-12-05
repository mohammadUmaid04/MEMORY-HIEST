/* UI: settings, pause menu, game-over/retry, inventory. */
const CFG={sens:.0022,bob:1,fx:1},INV={card:0,bat:0,virus:0};
const UI={
 pause(){$('ov').innerHTML=`<div class="box" onclick="event.stopPropagation()"><h1 style="color:#e33">PAUSED</h1><p>Sensitivity <input type="range" min=".4" max="2.5" step=".1" value="${CFG.sens/.0022}" oninput="CFG.sens=.0022*this.value"> Volume <input type="range" min="0" max="1" step=".05" value="${SND.v}" oninput="SND.setVol(this.value)"></p>
  <p><label><input type="checkbox" ${CFG.bob?'checked':''} onchange="CFG.bob=this.checked?1:0"> Camera bob</label> <label><input type="checkbox" ${CFG.fx?'checked':''} onchange="CFG.fx=this.checked?1:0"> Screen effects</label></p>
  <p><button onclick="UI.resume()">RESUME</button><button onclick="UI.retry(1)">RESTART FROM CHECKPOINT</button><button onclick="location.reload()">MAIN MENU</button></p>
  <p>WASD move · Shift sprint · C crouch · Space jump · E interact / hide · F flashlight · R spare battery · I inventory</p></div>`},
 resume(){R.domElement.requestPointerLock()},
 over(){document.exitPointerLock();$('ov').innerHTML='<h1>GRANNY CAUGHT YOU</h1><p>The lights fade as she drags you back into the dark.</p><p><button onclick="UI.retry()">RETRY (checkpoint)</button><button onclick="location.reload()">MAIN MENU</button></p>';$('ov').style.display='flex'},
 retry(free){if(!free)S.deaths++;P.dead=0;P.hid=null;$('hide').style.display='none';P.x=S.cp.x;P.y=S.cp.y;P.z=S.cp.z;P.vy=0;P.vx=P.vz=0;P.yaw=0;P.pitch=0;S.alert=0;S.nz=0;$('hurt').style.opacity=0;
  G.lv=-1;G.on=0;G.over=0;gSet('IDLE',2);if(S.esc>0)S.esc=Math.max(10,S.esc-20);R.domElement.requestPointerLock()},
 inv(){PZ.cur='inv';document.exitPointerLock();$('pz').style.display='flex';panel('INVENTORY','',`<p>${INV.card?'🔑 Access Card (opens Terminal 2)':'— no access card yet —'}</p><p>🔋 Spare batteries: ${INV.bat} (press R to use one)</p><p>${INV.virus?'🧪 T-Virus sample':'— T-Virus not collected —'}</p><p>📄 Notes: ${[...STORY.found].map(i=>NOTES[i].t).join(' · ')||'none yet'}</p>`)}};
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==R.domElement&&STORY.started&&!P.dead&&!P.won&&!PZ.cur)UI.pause()});
