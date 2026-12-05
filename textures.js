/* PROCEDURAL PBR-ish MATERIALS: albedo + bump from one canvas, tinted per material. */
function mat(k,col,rough){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#999';g.fillRect(0,0,256,256);
 for(let i=0;i<4500;i++){const v=80+Math.random()*120|0;g.fillStyle=`rgba(${v},${v},${v},.4)`;g.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*4,1+Math.random()*4)}
 if(k=='brick'){g.fillStyle='#3a3a3a';for(let r=0;r<8;r++){g.fillRect(0,r*32,256,4);for(let x=(r%2)*32;x<256;x+=64)g.fillRect(x,r*32,4,32)}}
 if(k=='check'){g.fillStyle='rgba(0,0,0,.6)';for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(i*64,j*64,64,64)}
 if(k=='tile'){g.fillStyle='#333';for(let i=0;i<256;i+=64){g.fillRect(i,0,3,256);g.fillRect(0,i,256,3)}}
 if(k=='wood')for(let x=0;x<256;x+=4){g.fillStyle=`rgba(0,0,0,${Math.random()*.35})`;g.fillRect(x,0,2,256)}
 if(k=='conc')for(let i=0;i<16;i++){g.fillStyle='rgba(0,0,0,.07)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,10+Math.random()*45,0,7);g.fill()}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;
 return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:2,color:col,roughness:rough})}
