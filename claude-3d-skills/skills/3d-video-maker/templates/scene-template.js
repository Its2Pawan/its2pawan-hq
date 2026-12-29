import * as THREE from 'three';
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true});
renderer.setSize(720,1280);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.45;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x51256e);scene.fog=new THREE.Fog(0x6e3560,22,60);
const camera=new THREE.PerspectiveCamera(46,720/1280,0.1,200);
const sun=new THREE.DirectionalLight(0xffc98a,4.2);sun.position.set(-12,6,-8);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-14;sun.shadow.camera.right=14;sun.shadow.camera.top=14;sun.shadow.camera.bottom=-14;
scene.add(sun);scene.add(new THREE.HemisphereLight(0xffe0c0,0x4a2a1a,1.5));
const rim=new THREE.DirectionalLight(0xaad4ff,1.1);rim.position.set(10,8,10);scene.add(rim);
const M=(c,r=0.75)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:0.05});
function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;return m;}
const ground=mesh(new THREE.CylinderGeometry(11,12,0.5,48),M(0x6b4a35,0.95),0,-0.25,0);scene.add(ground);
const crater=mesh(new THREE.CylinderGeometry(3.4,3.8,0.12,40),M(0x4a2f22,1),0,0.02,0);scene.add(crater);
const pillars=[];
for(let i=0;i<9;i++){const a=i/9*Math.PI*2+0.3,r=9.5+((i*37)%3),h=3.5+((i*53)%40)/10;
 const p=mesh(new THREE.CylinderGeometry(0.55,0.8,h,7),M(0x8a6a52,0.95),Math.cos(a)*r,h/2,Math.sin(a)*r);
 scene.add(p);pillars.push(p);
 const cap=mesh(new THREE.BoxGeometry(1.5,0.35,1.5),M(0x9a7a5e,0.95),p.position.x,h+0.15,p.position.z);scene.add(cap);}
for(let i=0;i<7;i++){const a=i/7*Math.PI*2+0.8;
 const mt=mesh(new THREE.ConeGeometry(6+((i*41)%5),7+((i*31)%6),6),M(0x3d2560,1),Math.cos(a)*30,2.5,Math.sin(a)*30);scene.add(mt);}
const sunBall=mesh(new THREE.SphereGeometry(2.2,24,24),new THREE.MeshBasicMaterial({color:0xffc46b}),-16,7,-26);scene.add(sunBall);
const debris=[];
for(let i=0;i<26;i++){const d=mesh(new THREE.BoxGeometry(0.22+((i*17)%20)/60,0.2,0.24),M(0x8a6a52,0.95));
 d.userData={a:i/26*Math.PI*2,sp:2+((i*23)%30)/10,h:2+((i*37)%30)/10,rs:(i%7)-3};scene.add(d);debris.push(d);}
function fighter(o){
 const root=new THREE.Group();const hips=new THREE.Group();hips.position.y=0.95;root.add(hips);
 const torso=mesh(new THREE.CapsuleGeometry(0.30,0.42,6,14),M(o.top),0,0.38,0);torso.scale.set(1.15,1,0.8);hips.add(torso);
 const belt=mesh(new THREE.CylinderGeometry(0.315,0.33,0.15,16),M(o.belt),0,0.02,0);hips.add(belt);
 const headG=new THREE.Group();headG.position.y=0.92;hips.add(headG);
 const head=mesh(new THREE.SphereGeometry(0.27,24,20),M(0xf2c49b,0.6),0,0.12,0);headG.add(head);
 const eyeM=M(0x14100c,0.4);
 [-0.10,0.10].forEach(x=>{const e=mesh(new THREE.SphereGeometry(0.032,10,10),eyeM,x,0.16,0.245);headG.add(e);
  const brow=mesh(new THREE.BoxGeometry(0.11,0.025,0.02),eyeM,x,0.245,0.25);brow.rotation.z=x<0?-0.5:0.5;headG.add(brow);});
 const mouth=mesh(new THREE.BoxGeometry(0.10,0.02,0.02),eyeM,0,-0.02,0.26);headG.add(mouth);
 if(o.spiky){const hairM=M(o.hair,0.55);
  const spikes=[[0,0.52,0,0,0.62],[-0.20,0.42,0,0.55,0.5],[0.20,0.42,0,-0.55,0.5],[-0.30,0.28,-0.05,0.95,0.42],[0.30,0.28,-0.05,-0.95,0.42],[0,0.44,-0.18,0,0.5],[-0.13,0.50,0.10,0.3,0.45],[0.13,0.50,0.10,-0.3,0.45]];
  spikes.forEach(s=>{const c=mesh(new THREE.ConeGeometry(0.13,s[4],8),hairM,s[0],s[1],s[2]);c.rotation.z=s[3];headG.add(c);});
 } else {const shine=mesh(new THREE.SphereGeometry(0.10,14,10),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.5}),-0.09,0.30,0.16);headG.add(shine);}
 function arm(side){const sh=new THREE.Group();sh.position.set(0.38*side,0.66,0);hips.add(sh);
  const up=mesh(new THREE.CapsuleGeometry(0.115,0.30,5,12),M(o.sleeve),0,-0.20,0);sh.add(up);
  const el=new THREE.Group();el.position.y=-0.42;sh.add(el);
  const fo=mesh(new THREE.CapsuleGeometry(0.10,0.28,5,12),M(o.forearm),0,-0.18,0);el.add(fo);
  const fist=mesh(new THREE.SphereGeometry(0.14,14,12),M(o.glove,0.6),0,-0.42,0);el.add(fist);
  return{sh,el,fist};}
 function leg(side){const hip=new THREE.Group();hip.position.set(0.17*side,-0.05,0);hips.add(hip);
  const th=mesh(new THREE.CapsuleGeometry(0.14,0.34,5,12),M(o.pants),0,-0.24,0);hip.add(th);
  const kn=new THREE.Group();kn.position.y=-0.48;hip.add(kn);
  const sn=mesh(new THREE.CapsuleGeometry(0.11,0.32,5,12),M(o.pants),0,-0.22,0);kn.add(sn);
  const boot=mesh(new THREE.BoxGeometry(0.19,0.14,0.34),M(o.boots),0,-0.46,0.06);kn.add(boot);
  return{hip,kn};}
 const aL=arm(-1),aR=arm(1),lL=leg(-1),lR=leg(1);
 let cape=null;
 if(o.cape){const g=new THREE.PlaneGeometry(0.85,1.35,8,10);
  cape=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xf5f2ea,roughness:0.85,side:THREE.DoubleSide}));
  cape.position.set(0,0.15,-0.30);cape.castShadow=true;hips.add(cape);}
 const aura=new THREE.Mesh(new THREE.ConeGeometry(0.62,2.4,20,1,true),
  new THREE.MeshBasicMaterial({color:o.aura,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false}));
 aura.position.y=1.25;root.add(aura);
 scene.add(root);
 return{root,hips,headG,aL,aR,lL,lR,cape,aura,mouth};
}
const A=fighter({top:0xf26d1d,belt:0x2456c8,sleeve:0xf26d1d,forearm:0xf2c49b,glove:0x2456c8,pants:0xf26d1d,boots:0x2456c8,spiky:true,hair:0x17130f,aura:0xffc21c});
const B=fighter({top:0xf7c948,belt:0x1c1c22,sleeve:0xf7c948,forearm:0xf7c948,glove:0xd81f26,pants:0xf7c948,boots:0xd81f26,spiky:false,cape:true,aura:0xffffff});
const ball=new THREE.Mesh(new THREE.SphereGeometry(0.4,24,20),new THREE.MeshBasicMaterial({color:0x7fd8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
scene.add(ball);
const ballLight=new THREE.PointLight(0x66ccff,0,18);scene.add(ballLight);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,1,18,1,true),new THREE.MeshBasicMaterial({color:0x9fe4ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false}));
scene.add(beam);
const rings=[];
for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.06,10,48),
 new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 scene.add(r);rings.push(r);}
function makeParticles(n,color,size){const pos=new Float32Array(n*3),seed=[];
 for(let i=0;i<n;i++){const s=Math.sin(i*127.1)*43758.5453,r1=s-Math.floor(s);
  const s2=Math.sin(i*311.7)*12543.123,r2=s2-Math.floor(s2);
  seed.push([r1*Math.PI*2,r2,((i*37)%100)/100]);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const p=new THREE.Points(g,new THREE.PointsMaterial({color,size,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false}));
 scene.add(p);return{p,pos,seed,n};}
const sparks=makeParticles(240,0xffcf5e,0.09),dust=makeParticles(200,0xc9a37e,0.13);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ss=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const seg=(t,a,b)=>ss((t-a)/(b-a));
const pulse=(t,a,b)=>seg(t,a,(a+b)/2)*(1-seg(t,(a+b)/2,b));
function track(t,keys){if(t<=keys[0][0])return keys[0][1];
 for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){const[a,va]=keys[i-1],[b,vb]=keys[i];
  return va+(vb-va)*ss((t-a)/(b-a));}}return keys[keys.length-1][1];}
const lerp=(a,b,k)=>a+(b-a)*k;
const caps=[[0,'Dono taiyaar hain...'],[2,'Pehla vaar!'],[3.6,'Block! Kya speed hai!'],[5,'Power charge ho raha hai...'],
 [7,'ENERGY BLAST!'],[8.2,'Hawa me takkar!'],[10,'Ab serious punch...'],[12,'HIT-STOP!'],[12.4,'SHOCKWAVE!'],
 [14,'Arena toot gaya!'],[16,'GOKU vs SAITAMA']];
const capEl=document.getElementById('cap'),titleEl=document.getElementById('title');
function stance(f,t,ph){const bob=Math.sin(t*3.2+ph)*0.035;f.hips.position.y=0.95+bob;
 f.hips.rotation.set(0.10,0,0);f.aL.sh.rotation.set(-0.7,0,0.55);f.aL.el.rotation.x=-1.5;
 f.aR.sh.rotation.set(-0.7,0,-0.55);f.aR.el.rotation.x=-1.5;
 f.lL.hip.rotation.x=-0.45;f.lL.kn.rotation.x=0.55;f.lR.hip.rotation.x=0.40;f.lR.kn.rotation.x=0.35;
 f.headG.rotation.x=-0.05;}
function punchPose(f,k,arm){const a=arm==='R'?f.aR:f.aL,o=arm==='R'?f.aL:f.aR;
 a.sh.rotation.x=lerp(-0.7,-1.55,k);a.el.rotation.x=lerp(-1.5,-0.05,k);
 a.sh.rotation.z=lerp(arm==='R'?-0.55:0.55,0,k);
 o.sh.rotation.x=lerp(-0.7,-0.3,k);f.hips.rotation.y=(arm==='R'?-0.45:0.45)*k;f.hips.rotation.x=0.10+0.18*k;}
function kickPose(f,k){f.lR.hip.rotation.x=lerp(0.4,-1.65,k);f.lR.kn.rotation.x=lerp(0.35,0.05,k);
 f.hips.rotation.y=-0.5*k;f.hips.rotation.x=0.10-0.15*k;f.aL.sh.rotation.z=0.55+0.7*k;f.aR.sh.rotation.z=-0.55-0.7*k;}
function blockPose(f,k){f.aL.sh.rotation.set(lerp(-0.7,-1.25,k),0,lerp(0.55,0.15,k));f.aL.el.rotation.x=lerp(-1.5,-2.2,k);
 f.aR.sh.rotation.set(lerp(-0.7,-1.25,k),0,lerp(-0.55,-0.15,k));f.aR.el.rotation.x=lerp(-1.5,-2.2,k);
 f.hips.rotation.x=0.10+0.22*k;}
function chargePose(f,k){f.aL.sh.rotation.set(lerp(-0.7,0.75,k),0,lerp(0.55,0.35,k));f.aL.el.rotation.x=lerp(-1.5,-0.4,k);
 f.aR.sh.rotation.set(lerp(-0.7,0.75,k),0,lerp(-0.55,-0.35,k));f.aR.el.rotation.x=lerp(-1.5,-0.4,k);
 f.hips.position.y=0.95-0.22*k;f.hips.rotation.x=0.10+0.30*k;
 f.lL.hip.rotation.x=-0.45-0.35*k;f.lR.hip.rotation.x=0.40+0.35*k;}
function recoilPose(f,k){f.hips.rotation.x=0.10-0.55*k;f.headG.rotation.x=-0.5*k;
 f.aL.sh.rotation.set(lerp(-0.7,0.9,k),0,lerp(0.55,1.1,k));f.aR.sh.rotation.set(lerp(-0.7,0.9,k),0,lerp(-0.55,-1.1,k));
 f.aL.el.rotation.x=-0.3;f.aR.el.rotation.x=-0.3;f.lL.hip.rotation.x=-0.45-0.5*k;f.lR.hip.rotation.x=0.4+0.6*k;}
window.setTime=function(rawT){
 let t=rawT; if(rawT>12.0&&rawT<12.33)t=12.0+(rawT-12.0)*0.04; else if(rawT>=12.33)t=rawT-0.317;
 stance(A,t,0);stance(B,t,2.1);
 const ax=track(t,[[0,-3.4],[2,-3.4],[2.45,-1.15],[3.4,-1.6],[3.9,-0.7],[4.6,-2.4],[5,-2.9],[7,-2.9],[7.6,-2.2],[8.4,-0.9],[9.2,-1.5],[10,-2.6],[11.9,-2.6],[12.05,-0.55],[13,-1.4],[14,-2.8],[18,-2.8]]);
 const bx=track(t,[[0,3.4],[2,3.4],[2.45,1.35],[3.4,1.9],[4.0,2.5],[4.6,3.1],[5,3.2],[7,3.2],[7.5,3.9],[8.4,1.1],[9.2,1.8],[10,2.7],[11.9,2.7],[12.05,0.75],[12.6,4.6],[13.4,5.2],[14.5,3.6],[18,3.4]]);
 const ay=track(t,[[0,0],[8.2,0],[8.7,1.7],[9.4,1.5],[10,0],[18,0]]);
 const by=track(t,[[0,0],[8.2,0],[8.7,1.7],[9.4,1.5],[10,0],[12.05,0],[12.7,1.3],[13.6,0],[18,0]]);
 A.root.position.set(ax*0.82,ay,0);B.root.position.set(bx*0.82,by,0);
 A.root.rotation.y=Math.PI/2;B.root.rotation.y=-Math.PI/2;
 punchPose(A,pulse(t,2.3,2.85),'R'); blockPose(B,pulse(t,2.35,3.1));
 kickPose(A,pulse(t,3.75,4.35)); recoilPose(B,pulse(t,3.95,4.8)*0.8);
 const charge=seg(t,5.1,6.9)*(1-seg(t,6.95,7.25));
 chargePose(A,charge);
 A.aura.material.opacity=0.08+charge*0.34+pulse(t,8.3,9.6)*0.3;
 A.aura.scale.set(1+charge*0.5+Math.sin(t*31)*0.06*charge,1+charge*0.35,1+charge*0.5);
 B.aura.material.opacity=pulse(t,10.2,12.0)*0.35;
 const ballK=seg(t,5.6,6.9)*(1-seg(t,7.0,7.25));
 ball.position.set(ax*0.82+0.75,1.05+ay,0);ball.scale.setScalar(0.2+ballK*1.05+Math.sin(t*40)*0.05*ballK);
 ball.material.opacity=ballK*0.95;ballLight.position.copy(ball.position);ballLight.intensity=ballK*60;
 const beamK=seg(t,7.05,7.3)*(1-seg(t,7.85,8.15));
 beam.material.opacity=beamK*0.85;
 const bl=Math.max(0.01,(bx*0.82-0.4)-(ax*0.82+0.8));beam.scale.set(1,bl,1);
 beam.position.set(ax*0.82+0.8+bl/2,1.1,0);beam.rotation.z=Math.PI/2;
 if(beamK>0.4)recoilPose(B,0.35*beamK);
 punchPose(A,pulse(t,8.55,9.15),'R');punchPose(B,pulse(t,8.55,9.15),'L');
 const wind=seg(t,10.2,11.85)*(1-seg(t,11.9,12.08));
 if(wind>0){B.aR.sh.rotation.set(lerp(-0.7,0.95,wind),0,lerp(-0.55,-0.9,wind));B.aR.el.rotation.x=lerp(-1.5,-2.3,wind);
  B.hips.rotation.y=0.55*wind;B.hips.position.y=0.95-0.18*wind;}
 punchPose(B,seg(t,11.9,12.05),'R');
 blockPose(A,seg(t,11.4,12.0)*(1-seg(t,12.1,12.5)));
 recoilPose(A,seg(t,12.15,12.9)*(1-seg(t,13.8,15)));
 if(B.cape){const pos=B.cape.geometry.attributes.position;
  if(!B.cape.userData.base)B.cape.userData.base=pos.array.slice();
  const base=B.cape.userData.base;
  for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1];
   pos.setZ(i,Math.sin(t*5+y*3+x*2)*0.10*(0.7-y)+pulse(t,2.2,3)*0.25*(0.7-y)+seg(t,12.1,13)*0.4*(0.7-y));}
  pos.needsUpdate=true;B.cape.geometry.computeVertexNormals();}
 [[8.85,0,2.4],[12.08,-0.1,1.35],[12.08,-0.1,1.35]].forEach((cfg,i)=>{
  const lt=t-cfg[0]-i*0.12;const r=rings[i];
  if(lt>0&&lt<0.9){const k=lt/0.9;r.position.set(cfg[1],cfg[2],0);r.scale.setScalar(0.4+k*5.5);
   r.material.opacity=(1-k)*0.9;r.rotation.y=Math.PI/2;}else r.material.opacity=0;});
 const midX=(ax+bx)/2,impact=Math.max(pulse(t,2.45,3.1),pulse(t,3.95,4.6),pulse(t,8.8,9.5),seg(t,12.08,12.3)*(1-seg(t,12.9,13.6)));
 sparks.p.material.opacity=impact;
 for(let i=0;i<sparks.n;i++){const[a,r1,r2]=sparks.seed[i];const rr=(0.3+r1*2.2)*Math.max(impact,0.001);
  sparks.pos[i*3]=midX+Math.cos(a)*rr;sparks.pos[i*3+1]=1.3+Math.sin(a)*rr*0.8+r2*0.5;sparks.pos[i*3+2]=Math.sin(a*3)*rr*0.5;}
 sparks.p.geometry.attributes.position.needsUpdate=true;
 const dustK=seg(t,12.1,13)*(1-seg(t,15,17.5));
 dust.p.material.opacity=dustK*0.75;
 for(let i=0;i<dust.n;i++){const[a,r1,r2]=dust.seed[i];const rr=0.5+r1*5*dustK;
  dust.pos[i*3]=Math.cos(a)*rr;dust.pos[i*3+1]=0.15+r2*1.6*dustK;dust.pos[i*3+2]=Math.sin(a)*rr;}
 dust.p.geometry.attributes.position.needsUpdate=true;
 debris.forEach(d=>{const lt=t-12.1;if(lt<=0){d.visible=false;return;}d.visible=true;
  const u=d.userData;
  d.position.set(Math.cos(u.a)*u.sp*lt,Math.max(0.12,u.h*lt-2.6*lt*lt),Math.sin(u.a)*u.sp*lt);
  d.rotation.set(lt*u.rs,lt*u.rs*1.3,lt*u.rs*0.7);});
 pillars.forEach((p,i)=>{p.rotation.x=seg(t,12.1,13.2)*((i%3)-1)*0.06;});
 const camX=track(t,[[0,0],[2,0],[3,0.4],[5,-0.6],[7,0.2],[8.8,0],[10,0.8],[12,0],[14,0],[18,0]]);
 const camY=track(t,[[0,2.6],[2,2.2],[4,1.7],[6,2.0],[8.8,3.4],[10,1.9],[12,1.8],[14,3.0],[18,2.8]]);
 const camZ=track(t,[[0,15],[2,12.5],[3,10.5],[5,12],[7,12.5],[8.8,11],[10,10.5],[12,9.8],[13,13],[16,14],[18,13.5]]);
 const shake=(pulse(t,12.08,12.8)*0.22+pulse(t,8.85,9.3)*0.10+pulse(t,3.95,4.4)*0.07);
 camera.position.set(camX+Math.sin(t*91)*shake,camY+Math.cos(t*83)*shake,camZ);
 camera.lookAt(midX*0.4,1.25+Math.max(ay,by)*0.5,0);
 let cap='';for(const[ct,txt]of caps)if(rawT>=ct)cap=txt;capEl.textContent=cap;
 titleEl.style.opacity=seg(rawT,15.8,16.6);
 renderer.render(scene,camera);
};
window.setTime(0);window.__ready=true;
